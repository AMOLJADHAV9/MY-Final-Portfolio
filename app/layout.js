import './globals.css'

export const metadata = {
  title: 'Amol Jadhav - Portfolio',
  description: 'Professional Web Developer & Android App Developer Portfolio',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
