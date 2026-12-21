export type Lang = "en" | "es";

export type TitleSlide = {
  type: "title";
  title: string;
  subtitle: string;
};

export type SectionDividerSlide = {
  type: "section-divider";
  sectionNum: number;
  title: string;
  subtitle?: string;
};

export type ContentSlide = {
  type: "content";
  title: string;
  bullets: string[];
  image?: string;
};

export type TwoColumnSlide = {
  type: "two-column";
  title: string;
  leftTitle: string;
  leftBullets: string[];
  rightTitle: string;
  rightBullets: string[];
  image?: string;
};

export type StatCalloutSlide = {
  type: "stat-callout";
  title: string;
  stats: { value: string; label: string; detail?: string }[];
};

export type ImagePlaceholderSlide = {
  type: "image-placeholder";
  title: string;
  caption: string;
  note?: string;
};

export type ClosingSlide = {
  type: "closing";
  message: string;
  sub?: string;
  footer?: string;
};

export type NumberedListSlide = {
  type: "numbered-list";
  title: string;
  subtitle?: string;
  items: { num: string; heading: string; body: string }[];
};

export type GlossarySlide = {
  type: "glossary";
  title: string;
  terms: { term: string; definition: string }[];
};

export type StorySlide = {
  type: "story";
  title: string;
  date?: string;
  body: string;
  callout?: string;
  image?: string;
};

export type ProcessStepsSlide = {
  type: "process-steps";
  title: string;
  subtitle?: string;
  steps: { when: string; action: string; detail: string }[];
};

export type TimelineSlide = {
  type: "timeline";
  title: string;
  events: { year: string; label: string }[];
  note?: string;
};

export type EnforcementSlide = {
  type: "enforcement";
  title: string;
  columns: { level: string; detail: string }[];
  note?: string;
  footer?: string;
};

export type SlideImageSlide = {
  type: "slide-image";
  image: string;
  alt: string;
};

export type Slide =
  | TitleSlide
  | SectionDividerSlide
  | ContentSlide
  | TwoColumnSlide
  | StatCalloutSlide
  | ImagePlaceholderSlide
  | ClosingSlide
  | NumberedListSlide
  | GlossarySlide
  | StorySlide
  | ProcessStepsSlide
  | TimelineSlide
  | EnforcementSlide
  | SlideImageSlide;

export type Category = "welcome" | "stormwater" | "field-ops" | "advanced";

export type Module = {
  id: string;
  moduleNum: number;
  lang: Lang;
  category: Category;
  /** Reference material: no quiz and not counted as a training. */
  info?: boolean;
  title: string;
  subtitle: string;
  slides: Slide[];
};
