import type { Metadata } from "next";
import { Hero } from "@/components/sections/Hero";
import { Services } from "@/components/sections/Services";
import { ProjectsGrid } from "@/components/sections/ProjectsGrid";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { about, projects } from "@/config/site";

// Reciprocal language links tell search engines that / and /nl are equivalent
// homepages in English and Dutch, rather than duplicate pages.
export const metadata: Metadata = {
    alternates: {
        canonical: "/",
        languages: {
            en: "/",
            nl: "/nl",
            "x-default": "/",
        },
    },
};

// The homepage is intentionally a short, high-level overview — full detail
// for each area of the site lives on its own dedicated page (/about,
// /projects, /timeline, /contact), reached via the CTAs below and the
// primary navigation.
export default function HomePage() {
    const featured = projects.filter((project) => project.featured).slice(0, 2);
    const preview = featured.length > 0 ? featured : projects.slice(0, 2);

    return (
        <>
            <Hero />

            {/* About teaser */}
            <section className="relative py-24 sm:py-32 border-y border-line bg-base-2">
                <Container className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_auto] lg:items-center">
                    <div>
                        <Reveal>
                            <SectionLabel>About</SectionLabel>
                        </Reveal>
                        <Reveal delay={0.08}>
                            <h2 className="mt-5 max-w-xl font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
                                {about.philosophy}
                            </h2>
                        </Reveal>
                        <Reveal delay={0.14}>
                            <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted sm:text-base">{about.bio[0]}</p>
                        </Reveal>
                    </div>
                    <Reveal delay={0.2}>
                        <Button href="/about" variant="secondary">
                            More about veyca.dev
                        </Button>
                    </Reveal>
                </Container>
            </section>

            <Services />

            <ProjectsGrid projects={preview} showViewAll />
        </>
    );
}
