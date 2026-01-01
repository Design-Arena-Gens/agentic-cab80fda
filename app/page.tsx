"use client";

import { FormEvent, useState, useTransition } from "react";
import { PlanViewer } from "@/components/PlanViewer";
import { AppPlan } from "@/types/plan";

const demoSubjects = [
  "AI Wellness Coach",
  "Construction Project Bidding Platform",
  "Sustainable Fashion Marketplace",
  "Smart Campus Operations Suite",
  "Creator Subscription Analytics"
];

export default function HomePage() {
  const [subject, setSubject] = useState("Adobe Stock Metadata SEO Tool");
  const [plan, setPlan] = useState<AppPlan | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);

    startTransition(async () => {
      try {
        const response = await fetch("/api/generate", {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({ subject })
        });

        if (!response.ok) {
          const payload = await response.json();
          throw new Error(payload.error ?? "Failed to generate plan");
        }

        const payload = (await response.json()) as AppPlan;
        setPlan(payload);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Unexpected error");
      }
    });
  };

  const handleDemo = (value: string) => {
    setSubject(value);
  };

  return (
    <main className="relative px-4 pb-24 sm:px-10">
      <div className="fixed inset-0 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 -z-10" />
      <div className="mx-auto max-w-6xl">
        <header className="pt-16 text-center sm:text-left">
          <p className="inline-flex items-center gap-2 rounded-full border border-brand-500/40 bg-brand-500/10 px-4 py-1 text-xs uppercase tracking-widest text-brand-200">
            PlanFoundry
          </p>
          <h1 className="mt-6 font-display text-4xl sm:text-5xl text-white">
            Generate complete web app build plans in minutes.
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-slate-300">
            Input any product concept and receive a production-ready execution plan spanning UX, architecture, tech stack, monetization, and growth strategy. Designed for founders, PMs, and studios shipping fast.
          </p>
        </header>

        <section className="mt-10">
          <form
            className="bg-slate-900/70 border border-slate-800 rounded-2xl p-6 shadow-2xl backdrop-blur"
            onSubmit={handleSubmit}
          >
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end">
              <div className="flex-1">
                <label htmlFor="subject" className="block text-sm font-semibold text-slate-200">
                  Product Subject or Idea
                </label>
                <input
                  id="subject"
                  name="subject"
                  placeholder="e.g. Virtual reality fitness coaching platform"
                  className="mt-2 w-full rounded-xl border border-slate-700 bg-slate-950/60 px-4 py-3 text-base text-white shadow-inner focus:outline-none focus:ring-2 focus:ring-brand-500"
                  value={subject}
                  onChange={(event) => setSubject(event.target.value)}
                  required
                  minLength={3}
                />
              </div>
              <button
                type="submit"
                className="whitespace-nowrap rounded-xl bg-brand-500 px-6 py-3 text-base font-semibold text-white shadow-lg hover:bg-brand-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-300"
                disabled={isPending}
              >
                {isPending ? "Generating…" : "Generate Plan"}
              </button>
            </div>
            {error && <p className="mt-4 text-sm text-rose-400">{error}</p>}
            <div className="mt-6">
              <p className="text-xs uppercase tracking-widest text-slate-500">Try a demo idea</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {demoSubjects.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => handleDemo(item)}
                    className="rounded-full border border-slate-700 bg-slate-950/60 px-3 py-1 text-sm text-slate-200 hover:border-brand-500 hover:text-brand-200"
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>
          </form>
        </section>

        {plan && <PlanViewer plan={plan} />}
      </div>
    </main>
  );
}
