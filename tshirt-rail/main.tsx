import { createRoot } from "react-dom/client";
import ClothingRailHero, { type RailGarment } from "@/components/ui/product-rail-gallery";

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
