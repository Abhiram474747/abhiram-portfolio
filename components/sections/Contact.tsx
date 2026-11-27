"use client";

import { AlertCircle, ArrowUpRight, CheckCircle2, Loader2, Mail, MapPin, Phone, Send } from "lucide-react";
import { useState, type FormEvent } from "react";
import { profile } from "@/data/profile";
import { Container, Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { LinkedInIcon } from "@/components/ui/Icon";

type Status = "idle" | "sending" | "success" | "error" | "fallback";

const channels = [
  { icon: Mail, label: "Email", value: profile.email, href: `mailto:${profile.email}` },
  { icon: Phone, label: "Phone / WhatsApp", value: profile.phone, href: profile.phoneHref },
  { icon: LinkedInIcon, label: "LinkedIn", value: profile.linkedinLabel, href: profile.linkedin },
] as const;

const field =
  "mt-2 w-full rounded-md border border-emerald/30 bg-white/60 px-4 py-3 text-[0.95rem] text-deep placeholder:text-forest/40 transition focus:border-emerald focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald/30 disabled:opacity-60";

export function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;
    const form = e.currentTarget;
    const fd = new FormData(form);
    setStatus("sending");
    setMessage("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(Object.fromEntries(fd.entries())),
      });
      const data = (await res.json().catch(() => null)) as { ok?: boolean; error?: string; code?: string } | null;
      if (data?.code === "not_configured") {
        // No email service connected: hand the message to the visitor's own email app (nothing is claimed as sent).
        const body = `${fd.get("message") ?? ""}

— ${fd.get("name") ?? ""} (${fd.get("email") ?? ""})`;
        const mailto = `mailto:${profile.email}?subject=${encodeURIComponent(String(fd.get("subject") ?? ""))}&body=${encodeURIComponent(body)}`;
        setStatus("fallback");
        setMessage("Direct sending isn't switched on yet, so I've opened your email app with your message ready. Please press send there.");
        window.location.href = mailto;
      } else if (res.ok && data?.ok) {
        setStatus("success");
        setMessage("Thanks — your message has been sent. I'll get back to you soon.");
        form.reset();
      } else {
        setStatus("error");
        setMessage(data?.error ?? "Something went wrong sending your message.");
      }
    } catch {
      setStatus("error");
      setMessage("Couldn't reach the server. Please check your connection and try again.");
    }
  }

  return (
    <Section id="contact" tone="deep" labelledBy="contact-heading" className="!pb-20">
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(55%_60%_at_15%_20%,rgb(35_83_71/0.7),transparent),radial-gradient(45%_50%_at_95%_90%,rgb(22_56_50/0.9),transparent)]" />
      <div aria-hidden="true" className="grid-lines absolute inset-0 -z-10 opacity-30 [mask-image:radial-gradient(70%_70%_at_30%_30%,black,transparent)]" />

      <Container>
        <div className="grid gap-14 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
          <div>
            <Reveal>
              <p className="eyebrow mb-5 flex items-center gap-3 text-sage">
                <span aria-hidden="true" className="font-semibold text-mint">08</span>
                <span aria-hidden="true" className="h-px w-10 bg-sage/50" />
                Contact
              </p>
              <h2
                id="contact-heading"
                className="text-balance text-4xl font-extrabold leading-[1.04] tracking-tight text-mint sm:text-5xl lg:text-[3.6rem]"
              >
                Have a Project or <span className="text-gradient animate-sheen">Opportunity in Mind?</span>
              </h2>
              <p className="mt-6 max-w-lg text-lg leading-relaxed text-mint/70">
                Let&rsquo;s connect and explore how strategic digital marketing can help businesses grow.
              </p>
            </Reveal>

            <ul className="mt-10 space-y-3">
              {channels.map((c, i) => (
                <li key={c.label}>
                  <Reveal delay={0.08 * i}>
                    <a
                      href={c.href}
                      {...(c.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className="group flex items-center gap-4 rounded-lg border border-sage/15 bg-forest/40 p-4 transition-all duration-300 hover:border-sage/60 hover:bg-forest"
                    >
                      <span className="grid size-12 shrink-0 place-items-center rounded-md bg-deep text-sage transition-colors group-hover:bg-sage group-hover:text-deep">
                        <c.icon className="size-5" aria-hidden="true" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="eyebrow block text-[0.62rem] text-sage/80">{c.label}</span>
                        <span className="block truncate font-semibold text-mint">{c.value}</span>
                      </span>
                      <ArrowUpRight className="size-5 shrink-0 text-sage transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                    </a>
                  </Reveal>
                </li>
              ))}
              <li>
                <Reveal delay={0.24}>
                  <p className="flex items-center gap-3 px-1 pt-2 text-sm text-mint/60">
                    <MapPin className="size-4 text-sage" aria-hidden="true" /> {profile.location}
                  </p>
                </Reveal>
              </li>
            </ul>
          </div>

          <Reveal delay={0.1}>
            <form
              onSubmit={onSubmit}
              noValidate={false}
              aria-describedby="form-status"
              className="on-mint relative rounded-lg bg-mint p-6 text-deep shadow-[0_40px_90px_-30px_rgb(0_0_0/0.7)] sm:p-9"
            >
              <h3 className="text-xl font-extrabold tracking-tight">Send a message</h3>
              <p className="mt-1 text-sm text-forest/70">All fields are required.</p>

              {/* Honeypot: hidden from people, tempting for bots */}
              <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
                <label>
                  Company
                  <input type="text" name="company" tabIndex={-1} autoComplete="off" />
                </label>
              </div>

              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <label className="block text-sm font-semibold">
                  Name
                  <input
                    type="text"
                    name="name"
                    required
                    minLength={2}
                    maxLength={100}
                    autoComplete="name"
                    placeholder="Your name"
                    disabled={status === "sending"}
                    className={field}
                  />
                </label>
                <label className="block text-sm font-semibold">
                  Email
                  <input
                    type="email"
                    name="email"
                    required
                    maxLength={200}
                    autoComplete="email"
                    placeholder="you@company.com"
                    disabled={status === "sending"}
                    className={field}
                  />
                </label>
              </div>
              <label className="mt-5 block text-sm font-semibold">
                Subject
                <input
                  type="text"
                  name="subject"
                  required
                  minLength={3}
                  maxLength={150}
                  placeholder="What's this about?"
                  disabled={status === "sending"}
                  className={field}
                />
              </label>
              <label className="mt-5 block text-sm font-semibold">
                Message
                <textarea
                  name="message"
                  required
                  minLength={10}
                  maxLength={4000}
                  rows={6}
                  placeholder="Tell me a little about your project or opportunity…"
                  disabled={status === "sending"}
                  className={`${field} resize-y`}
                />
              </label>

              <button
                type="submit"
                disabled={status === "sending"}
                className="group/send relative mt-7 inline-flex h-13 w-full items-center justify-center gap-2.5 overflow-hidden rounded-full bg-deep px-8 font-bold text-mint transition-transform duration-300 hover:-translate-y-0.5 disabled:cursor-wait disabled:opacity-80 sm:w-auto"
              >
                <span aria-hidden="true" className="absolute inset-0 origin-left scale-x-0 bg-emerald transition-transform duration-500 ease-out-expo group-hover/send:scale-x-100" />
                <span className="relative inline-flex items-center gap-2.5">
                  {status === "sending" ? (
                    <>
                      <Loader2 className="size-4 animate-spin" aria-hidden="true" /> Sending…
                    </>
                  ) : (
                    <>
                      Send Message
                      <Send className="size-4 transition-transform duration-300 group-hover/send:translate-x-1" aria-hidden="true" />
                    </>
                  )}
                </span>
              </button>

              <div id="form-status" role="status" aria-live="polite" className="mt-5 min-h-6 text-sm">
                {status === "success" && (
                  <p className="flex items-start gap-2.5 font-semibold text-emerald">
                    <CheckCircle2 className="mt-0.5 size-5 shrink-0" aria-hidden="true" /> {message}
                  </p>
                )}
                {status === "fallback" && (
                  <p className="flex items-start gap-2.5 font-semibold text-emerald">
                    <Mail className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
                    <span>
                      {message}{" "}
                      <a href={`mailto:${profile.email}`} className="underline underline-offset-4">
                        Or email {profile.email}
                      </a>
                    </span>
                  </p>
                )}
                {status === "error" && (
                  <p className="flex items-start gap-2.5 font-semibold text-[#8a2d2d]">
                    <AlertCircle className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
                    <span>
                      {message}{" "}
                      <a href={`mailto:${profile.email}`} className="underline underline-offset-4">
                        Email me directly instead
                      </a>
                      .
                    </span>
                  </p>
                )}
              </div>
            </form>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
