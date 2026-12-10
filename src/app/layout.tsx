import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import ThemeProvider from "@/components/ThemeProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Pinaka Advisory | Your Strategic Consulting Partner",
  description: "End-to-end documentation support and consulting for government funding schemes, subsidies, tax benefits, startups, and MSMEs across India.",
};

const themeInitScript = `
(function() {
  try {
    var supported = ['light', 'dark'];
    var params = new URLSearchParams(window.location.search);
    var urlTheme = (params.get('theme') || '').toLowerCase();
    if (supported.indexOf(urlTheme) !== -1) {
      document.documentElement.setAttribute('data-theme', urlTheme);
      return;
    }
    var cached = (localStorage.getItem('pinaka_site_theme') || '').toLowerCase();
    if (supported.indexOf(cached) !== -1) {
      document.documentElement.setAttribute('data-theme', cached);
    }
  } catch (e) {}
})();
`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-theme="light"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-full flex flex-col">
        <ThemeProvider />
        {children}
      </body>
    </html>
  );
}
