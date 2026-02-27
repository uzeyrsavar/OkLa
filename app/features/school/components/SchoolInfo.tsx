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
    <div className="info-section-card">
      <h2 className="section-title">
        <div className="title-icon-bg">
          <Info className="icon-md" />
        </div>
        Okul Hakkinda
      </h2>

      <div className="description-box">
        <p>
          Turkiye&apos;nin koklu egitim kurumlarindan biri olan bu okul, akademik
          basarilari ve sosyal imkanlariyla one cikmaktadir.
        </p>
      </div>

      <div className="info-details-grid">
        <div>
          <h3 className="option-group-label">Okul Bilgileri</h3>
          <div>
            {infoItems.map((item) => (
              <div key={item.label} className="detail-item-row">
                <div className="detail-icon-wrapper">
                  <item.icon size={18} />
                </div>
                <div>
                  <span className="detail-label">{item.label}</span>
                  <p className="detail-value">{item.value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h3 className="option-group-label">Iletisim Bilgileri</h3>
          <div>
            {CONTACT_ITEMS.map((item) => (
              <div key={item.label} className="detail-item-row">
                <div className="detail-icon-wrapper">
                  <item.icon size={18} />
                </div>
                <div>
                  <span className="detail-label">{item.label}</span>
                  <p className="detail-value">{item.value}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="map-placeholder-box">
            <MapPin size={32} />
            <p>Harita yakinda eklenecek</p>
          </div>
        </div>
      </div>
    </div>
  )
}
