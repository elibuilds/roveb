import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="bg-black text-white min-h-[80vh] flex items-center">
      <div className="mx-auto w-full max-w-2xl px-6 py-10 text-center">
        <div className="text-xl uppercase tracking-[0.4em] text-(--primary-blue)">404</div>
        <h1 className="mt-4 text-4xl font-semibold md:text-6xl">Page not found</h1>
        <p className="mt-4 text-white/70">
          The page you’re looking for doesn’t exist.
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Link
            href="/"
            className="inline-flex justify-center rounded-md border border-(--primary-green) bg-black px-6 py-3 text-sm uppercase tracking-[0.24em] text-(--primary-green) transition hover:bg-(--primary-green) hover:text-black"
          >
            Go Home
          </Link>
          <Link
            href="/projects"
            className="inline-flex justify-center rounded-md border border-white/15 bg-white/[0.03] px-6 py-3 text-sm uppercase tracking-[0.24em] text-white transition hover:bg-white/[0.07]"
          >
            View Projects
          </Link>
        </div>
      </div>
    </div>
  );
}

