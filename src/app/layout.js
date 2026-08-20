import localFont from "next/font/local";
import Script from "next/script";
import "./globals.css";
import Providers from "@/components/Providers";
import Navbar from "@/components/Navbar";
import { GoogleAnalytics } from "@next/third-parties/google";

const switzer = localFont({
  src: [
    {
      path: "../../public/fonts/Switzer-Variable.woff2",
      weight: "400",
      style: "normal",
    },
  ],
  variable: "--font-switzer",
});
const font2 = localFont({
  src: [
    {
      path: "../../public/fonts/HI_OiY8KO6hCsQSoAPmtMYebvpA.woff2",
      weight: "400",
      style: "normal",
    },
  ],
  variable: "--font2",
});
const font3 = localFont({
  src: [
    {
      path: "../../public/fonts/-W_gXIrsVjjeyEnPC45qD2NoFPtBE0xCh2AOrR8P.woff2",
      weight: "400",
      style: "normal",
    },
  ],
  variable: "--font3",
});

export const metadata = {
  metadataBase: new URL("https://piyushsirolia.vercel.app/"),
  title: {
    default: "Piyush Sirolia | AI-Powered Fullstack Developer",
    template: "%s | Piyush Sirolia",
  },
  description:
    "Portfolio of Piyush Sirolia, an AI-powered Fullstack Developer specializing in building modern, scalable web applications and intuitive user experiences.",
  keywords: [
    "Piyush Sirolia",
    "AI-powered fullstack developer",
    "Fullstack Developer",
    "React Developer",
    "Next.js Developer",
    "Frontend Developer",
    "Creative Developer",
  ],
  authors: [{ name: "Piyush Sirolia" }],
  creator: "Piyush Sirolia",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://piyushsirolia.vercel.app/",
    siteName: "Piyush Sirolia Portfolio",
    title: "Piyush Sirolia | AI-Powered Fullstack Developer",
    description:
      "Portfolio of Piyush Sirolia, an AI-powered Fullstack Developer specializing in building modern, scalable web applications.",
    images: [
      {
        url: "/images/piyush.jpeg",
        width: 1200,
        height: 630,
        alt: "Piyush Sirolia - AI-Powered Fullstack Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Piyush Sirolia | AI-Powered Fullstack Developer",
    description:
      "Portfolio of Piyush Sirolia, an AI-powered Fullstack Developer specializing in building modern, scalable web applications.",
    creator: "@Coder_Piyush22",
    images: ["/images/piyush.jpeg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`h-full antialiased ${switzer.variable} ${font2.variable} ${font3.variable}`}
    >
      <body className="bg-[#080808] overflow-x-hidden" suppressHydrationWarning>
        {/* Disable browser scroll restoration before React hydrates */}
        <Script id="scroll-restore" strategy="beforeInteractive">
          {`history.scrollRestoration = 'manual';`}
        </Script>
        <Providers>
          {" "}
          <Navbar />
          {children}
        </Providers>
      </body>
      <GoogleAnalytics gaId="G-VTLRLWF199" />
    </html>
  );
}
