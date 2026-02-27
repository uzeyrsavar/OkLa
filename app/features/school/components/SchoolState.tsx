"use client"

import Link from "next/link"

interface SchoolStateProps {
  title: string
  description?: string
  actionHref?: string
  actionLabel?: string
}

export function SchoolState({
  title,
  description,
  actionHref,
  actionLabel,
}: SchoolStateProps) {
  return (
    <div className="school-state-wrapper">
      <p className="school-state-title">{title}</p>
      {description && <p className="school-state-description">{description}</p>}
      {actionHref && actionLabel && (
        <Link href={actionHref} className="btn-primary-gradient">
          {actionLabel}
        </Link>
      )}
    </div>
  )
}
