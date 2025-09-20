"use client";

import React from "react";
import { PieChart, Pie, Cell, Legend, ResponsiveContainer } from "recharts";

const COLORS = ["#0088FE", "#FF8042"];

const data = [
  { name: "Erkek", value: 60 },
  { name: "Kadın", value: 40 },
];

export default function PieChartGender() {
  return (
    <div className="bg-white rounded-xl shadow-lg p-6 flex flex-col items-center">
      <h2 className="text-xl font-semibold mb-4 text-gray-900">Cinsiyete Göre Dağılım</h2>
      <ResponsiveContainer width="100%" height={250}>
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            cx="50%"
            cy="50%"
            outerRadius={80}
            fill="#8884d8"
            label
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
