// =====================================================================
//  EDIT THIS FILE TO CHANGE YOUR WEBSITE CONTENT
//  (links, numbers, project text, PDFs, videos). No other file needed.
// =====================================================================

export const siteConfig = {
  name: "Jeevan Education HUB",

  // WhatsApp number in international format (91 = India), no + or spaces
  whatsapp: "918790998588",
  whatsappDisplay: "+91 87909 98588",

  email: "jeevan.bimart@gmail.com",

  // TODO: replace with your real links
  youtube: "https://www.youtube.com/@YOUR_CHANNEL_NAME",
  playStore: "https://play.google.com/store/apps/details?id=YOUR_APP_PACKAGE_NAME",
};

export function waLink(text = "Hi Jeevan, I visited your website.") {
  return `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(text)}`;
}

// ---------- Home page numbers ----------
export const stats = [
  { value: "30K+", label: "YouTube Community" },
  { value: "10K+", label: "Students Guided" },
  { value: "2K+", label: "Community Members" }, // TODO: confirm what this number is
  { value: "1", label: "Vision", sub: "Education × Technology" },
];

// ---------- Scrolling strip (home + startup) ----------
// Put your GIFs/videos in the  public/media  folder, then add:
//   { src: "/media/1.gif", label: "Video 1" }
// Without src, a nice placeholder box is shown.
export const heroMedia = [
  { label: "Video 1" },
  { label: "Video 2" },
  { label: "Video 3" },
  { label: "Video 4" },
  { label: "Video 5" },
  { label: "Video 6" },
];

// ---------- Startup page services ----------
export const agencyServices = [
  { icon: "code", label: "Web Development" },
  { icon: "video", label: "Video Editing" },
  { icon: "palette", label: "Graphic Design" },
  { icon: "trending", label: "Digital Marketing" },
];

export const techServices = [
  { icon: "smartphone", label: "Mobile App" },
  { icon: "globe", label: "Web App" },
  { icon: "boxes", label: "Digital Products" },
  { icon: "rocket", label: "Our Projects" },
];

// ---------- Projects ----------
export const projects = [
  {
    no: "01",
    title: "Editing Portfolio",
    desc: "Our video editing work and creative content portfolio.",
    details:
      "A collection of YouTube videos, reels and brand content edited by our team. New work is added regularly.",
    tags: ["Video Editing", "YouTube", "Content"],
    icon: "video",
    href: "#editing-portfolio",
    cta: "View Project",
  },
  {
    no: "02",
    title: "JEH Website",
    desc: "Official website for JEH - Education, Startup and Projects.",
    details:
      "The website you are looking at. Built with Next.js and designed to work on mobile and laptop.",
    tags: ["Web", "Next.js", "Responsive"],
    icon: "globe",
    href: "/",
    cta: "View Project",
  },
  {
    no: "03",
    title: "JEH Learning App",
    desc: "An educational platform for students with learning resources and premium PDFs.",
    details:
      "Our Android app built with Flutter and Firebase, with SSC and Inter study materials for students.",
    tags: ["EdTech", "Mobile App", "Flutter"],
    icon: "smartphone",
    href: siteConfig.playStore,
    external: true,
    cta: "View on Play Store",
  },
];

// Editing portfolio videos. Paste YouTube links in "url".
export const editingVideos = [
  { title: "Video 1", url: "" },
  { title: "Video 2", url: "" },
  { title: "Video 3", url: "" },
  { title: "Video 4", url: "" },
  { title: "Video 5", url: "" },
  { title: "Video 6", url: "" },
];

// =====================================================================
//  EDUCATION: PDFs, VIDEOS, ENTRANCE EXAMS
//
//  A folder looks like:   { name: "Maths", children: [ ... ] }
//  A file looks like:     { name: "Chapter 1 Notes", url: "https://..." }
//  Empty folders show "files coming soon" automatically.
//
//  Example (inside a subject's children):
//     { name: "Chapter 1 - Real Numbers", url: "https://firebasestorage.googleapis.com/..." }
// =====================================================================

const folders = (names) => names.map((name) => ({ name, children: [] }));

export const freePdfs = [
  {
    name: "10th Class",
    children: folders([
      "Telugu",
      "Hindi",
      "English",
      "Mathematics",
      "Physical Science",
      "Biological Science",
      "Social Studies",
    ]),
  },
  {
    name: "Inter 1st Year",
    children: folders([
      "Mathematics 1A",
      "Mathematics 1B",
      "Physics",
      "Chemistry",
      "Botany",
      "Zoology",
      "English",
      "Telugu",
    ]),
  },
  {
    name: "Inter 2nd Year",
    children: folders([
      "Mathematics 2A",
      "Mathematics 2B",
      "Physics",
      "Chemistry",
      "Botany",
      "Zoology",
      "English",
      "Telugu",
    ]),
  },
];

export const freeVideos = [
  {
    name: "10th Class",
    children: folders([
      "Telugu",
      "Hindi",
      "English",
      "Mathematics",
      "Physical Science",
      "Biological Science",
      "Social Studies",
    ]),
  },
  {
    name: "Inter",
    children: folders(["Mathematics", "Physics", "Chemistry", "Botany", "Zoology"]),
  },
];
// Video file example:  { name: "Real Numbers - Lesson 1", url: "https://www.youtube.com/watch?v=XXXXXXXXXXX" }

export const entranceExams = [
  {
    name: "EAPCET (EAMCET)",
    children: [
      { name: "AP Previous Year Chapter-wise Papers", children: [] },
      { name: "TS Previous Year Chapter-wise Papers", children: [] },
      { name: "TS Previous 10 Years Question Papers", children: [] },
      { name: "Formula Guides", children: [] },
    ],
  },
  { name: "JEE Mains", comingSoon: true },
  { name: "NEET", comingSoon: true },
];
