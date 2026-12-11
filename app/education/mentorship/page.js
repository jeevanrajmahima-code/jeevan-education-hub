import { MessageCircle } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import { siteConfig, waLink } from "@/data/content";

export const metadata = { title: "Mentorship - Jeevan Education HUB" };

export default function MentorshipPage() {
  return (
    <>
      <PageHeader badge="Mentorship" title="Guidance That" highlight="Works.">
        Choosing the right college and course is a big decision. You don&apos;t have to do it alone.
      </PageHeader>

      <section className="mx-auto mt-12 max-w-3xl px-4">
        <div className="glass animate-fadeUp rounded-[2rem] p-8 text-center md:p-12">
          <p className="text-lg leading-relaxed text-white/90 md:text-xl">
            Previously we guided students through EAPCET counselling in AP and Telangana, and many of
            them secured seats in the best colleges. If you would like guidance, contact us directly
            on WhatsApp.
          </p>

          <a
            href={waLink("Hi Jeevan, I need mentorship / counselling guidance.")}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary mt-8 text-lg"
          >
            <MessageCircle className="h-5 w-5" /> Chat on WhatsApp
          </a>
          <p className="mt-4 text-sm text-white/60">{siteConfig.whatsappDisplay}</p>
        </div>
      </section>
    </>
  );
}
