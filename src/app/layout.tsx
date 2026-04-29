import './globals.css'
import Navbar from '@/components/Navbar'

export const metadata = {
  title: 'My Blog',
  description: 'Next.js Blog UI Project',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-white text-black">
        <Navbar />
        <main className="max-w-5xl mx-auto">
          {children}
        </main>
      </body>
    </html>
  )
}