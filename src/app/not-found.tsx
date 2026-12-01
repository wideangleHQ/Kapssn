import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-5xl flex-col items-start justify-center px-6 py-16 sm:px-10">
      <p className="text-xs font-semibold uppercase tracking-widest text-[var(--muted)]">
        404
      </p>
      <h1 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
        Page not found
      </h1>
      <p className="mt-2 text-sm text-[var(--muted)]">
        The requested page could not be found.
      </p>
      <Link
        href="/"
        className="mt-6 rounded-md border border-[var(--border)] px-4 py-2 text-sm font-medium transition-colors hover:bg-black/5 dark:hover:bg-white/10"
      >
        Back to home
      </Link>
    </main>
  );
}
