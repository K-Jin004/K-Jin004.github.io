import { Camera, Dog, Dumbbell, Plane } from "lucide-react";
import FadeIn from "../components/FadeIn.jsx";
import PageHeader from "../components/PageHeader.jsx";

const icons = [Dumbbell, Camera, Plane, Dog];

export default function Life({ content }) {
  const { lifePage, life } = content;

  return (
    <>
      <PageHeader
        eyebrow={lifePage.eyebrow}
        title={lifePage.title}
        description={lifePage.description}
      />

      <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="grid gap-4 sm:grid-cols-2">
          {life.map((item, index) => {
            const Icon = icons[index] ?? Dumbbell;
            return (
              <FadeIn key={item.title} delay={index * 0.08}>
                <article className="min-h-56 rounded-md border border-line bg-panel/68 p-6 transition hover:-translate-y-1 hover:border-gold/45 hover:bg-panel/88">
                  <div className="mb-5 grid size-11 place-items-center rounded-md bg-gold/12 text-gold">
                    <Icon size={21} />
                  </div>
                  <h2 className="text-2xl font-semibold text-white">{item.title}</h2>
                  <p className="mt-4 leading-7 text-cream/78">{item.text}</p>
                </article>
              </FadeIn>
            );
          })}
        </div>
      </section>
    </>
  );
}
