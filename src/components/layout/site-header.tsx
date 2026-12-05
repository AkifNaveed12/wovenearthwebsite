import { AnnouncementBar } from "./announcement-bar";
import { DesktopNavigation } from "./desktop-navigation";
import { MobileNavigation } from "./mobile-navigation";

export function SiteHeader() {
  return (
    <header className="site-header">
      <AnnouncementBar />
      <div
        className="mx-auto px-[var(--content-padding)]"
        style={{ maxWidth: "var(--content-max-width)" }}
      >
        {/* Desktop navigation — hidden on mobile */}
        <DesktopNavigation />
        {/* Mobile header + drawer — hidden on desktop */}
        <MobileNavigation />
      </div>
    </header>
  );
}
