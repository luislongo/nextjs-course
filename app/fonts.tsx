import { Bodoni_Moda, Urbanist } from "next/font/google";

export const serif = Bodoni_Moda({
  subsets: ["latin"],
  variable: "--font-bodoni-moda",
});

export const sans = Urbanist({
  subsets: ["latin"],
  variable: "--font-urbanist",
});
