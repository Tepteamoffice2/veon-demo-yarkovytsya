import type { ImageMetadata } from "astro";

// Кадри готує scripts/crop-images.mjs з оригіналів у src/assets/images.
// Якщо кадру немає, компоненти переходять на суцільну подачу без фото.
const files = import.meta.glob<{ default: ImageMetadata }>("../assets/crops/*.jpg", { eager: true });
const logoFiles = import.meta.glob<{ default: ImageMetadata }>("../assets/images/logo.png", { eager: true });

export type Shot = "facade" | "strip" | "wide";

export const crop = (name: string | undefined, shot: Shot): ImageMetadata | undefined =>
  name ? files[`../assets/crops/${name}--${shot}.jpg`]?.default : undefined;

export const logo: ImageMetadata | undefined = Object.values(logoFiles)[0]?.default;
