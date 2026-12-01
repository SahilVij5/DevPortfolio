import { FileText, Mail } from "lucide-react";
import { FaLinkedin } from "react-icons/fa6";
import { SiGithub } from "react-icons/si";
import type { SocialKind } from "@/content/site";
import { cn } from "@/lib/utils";

export function SocialIcon({ kind, className }: { kind: SocialKind; className?: string }) {
  const cls = cn("size-4 shrink-0", className);
  switch (kind) {
    case "github":
      return <SiGithub className={cls} aria-hidden />;
    case "linkedin":
      return <FaLinkedin className={cls} aria-hidden />;
    case "email":
      return <Mail className={cls} aria-hidden />;
    case "resume":
      return <FileText className={cls} aria-hidden />;
  }
}
