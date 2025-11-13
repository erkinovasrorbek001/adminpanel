"use client";

import React from "react";
import { DollarSign, Users, AlertTriangle, Clock } from "lucide-react";

export default function Card() {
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

  return (
    <div className="  text-white flex flex-col items-center justify-center p-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 w-full max-w-6xl">
        {stats.map((item, index) => (
          <div
            key={index}
            className="bg-[#ffffff] text-black rounded-2xl p-4 flex flex-col justify-between shadow-lg min-w-[200px]"
          >
            <div className="flex items-center justify-between mb-2">
              <p className="text-sm text-gray-400">{item.title}</p>
              {item.icon}
            </div>
            <div className="text-2xl font-semibold">{item.value}</div>
            {item.subtitle && (
              <p className={`text-xs mt-1 ${item.color || "text-gray-500"}`}>
                {item.subtitle}
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
