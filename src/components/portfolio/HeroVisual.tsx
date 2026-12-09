import { Braces, Code2, Cpu } from "lucide-react";

export function HeroVisual() {
  return (
    <div
      className="hero-visual relative mx-auto aspect-[4/5] w-full max-w-sm select-none"
      role="img"
      aria-label="Abstract three-dimensional developer workspace with floating code, geometric shapes and interface details"
    >
      <div className="hero-visual-grid absolute inset-[8%_2%_10%] -z-10" aria-hidden />

      <svg className="absolute -inset-x-[8%] top-[7%] h-[72%] w-[116%] overflow-visible" viewBox="0 0 440 360" fill="none" aria-hidden>
        <ellipse className="hero-orbit-dash" cx="220" cy="180" rx="196" ry="112" transform="rotate(-18 220 180)" stroke="var(--cream)" strokeOpacity=".22" strokeWidth="1" strokeDasharray="5 9" />
        <ellipse cx="220" cy="180" rx="154" ry="166" transform="rotate(38 220 180)" stroke="var(--cream)" strokeOpacity=".12" />
        <path d="M40 260 104 223 151 246 211 209" stroke="var(--yellow)" strokeOpacity=".5" strokeWidth="1" />
        <path d="M292 82 334 54 389 78" stroke="var(--cream)" strokeOpacity=".3" strokeWidth="1" />
        <circle className="hero-node" cx="40" cy="260" r="4" fill="var(--yellow)" />
        <circle className="hero-node" cx="151" cy="246" r="3" fill="var(--cream)" style={{ animationDelay: "1.2s" }} />
        <circle className="hero-node" cx="389" cy="78" r="4" fill="var(--yellow)" style={{ animationDelay: "2.1s" }} />
      </svg>

      <div className="hero-chip hero-chip-top absolute left-[4%] top-[1%] flex items-center gap-2 border border-cream/25 bg-ink px-3 py-2 text-cream shadow-lg">
        <Code2 className="size-3.5 text-yellow" />
        <span className="label-mono text-[0.58rem]">Creative engine</span>
        <span className="size-1.5 rounded-full bg-yellow" />
      </div>

      <div className="hero-wire-shape absolute right-[2%] top-[9%] size-20" aria-hidden>
        <svg viewBox="0 0 100 100" fill="none">
          <path d="M50 5 91 50 50 95 9 50 50 5Z" stroke="var(--cream)" strokeOpacity=".42" />
          <path d="M50 5 50 95M9 50H91M50 5 71 50 50 95 29 50 50 5Z" stroke="var(--yellow)" strokeOpacity=".5" />
          <circle cx="50" cy="50" r="5" fill="var(--yellow)" />
        </svg>
      </div>

      <div className="hero-code-scene absolute left-[10%] top-[22%] w-[80%]" aria-hidden>
        <div className="hero-code-backplane absolute -inset-3 border border-yellow/45 bg-primary" />
        <div className="hero-code-window relative overflow-hidden border border-cream/30 bg-ink text-cream">
          <div className="flex items-center justify-between border-b border-cream/15 px-4 py-3">
            <div className="flex items-center gap-1.5">
              <span className="size-1.5 rounded-full bg-yellow" />
              <span className="size-1.5 rounded-full border border-cream/40" />
              <span className="size-1.5 rounded-full border border-cream/40" />
            </div>
            <span className="font-mono text-[0.58rem] tracking-wider text-cream/55">creative_engine.ts</span>
            <span className="label-mono text-[0.48rem] text-yellow">Live</span>
          </div>

          <div className="space-y-2.5 px-4 py-5 font-mono text-[clamp(0.56rem,1.5vw,0.68rem)] leading-relaxed sm:px-5">
            <div className="grid grid-cols-[1.2rem_1fr] gap-2"><span className="text-cream/30">01</span><span><span className="text-yellow">const</span> idea = <span className="text-cream-light">"possibility"</span>;</span></div>
            <div className="grid grid-cols-[1.2rem_1fr] gap-2"><span className="text-cream/30">02</span><span><span className="text-yellow">function</span> <span className="text-cream-light">create</span>(vision) {"{"}</span></div>
            <div className="grid grid-cols-[1.2rem_1fr] gap-2"><span className="text-cream/30">03</span><span className="pl-3 text-cream/75">design.<span className="text-yellow">withPurpose</span>();</span></div>
            <div className="grid grid-cols-[1.2rem_1fr] gap-2"><span className="text-cream/30">04</span><span className="pl-3 text-cream/75">code.<span className="text-yellow">withPrecision</span>();</span></div>
            <div className="grid grid-cols-[1.2rem_1fr] gap-2"><span className="text-cream/30">05</span><span className="pl-3"><span className="text-yellow">return</span> <span className="text-cream-light">experience</span>;</span></div>
            <div className="grid grid-cols-[1.2rem_1fr] gap-2"><span className="text-cream/30">06</span><span>{"}"}</span></div>
          </div>

          <div className="flex items-center justify-between border-t border-cream/15 px-4 py-2.5 label-mono text-[0.46rem] text-cream/45">
            <span>Design × logic</span>
            <span className="flex items-center gap-1 text-yellow"><span className="size-1 rounded-full bg-yellow" /> Ready to build</span>
          </div>
        </div>
      </div>

      <div className="hero-symbol hero-symbol-left absolute left-[1%] top-[48%] flex size-12 items-center justify-center border border-yellow/50 bg-yellow font-mono text-sm font-bold text-ink shadow-lg">
        {"</>"}
      </div>
      <div className="hero-symbol hero-symbol-right absolute right-[1%] top-[40%] flex size-11 items-center justify-center border border-cream/30 bg-primary text-cream">
        <Braces className="size-5 text-yellow" />
      </div>

      <div className="hero-cube absolute bottom-[15%] left-[1%] w-[28%] max-w-28" aria-hidden>
        <svg viewBox="0 0 120 120" fill="none">
          <path d="M60 7 108 34 60 62 12 34 60 7Z" fill="var(--yellow)" stroke="var(--ink)" strokeWidth="1.5" />
          <path d="M12 34 60 62 60 114 12 85V34Z" fill="var(--cream)" stroke="var(--ink)" strokeWidth="1.5" />
          <path d="M108 34 60 62 60 114 108 85V34Z" fill="var(--wine)" stroke="var(--ink)" strokeWidth="1.5" />
          <path d="M60 62V114M12 34 60 62 108 34" stroke="var(--cream)" strokeOpacity=".45" />
        </svg>
      </div>

      <div className="hero-data-panel absolute bottom-[11%] right-[2%] w-[55%] border border-ink/20 bg-cream px-4 py-3.5 text-primary">
        <div className="flex items-center justify-between">
          <span className="label-mono text-[0.5rem]">Development core</span>
          <Cpu className="size-3.5" />
        </div>
        <p className="mt-2 font-display text-sm font-semibold uppercase tracking-wide">Ideas → interfaces</p>
        <div className="mt-3 flex h-5 items-end gap-1" aria-hidden>
          {[35, 60, 45, 82, 58, 100, 72, 90, 64, 78].map((height, index) => (
            <span key={index} className="hero-data-bar flex-1 bg-primary" style={{ height: `${height}%`, animationDelay: `${index * 0.14}s` }} />
          ))}
        </div>
      </div>

      <div className="absolute inset-x-[7%] bottom-[1%] flex items-center justify-between label-mono text-[0.52rem] text-cream/50">
        <span>Abstract system / 001</span>
        <span className="h-px w-10 bg-cream/25" />
        <span>Imagine. Engineer.</span>
      </div>
    </div>
  );
}
