import { createRoot } from "react-dom/client";
import ClothingRailHero, { type RailGarment } from "@/components/ui/product-rail-gallery";
import DoodleCrewFooter from "@/components/ui/doodle-crew-footer";

// The shirts are listed as JSON in index.html, so they can be edited without a rebuild.
const items: RailGarment[] = JSON.parse(document.getElementById("tees")!.textContent!);

createRoot(document.getElementById("rail")!).render(
  <ClothingRailHero
    items={items}
    aria-label="T-shirt designs"
    caption="Pick a shirt to see its front and back."
    autoplay
    onOpenChange={(index) => dispatchEvent(new CustomEvent("rail", { detail: index !== null }))}
  />,
);

const list = (...labels: string[]) => labels.map((label) => ({ label }));

createRoot(document.getElementById("footer")!).render(
  <DoodleCrewFooter
    wordmark="MAHAJAN"
    brand="Naman Mahajan"
    blurb="Packaging and graphic designer in Dewas, India."
    tagline="Need packaging artwork?"
    preset="paper"
    palette={{ accent: "#cf8047" }}
    columns={[
      { title: "Explore", links: [
        { label: "Work", href: "#work" },
        { label: "T-shirts", href: "#tshirts" },
        { label: "Experience", href: "#experience" },
        { label: "Services", href: "#services" },
        { label: "About", href: "#about" },
      ] },
      { title: "Packaging tools", links: list("Illustrator", "CorelDRAW", "ArtiosCAD", "PTC Creo") },
      { title: "Creative tools", links: list("Photoshop, Lightroom", "Premiere Pro, After Effects", "Animate CC, Audition", "Maya, 3ds Max, ZBrush") },
      { title: "Contact", links: [
        { label: "Email", href: "mailto:namanmahajan44@gmail.com" },
        { label: "Behance", href: "https://www.behance.net/namanmahajandesigner" },
        { label: "GitHub", href: "https://github.com/namanmahajan" },
      ] },
    ]}
    actions={[
      { label: "See my work", href: "#work", icon: "star", variant: "outline" },
      // Opens the page's contact window.
      { label: "Let’s talk", icon: "bolt", variant: "solid", onClick: () => document.querySelector<HTMLElement>("[data-ask]")?.click() },
    ]}
    crew={[
      { kind: "yeti", letter: 0, seat: "front", offset: -0.32, name: "Yeti", says: "Is there food in that box?" },
      { kind: "bird", letter: 1, seat: "top", name: "Bird", says: "Did you add bleed?" },
      { kind: "mushroom", letter: 2, seat: "front", offset: 0.12, scale: 0.95, name: "Mushroom", says: "I’m a fun guy." },
      { kind: "kid", letter: 3, seat: "top", name: "Kid", says: "Best seat in the house!" },
      { kind: "ghost", letter: 6, seat: "behind", name: "Ghost", says: "Boo! Outline your fonts." },
      { kind: "cat", letter: 6, seat: "front", offset: 0.45, flip: true, name: "Cat", says: "Nice cursor." },
    ]}
    copyright="© 2026 Naman Mahajan"
    legal={[]}
    socials={[]}
  />,
);
