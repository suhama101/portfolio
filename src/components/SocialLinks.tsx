import { BookOpen, Github, Linkedin } from "lucide-react";
import { resumeData } from "../data";

const profiles = [
  { label: "GitHub", href: resumeData.socials.github, Icon: Github },
  { label: "LinkedIn", href: resumeData.socials.linkedin, Icon: Linkedin },
  { label: "Medium", href: resumeData.socials.medium, Icon: BookOpen },
];

export function SocialLinks({
  variant,
}: {
  variant: "icons" | "labels" | "both";
}) {
  return profiles.map(({ label, href, Icon }) => (
    <a
      key={href}
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={variant === "icons" ? label : undefined}
    >
      {variant !== "labels" && <Icon size={variant === "icons" ? 17 : 15} />}
      {variant === "both" && " "}
      {variant !== "icons" && label}
    </a>
  ));
}
