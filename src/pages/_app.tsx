import type { AppProps } from "next/app";
import { manrope, newsreader } from "@/lib/fonts";
import "../app/globals.css";

export default function App({ Component, pageProps }: AppProps) {
  return (
    <>
      <style>{`:root{--manrope:${manrope.style.fontFamily};--newsreader:${newsreader.style.fontFamily}}`}</style>
      <Component {...pageProps} />
    </>
  );
}
