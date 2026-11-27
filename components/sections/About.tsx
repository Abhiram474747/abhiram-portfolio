import { aboutCopy, journey, profile } from "@/data/profile";
import { Container, Section, SectionHeading } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Icon } from "@/components/ui/Icon";

const kindStyle = {
  education: "bg-forest",
  work: "bg-sage ring-2 ring-emerald",
  training: "bg-emerald",
} as const;

export function About() {
  return (
    <Section id="about" tone="mint" labelledBy="about-heading">
      <div aria-hidden="true" className="grid-lines-light absolute inset-0 -z-10 [mask-image:linear-gradient(to_bottom,black,transparent_70%)]" />
      <div aria-hidden="true" className="absolute -right-40 -top-40 -z-10 size-[34rem] rounded-full bg-sage/25 blur-3xl" />

      <Container>
        <SectionHeading
          id="about-heading"
          index="01"
          eyebrow="About me"
          tone="light"
          title={aboutCopy.heading}
        />

        <div className="mt-16 grid gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Editorial copy */}
          <div className="lg:col-span-7">
            <Reveal>
              <blockquote className="relative border-l-4 border-emerald pl-6 text-2xl font-semibold leading-snug tracking-tight text-forest sm:text-[1.7rem]">
                {aboutCopy.pullQuote}
              </blockquote>
            </Reveal>
            <div className="mt-10 space-y-6 text-[1.05rem] leading-[1.8] text-forest/85">
              {aboutCopy.paragraphs.map((p, i) => (
                <Reveal key={i} delay={0.05 * i}>
                  <p>{p}</p>
                </Reveal>
              ))}
            </div>
            <Reveal delay={0.1}>
              <dl className="mt-10 flex flex-wrap gap-x-10 gap-y-4 border-t border-emerald/20 pt-6 text-sm">
                <div>
                  <dt className="eyebrow text-emerald">Based in</dt>
                  <dd className="mt-1 font-semibold text-deep">{profile.location}</dd>
                </div>
                <div>
                  <dt className="eyebrow text-emerald">Languages</dt>
                  <dd className="mt-1 font-semibold text-deep">
                    {profile.languages.map((l) => `${l.name} (${l.level})`).join(" · ")}
                  </dd>
                </div>
              </dl>
            </Reveal>
          </div>

          {/* Timeline */}
          <div className="lg:col-span-5">
            <Reveal>
              <div className="rounded-lg bg-deep p-7 text-mint shadow-[0_40px_80px_-40px_rgb(5_31_32/0.8)] sm:p-9">
                <h3 className="eyebrow mb-8 text-sage">Journey so far</h3>
                <ol className="relative space-y-7 border-l border-sage/25 pl-7">
                  {journey.map((j) => (
                    <li key={j.title} className="relative">
                      <span
                        aria-hidden="true"
                        className={`absolute -left-[2.15rem] top-1.5 size-3 rounded-full ${kindStyle[j.kind]}`}
                      />
                      <p className="font-mono text-xs text-sage">{j.period}</p>
                      <p className="mt-1 font-bold leading-snug text-mint">{j.title}</p>
                      <p className="text-sm text-mint/60">{j.place}</p>
                    </li>
                  ))}
                </ol>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Highlights */}
        <ul className="mt-20 grid gap-x-10 gap-y-2 border-t border-emerald/25 sm:grid-cols-2 lg:grid-cols-3">
          {aboutCopy.highlights.map((h, i) => (
            <li key={h.title}>
              <Reveal delay={(i % 3) * 0.08}>
                <div className="group flex gap-4 border-b border-emerald/15 py-7">
                  <span className="mt-1 grid size-11 shrink-0 place-items-center rounded-md bg-deep text-sage transition-colors duration-300 group-hover:bg-emerald group-hover:text-mint">
                    <Icon name={h.icon} className="size-5" />
                  </span>
                  <div>
                    <h3 className="font-bold tracking-tight text-deep">{h.title}</h3>
                    <p className="mt-1.5 text-[0.95rem] leading-relaxed text-forest/75">{h.text}</p>
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
