import localFont from "next/font/local";

export const manrope = localFont({
  src: "../../public/medien/manrope-latin-wght-normal.woff2",
  weight: "200 800",
  variable: "--manrope",
  display: "swap",
});
export const newsreader = localFont({
  src: [
    {
      path: "../../public/medien/newsreader-latin-wght-normal.woff2",
      weight: "200 800",
      style: "normal",
    },
    {
      path: "../../public/medien/newsreader-latin-wght-italic.woff2",
      weight: "200 800",
      style: "italic",
    },
  ],
  variable: "--newsreader",
  display: "swap",
  adjustFontFallback: "Times New Roman",
});
