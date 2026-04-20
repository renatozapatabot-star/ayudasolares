import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'AyudaSolares — Ayuda gratuita para problemas con paneles solares',
  description:
    'Si tus paneles solares no funcionan como te prometieron, aquí te escuchamos. Ayuda gratuita, sin costo, sin compromiso.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  )
}
