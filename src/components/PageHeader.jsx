export default function PageHeader({ eyebrow, title, description }) {
  return (
    <section className="mx-auto max-w-6xl px-4 pb-10 pt-14 sm:px-6 sm:pb-14 sm:pt-20 lg:px-8">
      <p className="mb-4 font-mono text-xs uppercase tracking-[0.28em] text-gold">
        {eyebrow}
      </p>
      <h1 className="max-w-4xl text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl">
        {title}
      </h1>
      <p className="mt-5 max-w-2xl text-base leading-8 text-cream/82 sm:text-lg">
        {description}
      </p>
    </section>
  );
}
