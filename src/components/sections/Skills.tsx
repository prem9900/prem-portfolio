"use client";

import { FadeIn } from "@/components/animations/FadeIn";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { skillCategories } from "@/data/skills";
import { Badge } from "@/components/ui/Badge";
import { cn } from "@/lib/utils";

const levelColor = {
  Expert: "text-neutral-900 dark:text-neutral-100 font-medium",
  Proficient: "text-neutral-700 dark:text-neutral-300",
  Familiar: "text-neutral-500 dark:text-neutral-500",
};

export function Skills() {
  return (
    <section id="skills" className="py-24 border-t border-neutral-100 dark:border-neutral-900">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading
          label="Skills"
          title="Technical Expertise"
          description="Technologies and tools I use to build products"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, i) => (
            <FadeIn key={category.category} delay={i * 0.08}>
              <div className="p-5 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900/30 h-full">
                <h3 className="text-sm font-semibold text-neutral-900 dark:text-neutral-100 mb-4 pb-3 border-b border-neutral-100 dark:border-neutral-800">
                  {category.category}
                </h3>
                <ul className="space-y-2.5">
                  {category.skills.map((skill) => (
                    <li key={skill.name} className="flex items-center justify-between">
                      <span
                        className={cn(
                          "text-sm",
                          levelColor[skill.level]
                        )}
                      >
                        {skill.name}
                      </span>
                      <Badge
                        variant={
                          skill.level === "Expert"
                            ? "default"
                            : skill.level === "Proficient"
                            ? "outline"
                            : "outline"
                        }
                        className={cn(
                          skill.level === "Familiar" && "opacity-50"
                        )}
                      >
                        {skill.level}
                      </Badge>
                    </li>
                  ))}
                </ul>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
