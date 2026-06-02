import { useEffect, useState } from "react";
import FadeIn from "../components/FadeIn.jsx";

export default function Home({ content }) {
  const { home } = content;
  const typed = useTypewriter(home.typewriter);

  return (
    <section className="mx-auto grid min-h-[calc(100vh-73px)] max-w-6xl items-center px-4 py-16 sm:px-6 lg:px-8">
      <FadeIn>
        <div className="max-w-4xl">
          <p className="mb-5 inline-flex rounded-md border border-gold/35 bg-gold/15 px-3 py-2 text-xs uppercase tracking-[0.24em] text-cream">
            {home.eyebrow}
          </p>
          <h1 className="text-5xl font-semibold leading-tight text-white sm:text-7xl lg:text-8xl">
            {home.title}
          </h1>
          <div className="mt-8 min-h-[3.5rem] text-3xl font-semibold text-gold sm:text-5xl">
            <span>{typed}</span>
            <span className="ml-1 inline-block h-9 w-px translate-y-1 bg-gold sm:h-12" />
          </div>
        </div>
      </FadeIn>

    </section>
  );
}

function useTypewriter(words) {
  const [wordIndex, setWordIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[wordIndex] ?? "";
    const doneTyping = !deleting && charIndex === current.length;
    const doneDeleting = deleting && charIndex === 0;
    const delay = doneTyping ? 1200 : doneDeleting ? 260 : deleting ? 42 : 72;

    const timer = window.setTimeout(() => {
      if (doneTyping) {
        setDeleting(true);
        return;
      }
      if (doneDeleting) {
        setDeleting(false);
        setWordIndex((index) => (index + 1) % words.length);
        return;
      }
      setCharIndex((index) => index + (deleting ? -1 : 1));
    }, delay);

    return () => window.clearTimeout(timer);
  }, [charIndex, deleting, wordIndex, words]);

  return (words[wordIndex] ?? "").slice(0, charIndex);
}
