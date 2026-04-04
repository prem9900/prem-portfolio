"use client";

import Link from "next/link";
import { Mail, ArrowRight } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/SocialIcons";
import { FadeIn } from "@/components/animations/FadeIn";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";

export function ContactSection() {
  return (
    <section id="contact" className="py-24 border-t border-neutral-100 dark:border-neutral-900">
      <div className="max-w-6xl mx-auto px-6">
        <div className="max-w-2xl">
          <SectionHeading
            label="Contact"
            title="Let&apos;s work together"
            description="Open to full-time roles and contract engagements. Share your scope and timeline — I respond within one business day."
          />

          <FadeIn delay={0.1} className="flex flex-wrap gap-3">
            <Button href="mailto:hello@prem.dev" size="lg">
              <Mail size={16} />
              Send an email
            </Button>
            <Button href="/contact" variant="outline" size="lg" className="rounded-md border-neutral-300 bg-white/60 dark:border-neutral-700 dark:bg-neutral-950/40">
              Contact form
              <ArrowRight size={15} />
            </Button>
          </FadeIn>

          <FadeIn delay={0.2} className="mt-8 flex items-center gap-6">
            <Link
              href="https://github.com/prem9900"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm text-neutral-500 dark:text-neutral-500 hover:text-neutral-900 dark:hover:text-neutral-100 transition-colors"
            >
              <GithubIcon size={16} />
              GitHub
            </Link>
            <Link
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm text-neutral-500 dark:text-neutral-500 hover:text-neutral-900 dark:hover:text-neutral-100 transition-colors"
            >
              <LinkedinIcon size={16} />
              LinkedIn
            </Link>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
