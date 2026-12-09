import { useEffect, useRef, type ReactNode } from "react";

export function Reveal({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => {
      if (e?.isIntersecting) { el.classList.add("is-visible"); obs.disconnect(); }
    }, { threshold: 0.12 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return <div ref={ref} className={`reveal ${className}`} style={{ transitionDelay: `${delay}ms` }}>{children}</div>;
}

export function SectionLabel({ index, children, tone = "dark" }: { index: string; children: ReactNode; tone?: "dark" | "light" }) {
  return (
    <p className={`label-mono flex items-center gap-3 ${tone === "dark" ? "text-wine" : "text-yellow"}`}>
      <span>[{index}]</span><span className={`h-px w-10 ${tone === "dark" ? "bg-wine" : "bg-yellow"}`} />{children}
    </p>
  );
}
