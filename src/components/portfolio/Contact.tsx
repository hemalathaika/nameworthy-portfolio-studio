import { useState, type FormEvent } from "react";
import { Github, Linkedin, Mail, MapPin } from "lucide-react";
import { profile } from "./content";
import { Reveal, SectionLabel } from "./Reveal";

type Fields = { name: string; email: string; subject: string; message: string };
type Errors = Partial<Record<keyof Fields, string>>;

export function validateContact(f: Fields): Errors {
  const e: Errors = {};
  if (f.name.trim().length < 2) e.name = "Please enter your full name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim())) e.email = "Please enter a valid email address.";
  if (f.subject.trim().length < 3) e.subject = "Please add a short subject.";
  if (f.message.trim().length < 10) e.message = "Message should be at least 10 characters.";
  return e;
}

export function Contact() {
  const [f, setF] = useState<Fields>({ name: "", email: "", subject: "", message: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [opened, setOpened] = useState(false);

  const submit = (ev: FormEvent) => {
    ev.preventDefault();
    const e = validateContact(f);
    setErrors(e);
    if (Object.keys(e).length) return;
    const body = `${f.message}\n\n— ${f.name} (${f.email})`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(f.subject)}&body=${encodeURIComponent(body)}`;
    setOpened(true);
  };

  const field = (k: keyof Fields, label: string, type = "text") => (
    <div>
      <label htmlFor={k} className="label-mono text-cream/70">{label}</label>
      {k === "message" ? (
        <textarea id={k} rows={5} value={f[k]} onChange={(e) => setF({ ...f, [k]: e.target.value })} aria-invalid={!!errors[k]}
          className="mt-2 w-full resize-none border-b border-cream/30 bg-transparent py-3 text-cream outline-hidden transition-colors placeholder:text-cream/30 focus:border-yellow" placeholder="Tell me about your idea…" />
      ) : (
        <input id={k} type={type} value={f[k]} onChange={(e) => setF({ ...f, [k]: e.target.value })} aria-invalid={!!errors[k]}
          className="mt-2 w-full border-b border-cream/30 bg-transparent py-3 text-cream outline-hidden transition-colors focus:border-yellow" />
      )}
      {errors[k] && <p className="mt-2 text-sm text-yellow" role="alert">{errors[k]}</p>}
    </div>
  );

  const details = [
    { icon: Mail, label: "Email", value: profile.email, href: `mailto:${profile.email}` },
    { icon: Linkedin, label: "LinkedIn", value: profile.linkedin ? "Connect" : "Add your profile", href: profile.linkedin },
    { icon: Github, label: "GitHub", value: profile.github ? "Follow" : "Add your profile", href: profile.github },
    { icon: MapPin, label: "Location", value: profile.location, href: "" },
  ];

  return (
    <section id="contact" className="relative isolate overflow-hidden bg-primary py-24 text-cream md:py-32">
      <div className="grid-lines animate-grid absolute inset-0 -z-10" aria-hidden />
      <div className="absolute -bottom-40 -left-40 -z-10 size-[440px] rounded-full border border-cream/10 animate-spin-slow" aria-hidden><span className="absolute left-1/2 top-0 size-2 bg-yellow" /></div>
      <div className="mx-auto grid max-w-7xl gap-16 px-5 md:px-10 lg:grid-cols-2">
        <Reveal>
          <SectionLabel index="06" tone="light">Contact</SectionLabel>
          <h2 className="mt-6 font-display text-[clamp(2.6rem,7vw,5.5rem)] font-bold uppercase leading-[0.9] tracking-[-0.03em]">
            Let's create something <span className="text-yellow">meaningful.</span>
          </h2>
          <p className="mt-6 max-w-md text-lg text-cream/80">Have an idea, project, or opportunity? Let's connect and turn it into something valuable.</p>
          <ul className="mt-10 divide-y divide-cream/15 border-y border-cream/15">
            {details.map(({ icon: Icon, label, value, href }) => (
              <li key={label} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 py-4">
                <span className="label-mono flex items-center gap-3 text-cream/60"><Icon className="size-4 shrink-0" />{label}</span>
                {href ? <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className="truncate text-cream hover:text-yellow">{value}</a>
                  : <span className="truncate text-cream/70">{value}</span>}
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={150}>
          <form onSubmit={submit} noValidate className="border border-cream/20 bg-ink/70 p-6 md:p-10">
            <p className="label-mono mb-8 text-yellow">&gt; new_message.send()</p>
            <div className="grid gap-6 sm:grid-cols-2">{field("name", "Full name")}{field("email", "Email address", "email")}</div>
            <div className="mt-6 space-y-6">{field("subject", "Subject")}{field("message", "Message")}</div>
            <button type="submit" className="label-mono group mt-10 inline-flex w-full items-center justify-center gap-3 bg-yellow px-7 py-4 font-medium text-ink transition-transform hover:-translate-y-0.5 sm:w-auto">
              Send message <span className="transition-transform group-hover:translate-x-1">→</span>
            </button>
            <p className="mt-4 text-sm text-cream/55" aria-live="polite">
              {opened ? "Your email app should now be open with the message ready — press send there to deliver it." : "This opens your email app with the message pre-filled."}
            </p>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
