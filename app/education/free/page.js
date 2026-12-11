import Link from "next/link";
import { FileText, PlayCircle, ArrowRight } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import AdSlot from "@/components/AdSlot";

export const metadata = { title: "Free Resources - Jeevan Education HUB" };

export default function FreeResources() {
  return (
    <>
      <PageHeader badge="FREE" title="Free" highlight="Resources">
        Choose PDFs or videos. Everything here is free for students.
      </PageHeader>

      <section className="mx-auto mt-12 flex max-w-3xl flex-col gap-8 px-4">
        <Link href="/education/pdfs" className="glass glass-hover flex items-center gap-5 rounded-[2rem] p-8">
          <FileText className="h-14 w-14 shrink-0 text-brand" />
          <div className="flex-1">
            <h3 className="text-2xl font-extrabold text-gold">PDFs</h3>
            <p className="mt-1 text-white/80">10th Class, Inter 1st Year and Inter 2nd Year materials.</p>
          </div>
          <ArrowRight className="h-6 w-6 text-brand" />
        </Link>

        <Link href="/education/videos" className="glass glass-hover flex items-center gap-5 rounded-[2rem] p-8">
          <PlayCircle className="h-14 w-14 shrink-0 text-brand" />
          <div className="flex-1">
            <h3 className="text-2xl font-extrabold text-gold">Videos</h3>
            <p className="mt-1 text-white/80">Subject-wise video lessons for 10th and Inter.</p>
          </div>
          <ArrowRight className="h-6 w-6 text-brand" />
        </Link>

        <AdSlot />
      </section>
    </>
  );
}
