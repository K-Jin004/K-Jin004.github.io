export default function SectionTitle({ kicker, title, text }) {
  return (
    <div className="mb-8 max-w-3xl">
      <p className="mb-3 font-mono text-xs uppercase tracking-[0.24em] text-coral">
        {kicker}
      </p>
      <h2 className="text-2xl font-semibold text-white sm:text-3xl">{title}</h2>
      {text && <p className="mt-4 leading-7 text-cream/78">{text}</p>}
    </div>
  );
}
