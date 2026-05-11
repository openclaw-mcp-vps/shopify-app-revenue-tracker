import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Shopify App Revenue Tracker — Track Real Revenue Per Install',
  description: 'Connect to Shopify Partner API to track which app installs actually generate revenue vs churn immediately. Optimize your ad spend with real install quality data.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="e7969f94-467e-43a5-b902-eb4054d8b012"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
