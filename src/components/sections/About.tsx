"use client";

import { FadeIn } from "@/components/animations/FadeIn";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function About() {
  return (
    <section id="about" className="py-24 border-t border-neutral-100 dark:border-neutral-900">
      <div className="max-w-5xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
          <div>
            <SectionHeading
              label="About"
              title="Building things that solve real problems"
            />
            <FadeIn delay={0.1}>
              <div className="space-y-4 text-neutral-600 dark:text-neutral-400 leading-relaxed">
                <p>
                  I&apos;m a Full-Stack Developer with a focus on building web applications in
                  the healthcare and product analytics space. I care about writing clean,
                  maintainable code and designing systems that can scale.
                </p>
                <p>
                  My primary stack is Next.js, TypeScript, Node.js, and PostgreSQL —
                  but I adapt tools to the problem, not the other way around. I&apos;ve
                  shipped products used by hospitals, patient networks, and product teams.
                </p>
                <p>
                  Outside of code, I think deeply about system design, API architecture,
                  and the gap between what a product does and what users actually need.
                </p>
              </div>
            </FadeIn>
          </div>

          <FadeIn delay={0.2} className="grid grid-cols-2 gap-4">
            {[
              { number: "3+", label: "Years building" },
              { number: "500+", label: "Donors connected" },
              { number: "3", label: "Products shipped" },
              { number: "200+", label: "Patients managed" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="p-5 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900/50"
              >
                <p className="text-3xl font-bold text-neutral-900 dark:text-neutral-100 tracking-tight">
                  {stat.number}
                </p>
                <p className="mt-1 text-sm text-neutral-500 dark:text-neutral-500">
                  {stat.label}
                </p>
              </div>
            ))}
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
