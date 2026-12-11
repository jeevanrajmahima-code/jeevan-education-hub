import "./globals.css";
import { Montserrat } from "next/font/google";
import { MessageCircle } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { waLink } from "@/data/content";

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap",
});

export const metadata = {
  title: "Jeevan Education HUB - Learn. Build. Grow.",
  description:
    "A platform for students, creators and future leaders through Education, Digital Solutions and Technology Products.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${montserrat.variable} font-sans`}>
        <div className="marble-bg" />
        <Navbar />
        <main className="min-h-screen pb-10">{children}</main>
        <Footer />

        {/* Floating WhatsApp button */}
        <a
          href={waLink()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          className="wa-float fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl transition hover:scale-110"
        >
          <MessageCircle className="h-7 w-7" />
        </a>
      </body>
    </html>
  );
}
