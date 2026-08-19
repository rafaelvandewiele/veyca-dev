import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <Container className="flex min-h-[70vh] flex-col items-center justify-center pt-40 pb-24 text-center sm:pt-48">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-brand-glow">404</p>
      <h1 className="mt-5 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
        This page doesn&apos;t exist.
      </h1>
      <p className="mt-4 max-w-md text-sm leading-relaxed text-muted">
        The page you&apos;re looking for may have moved or never existed. Head back to the homepage to keep exploring.
      </p>
      <div className="mt-8">
        <Button href="/" variant="primary">
          Back home
        </Button>
      </div>
      <p className="mt-6 text-xs text-muted">
        <Link href="/projects" className="hover:text-ink">
          View projects
        </Link>{" "}
        ·{" "}
        <Link href="/contact" className="hover:text-ink">
          Contact
        </Link>
      </p>
    </Container>
  );
}
