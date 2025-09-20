"use client";

import React from "react";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from "recharts";

const data = [
  { month: "Oca", çalışan: 50, turnover: 5, headcount: 55 },
  { month: "Şub", çalışan: 52, turnover: 4, headcount: 56 },
  { month: "Mar", çalışan: 53, turnover: 3, headcount: 57 },
  { month: "Nis", çalışan: 54, turnover: 2, headcount: 58 },
  { month: "May", çalışan: 56, turnover: 3, headcount: 59 },
  { month: "Haz", çalışan: 58, turnover: 4, headcount: 60 },
];

export default function BarChartMonthly() {
  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <h2 className="text-xl font-semibold mb-4 text-gray-900">
        Aylara Göre Çalışan Sayısı, Turnover ve Headcount
      </h2>
      <ResponsiveContainer width="100%" height={250}>
        <BarChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="month" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Bar dataKey="çalışan" fill="#0088FE" />
          <Bar dataKey="turnover" fill="#82ca9d" />
          <Bar dataKey="headcount" fill="#ffc658" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
