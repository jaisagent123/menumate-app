import type { Metadata } from "next"
import { Geist } from "next/font/google"
import "./globals.css"
import { CartProvider } from "@/components/CartProvider"
import { Toaster } from "react-hot-toast"

const geist = Geist({ subsets: ["latin"], variable: "--font-geist" })

export const metadata: Metadata = {
  title: "MenuMate",
  description: "Order from your favorite restaurants",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${geist.variable} font-sans antialiased bg-gray-50`}>
        <CartProvider>
          {children}
          <Toaster position="bottom-center" toastOptions={{ duration: 2500 }} />
        </CartProvider>
      </body>
    </html>
  )
}
