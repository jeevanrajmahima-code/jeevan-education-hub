import PageHeader from "@/components/PageHeader";
import DivisionCard from "@/components/DivisionCard";
import { siteConfig } from "@/data/content";

export const metadata = { title: "Education - Jeevan Education HUB" };

export default function EducationPage() {
  return (
    <>
      <PageHeader badge="JEH Education" title="Learn" highlight="Smarter.">
        Free study materials, premium PDFs in our app, entrance exam papers and one-to-one mentorship.
      </PageHeader>

      <section className="mx-auto mt-12 grid max-w-6xl gap-8 px-4 md:grid-cols-2">
        <DivisionCard
          title="Free Resources"
          desc="Free PDFs and videos for 10th Class and Inter students."
          href="/education/free"
          badge="FREE"
        />
        <DivisionCard
          title="SSC (10th Class)"
          desc="Premium SSC PDFs inside our JEH Learning App. Tap to download the app."
          href={siteConfig.playStore}
          external
          delay={100}
        />
        <DivisionCard
          title="Inter"
          desc="Inter 1st and 2nd year PDFs inside our JEH Learning App."
          href={siteConfig.playStore}
          external
          delay={200}
        />
        <DivisionCard
          title="Entrance Exams"
          desc="EAPCET previous year papers, formula guides. JEE Mains and NEET coming soon."
          href="/education/entrance"
          delay={300}
        />
        <div className="md:col-span-2">
          <DivisionCard
            title="Mentorship"
            desc="Personal guidance and counselling to help you reach the best colleges in AP and Telangana."
            href="/education/mentorship"
            delay={400}
          />
        </div>
      </section>
    </>
  );
}
