export type HomeContent = {
  localeName: string;
  metadata: { title: string; description: string };
  navigation: {
    operators: string;
    platform: string;
    custom: string;
    asylum: string;
    login: string;
    menu: string;
    close: string;
  };
  opening: {
    functionalAnchor: string;
    doctrineLineOne: string;
    doctrineLineTwo: string;
    exampleLabel: string;
    exampleLabelLink: string;
    trigger: string;
    event: string;
    operator: string;
    operatorMode: string;
    controlLabel: string;
    toolsLabel: string;
    toolsDescription: string;
    tools: [string, string, string, string];
    modelsLabel: string;
    modelsDescription: string;
    models: [string, string, string, string];
    primaryOutcome: string;
    secondaryOutcomes: [string, string];
    scrollLabel: string;
  };
  difference: {
    eyebrow: string;
    title: string;
    explanation: string;
    proofLineOne: string;
    proofLineTwo: string;
    assistantLabel: string;
    assistantSteps: [string, string, string];
    operatorLabel: string;
    operatorSteps: [string, string, string, string, string, string, string, string];
    review: string;
    coreDifference: string;
  };
  directions: {
    eyebrow: string;
    title: string;
    custom: {
      title: string;
      description: string;
      cta: string;
      useCaseIntro: string;
      useCaseExamples: string[];
    };
    social: {
      title: string;
      description: string;
      cta: string;
      steps: [string, string, string, string, string];
    };
    finance: {
      title: string;
      description: string;
      development: string;
      discussCta: string;
      exploreCta: string;
      steps: [string, string, string, string];
    };
  };
  contact: {
    titleCustom: string;
    titleFinance: string;
    intro: string;
    name: string;
    email: string;
    company: string;
    workflow: string;
    tools: string;
    toolsOptional: string;
    consent: string;
    submit: string;
    submitting: string;
    close: string;
    success: string;
    validationError: string;
    serverError: string;
  };
  footer: {
    credential: string;
    supporting: string;
    asylum: string;
    contact: string;
    privacy: string;
    security: string;
    terms: string;
    linkedin: string;
    rights: string;
  };
};
