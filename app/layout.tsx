import './globals.css'
import Sidebar from '@/components/Sidebar'

export const metadata = {
  title: 'Posta Kutusu',
  description: 'Next.js panel',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr">
      <body className="flex">
        <Sidebar />
        <main className="flex-1 bg-gray-900 text-white p-6">{children}</main>
      </body>
    </html>
  )
}