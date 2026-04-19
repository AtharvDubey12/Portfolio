import { useState, useEffect } from "react";

const NAV_LINKS = [
  { label: "about",    href: "#about" },
  { label: "skills",   href: "#skills" },
  { label: "projects", href: "#projects" },
  { label: "contact",  href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled]   = useState(false);
  const [menuOpen, setMenuOpen]   = useState(false);
  const [active, setActive]       = useState("about");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_LINKS.map((l) => document.querySelector(l.href));
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    sections.forEach((s) => s && obs.observe(s));
    return () => obs.disconnect();
  }, []);

  const handleNav = (href) => {
    setMenuOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-black/10 bg-[#fafaf8]/97"
          : "border-b border-black/7 bg-[#fafaf8]/92"
      }`}
      style={{ fontFamily: "'Syne', sans-serif" }}
    >
      <nav className="max-w-[780px] mx-auto px-6 h-14 flex items-center justify-between">

        {/* Logo */}
        <a
          href="#hero"
          onClick={(e) => { e.preventDefault(); handleNav("#hero"); }}
          className="text-base font-extrabold tracking-[-0.03em] text-[#0f0f0f] no-underline"
          style={{ fontFamily: "'Syne', sans-serif" }}
        >
          Atharv Dubey<span className="text-[#aaa]">.</span>
        </a>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => { e.preventDefault(); handleNav(link.href); }}
              className={`no-underline transition-colors duration-150 tracking-[0.05em] ${
                active === link.href.slice(1)
                  ? "text-[#0f0f0f]"
                  : "text-[#888] hover:text-[#0f0f0f]"
              }`}
              style={{ fontFamily: "'DM Mono', monospace", fontSize: "12px" }}
            >
              {link.label}
            </a>
          ))}
          
          <a
            href="/resume.pdf"
            download
            className="border border-black/20 px-4 py-1.5 text-[#0f0f0f] no-underline hover:bg-[#0f0f0f] hover:text-[#fafaf8] transition-colors duration-150"
            style={{ fontFamily: "'DM Mono', monospace", fontSize: "11px", letterSpacing: "0.06em" }}
          >
            resume ↓
          </a>
        </div>

        {/* Mobile burger */}
        <button
          className="md:hidden text-[#0f0f0f] text-lg leading-none"
          onClick={() => setMenuOpen((p) => !p)}
          aria-label="Toggle menu"
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div
          className="md:hidden border-t border-black/7 bg-[#fafaf8] px-6 py-6 flex flex-col gap-5"
          style={{ fontFamily: "'DM Mono', monospace" }}
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => { e.preventDefault(); handleNav(link.href); }}
              className={`text-sm tracking-[0.05em] no-underline transition-colors ${
                active === link.href.slice(1) ? "text-[#0f0f0f]" : "text-[#888]"
              }`}
            >
              {link.label}
            </a>
          ))}
          
          <a
            href="/resume.pdf"
            download
            className="self-start border border-black/20 px-4 py-1.5 text-[11px] tracking-[0.06em] text-[#0f0f0f] no-underline"
          >
            resume ↓
          </a>
        </div>
      )}
    </header>
  );
}