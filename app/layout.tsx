import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Jura } from "next/font/google"
import "./globals.css"
import localFont from "next/font/local"

const unisonPro = localFont({
  src: '../public/fonts/Unison Pro Bold Round.woff2',
  variable: '--font-unison-pro',
  display: 'swap',
})


const jura = Jura({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-jura",
})

export const metadata: Metadata = {
  title: "Training Camp XII",
  description: "Training Camp XII",
  icons: {
    icon: [
      {
        url: "/icon-light-32x32.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/icon-dark-32x32.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/icon.svg",
        type: "image/svg+xml",
      },
      { url: "/etic-logo.svg", sizes: "any" },
      { url: "/etic-logo.svg", type: "image/x-icon" },
    ],
    apple: "/apple-icon.png",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${jura.variable} ${unisonPro.variable}`} suppressHydrationWarning>
      <body className={`font-sans `} suppressHydrationWarning>
        {children}
      </body>
    </html>
  )
}
