import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About — Kevin Roy",
  description: "Short bio about who you are, what you do, and what you care about.",
};

export default function About() {
  return (
    <main className="flex flex-1 justify-center px-6 py-24">
      <div className="flex w-full max-w-md flex-col gap-8">
        <div>
          <Link
            href="/"
            className="text-base text-muted underline decoration-transparent underline-offset-4 transition-colors hover:text-foreground hover:decoration-foreground"
          >
            ← back
          </Link>
          <h1 className="mt-6 text-3xl font-bold tracking-tight text-foreground">
            about
          </h1>
        </div>

        <p className="text-base text-muted leading-relaxed">
          Short bio about who you are, what you do, and what you care about. Keep it human.
        </p>
      </div>
    </main>
  );
}
