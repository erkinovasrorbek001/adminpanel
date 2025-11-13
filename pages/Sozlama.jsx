"use client";

import React, { useState } from "react";

export default function SettingsPage() {
  const [company, setCompany] = useState({
    name: "Qurilish CRM",
    phone: "+998 71 123 45 67",
    address: "Toshkent sh., Yunusobod t.",
    inn: "123456789",
  });

  const [currency, setCurrency] = useState({
    main: "UZS (O‘zbekiston so‘mi)",
    autoUpdate: true,
    rate: "12500",
  });

  const handleCompanyChange = (e) => {
    const { name, value } = e.target;
    setCompany({ ...company, [name]: value });
  };

  const handleCurrencyChange = (e) => {
    const { name, value, type, checked } = e.target;
    setCurrency({
      ...currency,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSave = () => {
    alert("Sozlamalar saqlandi ✅");
  };

  return (
    <div className="min-h-screen bg-black text-white p-6">
      <div className="max-w-4xl mx-auto flex flex-col gap-6">
        {/* Sarlavha */}
        <h2 className="text-2xl font-semibold mb-2">Sozlamalar</h2>

        {/* Kompaniya ma’lumotlari */}
        <div className="bg-[#1a1a1a] rounded-xl p-5">
          <h3 className="text-lg font-semibold mb-4">Kompaniya ma’lumotlari</h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm text-gray-400">Kompaniya nomi</label>
              <input
                name="name"
                value={company.name}
                onChange={handleCompanyChange}
                className="w-full bg-[#222] text-white border border-gray-700 rounded-md px-3 py-2 mt-1 text-sm focus:ring-1 focus:ring-orange-600 focus:outline-none"
              />
            </div>

            <div>
              <label className="text-sm text-gray-400">Telefon</label>
              <input
                name="phone"
                value={company.phone}
                onChange={handleCompanyChange}
                className="w-full bg-[#222] text-white border border-gray-700 rounded-md px-3 py-2 mt-1 text-sm focus:ring-1 focus:ring-orange-600 focus:outline-none"
              />
            </div>

            <div className="md:col-span-2">
              <label className="text-sm text-gray-400">Manzil</label>
              <input
                name="address"
                value={company.address}
                onChange={handleCompanyChange}
                className="w-full bg-[#222] text-white border border-gray-700 rounded-md px-3 py-2 mt-1 text-sm focus:ring-1 focus:ring-orange-600 focus:outline-none"
              />
            </div>

            <div>
              <label className="text-sm text-gray-400">INN (STIR)</label>
              <input
                name="inn"
                value={company.inn}
                onChange={handleCompanyChange}
                className="w-full bg-[#222] text-white border border-gray-700 rounded-md px-3 py-2 mt-1 text-sm focus:ring-1 focus:ring-orange-600 focus:outline-none"
              />
            </div>
          </div>

          <div className="flex justify-end mt-4">
            <button
              onClick={handleSave}
              className="bg-orange-600 hover:bg-orange-700 text-sm px-5 py-2 rounded-md"
            >
              Saqlash
            </button>
          </div>
        </div>

        {/* Valyuta sozlamalari */}
        <div className="bg-[#1a1a1a] rounded-xl p-5">
          <h3 className="text-lg font-semibold mb-4">Valyuta sozlamalari</h3>

          <p className="text-gray-400 text-sm mb-4">
            Demo rejim: Ushbu versiya O‘zbekiston Markaziy Banki (CBU) API-siga
            ulangan. Hozirda kurs tasodifiy o‘zgaradi (demo).
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm text-gray-400">Asosiy valyuta</label>
              <select
                name="main"
                value={currency.main}
                onChange={handleCurrencyChange}
                className="w-full bg-[#222] border border-gray-700 rounded-md px-3 py-2 mt-1 text-sm focus:ring-1 focus:ring-orange-600 focus:outline-none"
              >
                <option>UZS (O‘zbekiston so‘mi)</option>
                <option>USD (AQSh dollari)</option>
                <option>EUR (Yevro)</option>
                <option>RUB (Rossiya rubli)</option>
              </select>
            </div>

            <div>
              <label className="text-sm text-gray-400">
                Joriy kurs (qo‘lda o‘zgartirish)
              </label>
              <input
                name="rate"
                value={currency.rate}
                onChange={handleCurrencyChange}
                className="w-full bg-[#222] border border-gray-700 rounded-md px-3 py-2 mt-1 text-sm focus:ring-1 focus:ring-orange-600 focus:outline-none"
              />
            </div>

            <div className="flex items-center gap-2 mt-2">
              <input
                type="checkbox"
                name="autoUpdate"
                checked={currency.autoUpdate}
                onChange={handleCurrencyChange}
                className="accent-orange-600 w-4 h-4"
              />
              <span className="text-sm text-gray-300">
                Kursni avtomatik yangilab turish
              </span>
            </div>
          </div>

          <div className="flex justify-end mt-4">
            <button
              onClick={handleSave}
              className="bg-orange-600 hover:bg-orange-700 text-sm px-5 py-2 rounded-md"
            >
              Saqlash
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
