import { BriefcaseBusiness, CheckCircle2, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import FadeIn from "../components/FadeIn.jsx";
import PageHeader from "../components/PageHeader.jsx";
import SectionTitle from "../components/SectionTitle.jsx";

export default function About({ content }) {
  const { about, experiences, profile, skills } = content;
  const [selectedExperience, setSelectedExperience] = useState(null);
  const featuredSkills = new Set([
    "Python",
    "Go",
    "TypeScript",
    "Next.js",
    "MongoDB",
    "AWS",
    "JavaScript",
    "MySQL",
  ]);

  useEffect(() => {
    if (!selectedExperience) {
      return undefined;
    }

    const previousOverflow = document.body.style.overflow;
    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setSelectedExperience(null);
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleEscape);
    };
  }, [selectedExperience]);

  return (
    <>
      <PageHeader
        eyebrow={about.eyebrow}
        title={about.title}
        description={about.description}
      />

  
      <section className="mx-auto max-w-6xl px-4 pb-14 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="grid gap-3 md:grid-cols-3">
            {profile.highlights.map((item) => (
              <p key={item} className="rounded-md border border-line bg-ink/18 p-4 text-sm leading-6 text-cream/78">
                {item}
              </p>
            ))}
          </div>
        </FadeIn>
      </section>

   
      <section className="mx-auto max-w-6xl px-4 pb-14 sm:px-6 lg:px-8">
        <SectionTitle kicker="Experience" title={about.experienceTitle} />
        <div className="grid gap-5">
          {experiences.map((item, index) => {
            return (
              <FadeIn key={item.title} delay={index * 0.06}>
                <article className="rounded-md border border-line bg-panel/68 transition hover:border-gold/45 hover:bg-panel/88">
                  <button
                    type="button"
                    aria-label={`${about.openExperienceDetails} ${item.title}`}
                    className="focus-ring grid w-full gap-5 rounded-md p-5 text-left sm:grid-cols-[0.9fr_1.4fr] sm:p-6"
                    onClick={() => setSelectedExperience(item)}
                  >
                    <div>
                      <div className="mb-3 inline-flex items-center gap-2 rounded-md border border-gold/30 bg-gold/12 px-3 py-2 text-xs font-medium text-gold">
                        <BriefcaseBusiness size={15} />
                        {item.type}
                      </div>
                      <h2 className="text-2xl font-semibold text-white">{item.title}</h2>
                      <p className="mt-2 text-sm text-cream/70">{item.org}</p>
                      <p className="mt-3 font-mono text-sm text-cream">{item.period}</p>
                    </div>
                    <div className="self-center">
                      <div className="flex items-start justify-between gap-4">
                        <p className="leading-7 text-cream/82">{item.description}</p>
                      </div>
                      <p className="mt-3 text-xs text-gold">{about.detailsHint}</p>
                    </div>
                  </button>
                </article>
              </FadeIn>
            );
          })}
        </div>
      </section>

      <AnimatePresence>
        {selectedExperience && (
          <motion.div
            className="fixed inset-0 z-[80] grid place-items-center bg-ink/72 px-4 py-6 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-labelledby="experience-modal-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            onClick={() => setSelectedExperience(null)}
          >
            <motion.div
              className="w-full max-w-2xl rounded-md border border-line bg-panel/95 p-5 shadow-glow sm:p-6"
              initial={{ opacity: 0, y: 18, scale: 0.96, filter: "blur(8px)" }}
              animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: 12, scale: 0.97, filter: "blur(6px)" }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              onClick={(event) => event.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-4">
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.08, duration: 0.24, ease: "easeOut" }}
                >
                  <p className="mb-3 inline-flex items-center gap-2 rounded-md border border-gold/30 bg-gold/12 px-3 py-2 text-xs font-medium text-gold">
                    <BriefcaseBusiness size={15} />
                    {selectedExperience.type}
                  </p>
                  <h2 id="experience-modal-title" className="text-2xl font-semibold text-white">
                    {selectedExperience.title}
                  </h2>
                  <p className="mt-2 text-sm text-cream/70">{selectedExperience.org}</p>
                  <p className="mt-3 font-mono text-sm text-cream">{selectedExperience.period}</p>
                </motion.div>
                <button
                  type="button"
                  className="focus-ring grid size-10 shrink-0 place-items-center rounded-md border border-line text-cream/74 transition hover:border-gold/45 hover:bg-gold/10 hover:text-gold"
                  onClick={() => setSelectedExperience(null)}
                  aria-label={about.closeExperienceDetails}
                >
                  <X size={18} />
                </button>
              </div>

              <motion.p
                className="mt-5 leading-7 text-cream/82"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.13, duration: 0.24, ease: "easeOut" }}
              >
                {selectedExperience.description}
              </motion.p>
              <motion.div
                className="mt-5 grid gap-3"
                initial="hidden"
                animate="show"
                variants={{
                  hidden: {},
                  show: {
                    transition: {
                      delayChildren: 0.18,
                      staggerChildren: 0.07,
                    },
                  },
                }}
              >
                {selectedExperience.points.map((point) => (
                  <motion.div
                    key={point}
                    className="flex gap-3 text-sm leading-7 text-cream/76"
                    variants={{
                      hidden: { opacity: 0, x: -10 },
                      show: { opacity: 1, x: 0 },
                    }}
                    transition={{ duration: 0.22, ease: "easeOut" }}
                  >
                    <CheckCircle2 className="mt-1 shrink-0 text-gold" size={17} />
                    <span>{point}</span>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <section className="border-t border-line bg-ink/18">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
          <SectionTitle kicker={about.skillsKicker} title={about.skillsTitle} />
          <div className="flex flex-wrap gap-3">
            {skills.map((skill) => {
              const isFeatured = featuredSkills.has(skill);

              return (
                <span
                  key={skill}
                  className={`rounded-md border px-3 py-2 text-sm transition ${
                    isFeatured
                      ? "border-gold/60 bg-gold/16 font-semibold text-gold shadow-[0_0_24px_rgba(219,144,85,0.16)] hover:border-gold hover:bg-gold/22"
                      : "border-line bg-ink/18 text-cream/78 hover:border-gold/45 hover:text-gold"
                  }`}
                >
                  {skill}
                </span>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
