import { MapPin } from "lucide-react";
import { profile } from "./content";
import { HeroVisual } from "./HeroVisual";

export function Hero() {
  return (
    <section id="home" className="relative isolate overflow-hidden bg-primary pt-28 text-cream md:pt-32">
      <div className="grid-lines animate-grid absolute inset-0 -z-10" aria-hidden />
      <div className="absolute -right-40 top-20 -z-10 size-[520px] rounded-full border border-cream/10 animate-spin-slow" aria-hidden>
        <span className="absolute left-1/2 top-0 size-2 -translate-x-1/2 bg-yellow" />
      </div>

      <div className="mx-auto grid max-w-7xl gap-12 px-5 pb-20 md:px-10 lg:grid-cols-[1.35fr_1fr] lg:pb-28">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-3">
            {profile.available && (
              <span className="label-mono inline-flex items-center gap-2 border border-yellow/50 px-3 py-1.5 text-yellow">
                <span className="size-1.5 rounded-full bg-yellow" /> Available for work
              </span>
            )}
            <span className="label-mono inline-flex items-center gap-1.5 text-cream/60"><MapPin className="size-3.5" />{profile.location}</span>
          </div>

          <p className="label-mono mt-10 text-yellow">&gt; Hello, world! I'm<span className="animate-blink">_</span></p>
          <h1 className="mt-4 font-display text-[clamp(3.2rem,11vw,9rem)] font-bold uppercase leading-[0.85] tracking-[-0.04em]">
            {profile.firstName}<br /><span className="text-yellow">{profile.lastName}.</span>
          </h1>
          <div className="mt-6 flex items-center gap-4">
            <span className="h-px w-14 bg-cream/40" />
            <p className="font-display text-lg font-medium uppercase tracking-[0.3em] text-cream/90 md:text-xl">{profile.title}</p>
          </div>
          <p className="mt-8 max-w-xl text-lg leading-relaxed text-cream/90 md:text-xl">
            I build thoughtful digital experiences by combining creativity, technology, and clean development.
          </p>
          <p className="mt-4 max-w-lg text-cream/65">
            Passionate about creating modern websites, solving problems, and transforming ideas into meaningful digital products.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <a href="#projects" className="label-mono group inline-flex items-center justify-center gap-3 bg-yellow px-7 py-4 font-medium text-ink transition-transform hover:-translate-y-0.5">
              Explore my work <span className="transition-transform group-hover:translate-x-1">→</span>
            </a>
            <a href="#contact" className="label-mono inline-flex items-center justify-center border border-cream/40 px-7 py-4 text-cream transition-colors hover:border-yellow hover:text-yellow">
              Let's connect
            </a>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-sm lg:mt-8">
          <HeroVisual />
        </div>
      </div>

      <div className="border-t border-cream/10">
        <div className="mx-auto flex max-w-7xl flex-wrap justify-between gap-4 px-5 py-4 label-mono text-cream/45 md:px-10">
          <span>// portfolio_v1.0</span><span className="hidden sm:inline">Scroll to explore ↓</span><span>Web · Frontend · Software</span>
        </div>
      </div>
    </section>
  );
}
