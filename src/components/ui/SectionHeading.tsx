"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  label?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
};

export function SectionHeading({
  label,
  title,
  description,
  align = "left",
  className,
}: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.45, ease: [0.21, 0.47, 0.32, 0.98] }}
      className={cn("mb-12 md:mb-14", align === "center" && "text-center", className)}
    >
      {label && (
        <div
          className={cn(
            "mb-4 flex items-center gap-3",
            align === "center" && "justify-center"
          )}
        >
          {align === "center" && (
            <span className="h-px w-8 bg-neutral-300 dark:bg-neutral-700" aria-hidden />
          )}
          {align === "left" && (
            <span className="h-px w-12 bg-neutral-300 dark:bg-neutral-700" aria-hidden />
          )}
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-neutral-500 dark:text-neutral-500">
            {label}
          </p>
          {align === "center" && (
            <span className="h-px w-8 bg-neutral-300 dark:bg-neutral-700" aria-hidden />
          )}
        </div>
      )}
      <h2 className="text-3xl font-semibold tracking-tight text-neutral-950 dark:text-neutral-50 md:text-[2rem] md:leading-tight">
        {title}
      </h2>
      {description && (
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-neutral-600 dark:text-neutral-400 md:text-[17px]">
          {description}
        </p>
      )}
    </motion.div>
  );
}
