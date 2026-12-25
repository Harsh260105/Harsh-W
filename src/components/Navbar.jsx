import { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { FaBars, FaTimes } from "react-icons/fa";
import ThemeToggle from "./ThemeToggle";
import Signature from "./Signature";

const navItems = [
  { path: "/", label: "Home" },
  { path: "/projects", label: "Projects" },
  { path: "/about", label: "About" },
  { path: "/contact", label: "Contact" },
];

const linkClass = ({ isActive }) =>
  `text-sm py-1 border-b transition-colors ${
    isActive ? "border-accent text-ink" : "border-transparent text-muted hover:text-ink"
  }`;

const Navbar = () => {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 bg-paper/90 backdrop-blur border-b border-rule">
      <div className="wrap flex h-16 items-center justify-between">
        <Link to="/" data-logo aria-label="Harsh Patel, home" className="transition-colors hover:text-accent" onClick={() => setOpen(false)}>
          <Signature className="h-auto w-[132px]" />
        </Link>
        <nav aria-label="Primary" className="hidden md:flex items-center gap-7">
          {navItems.map((i) => (
            <NavLink key={i.path} to={i.path} end className={linkClass}>
              {i.label}
            </NavLink>
          ))}
          <ThemeToggle />
        </nav>
        <div className="md:hidden flex items-center gap-1">
          <ThemeToggle />
          <button
            className="p-2 text-ink"
            onClick={() => setOpen(!open)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>
      {open && (
        <nav aria-label="Mobile" className="md:hidden border-t border-rule bg-paper">
          <div className="wrap py-3 flex flex-col">
            {navItems.map((i) => (
              <NavLink
                key={i.path}
                to={i.path}
                end
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `py-3 border-b border-rule last:border-0 ${isActive ? "text-accent" : "text-ink"}`
                }
              >
                {i.label}
              </NavLink>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
};

export default Navbar;
