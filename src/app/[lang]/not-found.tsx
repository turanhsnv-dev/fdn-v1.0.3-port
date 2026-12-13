import { PillLink, Slate } from "@/components/primitives";
import { site } from "@/content/site";

/* Rendered without access to the route language, so it speaks both. */
export default function NotFound() {
  return (
    <main className="shell flex min-h-svh flex-col items-start justify-center gap-8">
      <Slate as="p">404</Slate>
      <h1 className="font-display text-h1">
        Səhifə <em>tapılmadı</em>
      </h1>
      <p lang="en" className="text-soft">
        This page does not exist.
      </p>
      <PillLink href="/az" arrow>
        <span lang="az">{site.wordmark}</span>
      </PillLink>
    </main>
  );
}
