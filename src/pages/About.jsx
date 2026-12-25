import { FaFilePdf } from "react-icons/fa";
import Resume from "../../HARSH-PATEL-Resume.pdf";
import Reveal from "../components/Reveal";
import { skills, experiences, certifications, education } from "../constants";

const groups = [...new Set(skills.map((s) => s.type))];

const Section = ({ title, id, children }) => (
  <section className="border-t border-rule py-12" aria-labelledby={id}>
    <Reveal className="grid md:grid-cols-[200px_1fr] gap-4 md:gap-8">
      <h2 id={id} className="label !text-[12px] pt-2">{title}</h2>
      <div>{children}</div>
    </Reveal>
  </section>
);

const About = () => (
  <div className="wrap pt-16 md:pt-24">
    <p className="label mb-4">About</p>
    <h1 className="text-4xl md:text-6xl max-w-[18ch]">Full-stack, end to end.</h1>

    <div className="mt-10 max-w-[62ch] space-y-5 text-lg">
      <p>
        I'm a junior software engineer at Roima Intelligence India, contributing to TilliT, a cloud-native MES platform
        for manufacturers. I started there as an intern in January 2026, building applications with ASP.NET Core, Spring
        Boot and React. I work across the stack: interfaces, REST APIs and the databases behind them.
      </p>
      <p className="text-muted">
        I studied Computer Engineering at CHARUSAT (B.Tech, 2022–2026) and hold the AWS Certified Solutions Architect –
        Associate certification. On my own time I build projects that go deeper into infrastructure: a distributed job queue on
        RabbitMQ, plus two still in progress, a Go telemetry agent with mutual TLS and an OpenAI-style LLM gateway.
      </p>
      <a href={Resume} target="_blank" rel="noopener noreferrer" className="btn btn-ghost !text-base">
        <FaFilePdf className="w-3.5 h-3.5" /> Download resume
      </a>
    </div>

    <div className="mt-16">
      <Section title="Experience" id="experience">
        <ol className="space-y-10">
          {experiences.map((e) => (
            <li key={`${e.title}-${e.company_name}`}>
              <p className="font-mono text-[13px] text-muted">{e.date}</p>
              <h3 className="text-xl mt-1">
                {e.title}, <span className="text-muted">{e.company_name}</span>
              </h3>
              <ul className="mt-3 space-y-2 text-muted max-w-[62ch]">
                {e.points.map((pt) => (
                  <li key={pt} className="pl-5 relative before:content-['–'] before:absolute before:left-0 before:text-accent">
                    {pt}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </Section>

      <Section title="Skills" id="skills">
        <dl className="space-y-5">
          {groups.map((g) => (
            <div key={g} className="grid sm:grid-cols-[130px_1fr] gap-2">
              <dt className="text-sm text-muted pt-0.5">{g}</dt>
              <dd className="flex flex-wrap gap-2">
                {skills.filter((s) => s.type === g).map((s) => (
                  <span key={s.name} className="tag !text-ink">{s.name}</span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section title="Certifications" id="certs">
        <ul className="space-y-4">
          {certifications.map((c) => (
            <li key={c.name} className="flex items-baseline justify-between gap-x-6">
              <p>
                {c.name} <span className="text-muted">· {c.issuer}</span>
              </p>
              {c.link && (
                <a href={c.link} target="_blank" rel="noopener noreferrer" className="link text-sm whitespace-nowrap shrink-0" aria-label={`Verify ${c.name}`}>
                  Verify ↗
                </a>
              )}
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Education" id="edu">
        <p className="font-mono text-[13px] text-muted">{education.years}</p>
        <h3 className="text-xl mt-1">{education.degree}</h3>
        <p className="text-muted">{education.school}</p>
        <p className="mt-2 font-mono text-[13px]">CGPA {education.cgpa}</p>
      </Section>
    </div>
  </div>
);

export default About;
