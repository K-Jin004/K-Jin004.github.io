import FadeIn from "../components/FadeIn.jsx";
import PageHeader from "../components/PageHeader.jsx";

export default function Projects({ content }) {
  const { projects, projectsPage } = content;

  return (
    <>
      <PageHeader
        eyebrow={projectsPage.eyebrow}
        title={projectsPage.title}
        description={projectsPage.description}
      />

      <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="grid gap-4 md:grid-cols-3">
          {projects.map((project, index) => (
            <FadeIn key={project.name} delay={index * 0.08}>
              <article className="h-full rounded-md border border-line bg-panel/68 p-5 transition hover:-translate-y-1 hover:border-gold/45 hover:bg-panel/88">
                <h2 className="text-xl font-semibold text-white">{project.name}</h2>
                <p className="mt-3 text-xs text-gold">{project.stack}</p>
                <p className="mt-5 text-sm leading-7 text-cream/78">{project.description}</p>
              </article>
            </FadeIn>
          ))}
        </div>
      </section>
    </>
  );
}
