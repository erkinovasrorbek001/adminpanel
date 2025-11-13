"use client";

import React from "react";
import { DollarSign, Users, AlertTriangle, Clock, BarChart3 } from "lucide-react";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

export default function Dashboard() {
  const monthlyData = [
    { name: "Yan", sales: 4000, visitors: 2400 },
    { name: "Fev", sales: 3000, visitors: 1398 },
    { name: "Mar", sales: 2000, visitors: 9800 },
    { name: "Apr", sales: 2780, visitors: 3908 },
    { name: "May", sales: 1890, visitors: 4800 },
    { name: "Iyun", sales: 2390, visitors: 3800 },
    { name: "Iyul", sales: 3490, visitors: 4300 },
  ];

  const stats = [
    {
      title: "Bugungi savdo",
      value: "UZS 0",
      subtitle: "+12.5% O‘tgan haftaga nisbatan",
      color: "text-green-500",
      icon: <DollarSign className="w-4 h-4 text-gray-400" />,
    },
    {
      title: "Jami mijozlar",
      value: "0",
      icon: <Users className="w-4 h-4 text-gray-400" />,
    },
    {
      title: "Past qoldiq",
      value: "0",
      color: "text-red-500",
      icon: <AlertTriangle className="w-4 h-4 text-gray-400" />,
    },
    {
      title: "Muddati o‘tgan qarzlar",
      value: "0",
      icon: <Clock className="w-4 h-4 text-gray-400" />,
    },
  ];

  const weeklyData = [
    { name: "Dsh", uv: 15 },
    { name: "Ssh", uv: 45 },
    { name: "Chr", uv: 10 },
    { name: "Pay", uv: 20 },
    { name: "Jum", uv: 30 },
    { name: "Sha", uv: 25 },
    { name: "Yak", uv: 18 },
  ];

  return (
    <div className="flex min-h-screen bg-black text-white">
      {/* Sidebar */}
    <aside className="w-64 bg-[#111] p-4 flex flex-col">
  <h1 className="text-xl font-bold mb-6">Qurilish CRM</h1>
  <nav className="flex flex-col gap-2">
    {[
      { name: "Bosh sahifa", link: "Dash" },
      { name: "Sotuv (POS)", link: "./Sotuv" },
      { name: "Birliklar", link: "/birliklar" },
      { name: "Mahsulotlar", link: "/mahsulotlar" },
      { name: "Ombor", link: "/ombor" },
      { name: "Sotuvlar", link: "/sotuvlar" },
      { name: "Hisobotlar", link: "/hisobotlar" },
      { name: "Nasiyachilar", link: "/nasiyachilar" },
      { name: "Sozlamalar", link: "/Sozlama" },
    ].map((item, i) => (
      <a
        key={i}
        href={item.link}
        className={`px-3 py-2 rounded-md block text-left ${
          i === 0
            ? "bg-orange-600 text-white" // “Sotuv (POS)” aktiv holatda
            : "hover:bg-[#1f1f1f] text-gray-300"
        }`}
      >
        {item.name}
      </a>
    ))}
  </nav>
</aside>


      {/* Main content */}
      <main className="flex-1 p-6 bg-[#0f0f0f]">
        <h2 className="text-2xl font-semibold mb-4">Bosh sahifa</h2>

        {/* Top stats cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {stats.map((item, index) => (
            <div
              key={index}
              className="bg-[#1a1a1a] rounded-2xl p-4 flex flex-col justify-between shadow-md"
            >
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm text-gray-400">{item.title}</p>
                {item.icon}
              </div>
              <div className="text-2xl font-semibold">{item.value}</div>
              {item.subtitle && (
                <p className={`text-xs mt-1 ${item.color || "text-gray-400"}`}>
                  {item.subtitle}
                </p>
              )}
            </div>
          ))}
        </div>

        {/* Charts section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="bg-[#1a1a1a] rounded-2xl p-4 shadow-md">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm text-gray-300 font-medium">
                Haftalik savdo (ming UZS)
              </h3>
              <BarChart3 className="w-4 h-4 text-gray-400" />
            </div>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={weeklyData} margin={{ top: 10, right: 30, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                <XAxis dataKey="name" stroke="#888" />
                <YAxis stroke="#888" />
                <Tooltip contentStyle={{ backgroundColor: "#222", border: "none" }} />
                <Bar dataKey="uv" fill="#ff7a00" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-[#1a1a1a] rounded-2xl p-4 shadow-md w-full">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm text-gray-300 font-medium">Oylik savdo va tashriflar</h3>
              <p className="text-xs text-gray-400">ming UZS / odam</p>
            </div>

            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={monthlyData} margin={{ top: 10, right: 24, left: 0, bottom: 0 }}>
                  <CartesianGrid stroke="#222" strokeDasharray="3 3" />
                  <XAxis dataKey="name" stroke="#888" />
                  <YAxis stroke="#888" />
                  <Tooltip
                    contentStyle={{ backgroundColor: "#0f0f0f", border: "1px solid #222" }}
                    itemStyle={{ color: "#fff" }}
                  />
                  <Legend wrapperStyle={{ color: "#bbb" }} />
                  <Line
                    type="monotone"
                    dataKey="sales"
                    name="Savdo"
                    stroke="#ff7a00"
                    strokeWidth={3}
                    dot={{ r: 3 }}
                    activeDot={{ r: 6 }}
                  />
                  <Line
                    type="monotone"
                    dataKey="visitors"
                    name="Tashriflar"
                    stroke="#6ee7b7"
                    strokeWidth={3}
                    dot={{ r: 3 }}
                    activeDot={{ r: 6 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Bottom section */}
        <div className="bg-[#1a1a1a] rounded-2xl p-4 shadow-md mt-6">
          <h3 className="text-sm text-gray-300 font-medium mb-2">
            Past qoldiqli mahsulotlar
          </h3>
          <p className="text-gray-500 text-sm">
            Barcha mahsulotlar yetarli miqdorda.
          </p>
        </div>
      </main>
    </div>
  );
}
