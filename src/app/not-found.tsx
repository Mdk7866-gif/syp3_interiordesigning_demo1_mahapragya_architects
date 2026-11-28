import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto w-full max-w-6xl px-5 py-16">
      <h1 className="font-serif text-4xl text-foreground">Page not found</h1>
      <p className="mt-4 text-muted">That page is not part of this demo.</p>
      <Link href="/projects" className="mt-6 inline-block text-sm text-foreground underline">
        Back to projects
      </Link>
    </div>
  );
}
