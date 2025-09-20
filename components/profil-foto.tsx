"use client"

import React, { useState, useEffect } from "react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"

type User = {
  id: number
  eposta: string
  isim?: string
  soyisim?: string
  profil_foto?: string
}

export default function ProfilPage() {
  const [user, setUser] = useState<User | null>(null)
  const [eposta, setEposta] = useState("")
  const [isim, setIsim] = useState("")
  const [soyisim, setSoyisim] = useState("")
  const [profilFoto, setProfilFoto] = useState("")
  const [message, setMessage] = useState("")

  useEffect(() => {
    const storedUser = localStorage.getItem("user")
    if (storedUser) {
      const parsedUser: User = JSON.parse(storedUser)
      setUser(parsedUser)
      setEposta(parsedUser.eposta || "")
      setIsim(parsedUser.isim || "")
      setSoyisim(parsedUser.soyisim || "")
      setProfilFoto(parsedUser.profil_foto || "")
    }
  }, [])

  const handleSave = async () => {
    if (!user) return

    const res = await fetch("/api/user", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id: user.id,
        eposta,
        isim,
        soyisim,
        profil_foto: profilFoto,
      }),
    })

    if (res.ok) {
      setMessage("Bilgiler başarıyla güncellendi")
      // localStorage güncelle
      const updatedUser = { ...user, eposta, isim, soyisim, profil_foto: profilFoto }
      localStorage.setItem("user", JSON.stringify(updatedUser))
      setUser(updatedUser)
    } else {
      setMessage("Güncelleme başarısız")
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-transparent">
      <Card className="w-full max-w-md shadow-xl border rounded-2xl px-6 py-8 bg-white/70 backdrop-blur-md">
        <CardHeader>
          <CardTitle className="text-xl font-semibold">Profil Bilgilerini Güncelle</CardTitle>
        </CardHeader>

        <CardContent className="flex flex-col gap-4">
          <Input placeholder="Email" value={eposta} onChange={(e) => setEposta(e.target.value)} />
          <Input placeholder="İsim" value={isim} onChange={(e) => setIsim(e.target.value)} />
          <Input placeholder="Soyisim" value={soyisim} onChange={(e) => setSoyisim(e.target.value)} />
          <Input
            placeholder="Profil Foto URL"
            value={profilFoto}
            onChange={(e) => setProfilFoto(e.target.value)}
          />
        </CardContent>

        <CardFooter className="justify-end">
          <Button onClick={handleSave}>Kaydet</Button>
        </CardFooter>

        {message && <p className="text-center mt-4">{message}</p>}
      </Card>
    </div>
  )
}
