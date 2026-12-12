export function makeCode(s: string): string {
  let h = 7;
  for (const c of s) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return h.toString(36).toUpperCase().padStart(6, "0").slice(0, 6);
}

export function makeMatrix(s: string): number[] {
  let h = 0;
  for (const c of s) h = (h * 131 + c.charCodeAt(0)) >>> 0;
  return Array.from({ length: 121 }, () => {
    h = (h * 1664525 + 1013904223) >>> 0;
    return (h >>> 16) & 1;
  });
}
