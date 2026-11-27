
import { useState } from "react";
import { ArrowUpRight, Github, Linkedin } from "lucide-react";
import Reveal from "@/components/portfolio/Reveal";
import SectionHeader from "@/components/portfolio/SectionHeader";
import { profile } from "@/lib/portfolio-data";

const socials = [
  { label: "LinkedIn", href: profile.socials.linkedin, Icon: Linkedin },
  { label: "GitHub", href: profile.socials.github, Icon: Github },
];

const fieldClass =
  "mt-2 w-full border-b border-white/15 bg-transparent py-3 text-base text-foreground outline-none transition-colors duration-300 placeholder:text-white/25 focus:border-primary";

const emptyForm = { name: "", email: "", message: "" };

export default function Contact() {
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState("");

  const update = (key) => (event) =>
    setForm((prev) => ({ ...prev, [key]: event.target.value }));

  const handleSubmit = (event) => {
    event.preventDefault();

    const payload = {
      name: form.name.trim(),
      email: form.email.trim(),
      message: form.message.trim(),
    };

    if (
      !payload.name ||
      !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(payload.email) ||
      payload.message.length < 5
    ) {
      setError("Add your name, a valid email and a short message.");
      return;
    }

    setError("");

    const subject = encodeURIComponent(
      `Portfolio enquiry from ${payload.name}`
    );

    const body = encodeURIComponent(
      `Name: ${payload.name}\nEmail: ${payload.email}\n\nMessage:\n${payload.message}`
    );

    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="relative border-t border-white/8 py-20 sm:py-28">
      <div className="absolute left-1/2 top-10 -z-10 h-64 w-[min(90vw,640px)] -translate-x-1/2 rounded-full bg-primary/12 blur-[120px]" />
      <div className="shell">
        <div className="mx-auto max-w-xl">
          <Reveal>
            <SectionHeader
              index="05"
              label="Contact"
              title="Hiring an intern or junior developer?"
              description="Send me a message about the role or project. I read every message and reply within a day."
              align="center"
            />
          </Reveal>

          <Reveal delay={0.1}>
            <form className="mt-10 space-y-6" onSubmit={handleSubmit}>
              <label className="block">
                <span className="eyebrow">Name</span>
                <input
                  type="text"
                  name="name"
                  autoComplete="name"
                  value={form.name}
                  onChange={update("name")}
                  placeholder="Your name"
                  className={fieldClass}
                />
              </label>

              <label className="block">
                <span className="eyebrow">Email</span>
                <input
                  type="email"
                  name="email"
                  autoComplete="email"
                  value={form.email}
                  onChange={update("email")}
                  placeholder="you@company.com"
                  className={fieldClass}
                />
              </label>

              <label className="block">
                <span className="eyebrow">Message</span>
                <textarea
                  name="message"
                  rows={4}
                  value={form.message}
                  onChange={update("message")}
                  placeholder="A line about the project, the team and the timeline."
                  className={`${fieldClass} resize-none`}
                />
              </label>

              {error ? (
                <p className="text-sm text-destructive">{error}</p>
              ) : null}

              <button
                type="submit"
                className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-black transition-all duration-300 hover:bg-primary hover:text-primary-foreground"
              >
                Send message
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </button>
            </form>
          </Reveal>

          <Reveal delay={0.16}>
            <div className="mt-10 flex items-center justify-center gap-3">
              {socials.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="grid h-11 w-11 place-items-center rounded-full border border-white/12 text-white/65 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/60 hover:bg-primary/10 hover:text-white"
                >
                  <Icon className="h-[18px] w-[18px]" strokeWidth={1.7} />
                </a>
              ))}
            </div>

            <p className="mt-6 text-center font-mono text-[11px] tracking-[0.08em] text-white/35">
              <a href={`mailto:${profile.email}`} className="hover:text-white">
                {profile.email}
              </a>
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
