import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "Shubhdeep Sarkar · Full Stack Developer",
  description:
    "Full stack developer in Fort Wayne, Indiana. Web and mobile apps, plus side projects like Tessera and Schema.",
  metadataBase: new URL("https://sarkarshubhdeep.github.io"),
  openGraph: {
    title: "Shubhdeep Sarkar · Full Stack Developer",
    description: "Every layer of the stack, starting with the human.",
    url: "https://sarkarshubhdeep.github.io",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#12161c",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${instrumentSerif.variable} antialiased`}
    >
      <body className="min-h-dvh">
        {children}
        <div className="grain" aria-hidden />
      </body>
    </html>
  );
}
