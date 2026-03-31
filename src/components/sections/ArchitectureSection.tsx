"use client";

import Link from "next/link";
import { ArrowRight, Layers } from "lucide-react";
import { FadeIn } from "@/components/animations/FadeIn";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";

const principles = [
  {
    title: "Separation of Concerns",
    description:
      "Clean boundaries between layers — UI, business logic, data access. Each layer owns its responsibility.",
  },
  {
    title: "API-First Design",
    description:
      "Design the API contract before building the implementation. Clear interfaces enable parallel development.",
  },
  {
    title: "Data Modeling",
    description:
      "Choose storage solutions based on data shape and query patterns — relational for structured, document for flexible schemas.",
  },
  {
    title: "Observability",
    description:
      "Log what matters. Instrument critical paths. Make failures visible before users notice them.",
  },
];

export function ArchitectureSection() {
  return (
    <section id="architecture" className="py-24 border-t border-neutral-100 dark:border-neutral-900">
      <div className="max-w-5xl mx-auto px-6">
        <div className="flex items-end justify-between mb-12">
          <SectionHeading
            label="Architecture"
            title="How I Design Systems"
            description="The principles and patterns that guide how I build"
            className="mb-0"
          />
          <Button href="/architecture" variant="ghost" size="sm" className="hidden md:flex flex-shrink-0">
            Deep dive <ArrowRight size={14} />
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {principles.map((principle, i) => (
            <FadeIn key={principle.title} delay={i * 0.08}>
              <div className="p-5 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900/30">
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-neutral-100 dark:bg-neutral-800 mt-0.5">
                    <Layers size={14} className="text-neutral-700 dark:text-neutral-300" />
                  </div>
                  <div>
                    <h3 className="font-medium text-neutral-900 dark:text-neutral-100 mb-1">
                      {principle.title}
                    </h3>
                    <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                      {principle.description}
                    </p>
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>

        <FadeIn delay={0.3} className="mt-6 md:hidden">
          <Button href="/architecture" variant="outline" className="w-full">
            View architecture details <ArrowRight size={14} />
          </Button>
        </FadeIn>
      </div>
    </section>
  );
}
