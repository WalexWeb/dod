import { useState, type FormEvent } from "react";
import { m, AnimatePresence } from "framer-motion";
import { MapPin, Clock, CalendarDays } from "lucide-react";
import { lineReveal } from "../../lib/animations";
import { addRegistration, useSiteContent } from "../../data/adminContent";

export function Registration() {
  const { date, time } = useSiteContent();
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    guests: "1",
  });
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    try {
      const participantType =
        form.guests === "2"
          ? "PARENT"
          : form.guests === "3"
            ? "TEACHER"
            : "APPLICANT";
      await addRegistration(form.name.trim(), participantType);
      setError("");
      setSent(true);
    } catch (submissionError) {
      setError(
        submissionError instanceof Error
          ? submissionError.message
          : "Не удалось сохранить заявку.",
      );
      return;
    }
    setTimeout(() => setSent(false), 5000);
  };

  return (
    <section id="register" className="border-b border-[#2A2E2A] py-16 lg:py-24">
      <div className="mx-auto max-w-350 px-5 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[0.4fr_0.6fr]">
          <m.div
            variants={lineReveal}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
          >
            <p className="mb-3 font-mono text-sm tracking-[0.25em] text-[#F5A623]">
              // 06 — УЧАСТИЕ
            </p>
            <h2 className="text-2xl font-black uppercase leading-tight tracking-tight text-[#E8EDE8] sm:text-4xl">
              РЕГИСТРАЦИЯ
            </h2>
            <p className="mt-5 font-mono text-md leading-relaxed text-[#9AA39A]">
              ЗАПОЛНИТЕ ФОРМУ ДЛЯ РЕГИСТРАЦИИ. <br />
              ДЛЯ ВХОДА НА ТЕРРИТОРИЮ ИНСТИТУТА НЕОБХОДИМ ПАСПОРТ.
            </p>

            <div className="mt-8 space-y-2">
              {[
                { icon: CalendarDays, text: date },
                { icon: Clock, text: time },
                { icon: MapPin, text: "УЛ. КОПТЕВСКАЯ, 63" },
              ].filter(({ text }) => text.trim()).map(({ icon: Icon, text }) => (
                <div
                  key={text}
                  className="flex items-center gap-3 border border-[#2A2E2A] px-4 py-3"
                >
                  <Icon
                    className="h-5 w-5 shrink-0 text-[#F5A623]"
                    strokeWidth={1.5}
                  />
                  <span className="font-mono text-sm tracking-widest text-[#D8DED8]">
                    {text}
                  </span>
                </div>
              ))}
            </div>
          </m.div>

          <m.div
            variants={lineReveal}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
          >
            <form
              onSubmit={handleSubmit}
              className="border border-[#2A2E2A] bg-[#0C0E0C] p-6 sm:p-8"
            >
              <div className="mb-6 flex items-center justify-between border-b border-[#2A2E2A] pb-3">
                <span className="font-mono text-xs tracking-[0.2em] text-[#4A4F4A]">
                  FORM.ACCESS.REQUEST
                </span>
                <span className="h-2 w-2 animate-pulse bg-[#F5A623]" />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <label className="block sm:col-span-2">
                  <span className="mb-1.5 block font-mono text-sm font-bold tracking-[0.2em] text-[#8d968d]">
                    ФИО *
                  </span>
                  <input
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="ИВАНОВ ИВАН ИВАНОВИЧ"
                    className="w-full border border-[#2A2E2A] bg-[#0A0C0A] px-4 py-3 font-mono text-xs text-[#D8DED8] placeholder-[#3A3F3A] outline-none transition focus:border-[#F5A623]"
                  />
                </label>

                <label className="block sm:col-span-2">
                  <span className="mb-1.5 block font-mono text-sm font-bold tracking-[0.2em] text-[#8d968d]">
                    КТО БУДЕТ УЧАСТВОВАТЬ
                  </span>
                  <select
                    value={form.guests}
                    onChange={(e) =>
                      setForm({ ...form, guests: e.target.value })
                    }
                    className="w-full border border-[#2A2E2A] bg-[#0A0C0A] px-4 py-3 font-mono text-sm tracking-wider text-[#D8DED8] outline-none"
                  >
                    <option value="1">Абитуриент</option>
                    <option value="2">Родитель / законный представитель</option>
                    <option value="3">Педагог / представитель школы</option>
                  </select>
                </label>
              </div>

              <button
                type="submit"
                className="mt-6 w-full border border-[#F5A623] bg-[#F5A623] px-6 py-4 font-mono text-sm font-bold tracking-[0.15em] text-[#0A0C0A] transition hover:bg-transparent hover:text-[#F5A623]"
              >
                ПОДАТЬ ЗАЯВКУ
              </button>

              {error && (
                <p
                  role="alert"
                  className="mt-4 border border-red-500/60 bg-red-500/10 px-4 py-3 text-center font-mono text-xs text-red-300"
                >
                  {error}
                </p>
              )}

              <AnimatePresence>
                {sent && (
                  <m.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="mt-4 border border-[#F5A623] bg-[#F5A623]/10 px-4 py-3 text-center font-mono text-xs tracking-wider text-[#F5A623]"
                  >
                    ЗАПРОС ПРИНЯТ.
                  </m.div>
                )}
              </AnimatePresence>
            </form>
          </m.div>
        </div>
      </div>
    </section>
  );
}
