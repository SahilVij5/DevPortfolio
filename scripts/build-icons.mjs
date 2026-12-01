/**
 * Compiles every icon used on the site into one SVG sprite at public/icons.svg.
 * Runs automatically before `next build` (see "prebuild" in package.json).
 * Keys must match the TechIcon / SocialKind names in content/site.ts.
 */
import { writeFileSync } from "node:fs";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { FileText, IndianRupee, Landmark, Mail, Network, ReceiptText, Webhook } from "lucide-react";
import { FaAws, FaLinkedin } from "react-icons/fa6";
import {
  SiApachekafka, SiCelery, SiDigitalocean, SiDjango, SiDocker, SiFramer, SiGit, SiGithub,
  SiGithubactions, SiGooglecloud, SiJavascript, SiJsonwebtokens, SiKubernetes, SiMongodb,
  SiNextdotjs, SiPostgresql, SiPytest, SiPython, SiRabbitmq, SiRailway, SiReact, SiRedis,
  SiTailwindcss, SiTypescript, SiVercel,
} from "react-icons/si";

const ICONS = {
  python: SiPython, django: SiDjango, drf: SiDjango, celery: SiCelery, api: Network,
  webhook: Webhook, jwt: SiJsonwebtokens, nextjs: SiNextdotjs, react: SiReact,
  typescript: SiTypescript, javascript: SiJavascript, tailwind: SiTailwindcss, motion: SiFramer,
  postgresql: SiPostgresql, mongodb: SiMongodb, redis: SiRedis, aws: FaAws, gcp: SiGooglecloud,
  docker: SiDocker, digitalocean: SiDigitalocean, railway: SiRailway, vercel: SiVercel,
  githubactions: SiGithubactions, git: SiGit, upi: IndianRupee, bank: Landmark, bill: ReceiptText,
  kafka: SiApachekafka, kubernetes: SiKubernetes, rabbitmq: SiRabbitmq, pytest: SiPytest,
  github: SiGithub, linkedin: FaLinkedin, email: Mail, resume: FileText,
};

const PAINT = ["fill", "stroke", "stroke-width", "stroke-linecap", "stroke-linejoin"];

function toSymbol(id, markup) {
  const open = markup.match(/^<svg([^>]*)>/);
  if (!open) throw new Error(`Unexpected markup for ${id}`);
  const attrs = open[1];
  const viewBox = attrs.match(/viewBox="([^"]+)"/)?.[1] ?? "0 0 24 24";
  const paint = PAINT.map((a) => attrs.match(new RegExp(`\\s${a}="([^"]+)"`))?.[0] ?? "").join("");
  const inner = markup.slice(open[0].length, markup.lastIndexOf("</svg>"));
  return `<symbol id="${id}" viewBox="${viewBox}"><g${paint}>${inner}</g></symbol>`;
}

const symbols = Object.entries(ICONS)
  .map(([id, Icon]) => toSymbol(id, renderToStaticMarkup(createElement(Icon))))
  .join("\n");

writeFileSync("public/icons.svg", `<svg xmlns="http://www.w3.org/2000/svg">\n${symbols}\n</svg>\n`);
