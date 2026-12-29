import localFont from "next/font/local";

const oswald = localFont({
  src: [
    { path: "./font-files/oswald-500.woff2", weight: "500" },
    { path: "./font-files/oswald-600.woff2", weight: "600" },
  ],
  display: "swap",
  preload: false,
});
const workSans = localFont({
  src: [
    { path: "./font-files/work-sans-400.woff2", weight: "400" },
    { path: "./font-files/work-sans-600.woff2", weight: "600" },
  ],
  display: "swap",
  preload: false,
});
const libreCaslon = localFont({
  src: [
    { path: "./font-files/libre-caslon-text-400.woff2", weight: "400" },
    { path: "./font-files/libre-caslon-text-700.woff2", weight: "700" },
  ],
  display: "swap",
  preload: false,
});
const sourceSans = localFont({
  src: [
    { path: "./font-files/source-sans-3-400.woff2", weight: "400" },
    { path: "./font-files/source-sans-3-600.woff2", weight: "600" },
  ],
  display: "swap",
  preload: false,
});
const openSans = localFont({
  src: [
    { path: "./font-files/open-sans-400.woff2", weight: "400" },
    { path: "./font-files/open-sans-600.woff2", weight: "600" },
  ],
  display: "swap",
  preload: false,
});
const playfair = localFont({
  src: [
    { path: "./font-files/playfair-display-500.woff2", weight: "500" },
    { path: "./font-files/playfair-display-600.woff2", weight: "600" },
  ],
  display: "swap",
  preload: false,
});
const poppins = localFont({
  src: [
    { path: "./font-files/poppins-400.woff2", weight: "400" },
    { path: "./font-files/poppins-600.woff2", weight: "600" },
  ],
  display: "swap",
  preload: false,
});
const roboto = localFont({
  src: [
    { path: "./font-files/roboto-400.woff2", weight: "400" },
    { path: "./font-files/roboto-700.woff2", weight: "700" },
  ],
  display: "swap",
  preload: false,
});
const montserrat = localFont({
  src: [
    { path: "./font-files/montserrat-400.woff2", weight: "400" },
    { path: "./font-files/montserrat-600.woff2", weight: "600" },
  ],
  display: "swap",
  preload: false,
});
const raleway = localFont({
  src: [
    { path: "./font-files/raleway-400.woff2", weight: "400" },
    { path: "./font-files/raleway-600.woff2", weight: "600" },
  ],
  display: "swap",
  preload: false,
});
const ptSans = localFont({
  src: [
    { path: "./font-files/pt-sans-400.woff2", weight: "400" },
    { path: "./font-files/pt-sans-700.woff2", weight: "700" },
  ],
  display: "swap",
  preload: false,
});
const ptSerif = localFont({
  src: [
    { path: "./font-files/pt-serif-400.woff2", weight: "400" },
    { path: "./font-files/pt-serif-700.woff2", weight: "700" },
  ],
  display: "swap",
  preload: false,
});
const cormorant = localFont({
  src: [
    { path: "./font-files/cormorant-garamond-500.woff2", weight: "500" },
    { path: "./font-files/cormorant-garamond-600.woff2", weight: "600" },
  ],
  display: "swap",
  preload: false,
});
const libreFranklin = localFont({
  src: [
    { path: "./font-files/libre-franklin-400.woff2", weight: "400" },
    { path: "./font-files/libre-franklin-600.woff2", weight: "600" },
  ],
  display: "swap",
  preload: false,
});
const dmSerif = localFont({
  src: [{ path: "./font-files/dm-serif-display-400.woff2", weight: "400" }],
  display: "swap",
  preload: false,
});
const lato = localFont({
  src: [
    { path: "./font-files/lato-400.woff2", weight: "400" },
    { path: "./font-files/lato-700.woff2", weight: "700" },
  ],
  display: "swap",
  preload: false,
});
const bebas = localFont({
  src: [{ path: "./font-files/bebas-neue-400.woff2", weight: "400" }],
  display: "swap",
  preload: false,
});
const rubik = localFont({
  src: [
    { path: "./font-files/rubik-400.woff2", weight: "400" },
    { path: "./font-files/rubik-600.woff2", weight: "600" },
  ],
  display: "swap",
  preload: false,
});
const cinzel = localFont({
  src: [
    { path: "./font-files/cinzel-500.woff2", weight: "500" },
    { path: "./font-files/cinzel-600.woff2", weight: "600" },
  ],
  display: "swap",
  preload: false,
});
const libreBaskerville = localFont({
  src: [
    { path: "./font-files/libre-baskerville-400.woff2", weight: "400" },
    { path: "./font-files/libre-baskerville-700.woff2", weight: "700" },
  ],
  display: "swap",
  preload: false,
});
const sourceSerif = localFont({
  src: [
    { path: "./font-files/source-serif-4-500.woff2", weight: "500" },
    { path: "./font-files/source-serif-4-600.woff2", weight: "600" },
  ],
  display: "swap",
  preload: false,
});

const FONTS: Record<
  string,
  { className: string; style: { fontFamily: string } }
> = {
  Oswald: oswald,
  "Work Sans": workSans,
  "Libre Caslon Text": libreCaslon,
  "Source Sans 3": sourceSans,
  "Open Sans": openSans,
  "Playfair Display": playfair,
  Poppins: poppins,
  Roboto: roboto,
  Montserrat: montserrat,
  Raleway: raleway,
  "PT Sans": ptSans,
  "PT Serif": ptSerif,
  "Cormorant Garamond": cormorant,
  "Libre Franklin": libreFranklin,
  "DM Serif Display": dmSerif,
  Lato: lato,
  "Bebas Neue": bebas,
  Rubik: rubik,
  Cinzel: cinzel,
  "Libre Baskerville": libreBaskerville,
  "Source Serif 4": sourceSerif,
};

export function lawDemoFontFamily(name: string): string {
  return FONTS[name]?.style.fontFamily ?? sourceSans.style.fontFamily;
}

export function lawDemoFontClassNames(heading: string, body: string): string {
  const headingClass = FONTS[heading]?.className ?? sourceSerif.className;
  const bodyClass = FONTS[body]?.className ?? sourceSans.className;
  return `${headingClass} ${bodyClass}`;
}
