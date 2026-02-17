"use client"

import { Bookmark, Building2, Heart, MapPin, Star } from "lucide-react"
import type { schoolTypes } from "../types"

interface SchoolHeaderProps {
  schoolData: schoolTypes
  isFavorited: boolean
  isSaved: boolean
  onFavoriteToggle: () => void
  onSaveToggle: () => void
}

export function SchoolHeader({
  schoolData,
  isFavorited,
  isSaved,
  onFavoriteToggle,
  onSaveToggle,
}: SchoolHeaderProps) {
  return (
    <div className="school-header-card">
      <div className="header-main-content">
        <div className="header-left">
          <div className="badge-container">
            <span className="school-badge-primary">
              {schoolData.KURUM_TUR_ADI}
            </span>
          </div>

          <h1 className="school-title">{schoolData.KURUM_ADI}</h1>

          <div className="meta-info-row">
            <span className="meta-tag">
              <MapPin className="icon-sm" />
              <span>
                {schoolData.IL_ADI} / {schoolData.ILCE_ADI}
              </span>
            </span>
            <span className="meta-tag">
              <Building2 className="icon-sm" />
              <span>{schoolData.KURUM_TUR_ADI}</span>
            </span>
          </div>
        </div>

        <div className="header-actions">
          <button
            type="button"
            onClick={onFavoriteToggle}
            aria-pressed={isFavorited}
            className={`btn-action btn-favorite ${isFavorited ? "active" : ""}`}
          >
            <Heart
              className={`icon-md ${isFavorited ? "fill-current" : ""}`}
            />
            {isFavorited ? "Favorilerde" : "Favorilere Ekle"}
          </button>
          <button
            type="button"
            onClick={onSaveToggle}
            aria-pressed={isSaved}
            className={`btn-action btn-save ${isSaved ? "active" : ""}`}
          >
            <Bookmark className={`icon-md ${isSaved ? "fill-current" : ""}`} />
            {isSaved ? "Kaydedildi" : "Kaydet"}
          </button>
        </div>
      </div>

      <div className="header-footer-stats">
        <div className="score-highlight">
          <div className="score-icon-wrapper">
            <Star className="icon-lg fill-accent" />
          </div>
          <div className="score-details">
            <span className="score-number">
              {schoolData.KURUM_TUR_KODU || "N/A"}
            </span>
            <span className="score-label">Taban Puan</span>
          </div>
        </div>

        <div className="divider-vertical" />

        <div className="school-code-wrapper">
          <span className="label">Okul Kodu:</span>
          <span className="code-badge">{schoolData.KURUM_SIRA}</span>
        </div>
      </div>
    </div>
  )
}
