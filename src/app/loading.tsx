export default function Loading() {
  return (
    <main
      className="mx-auto flex min-h-dvh w-full max-w-5xl items-center justify-center px-6 py-16"
      aria-busy="true"
      aria-live="polite"
    >
      <p className="text-sm text-[var(--muted)]">Loading...</p>
    </main>
  );
}
