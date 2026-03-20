import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <p className="mb-3 font-mono text-sm text-accent-blue/70">// 404</p>
      <h1 className="mb-4 text-[clamp(2rem,4vw,3.5rem)] font-bold text-text-primary tracking-[-0.02em]">
        Page not found.
      </h1>
      <p className="mb-8 max-w-md text-text-secondary">
        The page you&apos;re looking for doesn&apos;t exist or has been moved.
      </p>
      <Link
        href="/"
        className="inline-flex items-center gap-2 rounded-lg bg-accent-blue px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-accent-blue/85"
      >
        Back to Home
      </Link>
    </div>
  );
}
