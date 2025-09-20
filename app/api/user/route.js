import pool from '@/lib/db'
import { NextResponse } from 'next/server'

export async function PUT(req) {
  try {
    const { id, eposta, isim, soyisim, profil_foto } = await req.json()

    if (!id) {
      return NextResponse.json({ error: 'Kullanıcı ID zorunlu' }, { status: 400 })
    }

    const fields = []
    const values = []
    let paramIndex = 1

    if (eposta !== undefined) {
      fields.push(`eposta = $${paramIndex++}`)
      values.push(eposta)
    }
    if (isim !== undefined) {
      fields.push(`isim = $${paramIndex++}`)
      values.push(isim)
    }
    if (soyisim !== undefined) {
      fields.push(`soyisim = $${paramIndex++}`)
      values.push(soyisim)
    }
    if (profil_foto !== undefined) {
      fields.push(`profil_foto = $${paramIndex++}`)
      values.push(profil_foto)
    }

    if (fields.length === 0) {
      return NextResponse.json({ error: 'Güncellenecek alan yok' }, { status: 400 })
    }

    values.push(id)

    const query = `
      UPDATE kullanici_bilgileri
      SET ${fields.join(', ')}
      WHERE id = $${paramIndex}
    `

    const result = await pool.query(query, values)

    if (result.rowCount > 0) {
      return NextResponse.json({ message: 'Kullanıcı güncellendi' }, { status: 200 })
    } else {
      return NextResponse.json({ error: 'Kullanıcı bulunamadı' }, { status: 404 })
    }
  } catch (error) {
    console.error('Veritabanı güncelleme hatası:', error)
    return NextResponse.json({ error: 'Sunucu hatası' }, { status: 500 })
  }
}
