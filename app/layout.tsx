import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, IBM_Plex_Sans } from "next/font/google";
import "./globals.css";

/*
 * One family, two weights. Plex Sans carries the site; its Mono sibling is
 * used once, for the line on the computer's screen, so the match cut from
 * screen to page is the same family changing voice.
 */
const sans = IBM_Plex_Sans({
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500"],
  variable: "--font-plex",
});

const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  display: "swap",
  weight: "400",
  variable: "--font-plex-mono",
});

const title = "Flewidity · Adam and Caroline";
const description =
  "Flewidity is Adam and Caroline. We sort out how businesses run and sell, build software when the right tool doesn't exist, and supply specialist technology to UK organisations.";

/* True only on a production build whose project serves flewidity.com. */
const isLiveSite =
  process.env.VERCEL_ENV === "production" &&
  /^(www\.)?flewidity\.com$/.test(process.env.VERCEL_PROJECT_PRODUCTION_URL ?? "");

export const metadata: Metadata = {
  title,
  description,
  metadataBase: new URL("https://flewidity.com"),
  openGraph: {
    title,
    description,
    url: "https://flewidity.com",
    siteName: "Flewidity",
    locale: "en_GB",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
  // Search engines may index this only once it is the live flewidity.com.
  // While it is on new.flewidity.com for review, they are asked to stay away.
  // Vercel sets the production domain at build time, so redeploy after
  // moving flewidity.com onto this project.
  robots: {
    index: isLiveSite,
    follow: isLiveSite,
  },
};

export const viewport: Viewport = {
  themeColor: "#0a1a2c",
};

/*
 * Runs before first paint. Turns the scroll story on only when JavaScript is
 * available and the visitor has not asked for reduced motion. Without it the
 * page is a plain, static document.
 */
const motionGate = `try{var d=document.documentElement.dataset;d.js='1';if(!matchMedia('(prefers-reduced-motion: reduce)').matches)d.motion='on'}catch(e){}`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-GB"
      className={`${sans.variable} ${mono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: motionGate }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
