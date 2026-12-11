import Marquee from "@/components/Marquee";
import PageHeader from "@/components/PageHeader";
import DivisionCard from "@/components/DivisionCard";
import { heroMedia, agencyServices, techServices } from "@/data/content";

export const metadata = { title: "Startup - Jeevan Education HUB" };

export default function StartupPage() {
  return (
    <>
      <PageHeader badge="JEH Startup" title="Ideas Into" highlight="Impact." />

      <div className="animate-fadeUp mt-8 px-4" style={{ animationDelay: "200ms" }}>
        <Marquee items={heroMedia} />
      </div>

      <p
        className="animate-fadeUp mx-auto mt-8 max-w-3xl px-4 text-center text-lg font-medium text-white/90 md:text-2xl"
        style={{ animationDelay: "300ms" }}
      >
        Our Digital &amp; Technology Division where we create digital experiences, build solutions and
        launch impactful products.
      </p>

      <section className="mx-auto mt-12 grid max-w-6xl gap-8 px-4 md:grid-cols-2">
        <DivisionCard
          title="Digital Agency"
          desc="Creative and digital solutions to grow your brand online."
          href="/contact"
          icons={agencyServices}
        />
        <DivisionCard
          title="Technology & Products"
          desc="Our own digital products, apps and innovative solutions."
          href="/projects"
          icons={techServices}
          delay={150}
        />
      </section>
    </>
  );
}
