import { Outlet } from "react-router-dom";
import NavbarMenuPill from "@/components/navbars/NavbarMenuPill";
import FooterWordmarkLanding from "@/components/sections/footer/FooterWordmarkLanding";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="default" data-card="filled" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarMenuPill
          brand="Corner Pocket"
          navItems={[
            {
              name: "About",
              href: "#about"
            },
            {
              name: "Games",
              href: "#services"
            },
            {
              name: "Rates",
              href: "#pricing"
            },
            {
              name: "Reviews",
              href: "#testimonial"
            },
            {
              name: "Visit Us",
              href: "#contact"
            }
          ]}
          contact={{
            text: "(253) 334-2372",
            href: "tel:(253) 334-2372"
          }}
        />
      </header>
      <main className="flex-grow" data-button="default" data-card="filled" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer" className="relative z-[45]">
        <FooterWordmarkLanding
          brand="Corner Pocket"
          links={[
            {
              text: "About",
              href: "#about"
            },
            {
              text: "Rates",
              href: "#pricing"
            },
            {
              text: "Location & Hours",
              href: "#contact"
            }
          ]}
          tagline="Authentic pool hall in Federal Way, WA. Veteran-owned and open daily until 1 AM."
          copyright="© 2026 Corner Pocket. All rights reserved."
        />
      </footer>
    </div>
  );
}
