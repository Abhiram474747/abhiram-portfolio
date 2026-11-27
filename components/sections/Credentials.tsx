import { ArrowUpRight, Award, GraduationCap } from "lucide-react";
import { certifications, education } from "@/data/experience";
import { Container, Section, SectionHeading } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";

export function Credentials() {
  return (
    <Section id="credentials" nav="experience" tone="deep" labelledBy="credentials-heading">
      <div aria-hidden="true" className="absolute left-1/2 top-0 -z-10 h-72 w-[60rem] -translate-x-1/2 rounded-full bg-emerald/20 blur-[120px]" />
      <Container>
        <SectionHeading
          id="credentials-heading"
          index="07"
          eyebrow="Certifications & education"
          title="Always learning, formally and on the job."
        />

        <div className="mt-16 grid gap-12 lg:grid-cols-[1.35fr_1fr] lg:gap-16">
          <div>
            <h3 className="eyebrow mb-6 flex items-center gap-3 text-sage">
              <Award className="size-4" aria-hidden="true" /> Certifications
            </h3>
            <ul className="grid gap-4 sm:grid-cols-2">
              {certifications.map((c, i) => (
                <li key={c.title}>
                  <Reveal delay={i * 0.08} className="h-full">
                    <article className="group relative flex h-full flex-col overflow-hidden rounded-lg border border-sage/20 bg-gradient-to-br from-forest to-dark p-6 transition-all duration-500 hover:-translate-y-1 hover:border-sage/60">
                      <span aria-hidden="true" className="absolute -right-6 -top-6 size-24 rounded-full bg-sage/10 transition-transform duration-700 group-hover:scale-[2.2]" />
                      <span className="relative grid size-11 place-items-center rounded-md bg-deep text-sage transition-colors group-hover:bg-sage group-hover:text-deep">
                        <Award className="size-5" aria-hidden="true" />
                      </span>
                      <h4 className="relative mt-5 text-lg font-bold leading-snug tracking-tight text-mint">{c.title}</h4>
                      <p className="relative mt-2 text-sm font-semibold text-sage">{c.issuer}</p>
                      <p className="relative mt-1 text-sm text-mint/55">{c.focus}</p>
                      {c.url && (
                        <a
                          href={c.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="relative mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-mint hover:text-sage"
                        >
                          View credential <ArrowUpRight className="size-3.5" aria-hidden="true" />
                        </a>
                      )}
                    </article>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="eyebrow mb-6 flex items-center gap-3 text-sage">
              <GraduationCap className="size-4" aria-hidden="true" /> Education
            </h3>
            <ol className="relative space-y-8 border-l border-sage/25 pl-7">
              {education.map((e, i) => (
                <li key={e.title} className="relative">
                  <span aria-hidden="true" className="absolute -left-[2.15rem] top-1.5 size-3 rounded-full bg-sage ring-4 ring-deep" />
                  <Reveal delay={i * 0.08}>
                    <p className="font-mono text-xs text-sage">{e.period}</p>
                    <h4 className="mt-1 text-lg font-bold leading-snug tracking-tight text-mint">{e.title}</h4>
                    <p className="mt-1 text-sm text-mint/60">{e.institution}</p>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </Container>
    </Section>
  );
}
