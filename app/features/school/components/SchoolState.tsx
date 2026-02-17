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
    <div className="relative flex flex-col items-center justify-center h-screen gap-4 text-center">
      <p className="text-xl font-semibold text-foreground">{title}</p>
      {description && (
        <p className="text-muted-foreground max-w-md">{description}</p>
      )}
      {actionHref && actionLabel && (
        <Link
          href={actionHref}
          className="px-4 py-2 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition"
        >
          {actionLabel}
        </Link>
      )}
    </div>
  )
}
