"use client";

export function BeforeAfter() {
  return (
    <div className="grid md:grid-cols-2 gap-6">
      {/* "Typical Repair" placeholder */}
      <div className="relative group">
        <div className="aspect-[4/3] bg-white/5 border border-white/10 flex items-center justify-center overflow-hidden">
          <div className="text-center px-8">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full border-2 border-[var(--color-muted)] flex items-center justify-center">
              <svg
                className="w-8 h-8 text-[var(--color-muted)]"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.5}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </div>
            <p className="text-[var(--color-muted)] text-xs uppercase tracking-widest mb-2">
              Typical Repair
            </p>
            <p className="text-white/30 text-xs">
              Thick rubber patches. Wrong color. Visible edges.
            </p>
          </div>
        </div>
        <p className="text-[var(--color-muted)] text-xs mt-3 uppercase tracking-widest">
          Before — Generic cobbler
        </p>
      </div>

      {/* "Red Century" placeholder */}
      <div className="relative group">
        <div className="aspect-[4/3] bg-gradient-to-br from-[var(--color-red)]/10 to-transparent border border-[var(--color-red)]/20 flex items-center justify-center overflow-hidden">
          <div className="text-center px-8">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full border-2 border-[var(--color-red)] flex items-center justify-center">
              <svg
                className="w-8 h-8 text-[var(--color-red)]"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.5}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>
            <p className="text-[var(--color-red)] text-xs uppercase tracking-widest mb-2">
              Red Century
            </p>
            <p className="text-white/50 text-xs">
              Precision color match. Invisible finish. Original profile.
            </p>
          </div>
        </div>
        <p className="text-white text-xs mt-3 uppercase tracking-widest">
          After — Red Century restoration
        </p>
      </div>
    </div>
  );
}

