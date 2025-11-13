"use client";

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";

const data = [
  { name: "Yanvar", sales: 5000, profit: 2400 },
  { name: "Fevral", sales: 3000, profit: 1398 },
  { name: "Mart", sales: 2000, profit: 9800 },
  { name: "Aprel", sales: 2780, profit: 3908 },
  { name: "May", sales: 1890, profit: 4800 },
  { name: "Iyun", sales: 2390, profit: 3800 },
  { name: "Iyul", sales: 3490, profit: 4300 },
];

export default function BarChartDemo() {
  return (
    <div className="w-[900px] mx-auto h-[400px] p-4 bg-white rounded-2xl shadow">
      <h2 className="text-xl font-semibold mb-4 text-gray-800">Oylik savdo va foyda</h2>
      <ResponsiveContainer width="100%" height="90%">
        <BarChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Bar dataKey="sales" fill="#8884d8" name="Savdo" />
          <Bar dataKey="profit" fill="#82ca9d" name="Foyda" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
