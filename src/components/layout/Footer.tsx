import Link from "next/link";
import { Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/SocialIcons";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-950">
      <div className="max-w-5xl mx-auto px-6 py-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <Link
              href="/"
              className="font-mono text-sm font-semibold text-neutral-900 dark:text-neutral-100"
            >
              prem<span className="text-blue-600 dark:text-blue-400">.dev</span>
            </Link>
            <p className="mt-1 text-xs text-neutral-500 dark:text-neutral-500">
              Full-Stack Developer · Building products that matter
            </p>
          </div>

          <div className="flex items-center gap-4">
            <Link
              href="https://github.com/prem9900"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100 transition-colors"
              aria-label="GitHub"
            >
              <GithubIcon size={18} />
            </Link>
            <Link
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100 transition-colors"
              aria-label="LinkedIn"
            >
              <LinkedinIcon size={18} />
            </Link>
            <Link
              href="mailto:hello@prem.dev"
              className="p-2 text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100 transition-colors"
              aria-label="Email"
            >
              <Mail size={18} />
            </Link>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-neutral-100 dark:border-neutral-900 flex flex-col md:flex-row items-center justify-between gap-2">
          <p className="text-xs text-neutral-400 dark:text-neutral-600">
            © {year} prem. All rights reserved.
          </p>
          <p className="text-xs text-neutral-400 dark:text-neutral-600">
            Built with Next.js · TypeScript · Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
}
