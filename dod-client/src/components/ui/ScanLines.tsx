export function Scanlines() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-100 opacity-[0.035]"
      style={{
        backgroundImage:
          "repeating-linear-gradient(0deg, #fff 0px, #fff 1px, transparent 1px, transparent 3px)",
      }}
    />
  );
}
