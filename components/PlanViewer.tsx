"use client";

import { AppPlan } from "@/types/plan";
import { Section } from "./Section";
import React from "react";

interface PlanViewerProps {
  plan: AppPlan;
}

const List = ({ items }: { items: string[] }) => (
  <ul className="list-disc list-outside pl-6 space-y-2 text-slate-200">
    {items.map((item) => (
      <li key={item} className="text-sm sm:text-base">{item}</li>
    ))}
  </ul>
);

export const PlanViewer = ({ plan }: PlanViewerProps) => {
  return (
    <div className="mt-10">
      <div className="grid gap-6 sm:grid-cols-[280px,1fr]">
        <nav className="hidden sm:block sticky top-8 h-fit bg-slate-900/60 border border-slate-800 rounded-xl p-4">
          <p className="font-semibold text-sm text-slate-300 uppercase tracking-wide mb-4">Plan Outline</p>
          <ul className="space-y-3 text-sm text-slate-300">
            {[
              "app-name",
              "tagline",
              "description",
              "personas",
              "features",
              "ui-ux",
              "tech-stack",
              "architecture",
              "monetization",
              "mvp",
              "roadmap",
              "seo"
            ].map((anchor) => (
              <li key={anchor}>
                <a href={`#${anchor}`} className="hover:text-brand-300 transition-colors">
                  {anchor.split("-").map((word) => word[0]?.toUpperCase() + word.slice(1)).join(" ")}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <Section title="1. App Name" anchor="app-name">
            <div>
              <p className="text-xl font-display text-brand-300">{plan.appName}</p>
              <p className="text-slate-400 text-sm mt-2">Alternatives: {plan.alternateNames.join(", ")}</p>
            </div>
          </Section>

          <Section title="2. App Tagline / Short Description" anchor="tagline">
            <p>{plan.tagline}</p>
          </Section>

          <Section title="3. App Full Description" anchor="description">
            <p>{plan.description}</p>
          </Section>

          <Section title="4. User Personas / Roles" anchor="personas">
            <div className="grid gap-4">
              {plan.personas.map((persona) => (
                <div key={persona.name} className="bg-slate-900/60 border border-slate-800 rounded-lg p-4">
                  <h3 className="font-semibold text-lg text-brand-200">{persona.name}</h3>
                  <p className="text-sm text-slate-400 mt-1">{persona.description}</p>
                  <div className="mt-3">
                    <p className="text-xs uppercase tracking-wide text-slate-400">Permissions</p>
                    <List items={persona.permissions} />
                  </div>
                  <div className="mt-3">
                    <p className="text-xs uppercase tracking-wide text-slate-400">Goals</p>
                    <List items={persona.goals} />
                  </div>
                </div>
              ))}
            </div>
          </Section>

          <Section title="5. Key Features & Functionalities" anchor="features">
            <div className="space-y-4">
              {plan.features.map((feature) => (
                <div key={feature.title} className="bg-slate-900/60 border border-slate-800 rounded-lg p-4">
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="font-semibold text-brand-200">{feature.title}</h3>
                    <span
                      className={`text-xs font-semibold px-2 py-1 rounded-full border ${
                        feature.priority === "MVP"
                          ? "border-brand-400 text-brand-200"
                          : "border-slate-500 text-slate-300"
                      }`}
                    >
                      {feature.priority}
                    </span>
                  </div>
                  <p className="text-sm text-slate-300 mt-2">{feature.userStory}</p>
                  <div className="mt-3 grid gap-3 sm:grid-cols-2">
                    <div className="bg-slate-950/50 rounded-md p-3 border border-slate-900">
                      <p className="text-xs uppercase tracking-wide text-slate-400">Backend Logic</p>
                      <p className="text-sm text-slate-200 mt-1">{feature.backendLogic}</p>
                    </div>
                    <div className="bg-slate-950/50 rounded-md p-3 border border-slate-900">
                      <p className="text-xs uppercase tracking-wide text-slate-400">UI / UX</p>
                      <p className="text-sm text-slate-200 mt-1">{feature.uiHints}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Section>

          <Section title="6. UI / UX Design Recommendations" anchor="ui-ux">
            <div className="grid gap-4">
              {plan.uiRecommendations.map((section) => (
                <div key={section.title} className="bg-slate-900/60 border border-slate-800 rounded-lg p-4">
                  <h3 className="font-semibold text-brand-200">{section.title}</h3>
                  <List items={section.details} />
                </div>
              ))}
            </div>
          </Section>

          <Section title="7. Tech Stack Recommendation" anchor="tech-stack">
            <div className="grid gap-4">
              {plan.techStack.map((stack) => (
                <div key={stack.area} className="bg-slate-900/60 border border-slate-800 rounded-lg p-4">
                  <h3 className="font-semibold text-brand-200">{stack.area}</h3>
                  <ul className="space-y-3 text-sm text-slate-200 mt-2">
                    {stack.choices.map((choice) => (
                      <li key={choice.name}>
                        <p className="font-semibold text-slate-100">{choice.name}</p>
                        <p className="text-slate-300">{choice.rationale}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Section>

          <Section title="8. Database & Architecture Design" anchor="architecture">
            <div className="bg-slate-900/60 border border-slate-800 rounded-lg p-4">
              <p className="text-sm whitespace-pre-line text-slate-200">{plan.dbSchema}</p>
              <div className="mt-4">
                <p className="text-xs uppercase tracking-wide text-slate-400">Architecture Diagram</p>
                <pre className="mt-2 bg-slate-950/60 border border-slate-900 rounded-md p-4 text-xs text-slate-200 whitespace-pre-wrap">
                  {plan.architecture}
                </pre>
              </div>
              <div className="mt-4">
                <p className="text-xs uppercase tracking-wide text-slate-400">Security Considerations</p>
                <List items={plan.security} />
              </div>
              <div className="mt-4">
                <p className="text-xs uppercase tracking-wide text-slate-400">Scalability Suggestions</p>
                <List items={plan.scalability} />
              </div>
            </div>
          </Section>

          <Section title="9. Monetization Strategy" anchor="monetization">
            <div className="grid gap-4 sm:grid-cols-3">
              {plan.monetization.map((stream) => (
                <div key={stream.model} className="bg-slate-900/60 border border-slate-800 rounded-lg p-4">
                  <p className="text-brand-200 font-semibold">{stream.model}</p>
                  <p className="text-sm text-slate-300 mt-2">{stream.description}</p>
                  <p className="text-xs text-slate-400 mt-3">Pricing Insight</p>
                  <p className="text-sm text-slate-200">{stream.pricingIdea}</p>
                </div>
              ))}
            </div>
          </Section>

          <Section title="10. MVP Scope" anchor="mvp">
            <div className="grid gap-4 sm:grid-cols-2">
              {plan.mvp.map((scope) => (
                <div key={scope.focus} className="bg-slate-900/60 border border-slate-800 rounded-lg p-4">
                  <p className="text-brand-200 font-semibold">{scope.focus}</p>
                  <List items={scope.items} />
                </div>
              ))}
            </div>
            <p className="mt-4 text-sm text-slate-200">Timeline: {plan.mvpTimeline}</p>
          </Section>

          <Section title="11. Future Enhancements / Roadmap" anchor="roadmap">
            <div className="grid gap-4">
              {plan.roadmap.map((item) => (
                <div key={item.name} className="bg-slate-900/60 border border-slate-800 rounded-lg p-4">
                  <p className="text-brand-200 font-semibold">{item.name}</p>
                  <p className="text-sm text-slate-300 mt-2">{item.outcome}</p>
                </div>
              ))}
            </div>
          </Section>

          <Section title="12. SEO, Analytics & Growth Recommendations" anchor="seo">
            <div className="grid gap-4 sm:grid-cols-3">
              {plan.seo.map((item) => (
                <div key={item.area} className="bg-slate-900/60 border border-slate-800 rounded-lg p-4">
                  <p className="text-brand-200 font-semibold">{item.area}</p>
                  <List items={item.tactics} />
                </div>
              ))}
            </div>
          </Section>
        </div>
      </div>
    </div>
  );
};
