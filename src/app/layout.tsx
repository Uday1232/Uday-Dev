import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { Navbar, Footer, BackToTop } from "@/components/layout";
import { personalData } from "@/data";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });
const fontHeading = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-heading",
  weight: ["500", "600", "700", "800"],
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f8fafc" },
    { media: "(prefers-color-scheme: dark)", color: "#070a12" },
  ],
};

export const metadata: Metadata = {
  title: `${personalData.name} — ${personalData.title} | Portfolio`,
  description: `${personalData.tagline} Experienced in Java Full Stack (Spring Boot) and JavaScript/TypeScript Full Stack (Next.js, Node.js, React).`,
  keywords: [
    "Uday Badhe",
    "Full Stack Developer",
    "Java Developer",
    "Spring Boot Developer",
    "Next.js Developer",
    "Software Engineer Pune",
    "React",
    "TypeScript",
    "PostgreSQL",
  ],
  authors: [{ name: personalData.name, url: "https://github.com/Uday1232" }],
  creator: personalData.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://uday-dev.vercel.app",
    title: `${personalData.name} — ${personalData.title}`,
    description: personalData.tagline,
    siteName: "Uday.dev",
  },
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className="dark">
      <body className={`${inter.variable} ${fontHeading.variable} font-sans min-h-screen bg-background text-foreground flex flex-col selection:bg-primary/20 selection:text-primary`}>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false} disableTransitionOnChange>
          <div className="relative min-h-screen flex flex-col">
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
            <BackToTop />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
