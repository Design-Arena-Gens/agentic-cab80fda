import { PropsWithChildren } from "react";
import clsx from "classnames";

interface SectionProps {
  title: string;
  anchor?: string;
  accent?: "primary" | "secondary";
}

export const Section = ({ title, anchor, accent = "primary", children }: PropsWithChildren<SectionProps>) => {
  return (
    <section id={anchor} className="scroll-mt-24">
      <div
        className={clsx("border-l-4 pl-4 pb-6 mb-8", {
          "border-brand-500": accent === "primary",
          "border-slate-500": accent === "secondary"
        })}
      >
        <h2 className="font-display text-2xl text-white mb-3">{title}</h2>
        <div className="space-y-3 text-slate-200 leading-relaxed">{children}</div>
      </div>
    </section>
  );
};
