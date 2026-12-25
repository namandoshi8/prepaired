import { Geist, Geist_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/components/AuthProvider";
import { getCurrentUser } from "@/utils/auth";
import { Toaster } from "@/components/ui/sonner";
import { ThemeProvider } from "@/components/ThemeProvider";
import { paletteScript } from "@/components/PaletteSwitcher";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const display = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
});

export const viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f7f4ee" },
    { media: "(prefers-color-scheme: dark)", color: "#f7f4ee" },
  ],
};

export const metadata = {
  title: "prepAIred",
  description: "AI assisted Mock Interview",
};

export default async function RootLayout({ children }) {
  const user = await getCurrentUser();
  return (
    <AuthProvider user={user}>
      <html lang="en" suppressHydrationWarning>
        <head>
          <script dangerouslySetInnerHTML={{ __html: paletteScript }} />
          <link rel="icon" href="/brand/favicon.ico" sizes="48x48" />
          <link rel="icon" type="image/png" sizes="32x32" href="/brand/favicon-32.png" />
          <link rel="icon" type="image/png" sizes="16x16" href="/brand/favicon-16.png" />
          <link rel="apple-touch-icon" sizes="180x180" href="/brand/apple-touch-icon.png" />
          <link rel="manifest" href="/site.webmanifest" />
        </head>
        <body
          className={`${geistSans.variable} ${geistMono.variable} ${display.variable} flex min-h-dvh flex-col antialiased`}
        >
          <ThemeProvider>
            <Toaster />
            {children}
          </ThemeProvider>
        </body>
      </html>
    </AuthProvider>
  );
}
