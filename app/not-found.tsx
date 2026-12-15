import Button from '../components/ui/Button';

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] items-center bg-ink text-white">
      <div className="mx-auto w-full max-w-3xl px-6 py-16 text-center">
        <p className="eyebrow text-blue">Error 404</p>
        <h1 className="mt-6 text-display font-medium">
          This page has <span className="accent text-green">moved on.</span>
        </h1>
        <p className="mx-auto mt-6 max-w-md text-white/65">
          The page you&rsquo;re looking for doesn&rsquo;t exist. Try one of these instead.
        </p>

        <div className="mt-10 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
          <Button href="/">Go home</Button>
          <Button href="/projects" variant="outline">
            View projects
          </Button>
        </div>
      </div>
    </div>
  );
}
