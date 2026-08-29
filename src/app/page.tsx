import { Hero } from "@/components/sections/Hero";
import { Services } from "@/components/sections/Services";
import { ProjectsGrid } from "@/components/sections/ProjectsGrid";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { about, projects } from "@/config/site";

// The homepage is intentionally a short, high-level overview — full detail
// for each area of the site lives on its own dedicated page (/about,
// /projects, /timeline, /contact), reached via the CTAs below and the
// primary navigation.
export default function HomePage() {
  const featured = projects.filter((p) => p.featured).slice(0, 2);
  const preview = featured.length > 0 ? featured : projects.slice(0, 2);
    <!-- Google Tag Manager -->
    <script>(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
    new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
    j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
    'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
    })(window,document,'script','dataLayer','GTM-TK749KBB');</script>
    <!-- End Google Tag Manager -->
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
