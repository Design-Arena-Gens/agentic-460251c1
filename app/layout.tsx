import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'GauOrganics - AI कॉल सेंटर',
  description: 'स्वचालित बल्क कॉलिंग एजेंट - GauOrganics उत्पादों के लिए',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="hi">
      <body>{children}</body>
    </html>
  )
}
