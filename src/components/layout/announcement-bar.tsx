import Link from "next/link";
import { siteConfig } from "@/config/site";

export function AnnouncementBar() {
  const { text, linkLabel, linkHref } = siteConfig.announcement;

  return (
    <div
      role="banner"
      className="announcement-bar"
      aria-label="Announcement"
    >
      <p className="flex items-center gap-2 text-center">
        <span>{text}</span>
        {linkLabel && (
          <>
            <span aria-hidden="true">·</span>
            <Link
              href={linkHref}
              className="underline underline-offset-2 hover:no-underline font-medium transition-all duration-150"
            >
              {linkLabel}
            </Link>
          </>
        )}
      </p>
    </div>
  );
}
