import type { Metadata } from "next";
import { Inter, Sora } from "next/font/google";
import "./globals.css";
import { Providers as WagmiProviders } from "./providers";
import { ThemeProvider } from "./components/ThemeProvider";
import { FloatingNavbar } from "./components/FloatingNavbar";
import { CircularScrollProgress } from "./components/CircularScrollProgress";


const inter = Inter({ subsets: ["latin"] });
const sora = Sora({
  subsets: ["latin"],
  weight: ["600", "800"],
  variable: "--font-sora",
});


export const metadata: Metadata = {
  title: "Sumbangin dApp",
  description: "Platform Donasi Terdesentralisasi",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.className} ${sora.className} bg-transparent`}>
        <WagmiProviders>
          <ThemeProvider attribute="data-theme" defaultTheme="dark">
            <FloatingNavbar />
            {children}
            <CircularScrollProgress />
          </ThemeProvider>
        </WagmiProviders>
      </body>
    </html>
  );
}
