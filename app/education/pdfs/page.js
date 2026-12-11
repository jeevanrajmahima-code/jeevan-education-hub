import PageHeader from "@/components/PageHeader";
import FolderBrowser from "@/components/FolderBrowser";
import { freePdfs } from "@/data/content";

export const metadata = { title: "Free PDFs - Jeevan Education HUB" };

export default function PdfsPage() {
  return (
    <>
      <PageHeader badge="FREE" title="Free" highlight="PDFs">
        Pick your class, then your subject, then open the PDF.
      </PageHeader>
      <div className="mt-12">
        <FolderBrowser tree={freePdfs} kind="pdf" />
      </div>
    </>
  );
}
