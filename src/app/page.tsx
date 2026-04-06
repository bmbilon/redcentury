import { WaitlistForm } from "@/components/WaitlistForm";
import { BeforeAfter } from "@/components/BeforeAfter";

export default function Home() {
  return (
    <main>
      {/* ── Hero ── */}
      <section className="relative min-h-screen flex flex-col items-center justify-center px-6 text-center">
        <div className="absolute inset-0 bg-gradient-to-b from-black via-[#0d0000] to-black" />

        <div className="relative z-10 max-w-3xl mx-auto">
          <p className="text-[var(--color-red)] uppercase tracking-[0.3em] text-sm mb-6 font-medium">
            Red Century
          </p>
          <h1 className="font-serif text-5xl md:text-7xl font-light leading-tight mb-6">
            The Original Red Sole,
            <br />
            <span className="text-[var(--color-red)]">Restored.</span>
          </h1>
          <p className="text-[var(--color-muted)] text-lg md:text-xl max-w-xl mx-auto mb-12 leading-relaxed">
            Precision restoration for luxury red soles.
            <br className="hidden md:block" />
            Founding spots opening soon.
          </p>
          <WaitlistForm location="hero" />
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10">
          <div className="w-px h-16 bg-gradient-to-b from-transparent to-[var(--color-red)] opacity-50" />
        </div>
      </section>

      {/* ── Concept ── */}
      <section className="py-24 md:py-32 px-6">
        <div className="max-w-4xl mx-auto">
          <p className="text-[var(--color-red)] uppercase tracking-[0.3em] text-xs mb-4">
            The Craft
          </p>
          <h2 className="font-serif text-3xl md:text-4xl font-light mb-16">
            Not repair. Restoration.
          </h2>
          <div className="grid md:grid-cols-3 gap-12 md:gap-16">
            <div>
              <div className="w-8 h-px bg-[var(--color-red)] mb-6" />
              <h3 className="text-sm uppercase tracking-widest mb-3 font-medium">
                Precision Color Match
              </h3>
              <p className="text-[var(--color-muted)] text-sm leading-relaxed">
                Custom-mixed coating matched to the original red.
                No generic paint. No visible brushwork.
              </p>
            </div>
            <div>
              <div className="w-8 h-px bg-[var(--color-red)] mb-6" />
              <h3 className="text-sm uppercase tracking-widest mb-3 font-medium">
                Protective Finish
              </h3>
              <p className="text-[var(--color-muted)] text-sm leading-relaxed">
                A thin, durable clear coat that guards the restored sole
                without altering the look or feel of the original shoe.
              </p>
            </div>
            <div>
              <div className="w-8 h-px bg-[var(--color-red)] mb-6" />
              <h3 className="text-sm uppercase tracking-widest mb-3 font-medium">
                Original Geometry
              </h3>
              <p className="text-[var(--color-muted)] text-sm leading-relaxed">
                No thick rubber patches. No added bulk. The sole profile
                stays true to how it was designed.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Visual Proof ── */}
      <section className="py-24 md:py-32 px-6 bg-[var(--color-charcoal)]">
        <div className="max-w-4xl mx-auto">
          <p className="text-[var(--color-red)] uppercase tracking-[0.3em] text-xs mb-4">
            The Difference
          </p>
          <h2 className="font-serif text-3xl md:text-4xl font-light mb-6">
            See what restoration should look like.
          </h2>
          <p className="text-[var(--color-muted)] text-sm mb-12 max-w-lg">
            Most &ldquo;repairs&rdquo; add bulk, use wrong colors, and
            destroy the silhouette. Red Century preserves the original shoe.
          </p>
          <BeforeAfter />
        </div>
      </section>

      {/* ── How It Works ── */}
      <section className="py-24 md:py-32 px-6">
        <div className="max-w-4xl mx-auto">
          <p className="text-[var(--color-red)] uppercase tracking-[0.3em] text-xs mb-4">
            Process
          </p>
          <h2 className="font-serif text-3xl md:text-4xl font-light mb-16">
            Three steps. That&rsquo;s it.
          </h2>
          <div className="grid md:grid-cols-3 gap-12 md:gap-16">
            <div className="relative">
              <span className="font-serif text-6xl text-[var(--color-red)] opacity-20 absolute -top-6 -left-2">
                1
              </span>
              <div className="pt-8">
                <h3 className="text-sm uppercase tracking-widest mb-3 font-medium">
                  Ship or Drop Off
                </h3>
                <p className="text-[var(--color-muted)] text-sm leading-relaxed">
                  Send us your shoes with our prepaid shipping kit, or
                  drop them off in person.
                </p>
              </div>
            </div>
            <div className="relative">
              <span className="font-serif text-6xl text-[var(--color-red)] opacity-20 absolute -top-6 -left-2">
                2
              </span>
              <div className="pt-8">
                <h3 className="text-sm uppercase tracking-widest mb-3 font-medium">
                  Precision Restoration
                </h3>
                <p className="text-[var(--color-muted)] text-sm leading-relaxed">
                  We strip, prep, color-match, and apply the restoration
                  coating with a protective finish.
                </p>
              </div>
            </div>
            <div className="relative">
              <span className="font-serif text-6xl text-[var(--color-red)] opacity-20 absolute -top-6 -left-2">
                3
              </span>
              <div className="pt-8">
                <h3 className="text-sm uppercase tracking-widest mb-3 font-medium">
                  Returned to You
                </h3>
                <p className="text-[var(--color-muted)] text-sm leading-relaxed">
                  Your shoes come back looking the way they were meant to.
                  Protected and pristine.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Early Access CTA ── */}
      <section className="py-24 md:py-32 px-6 bg-[var(--color-charcoal)]">
        <div className="max-w-2xl mx-auto text-center">
          <p className="text-[var(--color-red)] uppercase tracking-[0.3em] text-xs mb-4">
            Early Access
          </p>
          <h2 className="font-serif text-3xl md:text-4xl font-light mb-6">
            Be first in line.
          </h2>
          <p className="text-[var(--color-muted)] text-sm mb-12 max-w-md mx-auto leading-relaxed">
            Founding clients get priority booking and exclusive pricing when
            we launch. Join the waitlist — no commitment, just early access.
          </p>
          <WaitlistForm location="cta" />
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="py-12 px-6 border-t border-white/5">
        <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-center md:text-left">
            <p className="text-sm font-medium tracking-widest uppercase">
              Red Century
            </p>
            <p className="text-[var(--color-muted)] text-xs mt-1">
              Luxury sole restoration
            </p>
          </div>
          <div className="text-center md:text-right">
            <a
              href="mailto:perfect@redcentury.co"
              className="text-[var(--color-muted)] text-xs hover:text-[var(--color-red)] transition-colors"
            >
              perfect@redcentury.co
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}

