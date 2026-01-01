export type FeaturePriority = "MVP" | "Advanced";

export interface PlanFeature {
  title: string;
  userStory: string;
  backendLogic: string;
  uiHints: string;
  priority: FeaturePriority;
}

export interface Persona {
  name: string;
  description: string;
  permissions: string[];
  goals: string[];
}

export interface UIRecommendationSection {
  title: string;
  details: string[];
}

export interface TechStackSection {
  area: string;
  choices: { name: string; rationale: string }[];
}

export interface MonetizationStream {
  model: string;
  description: string;
  pricingIdea: string;
}

export interface MVPScope {
  focus: string;
  items: string[];
}

export interface RoadmapItem {
  name: string;
  outcome: string;
}

export interface SEORecommendation {
  area: string;
  tactics: string[];
}

export interface AppPlan {
  appName: string;
  alternateNames: string[];
  tagline: string;
  description: string;
  personas: Persona[];
  features: PlanFeature[];
  uiRecommendations: UIRecommendationSection[];
  techStack: TechStackSection[];
  dbSchema: string;
  architecture: string;
  security: string[];
  scalability: string[];
  monetization: MonetizationStream[];
  mvp: MVPScope[];
  mvpTimeline: string;
  roadmap: RoadmapItem[];
  seo: SEORecommendation[];
}
