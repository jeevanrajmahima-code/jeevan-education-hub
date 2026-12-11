import PageHeader from "@/components/PageHeader";
import FolderBrowser from "@/components/FolderBrowser";
import { freeVideos } from "@/data/content";

export const metadata = { title: "Free Videos - Jeevan Education HUB" };

export default function VideosPage() {
  return (
    <>
      <PageHeader badge="FREE" title="Free" highlight="Videos">
        Pick your class, then your subject, then watch the video on YouTube.
      </PageHeader>
      <div className="mt-12">
        <FolderBrowser tree={freeVideos} kind="video" />
      </div>
    </>
  );
}
