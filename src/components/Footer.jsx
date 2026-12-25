import { socialLinks } from "../constants";

const Footer = () => {
  const links = socialLinks.filter((s) => ["GitHub", "LinkedIn"].includes(s.name));
  const insta = socialLinks.find((s) => s.name === "Instagram");
  return (
    <footer className="border-t border-rule mt-24">
      <div className="wrap py-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between text-sm text-muted">
        <p>© {new Date().getFullYear()} Harsh Patel</p>
        <p className="flex flex-wrap gap-x-5 gap-y-1">
          {links.map((l) => (
            <a key={l.name} href={l.link} target="_blank" rel="noopener noreferrer" className="hover:text-accent">
              {l.name}
            </a>
          ))}
          {insta && (
            <a href={insta.link} target="_blank" rel="noopener noreferrer" className="hover:text-accent">
              Instagram
            </a>
          )}
        </p>
      </div>
    </footer>
  );
};

export default Footer;
