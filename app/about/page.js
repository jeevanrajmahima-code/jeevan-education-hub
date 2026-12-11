import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import Icon from "@/components/Icon";
import { siteConfig } from "@/data/content";

export const metadata = { title: "About - Jeevan Education HUB" };

const services = [
  { icon: "code", title: "Web Designing", text: "Modern, fast and mobile-friendly websites." },
  { icon: "smartphone", title: "App Designing", text: "Clean mobile apps built with Flutter." },
  { icon: "video", title: "Video Editing", text: "YouTube videos, reels and brand content." },
  { icon: "trending", title: "Digital Marketing", text: "Helping brands grow online." },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader badge="About" title="The Story Behind" highlight="JEH">
        A student-turned-creator building education and technology together.
      </PageHeader>

      <section className="mx-auto mt-12 max-w-4xl px-4">
        <div className="glass animate-fadeUp rounded-[2rem] p-8 md:p-12">
          <h2 className="text-2xl font-extrabold text-gold">My story</h2>
          <p className="mt-4 text-lg leading-relaxed text-white/90">
            I&apos;m Jeevan, a BBA graduate and the creator of the Jeevan Education YouTube channel.
            After completing an internship I realised that a corporate job was not the path for me.
            I chose to build my own startup instead, combining what I love most: helping students
            learn, and creating digital products.
          </p>
          <h2 className="mt-8 text-2xl font-extrabold text-gold">Our vision</h2>
          <p className="mt-4 text-lg leading-relaxed text-white/90">
            Education × Technology. Jeevan Education HUB gives students free and premium study
            resources, while our startup division helps businesses and creators grow with websites,
            apps, video editing and digital marketing.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={siteConfig.youtube} target="_blank" rel="noopener noreferrer" className="btn-primary">
              Watch on YouTube
            </a>
            <Link href="/contact" className="btn-ghost">
              Work with us
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto mt-16 max-w-6xl px-4">
        <h2 className="text-center text-3xl font-extrabold">
          What we <span className="text-brand">do</span>
        </h2>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s, i) => (
            <div
              key={s.title}
              className="glass glass-hover animate-fadeUp rounded-3xl p-6 text-center"
              style={{ animationDelay: `${i * 100}ms` }}
            >
              <Icon name={s.icon} className="mx-auto h-10 w-10 text-brand" />
              <h3 className="mt-4 text-lg font-bold text-gold">{s.title}</h3>
              <p className="mt-2 text-sm text-white/80">{s.text}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
