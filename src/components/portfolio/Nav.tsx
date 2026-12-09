import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { profile } from "./content";

export const navItems = [
  ["home", "Home"], ["about", "About"], ["skills", "Skills"],
  ["projects", "Projects"], ["experience", "Experience"], ["contact", "Contact"],
] as const;

export function Monogram({ className = "" }: { className?: string }) {
  return (
    <span className={`grid size-9 shrink-0 place-items-center border border-cream/60 font-display text-sm font-bold text-cream ${className}`}>
      {profile.initials}
    </span>
  );
}

export function Nav() {
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    navItems.forEach(([id]) => { const el = document.getElementById(id); if (el) obs.observe(el); });
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { obs.disconnect(); window.removeEventListener("scroll", onScroll); };
  }, []);

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${scrolled || open ? "bg-ink/95 border-b border-cream/10" : "bg-transparent"}`}>
      <nav className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 md:px-10" aria-label="Main">
        <a href="#home" className="flex min-w-0 items-center gap-3" onClick={() => setOpen(false)}>
          <Monogram />
          <span className="truncate font-display text-sm font-semibold uppercase tracking-[0.2em] text-cream">{profile.name}</span>
        </a>
        <ul className="hidden items-center gap-1 lg:flex">
          {navItems.map(([id, label]) => (
            <li key={id}>
              <a href={`#${id}`} aria-current={active === id ? "true" : undefined}
                className={`label-mono relative px-3 py-2 transition-colors hover:text-yellow ${active === id ? "text-yellow" : "text-cream/75"}`}>
                {label}
                <span className={`absolute inset-x-3 -bottom-0.5 h-px bg-yellow transition-transform duration-300 origin-left ${active === id ? "scale-x-100" : "scale-x-0"}`} />
              </a>
            </li>
          ))}
        </ul>
        <a href="#contact" className="label-mono hidden bg-yellow px-5 py-3 font-medium text-ink transition-transform hover:-translate-y-0.5 lg:inline-block">Let's talk →</a>
        <button type="button" className="text-cream lg:hidden" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
      </nav>
      {open && (
        <ul className="border-t border-cream/10 px-5 pb-6 lg:hidden">
          {navItems.map(([id, label], i) => (
            <li key={id}>
              <a href={`#${id}`} onClick={() => setOpen(false)} className={`flex items-baseline gap-4 border-b border-cream/10 py-4 font-display text-2xl ${active === id ? "text-yellow" : "text-cream"}`}>
                <span className="label-mono text-cream/50">0{i + 1}</span>{label}
              </a>
            </li>
          ))}
          <li><a href="#contact" onClick={() => setOpen(false)} className="label-mono mt-6 block bg-yellow px-5 py-4 text-center text-ink">Let's talk →</a></li>
        </ul>
      )}
    </header>
  );
}
