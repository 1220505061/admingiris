"use client";

import React, { useEffect, useState } from "react";
import PieChartGender from "../components/PieChartGender";
import BarChartMonthly from "../components/BarChartMonthly";

type User = {
  id: number;
  eposta: string;
  isim?: string;
  profil_foto?: string;
  // Gerekirse diğer alanları da ekle
};

export default function HomePage() {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) setUser(JSON.parse(storedUser));
  }, []);

  return (
    <div className="h-screen overflow-y-auto bg-gray-900 p-8">
      <h1 className="text-5xl font-extrabold mb-4 text-white drop-shadow-lg">
        Hoş Geldiniz{user?.isim ? `, ${user.isim}` : ""}!
      </h1>

      {user?.profil_foto && (
        <img
          src={user.profil_foto}
          alt="Profil Fotoğrafı"
          className="w-24 h-24 rounded-full mb-6 shadow-lg"
        />
      )}

      <section className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
        <PieChartGender />
        <BarChartMonthly />
      </section>

      <section className="max-w-4xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-xl font-semibold mb-2 text-gray-900">Toplam Personel</h3>
          <p className="text-gray-600 text-2xl">12</p>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-xl font-semibold mb-2 text-gray-900">Bugünkü İzinler</h3>
          <p className="text-gray-600 text-2xl">3</p>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-xl font-semibold mb-2 text-gray-900">Bekleyen Talepler</h3>
          <p className="text-gray-600 text-2xl">5</p>
        </div>
      </section>
    </div>
  );
}
