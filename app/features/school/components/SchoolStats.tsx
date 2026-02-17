"use client"

import { buildSchoolStats } from "../constants"
import type { schoolTypes } from "../types"

interface SchoolStatsProps {
  schoolData: schoolTypes
}

export function SchoolStats({ schoolData }: SchoolStatsProps) {
  const stats = buildSchoolStats(schoolData)

  return (
    <div className="stats-grid-container">
      {stats.map((stat, index) => (
        <div
          key={stat.label}
          className={`stat-card theme-${stat.theme} stagger-anim`}
          style={{ animationDelay: `${index * 0.1}s` }}
        >
          <div className="stat-icon-container">
            <stat.icon className="icon-md" />
          </div>
          <div className="stat-content">
            <p className="stat-value">{stat.value}</p>
            <p className="stat-label">{stat.label}</p>
          </div>
        </div>
      ))}
    </div>
  )
}
