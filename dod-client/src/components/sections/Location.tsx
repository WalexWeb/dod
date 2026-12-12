import { m } from "framer-motion";
import {
  ArrowUpRight,
  CalendarDays,
  Clock3,
  MapPin,
  Navigation2,
} from "lucide-react";
import { useSiteContent } from "../../data/adminContent";
import { lineReveal } from "../../lib/animations";

const MAP_SRC = `https://yandex.ru/map-widget/v1/?ll=37.5167%2C55.8283&z=16&pt=37.5167,55.8283,pm2rdm`;

export function Location() {
  const { date, time } = useSiteContent();

  return (
    <section
      id="location"
      className="border-b border-[#2A2E2A] bg-[#0C0E0C] py-16 lg:py-24"
    >
      <div className="mx-auto max-w-350 px-5 lg:px-8">
        <m.div
          variants={lineReveal}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between"
        >
          <div>
            <p className="mb-3 font-mono text-xs tracking-[0.25em] text-[#F5A623]">
              // 04 — КООРДИНАТЫ
            </p>
            <h2 className="text-2xl font-black uppercase leading-tight tracking-tight text-[#E8EDE8] sm:text-4xl">
              МЕСТО
              <br />
              ПРОВЕДЕНИЯ
            </h2>
          </div>
          <div className="flex items-center gap-3 border-l border-[#2A2E2A] pl-4 font-mono text-xs text-[#7A827A]">
            <Navigation2
              size={16}
              className="text-[#F5A623]"
              aria-hidden="true"
            />
            <span>
              ПУНКТ НАЗНАЧЕНИЯ
              <br />
              <span className="text-[#D8DED8]">МОСКВА / КОПТЕВСКАЯ</span>
            </span>
          </div>
        </m.div>

        <div className="grid overflow-hidden border border-[#2A2E2A] bg-[#0A0C0A] lg:grid-cols-[minmax(18rem,0.82fr)_minmax(0,1.8fr)]">
          <m.div
            variants={lineReveal}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="flex flex-col border-b border-[#2A2E2A] p-5 sm:p-7 lg:border-b-0 lg:border-r"
          >
            <div className="mb-8 flex items-center justify-between border-b border-[#2A2E2A] pb-4">
              <span className="font-mono text-xs tracking-widest text-[#7A827A]">
                EVENT / DESTINATION
              </span>
              <MapPin size={16} className="text-[#F5A623]" aria-hidden="true" />
            </div>

            <div className="mb-7">
              <p className="mb-3 font-mono text-xs tracking-widest text-[#7A827A]">
                АДРЕС ОБЪЕКТА
              </p>
              <p className="font-mono text-lg leading-relaxed text-[#E8EDE8] sm:text-xl">
                г. Москва, ул. Коптевская, д. 63
              </p>
            </div>

            <div className="mb-8 grid grid-cols-2 border-y border-[#2A2E2A]">
              <div className="py-4 pr-3">
                <p className="mb-2 flex items-center gap-2 font-mono text-[10px] tracking-widest text-[#7A827A]">
                  <CalendarDays size={13} aria-hidden="true" />
                  ДАТА
                </p>
                <p className="font-mono text-sm text-[#D8DED8]">{date}</p>
              </div>
              <div className="border-l border-[#2A2E2A] py-4 pl-4">
                <p className="mb-2 flex items-center gap-2 font-mono text-[10px] tracking-widest text-[#7A827A]">
                  <Clock3 size={13} aria-hidden="true" />
                  НАЧАЛО
                </p>
                <p className="font-mono text-sm text-[#D8DED8]">{time}</p>
              </div>
            </div>

            <a
              href="https://yandex.ru/maps/?text=%D0%9C%D0%BE%D1%81%D0%BA%D0%B2%D0%B0%2C%20%D1%83%D0%BB.%20%D0%9A%D0%BE%D0%BF%D1%82%D0%B5%D0%B2%D1%81%D0%BA%D0%B0%D1%8F%2C%20%D0%B4.%2063"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-auto flex items-center justify-between border border-[#F5A623] px-4 py-3 font-mono text-xs tracking-wide text-[#F5A623] transition-colors hover:bg-[#F5A623] hover:text-[#0A0C0A]"
            >
              ОТКРЫТЬ МАРШРУТ
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </m.div>

          <m.div
            variants={lineReveal}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="flex min-h-100 flex-col p-2 sm:p-3 lg:min-h-128"
          >
            <div className="flex items-center justify-between border border-[#2A2E2A] border-b-0 px-3 py-2 font-mono text-[10px] tracking-widest text-[#7A827A] sm:px-4">
              <span>MAP FEED / MOSCOW</span>
              <span className="flex items-center gap-2 text-[#F5A623]">
                <span className="h-1.5 w-1.5 bg-[#F5A623]" />
                LIVE
              </span>
            </div>
            <iframe
              src={MAP_SRC}
              title="Карта места проведения"
              loading="lazy"
              className="min-h-88 w-full flex-1 border border-[#2A2E2A] sm:min-h-104"
            />
            <div className="flex flex-wrap justify-between gap-x-4 gap-y-1 border border-[#2A2E2A] border-t-0 px-3 py-2 font-mono text-[10px] tracking-widest text-[#7A827A] sm:px-4">
              <span>55.8283° N / 37.5167° E</span>
              <span>ZOOM 16.0</span>
            </div>
          </m.div>
        </div>
      </div>
    </section>
  );
}
