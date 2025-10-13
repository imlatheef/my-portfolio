import './globals.css'

export const metadata = {
  title: 'System 7 - Portfolio',
  description: 'A retro Mac OS inspired portfolio',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <div className="dither-overlay"></div>
        {children}
      </body>
    </html>
  )
}