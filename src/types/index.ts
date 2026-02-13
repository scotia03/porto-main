export type SkillGroup = {
  title: string;
  items: string[];
};

export type ProjectItem = {
  title: string;
  description: string;
  stack: string[];
  year: string;
  category: string;
  impact: string;
  liveUrl: string;
  repoUrl: string;
};

export type HeroMetric = {
  label: string;
  value: string;
};

export type ServiceItem = {
  title: string;
  description: string;
  bullets: string[];
};

export type ProcessStep = {
  step: string;
  title: string;
  description: string;
};

export type TestimonialItem = {
  quote: string;
  name: string;
  role: string;
};
