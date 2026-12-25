import { Link } from "react-router-dom";
import { FaArrowRight, FaGithub, FaLinkedin, FaFilePdf } from "react-icons/fa";
import Resume from "../../HARSH-PATEL-Resume.pdf";
import Reveal from "../components/Reveal";
import { projects, experiences, certifications, socialLinks } from "../constants";
import CTA from "../components/CTA";
import { parseTech, slug } from "../components/tech";

const gh = socialLinks.find((s) => s.name === "GitHub")?.link;
const li = socialLinks.find((s) => s.name === "LinkedIn")?.link;

const Home = () => {
  const current = experiences[0];
  return (
    <>
      <section className="wrap pt-20 md:pt-32 pb-16 md:pb-24">
        <p className="label mb-6">Harsh Patel</p>
        <h1 className="text-[2.5rem] sm:text-5xl md:text-[3.75rem] max-w-[18ch] md:max-w-[20ch]">
          Full-stack developer building web products, from the interface to the database.
        </h1>
        <p className="mt-8 max-w-[56ch] text-lg text-muted">
          I'm a {current.title.toLowerCase()} at <span className="text-ink">{current.company_name}</span>, where I started as an intern in January 2026,
          working with ASP.NET Core, Spring Boot and React. Outside work I build systems projects in Go and Python.
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-3">
          <Link to="/projects" className="btn btn-solid">
            Projects <FaArrowRight className="w-3 h-3" />
          </Link>
          <a href={Resume} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
            <FaFilePdf className="w-3.5 h-3.5" /> Resume
          </a>
          <a href={gh} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
            <FaGithub className="w-4 h-4" /> GitHub
          </a>
          <a href={li} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
            <FaLinkedin className="w-4 h-4" /> LinkedIn
          </a>
        </div>
        <p className="mt-10 font-mono text-[13px] text-muted">
          B.Tech Computer Engineering, CHARUSAT, 2026 · {certifications[0].name.split(" (")[0]}
        </p>
      </section>

      <section className="wrap" aria-labelledby="work">
        <div className="border-t border-rule py-12">
        <Reveal className="flex items-baseline justify-between mb-8">
          <h2 id="work" className="section-title">Selected work</h2>
          <Link to="/projects" className="link text-sm">All projects →</Link>
        </Reveal>
        <ul>
          {projects.map((p, i) => {
            const { tags } = parseTech(p.techStack);
            return (
              <li key={p.name}>
                <Reveal delay={i * 0.04}>
                  <Link
                    to={`/projects#${slug(p.name)}`}
                    className="group grid md:grid-cols-[1fr_auto] gap-x-8 gap-y-2 py-6 border-t border-rule"
                  >
                    <div>
                      <h3 className="text-xl md:text-2xl group-hover:text-accent transition-colors">
                        {p.name}
                        {p.status && <span className="ml-3 align-middle font-mono text-[11px] uppercase tracking-wider text-accent border border-accent rounded px-1.5 py-0.5">{p.status}</span>}
                      </h3>
                      <p className="mt-2 text-muted max-w-[62ch]">{p.description[0]}</p>
                      <p className="mt-3 font-mono text-[12px] text-muted">{tags.slice(0, 5).join(" · ")}</p>
                    </div>
                    <span className="label md:text-right self-start md:pt-2">{p.category}</span>
                  </Link>
                </Reveal>
              </li>
            );
          })}
        </ul>
        </div>
      </section>

      <section className="wrap" aria-labelledby="exp">
        <div className="border-t border-rule py-12">
        <Reveal className="flex items-baseline justify-between mb-8">
          <h2 id="exp" className="section-title">Experience</h2>
          <Link to="/about" className="link text-sm">More about me →</Link>
        </Reveal>
        <ul>
          {experiences.map((e) => (
            <li key={`${e.title}-${e.company_name}`}>
              <Reveal className="grid md:grid-cols-[200px_1fr] gap-1 md:gap-8 py-4 border-t border-rule">
                <p className="font-mono text-[13px] text-muted">{e.date}</p>
                <p>
                  <span className="font-medium">{e.title}</span>
                  <span className="text-muted">, {e.company_name}</span>
                </p>
              </Reveal>
            </li>
          ))}
        </ul>
        </div>
      </section>

      <CTA />
    </>
  );
};

export default Home;
