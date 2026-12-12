import { m } from "framer-motion";
import { lineReveal } from "../../lib/animations";
import { useSiteContent } from "../../data/adminContent";

export function About() {
  const { date, time } = useSiteContent();

  return (
    <section id="about" className="border-b border-[#2A2E2A] py-16 lg:py-24">
      <div className="mx-auto max-w-350 px-5 lg:px-8">
        {/* Заголовок секции */}
        <m.div
          variants={lineReveal}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="mb-10"
        >
          <p className="mb-3 font-mono text-xs tracking-[0.25em] text-[#F5A623]">
            // 01
          </p>
          <h2 className="text-2xl font-black uppercase leading-tight tracking-tight text-[#E8EDE8] sm:text-4xl">
            О СОБЫТИИ
          </h2>
        </m.div>

        {/* Контент: текст + таблица фактов */}
        <div className="grid gap-10 lg:grid-cols-2 lg:items-start">
          {/* Левая колонка: текст */}
          <m.div
            variants={lineReveal}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="border-l-2 border-[#F5A623] pl-5"
          >
            <p className="text-lg leading-relaxed text-[#9AA39A]">
              День открытых дверей — возможность познакомиться с Институтом
              информационных технологий и телекоммуникаций в органах внутренних
              дел, направлениями его деятельности и особенностями подготовки
              специалистов для подразделений системы МВД России.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-[#9AA39A]">
              Гости смогут узнать о содержании образовательного процесса,
              увидеть тематические демонстрации, пообщаться с представителями
              института и курсантами, а также получить ответы на вопросы о
              поступлении и дальнейшей службе.
            </p>
          </m.div>

          {/* Правая колонка: терминальная панель с фактами */}
          <m.div
            variants={lineReveal}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="border border-[#2A2E2A] bg-[#0F120F]"
          >
            <div className="flex items-center justify-between border-b border-[#2A2E2A] px-4 py-2">
              <span className="font-mono text-xs tracking-[0.2em] text-[#7A827A]">
                EVENT.INFO
              </span>
              <span className="h-1.5 w-1.5 animate-pulse bg-[#F5A623]" />
            </div>

            <dl className="m-0 divide-y divide-[#2A2E2A]">
              {[
                ["Дата", date],
                ["Время", time],
                ["Место", "г. Москва, ул. Коптевская, д. 63"],
              ]
                .filter(([, value]) => value.trim())
                .map(([label, value]) => (
                  <div
                    key={label}
                    className="flex items-baseline justify-between gap-4 px-5 py-4"
                  >
                    <dt className="font-mono text-sm uppercase tracking-[0.15em] text-[#7A827A]">
                      {label}
                    </dt>
                    <dd className="m-0 text-right font-mono text-md text-[#D8DED8]">
                      {value}
                    </dd>
                  </div>
                ))}
            </dl>

            <div className="border-t border-[#2A2E2A] px-4 py-2 font-mono text-[10px] tracking-[0.15em] text-[#4A4F4A]">
              SRC: MOSU.MVD.RF // IITT
            </div>
          </m.div>
        </div>
      </div>
    </section>
  );
}
