import { Github, Languages, Linkedin, Mail, Menu, X } from "lucide-react";
import { useEffect, useMemo, useState } from "react";

export default function Shell({ children, content, lang, setLang }) {
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const { nav, profile, footer } = content;
  const navItems = useMemo(
    () => [
      { id: "home", label: nav.home },
      { id: "about", label: nav.about },
      { id: "projects", label: nav.projects },
      { id: "life", label: nav.life },
    ],
    [nav.about, nav.home, nav.life, nav.projects]
  );

  useEffect(() => {
    const updateActiveSection = () => {
      const headerHeight = getHeaderHeight();
      const currentPosition = window.scrollY + headerHeight + 24;
      let current = "home";

      for (const item of navItems) {
        const section = document.getElementById(item.id);
        if (section && section.offsetTop <= currentPosition) {
          current = item.id;
        }
      }

      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 8) {
        current = navItems.at(-1)?.id ?? current;
      }

      setActiveSection(current);
    };

    const normalizeAndScrollHash = () => {
      const normalized = normalizeHash(window.location.hash);
      if (!normalized) return;

      if (window.location.hash !== `#${normalized}`) {
        window.history.replaceState(null, "", `#${normalized}`);
      }

      window.setTimeout(() => scrollToSection(normalized, "auto"), 0);
    };

    updateActiveSection();
    normalizeAndScrollHash();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection);
    window.addEventListener("hashchange", normalizeAndScrollHash);

    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
      window.removeEventListener("hashchange", normalizeAndScrollHash);
    };
  }, [navItems]);

  const handleSectionClick = (event, id) => {
    event.preventDefault();
    setOpen(false);
    setActiveSection(id);
    window.history.pushState(null, "", `#${id}`);
    scrollToSection(id);
  };

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-50 border-b border-line bg-ink/82 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <a
            href="#home"
            className="focus-ring overflow-hidden rounded-full"
            aria-label="Go home"
            onClick={(event) => handleSectionClick(event, "home")}
          >
            <span className="block size-14 overflow-hidden rounded-full border border-gold/45 shadow-glow transition hover:border-gold/70 hover:brightness-110">
              <img
                src={profile.avatarUrl}
                alt={profile.name}
                className="size-full scale-[1.8] object-cover object-[54%_24%]"
                style={{ transformOrigin: "54% 24%" }}
              />
            </span>
          </a>

          <div className="hidden items-center gap-1 md:flex">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`focus-ring rounded-md px-3 py-2 text-sm transition ${
                  activeSection === item.id
                    ? "bg-gold/14 text-gold"
                    : "text-cream/74 hover:bg-gold/8 hover:text-cream"
                }`}
                onClick={(event) => handleSectionClick(event, item.id)}
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="hidden items-center gap-2 md:flex">
            <LanguageButton lang={lang} nav={nav} setLang={setLang} />
            <IconLink href={profile.github} label="GitHub">
              <Github size={18} />
            </IconLink>
            <IconLink href={profile.linkedin} label="LinkedIn">
              <Linkedin size={18} />
            </IconLink>
            <IconLink href={`mailto:${profile.email}`} label="Email">
              <Mail size={18} />
            </IconLink>
          </div>

          <button
            type="button"
            className="focus-ring grid size-10 place-items-center rounded-md border border-line text-cream md:hidden"
            onClick={() => setOpen((value) => !value)}
            aria-label={nav.menu}
            aria-expanded={open}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </nav>

        {open && (
          <div className="border-t border-line bg-ink/95 px-4 py-3 md:hidden">
            <div className="mx-auto grid max-w-6xl gap-2">
              <LanguageButton lang={lang} nav={nav} setLang={setLang} mobile />
              {navItems.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`rounded-md px-3 py-3 text-sm transition ${
                    activeSection === item.id
                      ? "bg-gold/14 text-gold"
                      : "text-cream/74 hover:bg-gold/8 hover:text-cream"
                  }`}
                  onClick={(event) => handleSectionClick(event, item.id)}
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>
        )}
      </header>

      {children}

      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-8 text-sm text-cream/58 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>© {new Date().getFullYear()} {profile.name}. {footer.built}</p>
          <p>{footer.tagline}</p>
        </div>
      </footer>
    </div>
  );
}

function getHeaderHeight() {
  return document.querySelector("header nav")?.getBoundingClientRect().height ?? 73;
}

function normalizeHash(hash) {
  if (!hash) return null;

  const id = hash.startsWith("#/")
    ? hash.slice(2)
    : hash.slice(1);

  if (id === "experience") return "about";
  return ["home", "about", "projects", "life"].includes(id) ? id : null;
}

function scrollToSection(id, behavior = "smooth") {
  const section = document.getElementById(id);
  if (!section) return;

  const targetTop = section.offsetTop - getHeaderHeight() + 50;
  window.scrollTo({ top: Math.max(0, targetTop), behavior });
}

function IconLink({ href, label, children }) {
  return (
    <a
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel={href.startsWith("http") ? "noreferrer" : undefined}
      className="focus-ring grid size-10 place-items-center rounded-md border border-line text-cream/74 transition hover:border-gold/45 hover:bg-gold/10 hover:text-gold"
      aria-label={label}
      title={label}
    >
      {children}
    </a>
  );
}

function LanguageButton({ lang, nav, setLang, mobile = false }) {
  return (
    <button
      type="button"
      className={`focus-ring inline-flex items-center justify-center gap-2 rounded-md border border-line text-sm font-semibold text-cream transition hover:border-gold/45 hover:bg-gold/10 hover:text-gold ${
        mobile ? "px-3 py-3" : "h-10 px-3"
      }`}
      onClick={() => setLang(lang === "en" ? "zh" : "en")}
      aria-label={nav.languageLabel}
      title={nav.languageLabel}
    >
      <Languages size={17} />
      {nav.language}
    </button>
  );
}
