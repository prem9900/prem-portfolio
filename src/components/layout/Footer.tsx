import Link from "next/link";
import { Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/SocialIcons";

const explore = [
  { label: "Projects", href: "/projects" },
  { label: "Architecture", href: "/architecture" },
  { label: "Contact", href: "/contact" },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-neutral-200/90 bg-white/80 dark:border-neutral-800/90 dark:bg-neutral-950/80">
      <div className="mx-auto max-w-6xl px-6 py-14">
        <div className="grid gap-10 md:grid-cols-[1.2fr_1fr_1fr] md:gap-8">
          <div>
            <Link
              href="/"
              className="text-[15px] font-semibold tracking-tight text-neutral-900 dark:text-neutral-100"
            >
              Prem<span className="text-neutral-400 dark:text-neutral-500">.dev</span>
            </Link>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
              Full-stack engineer focused on production systems, healthcare platforms, and
              analytics products — clear architecture, measurable outcomes.
            </p>
            <div className="mt-5 flex items-center gap-3">
              <Link
                href="https://github.com/prem9900"
                target="_blank"
                rel="noopener noreferrer"
                className="text-neutral-500 transition-colors hover:text-neutral-900 dark:text-neutral-500 dark:hover:text-neutral-100"
                aria-label="GitHub"
              >
                <GithubIcon size={18} />
              </Link>
              <Link
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-neutral-500 transition-colors hover:text-neutral-900 dark:text-neutral-500 dark:hover:text-neutral-100"
                aria-label="LinkedIn"
              >
                <LinkedinIcon size={18} />
              </Link>
              <Link
                href="mailto:hello@prem.dev"
                className="text-neutral-500 transition-colors hover:text-neutral-900 dark:text-neutral-500 dark:hover:text-neutral-100"
                aria-label="Email"
              >
                <Mail size={18} />
              </Link>
            </div>
          </div>

          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-neutral-500 dark:text-neutral-600">
              Explore
            </p>
            <ul className="mt-4 space-y-2.5">
              {explore.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm font-medium text-neutral-700 transition-colors hover:text-neutral-950 dark:text-neutral-300 dark:hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-neutral-500 dark:text-neutral-600">
              Hiring?
            </p>
            <p className="mt-4 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
              I&apos;m open to full-time roles and serious contract work. Share a brief and
              timeline — I typically reply within one business day.
            </p>
            <Link
              href="/contact"
              className="mt-4 inline-block text-sm font-semibold text-neutral-950 underline-offset-4 hover:underline dark:text-neutral-100"
            >
              Get in touch →
            </Link>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-neutral-200/80 pt-8 text-xs text-neutral-500 dark:border-neutral-800/80 dark:text-neutral-600 md:flex-row md:items-center">
          <p>© {year} Prem. All rights reserved.</p>
          <p className="font-mono text-[11px] text-neutral-400 dark:text-neutral-600">
            Next.js · TypeScript · Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
}
