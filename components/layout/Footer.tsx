import { ArrowUp } from "lucide-react";
import { profile } from "@/data/profile";
import { LinkedInIcon } from "@/components/ui/Icon";

export function Footer() {
  return (
    <footer className="relative border-t border-sage/15 bg-deep">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 px-5 py-8 text-sm text-mint/60 sm:flex-row sm:px-8 lg:px-10">
        <p>
          &copy; {profile.name}. Digital Marketing Specialist, {profile.location}.
        </p>
        <div className="flex items-center gap-5">
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 transition-colors hover:text-mint"
          >
            <LinkedInIcon className="size-4" /> LinkedIn
          </a>
          <a href={`mailto:${profile.email}`} className="transition-colors hover:text-mint">
            Email
          </a>
          <a
            href="#home"
            className="inline-flex items-center gap-2 rounded-full border border-sage/30 px-4 py-2 text-mint transition hover:border-sage hover:bg-sage hover:text-deep"
          >
            Back to top <ArrowUp className="size-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
