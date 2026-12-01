import { IndianRupee, Landmark, Network, ReceiptText, Webhook, type LucideIcon } from "lucide-react";
import type { IconType } from "react-icons";
import { FaAws } from "react-icons/fa6";
import {
  SiApachekafka,
  SiCelery,
  SiDigitalocean,
  SiDjango,
  SiDocker,
  SiFramer,
  SiGit,
  SiGithubactions,
  SiGooglecloud,
  SiJavascript,
  SiJsonwebtokens,
  SiKubernetes,
  SiMongodb,
  SiNextdotjs,
  SiPostgresql,
  SiPytest,
  SiPython,
  SiRabbitmq,
  SiRailway,
  SiReact,
  SiRedis,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
} from "react-icons/si";
import type { TechIcon as TechIconName } from "@/content/site";
import { cn } from "@/lib/utils";

const ICONS: Record<TechIconName, IconType | LucideIcon> = {
  python: SiPython,
  django: SiDjango,
  drf: SiDjango,
  celery: SiCelery,
  api: Network,
  webhook: Webhook,
  jwt: SiJsonwebtokens,
  nextjs: SiNextdotjs,
  react: SiReact,
  typescript: SiTypescript,
  javascript: SiJavascript,
  tailwind: SiTailwindcss,
  motion: SiFramer,
  postgresql: SiPostgresql,
  mongodb: SiMongodb,
  redis: SiRedis,
  aws: FaAws,
  gcp: SiGooglecloud,
  docker: SiDocker,
  digitalocean: SiDigitalocean,
  railway: SiRailway,
  vercel: SiVercel,
  githubactions: SiGithubactions,
  git: SiGit,
  upi: IndianRupee,
  bank: Landmark,
  bill: ReceiptText,
  kafka: SiApachekafka,
  kubernetes: SiKubernetes,
  rabbitmq: SiRabbitmq,
  pytest: SiPytest,
};

export function TechIcon({ name, className }: { name: TechIconName; className?: string }) {
  const Icon = ICONS[name];
  return <Icon className={cn("size-3.5 shrink-0", className)} aria-hidden />;
}
