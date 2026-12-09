import { ArrowUpRight, Code2, Github, Gauge, LayoutTemplate, MonitorSmartphone } from "lucide-react";
import { journey, profile, projects, services, skills } from "./content";
import { Reveal, SectionLabel } from "./Reveal";

export function About() {
  return (
    <section id="about" className="relative bg-cream py-24 text-primary md:py-32">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 md:px-10 lg:grid-cols-12">
        <Reveal className="lg:col-span-7">
          <SectionLabel index="01">Who I am</SectionLabel>
          <h2 className="mt-6 font-display text-[clamp(2.8rem,8vw,6.5rem)] font-bold uppercase leading-[0.9] tracking-[-0.03em]">
            Beyond<br />the code.
          </h2>
          <div className="mt-10 grid gap-6 text-lg leading-relaxed md:grid-cols-2">
            <p>I'm a software developer who loves turning curiosity into working products. Technology has fascinated me for as long as I can remember.</p>
            <p className="text-wine">I approach problems patiently — break them down, test ideas, and keep learning new tools along the way. My goal is to grow into a developer who builds things people genuinely enjoy using.</p>
          </div>
        </Reveal>
        <Reveal className="lg:col-span-5 lg:pt-24" delay={150}>
          <div className="border border-primary/25 bg-cream-light p-8">
            <p className="label-mono text-wine">// My approach</p>
            <ul className="mt-6 divide-y divide-primary/15">
              {["User-focused design", "Clean, maintainable code", "Responsive layouts", "Attention to detail", "Continuous improvement"].map((t, i) => (
                <li key={t} className="flex items-baseline gap-5 py-4 font-display text-xl font-medium">
                  <span className="label-mono text-wine">0{i + 1}</span>{t}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function Skills() {
  return (
    <section id="skills" className="relative bg-cream-light py-24 text-primary md:py-32">
      <div className="grid-lines-dark absolute inset-0" aria-hidden />
      <div className="relative mx-auto max-w-7xl px-5 md:px-10">
        <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <SectionLabel index="02">Skills</SectionLabel>
            <h2 className="mt-6 font-display text-[clamp(2.5rem,7vw,5.5rem)] font-bold uppercase leading-[0.9] tracking-[-0.03em]">My tech stack</h2>
          </div>
          <p className="max-w-sm text-wine">The tools and languages I use to design, build and ship.</p>
        </Reveal>
        <div className="mt-14 grid border-l border-t border-primary/20 sm:grid-cols-2 lg:grid-cols-4">
          {skills.map((g, gi) => (
            <Reveal key={g.group} delay={gi * 100} className="border-b border-r border-primary/20 bg-cream-light p-6">
              <div className="flex items-center justify-between">
                <p className="label-mono text-wine">{g.code}</p>
                <span className="size-1.5 bg-primary" />
              </div>
              <h3 className="mt-4 font-display text-lg font-semibold uppercase tracking-wide">{g.group}</h3>
              <ul className="mt-6 space-y-2">
                {g.items.map(([name, sym]) => (
                  <li key={name} className="group flex items-center gap-3 border border-primary/15 px-3 py-2.5 transition-colors hover:bg-primary hover:text-cream">
                    <span className="grid size-8 shrink-0 place-items-center bg-cream font-mono text-xs text-primary">{sym}</span>
                    <span className="font-medium">{name}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectLink({ href, label, icon }: { href: string; label: string; icon: React.ReactNode }) {
  if (!href) return <span className="label-mono inline-flex cursor-not-allowed items-center gap-2 border border-dashed border-cream/30 px-4 py-3 text-cream/50" title="Link coming soon">{icon}{label} · soon</span>;
  return <a href={href} target="_blank" rel="noreferrer" className="label-mono inline-flex items-center gap-2 border border-cream/40 px-4 py-3 text-cream transition-colors hover:border-yellow hover:text-yellow">{icon}{label}</a>;
}

export function Projects() {
  return (
    <section id="projects" className="bg-ink py-24 text-cream md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <Reveal>
          <SectionLabel index="03" tone="light">Projects</SectionLabel>
          <h2 className="mt-6 font-display text-[clamp(2.8rem,8vw,6.5rem)] font-bold uppercase leading-[0.9] tracking-[-0.03em]">Selected<br /><span className="text-yellow">work</span></h2>
          <p className="label-mono mt-6 text-cream/60">Ideas transformed into digital experiences.</p>
        </Reveal>
        <div className="mt-16 space-y-16 md:space-y-24">
          {projects.map((p, i) => (
            <Reveal key={p.title}>
              <article className={`grid items-center gap-8 lg:grid-cols-12 ${i % 2 ? "lg:[&>*:first-child]:order-2" : ""}`}>
                <div className="group relative aspect-[16/10] overflow-hidden border border-cream/20 bg-primary lg:col-span-7">
                  {p.image ? (
                    <img
                      src={p.image}
                      alt={`${p.title} — project preview`}
                      loading="lazy"
                      className="absolute inset-0 size-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                  ) : (
                    <>
                      <div className="grid-lines absolute inset-0 transition-transform duration-700 group-hover:scale-105" />
                      <div className="absolute inset-6 flex flex-col border border-cream/20 bg-ink/60 transition-transform duration-500 group-hover:-translate-y-1">
                        <div className="flex gap-1.5 border-b border-cream/15 px-3 py-2">{[0, 1, 2].map((d) => <span key={d} className="size-2 rounded-full bg-cream/30" />)}</div>
                        <div className="flex flex-1 flex-col justify-end p-6">
                          <span className="font-display text-6xl font-bold text-yellow/90 md:text-8xl">0{i + 1}</span>
                          <span className="mt-2 font-mono text-xs text-cream/50">/{p.title.toLowerCase().replace(/\s+/g, "-")}</span>
                        </div>
                      </div>
                    </>
                  )}
                </div>
                <div className="min-w-0 lg:col-span-5">
                  <p className="label-mono text-yellow">Project 0{i + 1} · {p.category}</p>
                  <h3 className="mt-4 font-display text-3xl font-bold uppercase leading-tight md:text-4xl">{p.title}</h3>
                  <p className="mt-4 leading-relaxed text-cream/75">{p.description}</p>
                  <ul className="mt-6 flex flex-wrap gap-2">{p.tech.map((t) => <li key={t} className="label-mono border border-cream/20 px-2.5 py-1 text-cream/70">{t}</li>)}</ul>
                  <div className="mt-8 flex flex-wrap gap-3">
                    <ProjectLink href={p.demo} label="Live demo" icon={<ArrowUpRight className="size-4" />} />
                    <ProjectLink href={p.source} label="Source code" icon={<Github className="size-4" />} />
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Experience() {
  return (
    <section id="experience" className="bg-cream py-24 text-primary md:py-32">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 md:px-10 lg:grid-cols-12">
        <Reveal className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <SectionLabel index="04">Journey</SectionLabel>
            <h2 className="mt-6 font-display text-[clamp(2.5rem,6vw,4.5rem)] font-bold uppercase leading-[0.9] tracking-[-0.03em]">Built through experience</h2>
            <p className="mt-6 text-wine">A record of continuous learning — entries marked placeholder are ready to be filled in.</p>
          </div>
        </Reveal>
        <ol className="relative border-l border-primary/30 lg:col-span-8">
          {journey.map((j, i) => (
            <Reveal key={j.kind} delay={i * 80}>
              <li className="relative pb-12 pl-8 md:pl-12">
                <span className="absolute -left-[7px] top-1.5 size-3.5 border-2 border-primary bg-yellow" />
                <div className="grid gap-2 md:grid-cols-[160px_minmax(0,1fr)] md:gap-8">
                  <div><p className="label-mono text-wine">{j.kind}</p><p className="mt-1 font-mono text-xs text-primary/70">{j.period}</p></div>
                  <div className="min-w-0">
                    <h3 className="font-display text-2xl font-semibold">{j.title}</h3>
                    <p className="label-mono mt-1 text-wine">{j.place}</p>
                    <p className="mt-3 text-primary/80">{j.text}</p>
                  </div>
                </div>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

const serviceIcons = [Code2, LayoutTemplate, MonitorSmartphone, Gauge];
export function Services() {
  return (
    <section id="services" className="bg-cream-light py-24 text-primary md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <Reveal>
          <SectionLabel index="05">Services</SectionLabel>
          <h2 className="mt-6 font-display text-[clamp(2.5rem,7vw,5.5rem)] font-bold uppercase leading-[0.9] tracking-[-0.03em]">What I can build</h2>
        </Reveal>
        <div className="mt-14 grid gap-px bg-primary/20 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s, i) => {
            const Icon = serviceIcons[i] ?? Code2;
            return (
              <Reveal key={s.title} delay={i * 100} className="group bg-cream-light p-8 transition-colors duration-300 hover:bg-primary hover:text-cream">
                <div className="flex items-start justify-between">
                  <span className="font-display text-5xl font-bold text-primary/20 transition-colors group-hover:text-yellow">0{i + 1}</span>
                  <Icon className="size-6" />
                </div>
                <h3 className="mt-12 font-display text-xl font-semibold uppercase">{s.title}</h3>
                <p className="mt-3 opacity-80">{s.text}</p>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  const socials = [["GitHub", profile.github], ["LinkedIn", profile.linkedin], ["Email", `mailto:${profile.email}`]] as const;
  return (
    <footer className="border-t border-cream/10 bg-ink text-cream">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 md:grid-cols-3 md:px-10">
        <div>
          <div className="flex items-center gap-3">
            <span className="grid size-9 place-items-center border border-cream/60 font-display text-sm font-bold">{profile.initials}</span>
            <span className="font-display font-semibold uppercase tracking-[0.2em]">{profile.name}</span>
          </div>
          <p className="label-mono mt-6 max-w-xs leading-relaxed text-yellow">Designed with creativity. Built with code.</p>
        </div>
        <nav aria-label="Footer">
          <p className="label-mono text-cream/50">Navigate</p>
          <ul className="mt-4 grid grid-cols-2 gap-2">
            {["home", "about", "skills", "projects", "experience", "contact"].map((id) => (
              <li key={id}><a href={`#${id}`} className="capitalize text-cream/80 hover:text-yellow">{id}</a></li>
            ))}
          </ul>
        </nav>
        <div>
          <p className="label-mono text-cream/50">Elsewhere</p>
          <ul className="mt-4 space-y-2">
            {socials.filter(([, h]) => h).map(([l, h]) => (
              <li key={l}><a href={h} target={h.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className="inline-flex items-center gap-1 text-cream/80 hover:text-yellow">{l} <ArrowUpRight className="size-3.5" /></a></li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-cream/10">
        <p className="label-mono mx-auto max-w-7xl px-5 py-5 text-cream/45 md:px-10">© {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
      </div>
    </footer>
  );
}
