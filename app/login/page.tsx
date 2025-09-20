// app/login/page.tsx
"use client"

import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { useState } from "react"
import { useRouter } from "next/navigation"

export default function LoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")

  const handleLogin = async () => {
    const res = await fetch("/api/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    })

    if (res.ok) {
      const data = await res.json()
      localStorage.setItem("user", JSON.stringify(data.user))
      router.push("/")
    } else {
      const data = await res.json()
      setError(data?.error || "Giriş başarısız")
    }
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-slate-800 to-gray-900">
      <Card className="w-[400px] shadow-2xl border-none bg-white/10 backdrop-blur-lg text-white">
        <CardContent className="space-y-4 p-6">
          <h2 className="text-2xl font-semibold text-center">Giriş Yap</h2>
          <div>
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              placeholder="fatih@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="bg-white/30 text-white placeholder:text-gray-300"
            />
          </div>
          <div>
            <Label htmlFor="password">Şifre</Label>
            <Input
              id="password"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="bg-white/30 text-white placeholder:text-gray-300"
            />
          </div>
          {error && <p className="text-red-400 text-sm">{error}</p>}
          <Button className="w-full bg-blue-600 hover:bg-blue-700" onClick={handleLogin}>
            Giriş Yap
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
