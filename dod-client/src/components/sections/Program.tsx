import { m } from "framer-motion";
import { useSiteContent } from "../../data/adminContent";
import { lineReveal } from "../../lib/animations";

export function Program() {
  const { program } = useSiteContent();

  return (
    <section
      id="program"
      className="border-b border-[#2A2E2A] bg-[#0C0E0C] py-16 lg:py-24"
    >
      <div className="mx-auto max-w-350 px-5 lg:px-8">
        <m.div
          variants={lineReveal}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="mb-10"
        >
          <p className="mb-3 font-mono text-xs tracking-[0.25em] text-[#F5A623]">
            // 03 — ПРОТОКОЛ
          </p>
          <h2 className="text-4xl font-black uppercase leading-tight tracking-tight text-[#E8EDE8] sm:text-4xl">
            ПРОГРАММА
            <br />
            МЕРОПРИЯТИЯ
          </h2>
        </m.div>

        <div className="border border-[#2A2E2A]">
          {program.map(({ time, title, place, description }, i) => (
            <m.div
              key={`${time}-${title}-${i}`}
              variants={lineReveal}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              custom={i}
              className={`group grid gap-0 sm:grid-cols-[140px_1fr] ${
                i !== program.length - 1 ? "border-b border-[#2A2E2A]" : ""
              } transition hover:bg-[#F5A623]/5`}
            >
              <div className="flex items-center border-b border-[#2A2E2A] p-4 sm:border-b-0 sm:border-r">
                <span className="font-mono text-lg font-bold text-[#F5A623]">
                  {time}
                </span>
              </div>
              <div className="p-4 sm:px-6">
                <p className="font-mono text-md font-bold tracking-widest text-[#D8DED8]">
                  {title.toUpperCase()}
                </p>
                <p className="mt-1 font-mono text-xs text-[#7A827A]">
                  // {place}
                </p>
                <p className="mt-2 font-mono text-sm leading-relaxed text-[#7A827A]">
                  {description}
                </p>
              </div>
            </m.div>
          ))}
        </div>
      </div>
    </section>
  );
}
