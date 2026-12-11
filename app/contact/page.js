import { Mail, MessageCircle } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import ContactForm from "@/components/ContactForm";
import { siteConfig, waLink } from "@/data/content";

export const metadata = { title: "Contact - Jeevan Education HUB" };

export default function ContactPage() {
  return (
    <>
      <PageHeader badge="Contact" title="Let's" highlight="Talk.">
        Tell us what you need. We usually reply within a day.
      </PageHeader>

      <section className="mx-auto mt-12 grid max-w-6xl gap-8 px-4 lg:grid-cols-[1.4fr_1fr]">
        <ContactForm />

        <div className="flex flex-col gap-6">
          <a
            href={waLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="glass glass-hover flex items-center gap-4 rounded-3xl p-6"
          >
            <MessageCircle className="h-9 w-9 text-[#25D366]" />
            <div>
              <p className="font-bold text-gold">WhatsApp</p>
              <p className="text-white/80">{siteConfig.whatsappDisplay}</p>
            </div>
          </a>
          <a
            href={`mailto:${siteConfig.email}`}
            className="glass glass-hover flex items-center gap-4 rounded-3xl p-6"
          >
            <Mail className="h-9 w-9 text-brand" />
            <div>
              <p className="font-bold text-gold">Email</p>
              <p className="break-all text-white/80">{siteConfig.email}</p>
            </div>
          </a>
        </div>
      </section>
    </>
  );
}
