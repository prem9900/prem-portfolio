import { cn } from "@/lib/utils";

type BadgeProps = {
  children: React.ReactNode;
  variant?: "default" | "outline" | "success" | "warning";
  className?: string;
};

export function Badge({ children, variant = "default", className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md px-2 py-0.5 text-xs font-medium tracking-wide",
        variant === "default" &&
          "bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300",
        variant === "outline" &&
          "border border-neutral-200 dark:border-neutral-700 text-neutral-600 dark:text-neutral-400",
        variant === "success" &&
          "bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800",
        variant === "warning" &&
          "bg-amber-50 dark:bg-amber-950 text-amber-700 dark:text-amber-400 border border-amber-200 dark:border-amber-800",
        className
      )}
    >
      {children}
    </span>
  );
}
