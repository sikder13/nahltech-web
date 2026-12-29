import {
  Bebas_Neue,
  Cinzel,
  Cormorant_Garamond,
  DM_Serif_Display,
  Lato,
  Libre_Baskerville,
  Libre_Caslon_Text,
  Libre_Franklin,
  Montserrat,
  Open_Sans,
  Oswald,
  Playfair_Display,
  Poppins,
  PT_Sans,
  PT_Serif,
  Raleway,
  Roboto,
  Rubik,
  Source_Sans_3,
  Source_Serif_4,
  Work_Sans,
} from "next/font/google";

const oswald = Oswald({
  subsets: ["latin"],
  display: "swap",
  preload: false,
  weight: ["500", "600"],
});
const workSans = Work_Sans({
  subsets: ["latin"],
  display: "swap",
  preload: false,
  weight: ["400", "600"],
});
const libreCaslon = Libre_Caslon_Text({
  subsets: ["latin"],
  display: "swap",
  preload: false,
  weight: ["400", "700"],
});
const sourceSans = Source_Sans_3({
  subsets: ["latin"],
  display: "swap",
  preload: false,
  weight: ["400", "600"],
});
const openSans = Open_Sans({
  subsets: ["latin"],
  display: "swap",
  preload: false,
  weight: ["400", "600"],
});
const playfair = Playfair_Display({
  subsets: ["latin"],
  display: "swap",
  preload: false,
  weight: ["500", "600"],
});
const poppins = Poppins({
  subsets: ["latin"],
  display: "swap",
  preload: false,
  weight: ["400", "600"],
});
const roboto = Roboto({
  subsets: ["latin"],
  display: "swap",
  preload: false,
  weight: ["400", "700"],
});
const montserrat = Montserrat({
  subsets: ["latin"],
  display: "swap",
  preload: false,
  weight: ["400", "600"],
});
const raleway = Raleway({
  subsets: ["latin"],
  display: "swap",
  preload: false,
  weight: ["400", "600"],
});
const ptSans = PT_Sans({
  subsets: ["latin"],
  display: "swap",
  preload: false,
  weight: ["400", "700"],
});
const ptSerif = PT_Serif({
  subsets: ["latin"],
  display: "swap",
  preload: false,
  weight: ["400", "700"],
});
const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  display: "swap",
  preload: false,
  weight: ["500", "600"],
});
const libreFranklin = Libre_Franklin({
  subsets: ["latin"],
  display: "swap",
  preload: false,
  weight: ["400", "600"],
});
const dmSerif = DM_Serif_Display({
  subsets: ["latin"],
  display: "swap",
  preload: false,
  weight: ["400"],
});
const lato = Lato({
  subsets: ["latin"],
  display: "swap",
  preload: false,
  weight: ["400", "700"],
});
const bebas = Bebas_Neue({
  subsets: ["latin"],
  display: "swap",
  preload: false,
  weight: ["400"],
});
const rubik = Rubik({
  subsets: ["latin"],
  display: "swap",
  preload: false,
  weight: ["400", "600"],
});
const cinzel = Cinzel({
  subsets: ["latin"],
  display: "swap",
  preload: false,
  weight: ["500", "600"],
});
const libreBaskerville = Libre_Baskerville({
  subsets: ["latin"],
  display: "swap",
  preload: false,
  weight: ["400", "700"],
});
const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  display: "swap",
  preload: false,
  weight: ["500", "600"],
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
