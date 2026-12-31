import art from "@/assets/art-global-bridge.webp";
import { INSTAGRAM } from "@/lib/content";

/** Which products of the shared shop belong to this site. */
export const brand = "rainbow";

export const support = { label: "Message us on Instagram", href: INSTAGRAM.url };

/** Beside the log in and sign up forms, and where an empty account points to. */
export const accountArt = { src: { src: art }, whole: false, line: "One petal, ten happy minutes, one joyful day at a time." };
export const browse = { label: "See the journeys", href: "/#pricing" };
