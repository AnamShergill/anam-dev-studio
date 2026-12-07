import type { Metadata, Viewport } from "next"
import { Inter } from "next/font/google"
import "./globals.css"

const inter = Inter({ subsets: ["latin"] })

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
}

export const metadata: Metadata = {
  title: "Anam Shergill | Web Developer & AI Solutions",
  description: "Building modern websites, responsive web experiences, and AI-powered solutions. Explore my portfolio, projects, and development services.",
  keywords: ["web developer", "AI solutions", "React", "Next.js", "TypeScript", "AI", "portfolio", "Anam Shergill", "full-stack developer", "web development services"],
  authors: [{ name: "Anam Shergill" }],
  creator: "Anam Shergill",
  metadataBase: new URL("https://anam-dev-studio.vercel.app"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Anam Shergill | Web Developer & AI Solutions",
    description: "Building modern websites, responsive web experiences, and AI-powered solutions. Explore my portfolio, projects, and development services.",
    url: "https://anam-dev-studio.vercel.app",
    siteName: "Anam Dev Studio",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/projects/logo.png",
        width: 1200,
        height: 630,
        alt: "Anam Dev Studio - Web Developer & AI Solutions",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Anam Shergill | Web Developer & AI Solutions",
    description: "Building modern websites, responsive web experiences, and AI-powered solutions. Explore my portfolio, projects, and development services.",
    creator: "@AnamShergill",
    images: ["/projects/logo.png"],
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
  icons: {
    icon: [
      { url: "/icon.png", type: "image/png" },
    ],
    apple: [
      { url: "/apple-icon.png", type: "image/png" },
    ],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="overflow-x-hidden">
      <body className={`${inter.className} min-h-screen w-full overflow-x-hidden bg-gray-950`}>{children}</body>
    </html>
  )
}
