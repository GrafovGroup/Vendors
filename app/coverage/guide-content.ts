import type { CityArea } from "./city-index";
import type { ServiceId } from "@/lib/services";
import { cityGuides } from "./city-guides";
import { cityPhotoAlts } from "./city-photo-alts";
import { cityDetailAlts } from "./city-detail-alts";

type LocalText = readonly [english: string, french: string];

export type TownGuide = {
  context: LocalText;
  tip: LocalText;
  services: readonly ServiceId[];
  sourceUrl: string;
  sourceLabel: LocalText;
  alt: LocalText;
};

export function guideContent(area: CityArea, french: boolean) {
  const index = french ? 1 : 0;
  if (area.town) {
    const guide = area.town;
    return {
      intro: guide.context[index], services: guide.services, alt: guide.alt[index],
      tip: guide.tip[index], source: { label: guide.sourceLabel[index], url: guide.sourceUrl },
      detailAlt: undefined,
    };
  }
  const guide = cityGuides[area.slug];
  return {
    intro: guide[french ? "fr" : "en"], services: guide.services,
    alt: cityPhotoAlts[area.slug][index], detailAlt: cityDetailAlts[area.slug][index],
    tip: undefined, source: undefined,
  };
}
