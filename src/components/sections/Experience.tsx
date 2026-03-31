"use client";

import { FadeIn } from "@/components/animations/FadeIn";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { experiences } from "@/data/experience";
import { Badge } from "@/components/ui/Badge";

export function Experience() {
  return (
    <section id="experience" className="py-24 border-t border-neutral-100 dark:border-neutral-900">
      <div className="max-w-5xl mx-auto px-6">
        <SectionHeading
          label="Experience"
          title="Where I've Worked"
          description="A timeline of projects and roles I've taken on"
        />

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-0 top-0 bottom-0 w-px bg-neutral-200 dark:bg-neutral-800 ml-[7px] hidden md:block" />

          <div className="space-y-10">
            {experiences.map((exp, i) => (
              <FadeIn key={`${exp.company}-${i}`} delay={i * 0.1}>
                <div className="md:pl-8 relative">
                  {/* Dot */}
                  <div className="hidden md:block absolute left-0 top-1.5 w-3.5 h-3.5 rounded-full border-2 border-blue-500 bg-white dark:bg-neutral-950" />

                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1 mb-3">
                    <div>
                      <h3 className="font-semibold text-neutral-900 dark:text-neutral-100">
                        {exp.role}
                      </h3>
                      <p className="text-sm text-neutral-600 dark:text-neutral-400">
                        {exp.company} · {exp.location}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      <Badge variant="outline">{exp.type}</Badge>
                      <span className="text-xs text-neutral-400 dark:text-neutral-600 whitespace-nowrap">
                        {exp.duration}
                      </span>
                    </div>
                  </div>

                  <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed mb-4">
                    {exp.description}
                  </p>

                  <ul className="space-y-1.5 mb-4">
                    {exp.achievements.map((a, j) => (
                      <li
                        key={j}
                        className="flex items-start gap-2 text-sm text-neutral-600 dark:text-neutral-400"
                      >
                        <span className="text-blue-500 dark:text-blue-400 mt-0.5 flex-shrink-0">
                          ↳
                        </span>
                        {a}
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-1.5">
                    {exp.tech.map((t) => (
                      <span
                        key={t}
                        className="px-2 py-0.5 text-xs font-mono rounded bg-neutral-100 dark:bg-neutral-900 text-neutral-600 dark:text-neutral-400 border border-neutral-200 dark:border-neutral-800"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
