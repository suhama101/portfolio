import {SocialLinks} from "./SocialLinks";
import { resumeData } from "../data";

export function SiteFooter() {
  return (
    <footer className="footer section-wrap">
      <span>
        © {new Date().getFullYear()} {resumeData.name}
      </span>
      <div>
        <SocialLinks variant="labels" />
        <a href={`mailto:${resumeData.email}`}>Email</a>
      </div>
    </footer>
  );
}
