import { KIT_VERSION, whereItRan } from "@nswp/core";

/** Which build this page is from: the start of the mark the build puts on every page (`nswp-build`), so a copied log can be matched to one. */
export const buildHere = (page: Pick<Document, "querySelector"> = document): string | undefined =>
  page.querySelector<HTMLMetaElement>('meta[name="nswp-build"]')?.content.slice(0, 8);

/** What a log says of where it was made: the browser and the device from the kit's short lists, the kit, and the build. */
export const madeHere = (): { ran: ReturnType<typeof whereItRan>; build?: string } => ({ ran: whereItRan({ kit: KIT_VERSION }), build: buildHere() });
