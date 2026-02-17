"use client"

import { Info, MapPin } from "lucide-react"
import { buildSchoolInfoItems, CONTACT_ITEMS } from "../constants"
import type { schoolTypes } from "../types"

export interface SchoolInfoProps {
  schoolData: schoolTypes
}

export function SchoolInfo({ schoolData }: SchoolInfoProps) {
  const infoItems = buildSchoolInfoItems(schoolData)

  return (
    <div className="bg-white/80 backdrop-blur-xl rounded-3xl p-8 shadow-xl border border-slate-200 hover:shadow-2xl transition-all duration-300">

      {/* TITLE */}
      <h2 className="flex items-center gap-4 text-2xl font-bold text-slate-800 mb-6">

        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-500 flex items-center justify-center shadow-lg">
          <Info className="text-white" />
        </div>

        Okul Hakkında
      </h2>

      {/* DESCRIPTION */}
      <div className="bg-slate-50 rounded-2xl p-5 mb-8 border">
        <p className="text-slate-600 leading-relaxed">
          Türkiye'nin köklü eğitim kurumlarından biri olan bu okul, akademik
          başarıları ve sosyal imkanlarıyla öne çıkmaktadır.
        </p>
      </div>

      {/* GRID */}
      <div className="grid md:grid-cols-2 gap-10">

        {/* SCHOOL INFO */}
        <div>
          <h3 className="text-lg font-semibold text-slate-700 mb-4">
            Okul Bilgileri
          </h3>

          <div className="space-y-4">
            {infoItems.map((item) => (
              <div
                key={item.label}
                className="flex items-center gap-4 p-3 rounded-xl hover:bg-blue-50 transition"
              >

                <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center text-blue-600">
                  <item.icon size={18} />
                </div>

                <div>
                  <span className="text-sm text-slate-500">
                    {item.label}
                  </span>
                  <p className="font-medium text-slate-700">
                    {item.value}
                  </p>
                </div>

              </div>
            ))}
          </div>
        </div>

        {/* CONTACT */}
        <div>
          <h3 className="text-lg font-semibold text-slate-700 mb-4">
            İletişim Bilgileri
          </h3>

          <div className="space-y-4 mb-6">
            {CONTACT_ITEMS.map((item) => (
              <div
                key={item.label}
                className="flex items-center gap-4 p-3 rounded-xl hover:bg-emerald-50 transition"
              >

                <div className="w-10 h-10 rounded-lg bg-emerald-100 flex items-center justify-center text-emerald-600">
                  <item.icon size={18} />
                </div>

                <div>
                  <span className="text-sm text-slate-500">
                    {item.label}
                  </span>
                  <p className="font-medium text-slate-700">
                    {item.value}
                  </p>
                </div>

              </div>
            ))}
          </div>

          {/* MAP PLACEHOLDER */}
          <div className="flex flex-col items-center justify-center border-2 border-dashed rounded-2xl p-6 text-slate-400">

            <MapPin size={32} />

            <p className="mt-2">
              Harita yakında eklenecek
            </p>

          </div>

        </div>

      </div>

    </div>
  )
}
