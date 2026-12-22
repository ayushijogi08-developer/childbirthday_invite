export function SectionPlaceholder() {
  return (
    <div
      aria-hidden="true"
      className="min-h-[100svh] w-full flex items-center justify-center bg-sky/50"
    >
      <div className="h-8 w-8 rounded-full border-2 border-navy/40 border-t-transparent animate-spin" />
    </div>
  );
}
