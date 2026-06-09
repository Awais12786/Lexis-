import ScrollReveal from "./ScrollReveal";

export default function Services() {
  return (
    <section id="services" className="py-16 md:py-32 bg-surface">
      <div className="max-w-screen-2xl mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-20 items-center">
        <ScrollReveal direction="left" distance={40}>
          <div className="relative">
            <img
              alt="Lexis Johnson - Core Services"
              className="w-full h-auto object-cover rounded-2xl shadow-xl aspect-[4/5]"
              src="/lexis-portrait.png"
            />
          </div>
        </ScrollReveal>
        <div>
          <ScrollReveal>
            <h2 className="text-5xl md:text-8xl font-oswald text-primary mb-12 md:mb-16 tracking-tighter uppercase text-center lg:text-left">
              CORE SERVICES
            </h2>
          </ScrollReveal>
          <div className="space-y-0">
            <ScrollReveal delay={0.1}>
              <a
                href="#contact"
                className="block w-full group py-6 md:py-12 border-t border-primary/10 flex justify-between items-center cursor-pointer"
              >
                <div className="pr-4 md:pr-8">
                  <h4 className="text-2xl md:text-3xl font-oswald text-primary group-hover:text-secondary transition-colors uppercase leading-tight">
                    The Timing Aggregator™
                  </h4>
                  <p className="text-on-surface-variant mt-2 text-sm md:text-base">
                    Cycle Intelligence for Founders & Investors. Converts complex cycle signals into structured timing intelligence that acts as a financial analysis dashboard for major business moves.
                  </p>
                </div>
                <span className="material-symbols-outlined text-secondary text-3xl md:text-4xl rotate-45 transition-transform duration-300 group-hover:translate-x-1 group-hover:translate-y-1 shrink-0">
                  arrow_forward
                </span>
              </a>
            </ScrollReveal>
            <ScrollReveal delay={0.2}>
              <a
                href="#contact"
                className="block w-full group py-6 md:py-12 border-t border-primary/10 flex justify-between items-center cursor-pointer"
              >
                <div className="pr-4 md:pr-8">
                  <h4 className="text-2xl md:text-3xl font-oswald text-primary group-hover:text-secondary transition-colors uppercase leading-tight">
                    Holistica Institute (HI-HA.org)
                  </h4>
                  <p className="text-on-surface-variant mt-2 text-sm md:text-base">
                    Soul Purpose Data Mapping. Multi-dimensional certifications, executive energy protocols, and alignment frameworks to remove limiting patterns for elite coaches and leaders.
                  </p>
                </div>
                <span className="material-symbols-outlined text-secondary text-3xl md:text-4xl rotate-45 transition-transform duration-300 group-hover:translate-x-1 group-hover:translate-y-1 shrink-0">
                  arrow_forward
                </span>
              </a>
            </ScrollReveal>
            <ScrollReveal delay={0.3}>
              <a
                href="#contact"
                className="block w-full group py-6 md:py-12 border-t border-primary/10 flex justify-between items-center cursor-pointer"
              >
                <div className="pr-4 md:pr-8">
                  <h4 className="text-2xl md:text-3xl font-oswald text-primary group-hover:text-secondary transition-colors uppercase leading-tight">
                    Pretty Published Powerful
                  </h4>
                  <p className="text-on-surface-variant mt-2 text-sm md:text-base">
                    Knowledge-to-Book Authority. Strategic framework designed to turn expert knowledge into an Amazon Best-Seller with a built-in monetization platform.
                  </p>
                </div>
                <span className="material-symbols-outlined text-secondary text-3xl md:text-4xl rotate-45 transition-transform duration-300 group-hover:translate-x-1 group-hover:translate-y-1 shrink-0">
                  arrow_forward
                </span>
              </a>
            </ScrollReveal>
            <ScrollReveal delay={0.4}>
              <a
                href="#contact"
                className="block w-full group py-6 md:py-12 border-t border-b border-primary/10 flex justify-between items-center cursor-pointer"
              >
                <div className="pr-4 md:pr-8">
                  <h4 className="text-2xl md:text-3xl font-oswald text-primary group-hover:text-secondary transition-colors uppercase leading-tight">
                    Multiple Streams of Income
                  </h4>
                  <p className="text-on-surface-variant mt-2 text-sm md:text-base">
                    Wellness Practice Automation. Helping alternative health practitioners, naturopaths, and therapists scale their clinics into multiple passive revenue streams.
                  </p>
                </div>
                <span className="material-symbols-outlined text-secondary text-3xl md:text-4xl rotate-45 transition-transform duration-300 group-hover:translate-x-1 group-hover:translate-y-1 shrink-0">
                  arrow_forward
                </span>
              </a>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
