"use client";

import Script from "next/script";
import { usePathname, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useRef } from "react";

declare global {
    interface Window {
        fbq?: (...args: unknown[]) => void;
        _fbq?: unknown;
    }
}

interface MetaPixelProps {
    pixelId: string;
    enabled: boolean;
}

export function MetaPixel({ pixelId, enabled }: MetaPixelProps) {
    const pathname = usePathname();
    const searchParams = useSearchParams();

    const currentPath = useMemo(() => {
        const query = searchParams.toString();
        return query ? `${pathname}?${query}` : pathname;
    }, [pathname, searchParams]);

    const previousPath = useRef(currentPath);

    useEffect(() => {
        if (!enabled) {
            return;
        }

        if (previousPath.current === currentPath) {
            return;
        }

        previousPath.current = currentPath;

        if (typeof window.fbq === "function") {
            window.fbq("track", "PageView");
        }
    }, [currentPath, enabled]);

    if (!enabled || !pixelId) {
        return null;
    }

    return (
        <>
            <Script
                id="meta-pixel"
                strategy="afterInteractive"
                dangerouslySetInnerHTML={{
                    __html: `
            !function(f,b,e,v,n,t,s)
            {
              if(f.fbq)return;
              n=f.fbq=function(){
                n.callMethod
                  ? n.callMethod.apply(n,arguments)
                  : n.queue.push(arguments)
              };
              if(!f._fbq)f._fbq=n;
              n.push=n;
              n.loaded=!0;
              n.version='2.0';
              n.queue=[];
              t=b.createElement(e);
              t.async=!0;
              t.src=v;
              s=b.getElementsByTagName(e)[0];
              s.parentNode.insertBefore(t,s)
            }(
              window,
              document,
              'script',
              'https://connect.facebook.net/en_US/fbevents.js'
            );

            fbq('init', '${pixelId}');
            fbq('track', 'PageView');
          `,
                }}
            />
        </>
    );
}