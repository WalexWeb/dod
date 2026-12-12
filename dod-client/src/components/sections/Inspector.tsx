import { useMemo, useState } from "react";
import { m } from "framer-motion";
import { FIELDS } from "../../data/content";
import { useSiteContent } from "../../data/adminContent";

type Range = readonly [start: number, end: number];

const CONT = "·";
const MASK = "▒";

function buildCharCells(bytes: number[]): string[] {
  const decoder = new TextDecoder("utf-8", { fatal: false });
  const out: string[] = [];
  let i = 0;

  while (i < bytes.length) {
    const b = bytes[i];
    let len = 1;
    if (b >= 0x80) {
      if ((b & 0xe0) === 0xc0) len = 2;
      else if ((b & 0xf0) === 0xe0) len = 3;
      else if ((b & 0xf8) === 0xf0) len = 4;
    }
    if (i + len > bytes.length) {
      out.push(".");
      i += 1;
      continue;
    }
    const slice = new Uint8Array(bytes.slice(i, i + len));
    const char = decoder.decode(slice);
    if (char === "\uFFFD" || char.length === 0) {
      out.push(".");
      i += 1;
      continue;
    }
    const cp = char.codePointAt(0) ?? 0;
    out.push(cp < 32 || cp === 127 ? "." : char);
    for (let k = 1; k < len; k++) out.push(CONT);
    i += len;
  }
  return out;
}

export function Inspector() {
  const [selected, setSelected] = useState<number>(0);
  const { date, time } = useSiteContent();

  const fields = useMemo(
    () =>
      FIELDS.map((field) =>
        field[0] === "date"
          ? ([field[0], field[1], date] as const)
          : field[0] === "time"
            ? ([field[0], field[1], time] as const)
            : field,
      ),
    [date, time],
  );

  const bytes = useMemo<number[]>(
    () => fields.flatMap((f) => [...new TextEncoder().encode(`${f[2]}\n`)]),
    [fields],
  );

  const ranges = useMemo<Range[]>(() => {
    let offset = 0;
    return fields.map((f) => {
      const len = new TextEncoder().encode(`${f[2]}\n`).length;
      const range: Range = [offset, offset + len];
      offset += len;
      return range;
    });
  }, [fields]);

  const charCells = useMemo<string[]>(() => buildCharCells(bytes), [bytes]);

  const [start, end] = ranges[selected];
  const inRange = (i: number): boolean => i >= start && i < end;

  const displayAt = (i: number): string => {
    const cell = charCells[i] ?? CONT;
    if (cell === CONT) return CONT;
    return inRange(i) ? cell : MASK;
  };

  return (
    <div className="border border-[#2A2E2A] bg-[#0F120F]">
      <div className="flex justify-between border-b border-[#2A2E2A] px-4 py-2 font-mono text-xs text-[#7A827A]">
        <span>PACKAGE INSPECTOR</span>
        <span>{bytes.length} bytes</span>
      </div>

      <div className="grid sm:grid-cols-[10rem_1fr]">
        <ul className="m-0 list-none border-b border-[#2A2E2A] p-0 sm:border-b-0 sm:border-r">
          {fields.map((f, i) => (
            <li key={f[0]}>
              <button
                onClick={() => setSelected(i)}
                onMouseEnter={() => setSelected(i)}
                className={`w-full border-l-2 px-3 py-2.5 text-left font-mono text-sm transition-colors ${
                  selected === i
                    ? "border-[#F5A623] bg-[#0A0C0A] text-[#D8DED8]"
                    : "border-transparent text-[#7A827A] hover:text-[#D8DED8]"
                }`}
              >
                {selected === i ? "▾" : "▸"} {f[1]}
              </button>
            </li>
          ))}
        </ul>

        <div className="noscroll overflow-x-auto px-3 py-4 font-mono text-xs leading-6">
          {Array.from(
            { length: Math.ceil(bytes.length / 12) },
            (_, row) => row * 12,
          ).map((offset) => {
            const slice = bytes.slice(offset, offset + 12);
            return (
              <div
                key={offset}
                className="grid grid-cols-[3.5rem_36ch_minmax(13rem,1fr)] gap-x-4 whitespace-pre"
              >
                <span className="text-[#4A4F4A]">
                  {offset.toString(16).padStart(4, "0")}
                </span>
                <span className="inline-grid grid-cols-[repeat(12,3ch)]">
                  {slice.map((v, j) => (
                    <span
                      key={j}
                      className={`overflow-hidden text-center ${
                        inRange(offset + j)
                          ? "bg-[#F5A623] text-[#0A0C0A]"
                          : "text-[#4A4F4A]"
                      }`}
                    >
                      {v.toString(16).padStart(2, "0")}
                    </span>
                  ))}
                </span>
                <span className="inline-grid grid-cols-[repeat(14,1.5ch)] justify-start overflow-hidden">
                  {slice.map((_, j) => {
                    const idx = offset + j;
                    return (
                      <span
                        key={j}
                        className={`overflow-hidden text-center ${
                          inRange(idx) ? "text-[#F5A623]" : "text-[#4A4F4A]"
                        }`}
                      >
                        {displayAt(idx)}
                      </span>
                    );
                  })}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      <div className="border-t border-[#2A2E2A] px-4 py-3 text-sm">
        <span className="mr-3 font-mono text-xs text-[#7A827A]">
          {fields[selected][1].toUpperCase()}
        </span>
        <m.span
          key={selected}
          initial={{ opacity: 0, x: 6 }}
          animate={{ opacity: 1, x: 0 }}
          className="font-mono text-[#D8DED8]"
        >
          {fields[selected][2]}
        </m.span>
      </div>
    </div>
  );
}
