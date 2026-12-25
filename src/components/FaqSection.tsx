import { FAQ } from '../data/faq';

export function FaqSection() {
  return (
    <section id="faq" className="nico-section px-4 sm:px-8 md:px-10 py-14 sm:py-20">
      <h2 className="font-display font-bold text-4xl sm:text-6xl mb-8">Questions</h2>
      <div className="max-w-3xl space-y-3">
        {FAQ.map(({ q, a }) => (
          <details key={q} className="group rounded-[18px] bg-[#F3F3F3] px-5 py-4">
            <summary className="cursor-pointer list-none flex items-center justify-between gap-4 font-semibold">
              <h3>{q}</h3>
              <span aria-hidden="true" className="text-xl transition-transform group-open:rotate-45">+</span>
            </summary>
            <p className="mt-3 text-sm sm:text-base text-[#4B4B4B] leading-relaxed">{a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
