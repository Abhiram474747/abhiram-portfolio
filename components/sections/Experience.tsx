import { ArrowRight, Check } from "lucide-react";
import { roles, transferable } from "@/data/experience";
import { Container, Section, SectionHeading } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";

export function Experience() {
  return (
    <Section id="experience" tone="dark" labelledBy="experience-heading">
      <div aria-hidden="true" className="absolute right-0 top-40 -z-10 size-[32rem] rounded-full bg-emerald/25 blur-[130px]" />
      <Container>
        <SectionHeading
          id="experience-heading"
          index="05"
          eyebrow="Professional experience"
          title={
            <>
              From the factory floor <span className="text-sage">to the funnel.</span>
            </>
          }
          description="An engineering background and a marketing career, connected by the same habit: measure carefully, find the cause, improve the process."
        />

        <ol className="relative mt-16 space-y-10 lg:space-y-14">
          <span
            aria-hidden="true"
            className="absolute bottom-0 left-[0.6rem] top-2 w-px bg-gradient-to-b from-sage via-sage/30 to-transparent lg:left-[11.5rem]"
          />
          {roles.map((r) => (
            <li key={r.id} className="relative grid gap-5 pl-9 lg:grid-cols-[10rem_1fr] lg:gap-14 lg:pl-0">
              {/* Marker */}
              <span
                aria-hidden="true"
                className={`absolute left-0 top-2 size-[1.3rem] rounded-full border-4 border-dark lg:left-[10.9rem] ${
                  r.current ? "bg-sage" : "bg-emerald"
                }`}
              >
                {r.current && <span className="animate-pulse-ring absolute inset-0 rounded-full bg-sage" />}
              </span>

              <Reveal className="lg:pt-1 lg:text-right">
                <p className="eyebrow text-sage">{r.period}</p>
                {r.current && (
                  <span className="mt-2 inline-block rounded-full bg-sage/15 px-2.5 py-0.5 text-[0.65rem] font-bold uppercase tracking-wider text-sage">
                    Current role
                  </span>
                )}
              </Reveal>

              <Reveal delay={0.08} className="lg:ml-8">
                <div className="glass-solid rounded-lg p-6 sm:p-8">
                  <h3 className="text-2xl font-extrabold tracking-tight text-mint sm:text-[1.7rem]">{r.title}</h3>
                  <p className="mt-1 font-semibold text-sage">
                    {r.company} <span className="font-normal text-mint/50">· {r.location}</span>
                  </p>
                  <p className="mt-4 max-w-2xl leading-relaxed text-mint/70">{r.summary}</p>
                  <ul className="mt-6 grid gap-x-8 gap-y-3.5 md:grid-cols-2">
                    {r.highlights.map((h) => (
                      <li key={h} className="flex gap-3 text-[0.94rem] leading-snug text-mint/80">
                        <Check className="mt-0.5 size-4 shrink-0 text-sage" aria-hidden="true" />
                        {h}
                      </li>
                    ))}
                  </ul>
                  <ul className="mt-7 flex flex-wrap gap-2 border-t border-sage/15 pt-6" aria-label="Focus areas">
                    {r.tags.map((t) => (
                      <li key={t} className="rounded-full border border-sage/30 px-3 py-1 text-xs font-medium text-mint/80">
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>

        {/* Engineering -> marketing bridge */}
        <div className="mt-24">
          <Reveal>
            <p className="eyebrow text-sage">The through-line</p>
            <h3 className="mt-3 max-w-2xl text-3xl font-extrabold tracking-tight text-mint sm:text-4xl">
              How engineering shapes the way I market
            </h3>
          </Reveal>
          <ul className="mt-10 grid gap-px overflow-hidden rounded-lg border border-sage/15 bg-sage/15 sm:grid-cols-2 lg:grid-cols-4">
            {transferable.map((t, i) => (
              <li key={t.from} className="bg-dark">
                <Reveal delay={i * 0.07} className="h-full">
                  <div className="group flex h-full flex-col p-6 transition-colors duration-300 hover:bg-forest">
                    <p className="text-sm text-mint/50">{t.from}</p>
                    <p className="my-2 flex items-center gap-2 text-sage">
                      <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
                      <span className="sr-only">becomes</span>
                    </p>
                    <p className="text-lg font-bold leading-tight text-mint">{t.to}</p>
                    <p className="mt-3 text-sm leading-relaxed text-mint/60">{t.text}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </Section>
  );
}
