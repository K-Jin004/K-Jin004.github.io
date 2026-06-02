import { motion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import Shell from "./components/Shell.jsx";
import { siteContent } from "./data/profile.js";
import About from "./pages/About.jsx";
import Home from "./pages/Home.jsx";
import Life from "./pages/Life.jsx";
import Projects from "./pages/Projects.jsx";

export default function App() {
  const [lang, setLang] = useState(() => localStorage.getItem("portfolio-lang") || "en");
  const content = useMemo(() => siteContent[lang] ?? siteContent.en, [lang]);

  useEffect(() => {
    localStorage.setItem("portfolio-lang", lang);
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
  }, [lang]);

  return (
    <Shell content={content} lang={lang} setLang={setLang}>
      <motion.main
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: "easeOut" }}
      >
        <div id="home" className="page-section">
          <Home content={content} />
        </div>
        <div id="about" className="page-section">
          <About content={content} />
        </div>
        <div id="projects" className="page-section">
          <Projects content={content} />
        </div>
        <div id="life" className="page-section">
          <Life content={content} />
        </div>
      </motion.main>
    </Shell>
  );
}
