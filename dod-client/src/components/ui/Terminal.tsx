import { useEffect, useState } from "react";
import { m } from "framer-motion";

export function Terminal() {
  const TERMINAL_LINES = [
    "INIT --INSTITUTE IITT_MVD",
    "LOAD PROFILE: 10.05.03 IBAS / 10.05.05 BIT",
    "STATUS: SECURE_CHANNEL_ESTABLISHED",
    "CHECK ADMISSION_TRACKS...",
    "PORTAL: 10.05.03 / 10.05.05",
    "VERIFY EDUCATION_RECORDS",
    "ACCESS: CANDIDATE_REGISTRATION",
    "MODULE: CYBERSECURITY",
    "LAB: DIGITAL_FORENSICS",
    "TRAINING: PRACTICAL_TASKS",
    "CHANNEL: OPEN_DAY_LIVE",
    "READY FOR CANDIDATES.",
  ];

  const [typedChars, setTypedChars] = useState(() =>
    TERMINAL_LINES.map(() => 0),
  );

  useEffect(() => {
    const timers: number[] = [];
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (prefersReducedMotion) {
      setTypedChars(TERMINAL_LINES.map((line) => line.length));
      return;
    }

    let elapsed = 350;

    TERMINAL_LINES.forEach((line, lineIndex) => {
      for (let charIndex = 1; charIndex <= line.length; charIndex += 1) {
        const timer = window.setTimeout(() => {
          setTypedChars((current) =>
            current.map((count, index) =>
              index === lineIndex ? charIndex : count,
            ),
          );
        }, elapsed);
        timers.push(timer);

        const char = line[charIndex - 1];
        elapsed +=
          char === " " ? 65 : char === "_" ? 42 : 24 + (charIndex % 3) * 4;
      }
      elapsed += 180;
    });

    return () => timers.forEach((timer) => window.clearTimeout(timer));
  }, []);

  const panelIn = {
    hidden: { opacity: 0, y: 12 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4, ease: [0.2, 0.8, 0.2, 1] as const },
    },
  };

  return (
    <m.div
      variants={panelIn}
      initial="hidden"
      animate="show"
      className="relative flex h-full flex-col border border-[#2A2E2A] bg-[#0F120F]"
    >
      <div className="flex items-center justify-between border-b border-[#2A2E2A] px-4 py-2">
        <span className="font-mono text-xs tracking-[0.2em] text-[#7A827A]">
          SYSTEM.LOG
        </span>
        <div className="flex items-center gap-1.5" aria-label="channel status">
          <span className="h-1.5 w-1.5 bg-[#F5A623]" />
          <span className="h-1.5 w-1.5 border border-[#2A2E2A] bg-[#0A0C0A]" />
          <span className="h-1.5 w-1.5 border border-[#2A2E2A] bg-[#0A0C0A]" />
        </div>
      </div>
      <div className="flex-1 space-y-2.5 px-4 py-5 font-mono text-[13px] leading-relaxed sm:text-sm">
        {TERMINAL_LINES.map((line, i) => (
          <p
            key={line}
            className={
              i === TERMINAL_LINES.length - 1
                ? "m-0 text-[#F5A623]"
                : "m-0 text-[#7A827A]"
            }
          >
            <span className="mr-2 text-[#F5A623]">›</span>
            {line.slice(0, typedChars[i])}
            {typedChars[i] > 0 && typedChars[i] < line.length && (
              <span className="ml-0.5 inline-block h-3 w-1.5 animate-pulse bg-[#F5A623] align-middle" />
            )}
            {i === TERMINAL_LINES.length - 1 &&
              typedChars[i] === line.length && (
                <span className="ml-1 inline-block h-3 w-1.5 animate-pulse bg-[#F5A623] align-middle" />
              )}
          </p>
        ))}
      </div>
      <div className="border-t border-[#2A2E2A] px-4 py-3 font-mono text-[10px] tracking-[0.15em] text-[#4A4F4A]">
        SECURE // ENCRYPTED // MVD.SYSTEM
      </div>
    </m.div>
  );
}
