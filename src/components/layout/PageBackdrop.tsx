/**
 * Subtle grid + soft light — polished product surface, not a flat brochure.
 */
export function PageBackdrop() {
  return (
    <div
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      aria-hidden
    >
      <div className="absolute inset-0 bg-[#fafafa] dark:bg-[#030303]" />
      <div
        className="absolute inset-0 opacity-[0.5] [background-size:56px_56px] [background-image:linear-gradient(to_right,rgb(0_0_0/0.055)_1px,transparent_1px),linear-gradient(to_bottom,rgb(0_0_0/0.055)_1px,transparent_1px)] dark:opacity-[0.35] dark:[background-image:linear-gradient(to_right,rgb(255_255_255/0.045)_1px,transparent_1px),linear-gradient(to_bottom,rgb(255_255_255/0.045)_1px,transparent_1px)]"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#fafafa] dark:to-[#030303]" />
      <div
        className="absolute -top-40 left-1/2 h-[min(420px,50vh)] w-[min(90vw,720px)] -translate-x-1/2 rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(ellipse at center, rgb(59 130 246 / 0.09), transparent 68%)",
        }}
      />
    </div>
  );
}
