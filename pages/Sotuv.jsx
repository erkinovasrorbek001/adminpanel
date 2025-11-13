"use client";

import React, { useState } from "react";
import { Plus, Trash2, Edit3, Scale, X } from "lucide-react";

export default function UnitsPage() {
  const [units, setUnits] = useState([
    {
      id: 1,
      title: "Og‘irlik",
      base: "Kilogramm",
      derived: "Qop (25kg)",
      description: "1 qop = 25 kg",
    },
    {
      id: 2,
      title: "Soni",
      base: "Dona",
      derived: "",
      description: "Hosila birliklar mavjud emas",
    },
  ]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newUnit, setNewUnit] = useState({
    title: "",
    base: "",
    derived: "",
    description: "",
  });

  // Modalni ochish
  const openModal = () => setIsModalOpen(true);
  const closeModal = () => {
    setIsModalOpen(false);
    setNewUnit({ title: "", base: "", derived: "", description: "" });
  };

  // Yangi birlik qo‘shish
  const handleAddUnit = () => {
    if (!newUnit.title || !newUnit.base) return alert("Iltimos, maydonlarni to‘ldiring!");
    const id = units.length + 1;
    setUnits([...units, { id, ...newUnit }]);
    closeModal();
  };

  // Card o‘chirish
  const removeUnit = (id) => {
    setUnits(units.filter((u) => u.id !== id));
  };

  return (
    <div className="min-h-screen bg-black text-white p-6">
      <div className="max-w-5xl mx-auto">
        {/* Sarlavha */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-semibold">
            Mahsulotlar uchun o‘lchov birliklari va konvertatsiya
          </h2>
          <button
            onClick={openModal}
            className="bg-orange-600 hover:bg-orange-700 px-4 py-2 rounded-md flex items-center gap-2 text-sm font-medium"
          >
            <Plus size={16} /> Yangi birlik
          </button>
        </div>

        {/* Ma’lumot box */}
        <div className="bg-[#1a1a1a] rounded-xl p-4 text-sm text-gray-300 mb-6">
          <p className="font-medium text-gray-200 mb-1">
            O‘lchov birliklari nima?
          </p>
          <p>
            Har bir mahsulot o‘zining o‘lchov birligiga ega (kg, dona, m, va h.k.).
            Siz asosiy birliklar va ularning hosilalarini yaratishingiz mumkin.
            Masalan: 1 qop = 25 kg yoki 1 m³ = 1600 kg (qum uchun).
          </p>
        </div>

        {/* Cardlar */}
        <div className="flex flex-col gap-4">
          {units.map((unit) => (
            <div
              key={unit.id}
              className="bg-[#1a1a1a] rounded-xl p-4 flex flex-col gap-3 shadow-md"
            >
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <div className="bg-[#222] p-2 rounded-md">
                    <Scale className="text-gray-400 w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-400">{unit.title}</p>
                    <h3 className="text-lg font-semibold">{unit.base}</h3>
                    <span className="text-xs bg-orange-600 px-2 py-0.5 rounded-md">
                      Asosiy birlik
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button className="p-2 hover:bg-[#2a2a2a] rounded-md">
                    <Edit3 size={16} className="text-gray-400" />
                  </button>
                  <button
                    onClick={() => removeUnit(unit.id)}
                    className="p-2 hover:bg-[#2a2a2a] rounded-md"
                  >
                    <Trash2 size={16} className="text-red-500" />
                  </button>
                </div>
              </div>

              <div className="ml-10">
                <p className="text-sm text-gray-400 uppercase">
                  Hosila birliklar
                </p>
                {unit.derived ? (
                  <p className="text-gray-200 mt-1">
                    {unit.derived}{" "}
                    <span className="text-sm text-gray-400 ml-1">
                      ({unit.description})
                    </span>
                  </p>
                ) : (
                  <p className="text-sm text-gray-500 mt-1">
                    Hosila birliklar mavjud emas
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
          <div className="bg-[#1a1a1a] p-6 rounded-xl w-full max-w-md relative">
            <button
              onClick={closeModal}
              className="absolute top-3 right-3 text-gray-400 hover:text-white"
            >
              <X size={18} />
            </button>
            <h3 className="text-lg font-semibold mb-4">Yangi birlik qo‘shish</h3>

            <div className="flex flex-col gap-3">
              <input
                type="text"
                placeholder="Birlik nomi (masalan: Og‘irlik)"
                value={newUnit.title}
                onChange={(e) => setNewUnit({ ...newUnit, title: e.target.value })}
                className="bg-[#222] border border-gray-700 rounded-md px-3 py-2 text-sm text-white focus:outline-none focus:ring-1 focus:ring-orange-600"
              />
              <input
                type="text"
                placeholder="Asosiy birlik (masalan: Kilogramm)"
                value={newUnit.base}
                onChange={(e) => setNewUnit({ ...newUnit, base: e.target.value })}
                className="bg-[#222] border border-gray-700 rounded-md px-3 py-2 text-sm text-white focus:outline-none focus:ring-1 focus:ring-orange-600"
              />
              <input
                type="text"
                placeholder="Hosila birlik (ixtiyoriy)"
                value={newUnit.derived}
                onChange={(e) => setNewUnit({ ...newUnit, derived: e.target.value })}
                className="bg-[#222] border border-gray-700 rounded-md px-3 py-2 text-sm text-white focus:outline-none focus:ring-1 focus:ring-orange-600"
              />
              <textarea
                placeholder="Izoh (ixtiyoriy)"
                value={newUnit.description}
                onChange={(e) => setNewUnit({ ...newUnit, description: e.target.value })}
                className="bg-[#222] border border-gray-700 rounded-md px-3 py-2 text-sm text-white focus:outline-none focus:ring-1 focus:ring-orange-600"
              />

              <button
                onClick={handleAddUnit}
                className="bg-orange-600 hover:bg-orange-700 py-2 rounded-md text-sm font-medium mt-2"
              >
                Qo‘shish
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
