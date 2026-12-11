import {
  Code,
  Clapperboard,
  Palette,
  TrendingUp,
  Smartphone,
  Globe,
  Boxes,
  Rocket,
  GraduationCap,
  FileText,
  PlayCircle,
  Users,
  BookOpen,
  Trophy,
  Gift,
} from "lucide-react";

const map = {
  code: Code,
  video: Clapperboard,
  palette: Palette,
  trending: TrendingUp,
  smartphone: Smartphone,
  globe: Globe,
  boxes: Boxes,
  rocket: Rocket,
  graduation: GraduationCap,
  pdf: FileText,
  play: PlayCircle,
  users: Users,
  book: BookOpen,
  trophy: Trophy,
  gift: Gift,
};

export default function Icon({ name, className = "h-6 w-6" }) {
  const Cmp = map[name] || Rocket;
  return <Cmp className={className} />;
}
