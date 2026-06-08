import { Geist, Geist_Mono, Inter, Manrope } from "next/font/google";

import "./globals.css";
import { ThemeProvider } from "@/src/components/theme-provider";
import { cn } from "@/src/lib/utils";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(
        "antialiased",
        fontMono.variable,
        "font-sans",
        inter.variable,
      )}
    >
      <body className="inter.variable">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
