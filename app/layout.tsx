import type { Metadata } from "next"
import "./globals.css"
import { Providers } from "./providers"

export const metadata: Metadata = {
  title: "Support Tool",
  description: "Dark support workspace built with Next.js and HeroUI."
}

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark">
      <body className="bg-base text-primaryText antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
