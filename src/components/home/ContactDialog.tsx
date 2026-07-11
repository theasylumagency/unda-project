"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import type { HomeContent } from "@/content/home";
import { trackHomeEvent } from "@/lib/analytics";
import type { Locale } from "@/lib/i18n";
import styles from "./home.module.css";

type ContactDialogProps = {
  open: boolean;
  interest: "custom" | "finance";
  locale: Locale;
  content: HomeContent["contact"];
  onClose: () => void;
};

type SubmitState = "idle" | "submitting" | "success" | "validation" | "server";

export function ContactDialog({ open, interest, locale, content, onClose }: ContactDialogProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const openedAtRef = useRef(0);
  const [submitState, setSubmitState] = useState<SubmitState>("idle");

  useEffect(() => {
    if (!open) return;

    previousFocusRef.current = document.activeElement as HTMLElement;
    openedAtRef.current = Date.now();
    document.body.style.overflow = "hidden";

    const dialog = dialogRef.current;
    const focusable = dialog?.querySelectorAll<HTMLElement>(
      'button, a[href], input:not([type="hidden"]), textarea, [tabindex]:not([tabindex="-1"])',
    );
    focusable?.[0]?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key !== "Tab" || !focusable?.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
      previousFocusRef.current?.focus();
    };
  }, [open, onClose]);

  if (!open) return null;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;

    if (!form.reportValidity()) {
      setSubmitState("validation");
      return;
    }

    const formData = new FormData(form);
    const payload = {
      name: String(formData.get("name") ?? ""),
      email: String(formData.get("email") ?? ""),
      company: String(formData.get("company") ?? ""),
      workflow: String(formData.get("workflow") ?? ""),
      tools: String(formData.get("tools") ?? ""),
      website: String(formData.get("website") ?? ""),
      consent: formData.get("consent") === "on",
      interest,
      locale,
      durationMs: Date.now() - openedAtRef.current,
    };

    setSubmitState("submitting");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (response.ok) {
        form.reset();
        setSubmitState("success");
        trackHomeEvent("home_contact_submit_success", { interest });
      } else {
        const result = (await response.json().catch(() => null)) as { code?: string } | null;
        setSubmitState(result?.code === "validation_error" ? "validation" : "server");
        trackHomeEvent("home_contact_submit_error", { interest });
      }
    } catch {
      setSubmitState("server");
      trackHomeEvent("home_contact_submit_error", { interest });
    }
  }

  const message =
    submitState === "success"
      ? content.success
      : submitState === "validation"
        ? content.validationError
        : submitState === "server"
          ? content.serverError
          : null;

  return (
    <div className={styles.dialogBackdrop} onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <div
        ref={dialogRef}
        className={styles.contactDialog}
        role="dialog"
        aria-modal="true"
        aria-labelledby="contact-dialog-title"
        aria-describedby="contact-dialog-description"
      >
        <div className={styles.dialogHeader}>
          <div>
            <p className={styles.sectionEyebrow}>{interest === "finance" ? "Finance Operator" : "Custom Operator"}</p>
            <h2 id="contact-dialog-title">
              {interest === "finance" ? content.titleFinance : content.titleCustom}
            </h2>
          </div>
          <button className={styles.dialogClose} type="button" onClick={onClose} aria-label={content.close}>×</button>
        </div>
        <p id="contact-dialog-description" className={styles.dialogIntro}>{content.intro}</p>

        {submitState === "success" ? (
          <div className={styles.successState} role="status">
            <span aria-hidden="true">✓</span>
            <p>{content.success}</p>
            <button type="button" onClick={onClose}>{content.close}</button>
          </div>
        ) : (
          <form className={styles.contactForm} onSubmit={handleSubmit} noValidate>
            <div className={styles.formRow}>
              <label>
                <span>{content.name}</span>
                <input name="name" autoComplete="name" required minLength={2} maxLength={120} />
              </label>
              <label>
                <span>{content.email}</span>
                <input name="email" type="email" autoComplete="email" required maxLength={180} />
              </label>
            </div>
            <label>
              <span>{content.company}</span>
              <input name="company" autoComplete="organization" required minLength={2} maxLength={160} />
            </label>
            <label>
              <span>{content.workflow}</span>
              <textarea name="workflow" required minLength={20} maxLength={3000} rows={5} />
            </label>
            <label>
              <span>{content.tools} <small>{content.toolsOptional}</small></span>
              <input name="tools" maxLength={500} />
            </label>
            <label className={styles.honeypot} aria-hidden="true">
              Website<input name="website" tabIndex={-1} autoComplete="off" />
            </label>
            <label className={styles.consentField}>
              <input name="consent" type="checkbox" required />
              <span>{content.consent}</span>
            </label>
            {message ? <p className={styles.formMessage} role="alert">{message}</p> : null}
            <button className={styles.submitButton} type="submit" disabled={submitState === "submitting"}>
              {submitState === "submitting" ? content.submitting : content.submit}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
