'use client'
import { useState } from 'react'
import Link from 'next/link'
import {
  FaHome,
  FaInbox,
  FaPaperPlane,
  FaCheckCircle,
  FaCalendarAlt,
  FaUser,
  FaSignInAlt
} from 'react-icons/fa'

export default function Sidebar() {
  const [open, setOpen] = useState(true)

  return (
    <div className={`bg-gray-800 text-white min-h-screen ${open ? 'w-64' : 'w-20'} transition-all duration-500`}>
      <button onClick={() => setOpen(!open)} className="p-4 text-xl">☰</button>

      <ul className="mt-4 space-y-4">
        <li className="px-4 flex items-center gap-2">
          <FaHome /> {open && <Link href="/">Ana Sayfa</Link>}
        </li>
        <li className="px-4 flex items-center gap-2">
          <FaInbox /> {open && <Link href="/gelen-kutusu">Gelen Kutusu</Link>}
        </li>
        <li className="px-4 flex items-center gap-2">
          <FaPaperPlane /> {open && <Link href="/giden-kutusu">Giden Kutusu</Link>}
        </li>
        <li className="px-4 flex items-center gap-2">
          <FaCheckCircle /> {open && <Link href="/tamamlananlar">Tamamlananlar</Link>}
        </li>
        <li className="px-4 flex items-center gap-2">
          <FaCalendarAlt /> {open && <Link href="/izin-talebi">Yıllık İzin Talebi</Link>}
        </li>
        <li className="px-4 flex items-center gap-2">
          <FaUser /> {open && <Link href="/profil">Profil</Link>}
        </li>
        {/* Login linki en sona eklendi */}
        <li className="px-4 flex items-center gap-2">
          <FaSignInAlt /> {open && <Link href="/login">Giriş Yap</Link>}
        </li>
      </ul>
    </div>
  )
}
