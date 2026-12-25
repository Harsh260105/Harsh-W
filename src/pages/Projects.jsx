import { FaGithub } from "react-icons/fa";
import Reveal from "../components/Reveal";
import ProjectVisual from "../components/ProjectVisual";
import { projects } from "../constants";
import CTA from "../components/CTA";
import { parseTech, slug } from "../components/tech";

const Projects = () => {
  return (
    <>
    <div className="wrap pt-16 md:pt-24">
      <p className="label mb-4">Projects</p>
      <h1 className="text-4xl md:text-6xl max-w-[18ch]">Things I've built, and how they work.</h1>

      <ol className="mt-12">
        {projects.map((p) => {
          const { tags, note } = parseTech(p.techStack);
          return (
            <li key={p.name} id={slug(p.name)} className="scroll-mt-16 border-t border-rule py-12">
              <Reveal as="article" className="grid gap-8 lg:grid-cols-[1fr_380px] lg:gap-10">
                <div>
                  <div className="flex flex-wrap items-center gap-3 mb-3">
                    <span className="label">{p.category}</span>
                    {p.status && (
                      <span className="font-mono text-[11px] uppercase tracking-wider text-accent border border-accent rounded px-1.5 py-0.5">
                        {p.status}
                      </span>
                    )}
                  </div>
                  <h2 className="text-3xl md:text-4xl">{p.name}</h2>
                  <p className="mt-4 text-lg text-ink/90 max-w-[60ch]">{p.description[0]}</p>
                  <ul className="mt-5 space-y-2 text-muted max-w-[62ch]">
                    {p.description.slice(1).map((d) => (
                      <li key={d} className="pl-5 relative before:content-['–'] before:absolute before:left-0 before:text-accent">
                        {d}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {tags.map((t) => (
                      <span key={t} className="tag">{t}</span>
                    ))}
                  </div>
                  {note && <p className="mt-3 font-mono text-[12px] text-muted">{note}</p>}
                  <div className="mt-6">
                    {p.link ? (
                      <a href={p.link} target="_blank" rel="noopener noreferrer" className="btn btn-ghost !py-2">
                        <FaGithub className="w-4 h-4" /> View code
                      </a>
                    ) : (
                      <span className="font-mono text-[13px] text-muted">Code coming soon</span>
                    )}
                  </div>
                </div>
                <div className="max-w-[460px] lg:pt-8">
                  <div className="border border-rule rounded-md px-2 py-4">
                    <ProjectVisual category={p.category} />
                  </div>
                </div>
              </Reveal>
            </li>
          );
        })}
      </ol>
    </div>
    <CTA />
    </>
  );
};

export default Projects;
