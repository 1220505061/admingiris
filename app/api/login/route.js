import pool from '@/lib/db'
import { NextResponse } from 'next/server'

export async function POST(req) {
  try {
    const { email, password } = await req.json()

    const query = `SELECT * FROM kullanici_bilgileri WHERE eposta = $1 AND sifre = $2`
    const values = [email, password]

    const result = await pool.query(query, values)

    if (result.rows.length > 0) {
      const user = { ...result.rows[0] }
      delete user.sifre
      return NextResponse.json({ message: 'Giriş başarılı', user }, { status: 200 })
    } else {
      return NextResponse.json({ error: 'Email veya şifre hatalı' }, { status: 401 })
    }
  } catch (error) {
    console.error('Login hatası:', error)
    return NextResponse.json({ error: 'Sunucu hatası' }, { status: 500 })
  }
}
