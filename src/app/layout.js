import { Space_Grotesk, IBM_Plex_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-ibm-plex-mono",
  display: "swap",
});

export const metadata = {
  title: "APEX CAPITAL — High-Frequency Trading",
  description: "Apex Capital executes 2.3M trades daily across 47 venues at a median latency of 23.4μs. Precision. Speed. Discipline.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${ibmPlexMono.variable} scroll-smooth`}
    >
      <head>
        <link rel="stylesheet" href="https://unpkg.com/splitting/dist/splitting.css" />
      </head>
      <body>
        {children}
        
        {/* Load Three.js before interactive for particle network */}
        <Script
          src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"
          strategy="beforeInteractive"
        />
        
        {/* Load Splitting.js for scroll reveals */}
        <Script
          src="https://unpkg.com/splitting/dist/splitting.min.js"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
