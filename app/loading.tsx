export default function Loading() {
  return (
    <div className="flex min-h-screen items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <span className="grid h-14 w-14 place-items-center rounded-xl bg-gold-sheen bg-[length:200%_auto] text-obsidian animate-sheen">
          <span className="font-display text-2xl font-extrabold">A</span>
        </span>
        <span className="h-1 w-32 overflow-hidden rounded-full bg-smoke">
          <span className="block h-full w-1/2 animate-[drive-in_1.2s_ease-in-out_infinite] bg-gold" />
        </span>
      </div>
    </div>
  );
}
