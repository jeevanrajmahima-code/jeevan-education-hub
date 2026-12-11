import PageHeader from "@/components/PageHeader";
import FolderBrowser from "@/components/FolderBrowser";
import { entranceExams } from "@/data/content";

export const metadata = { title: "Entrance Exams - Jeevan Education HUB" };

export default function EntrancePage() {
  return (
    <>
      <PageHeader badge="Entrance Exams" title="Crack Your" highlight="Entrance.">
        Previous year papers and formula guides for EAPCET. JEE Mains and NEET are coming soon.
      </PageHeader>
      <div className="mt-12">
        <FolderBrowser tree={entranceExams} kind="pdf" />
      </div>
    </>
  );
}
