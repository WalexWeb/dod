import { useState } from "react";
import { m, AnimatePresence, LayoutGroup } from "framer-motion";
import { useSiteContent } from "../../data/adminContent";
import { lineReveal } from "../../lib/animations";

export function Specialties() {
  const [active, setActive] = useState(0);
  const { specializations } = useSiteContent();
  const item = specializations[active];

  if (!item) return null;

  return (
    <section id="areas" className="border-b border-[#2A2E2A] py-16 lg:py-24">
      <div className="mx-auto max-w-350 px-5 lg:px-8">
        <m.div
          variants={lineReveal}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="mb-10"
        >
          <p className="mb-3 font-mono text-sm tracking-[0.25em] text-[#F5A623]">
            // 02 — МОДУЛИ
          </p>
          <h2 className="text-2xl font-black uppercase leading-tight tracking-tight text-[#E8EDE8] sm:text-4xl">
            НАПРАВЛЕНИЯ
            <br />
            ПОДГОТОВКИ
          </h2>
        </m.div>

        <m.div
          variants={lineReveal}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          <div className="grid border border-[#2A2E2A] bg-[#0F120F] md:grid-cols-[16rem_1fr] lg:grid-cols-[20rem_1fr]">
            {/* Левая панель со списком */}
            <div className="flex flex-col border-b border-[#2A2E2A] md:border-b-0 md:border-r">
              <LayoutGroup>
                {specializations.map((s, i) => (
                  <button
                    key={s.id}
                    onClick={() => setActive(i)}
                    className={`relative px-5 py-4 text-left font-mono text-sm transition-colors border-l-2 ${
                      active === i
                        ? "border-[#F5A623] bg-[#0A0C0A] text-[#F5A623]"
                        : "border-transparent text-[#7A827A] hover:text-[#D8DED8]"
                    }`}
                  >
                    {active === i && (
                      <m.span
                        layoutId="active-tab"
                        className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#F5A623] md:bottom-auto md:right-auto md:top-0 md:h-full md:w-0.5"
                      />
                    )}
                    <span className="mr-3 text-[10px] opacity-70">
                      0{i + 1}
                    </span>
                    {s.short}
                  </button>
                ))}
              </LayoutGroup>
            </div>

            {/* Правая панель с описанием */}
            <div className="p-6 md:p-10 min-h-75">
              <AnimatePresence mode="wait">
                <m.div
                  key={active}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.25 }}
                >
                  <div className="mb-4 font-mono text-xs text-[#7A827A]">
                    СПЕЦИАЛЬНОСТЬ {item.code} · {item.specialty}
                  </div>
                  <h3 className="mb-4 text-2xl font-bold leading-tight text-[#E8EDE8]">
                    {item.title}
                  </h3>
                  <p className=" font-mono text-base leading-relaxed text-[#9AA39A]">
                    {item.desc}
                  </p>
                </m.div>
              </AnimatePresence>
            </div>
          </div>
        </m.div>
      </div>
    </section>
  );
}
