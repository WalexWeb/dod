import { m } from "framer-motion";
import { ChevronRight } from "lucide-react";
import { useSiteContent } from "../../data/adminContent";
import { lineReveal } from "../../lib/animations";
import { Inspector } from "./Inspector";
import { Terminal } from "../ui/Terminal";

export function Hero() {
  const { date } = useSiteContent();

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-[#2A2E2A] px-6 pb-20 pt-28 md:px-14 lg:pt-36"
    >
      {/* Техническая сетка на фоне */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.12]"
        style={{
          backgroundImage:
            "linear-gradient(#2A2E2A 1px, transparent 1px), linear-gradient(90deg, #2A2E2A 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />

      <div className="relative">
        {/* Текст + логотип справа */}
        <div className="grid gap-10 mr-10 ml-30 lg:grid-cols-[1fr_auto] lg:items-center">
          {/* Левая колонка — весь текстовый контент */}
          <div>
            <m.div
              variants={lineReveal}
              initial="hidden"
              animate="show"
              custom={0}
              className="mb-6 flex items-center gap-4 font-mono text-sm tracking-[0.2em] text-[#7A827A]"
            >
              <span className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 animate-pulse bg-[#F5A623]" />
                СИСТЕМА АКТИВНА
              </span>
              <span className="hidden sm:inline">/</span>
              <span className="hidden sm:inline">{date}</span>
            </m.div>

            <m.h1
              variants={lineReveal}
              initial="hidden"
              animate="show"
              custom={1}
              className="text-5xl font-black leading-[0.92] tracking-[-0.035em] text-[#E8EDE8] lg:text-6xl"
            >
              ДЕНЬ ОТКРЫТЫХ ДВЕРЕЙ
              <br />
              <span className="text-[#F5A623]">ИИТиТ в ОВД</span>
            </m.h1>

            <m.div
              variants={lineReveal}
              initial="hidden"
              animate="show"
              custom={2}
              className="mt-6 border-l-2 border-[#F5A623] pl-5"
            >
              <p className="text-base font-medium leading-relaxed text-[#9AA39A]">
                Московский ордена Почета университет МВД России имени В.Я.
                Кикотя. <br /> Институт информационных технологий и
                телекоммуникаций в органах внутренних дел.
              </p>
            </m.div>

            <m.div
              variants={lineReveal}
              initial="hidden"
              animate="show"
              custom={3}
              className="mt-6 min-h-6 font-mono text-sm text-[#D8DED8]"
            >
              <span className="text-[#F5A623]">›</span>{" "}
              <span>ДОБРО ПОЖАЛОВАТЬ</span>
            </m.div>

            <m.div
              variants={lineReveal}
              initial="hidden"
              animate="show"
              custom={4}
              className="mt-8 flex flex-wrap gap-3"
            >
              <a
                href="#register"
                className="group flex items-center gap-3 border border-[#F5A623] bg-[#F5A623] px-6 py-3.5 font-mono text-sm font-bold tracking-[0.15em] text-[#0A0C0A] transition hover:bg-transparent hover:text-[#F5A623]"
              >
                ЗАРЕГИСТРИРОВАТЬСЯ
                <ChevronRight className="h-4 w-4 transition group-hover:translate-x-1" />
              </a>
              <a
                href="#program"
                className="flex items-center gap-3 border border-[#2A2E2A] px-6 py-3.5 font-mono text-sm tracking-[0.15em] text-[#9AA39A] transition hover:border-[#F5A623] hover:text-[#F5A623]"
              >
                ПРОГРАММА
              </a>
            </m.div>
          </div>

          {/* Правая колонка — логотип */}
          <m.div
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="hidden lg:flex items-center justify-center"
          >
            <div className="flex aspect-square h-full max-h-105 w-full max-w-105 items-center justify-center p-10">
              <img
                src="/logo.png"
                alt="МосУ МВД России имени В.Я. Кикотя"
                className="max-h-full max-w-full object-contain"
              />
            </div>
          </m.div>
        </div>

        {/* Сетка с Инспектором и Терминалом */}
        <m.div
          className="mt-14 mr-30 ml-30 grid items-stretch gap-20 lg:grid-cols-[minmax(0,1fr)_30rem]"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.7 }}
        >
          <Inspector />
          <Terminal />
        </m.div>
      </div>
    </section>
  );
}
