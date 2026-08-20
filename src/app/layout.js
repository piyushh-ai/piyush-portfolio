import localFont from "next/font/local";
import Script from "next/script";
import "./globals.css";
import Providers from "@/components/Providers";
import Navbar from "@/components/Navbar";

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
  title: "Piyush Sirolia - Portfolio",
  description: "Portfolio of Piyush Sirolia",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`h-full antialiased ${switzer.variable} ${font2.variable} ${font3.variable}`}>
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
    </html>
  );
}
