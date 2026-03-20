"use client"

import { useState, useEffect } from "react"
import { createClient } from "@supabase/supabase-js"
import { init } from "next/dist/compiled/webpack/webpack"

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
)

export default function Home() {
  const [isim, setIsim] = useState("")
  const [fiyat, setFiyat] = useState("")
  const [menu, setMenu] = useState<any[]>([])

  // 🔥 VERİ ÇEKME
  const menuGetir = async () => {
    const { data, error } = await supabase.from("menuler").select("*")

    if (error) {
      console.log(error)
    } else {
      setMenu(data)
    }
  }

  useEffect(() => {
    menuGetir()
  }, [])

  // 🔥 ÜRÜN EKLE
  const urunEkle = async () => {
    if (!isim || !fiyat) {
      alert("Boş bırakma kanka")
      return
    }

    const { error } = await supabase.from("menuler").insert([
      { isim, fiyat }
    ])

    if (error) {
      alert(error.message)
    } else {
      alert("Eklendi 🚀")
      setIsim("")
      setFiyat("")
      menuGetir() // 🔥 EKLEDİKTEN SONRA YENİDEN ÇEK
    }
  }

  return (
    <div className="p-10 text-white">
      <h1 className="text-3xl font-bold">Admin Panel</h1>

      <input
        placeholder="Ürün adı"
        value={isim}
        onChange={(e) => setIsim(e.target.value)}
        className="border p-2 mt-4 block text-black"
      />

      <input
        placeholder="Fiyat"
        value={fiyat}
        onChange={(e) => setFiyat(e.target.value)}
        className="border p-2 mt-2 block text-black"
      />

      <button
        onClick={urunEkle}
        className="bg-green-500 px-4 py-2 mt-3"
      >
        Ürün Ekle
      </button>

      {/* 🔥 MENÜ LİSTE */}
      <div className="mt-10">
        <h2 className="text-xl mb-4">Menü</h2>

        {menu.map((item) => (
          <div key={item.id} className="border p-3 mb-2">
            <p>{item.isim}</p>
            <p>{item.fiyat} TL</p>
          </div>
        ))}
      </div>
    </div>
  )
}
