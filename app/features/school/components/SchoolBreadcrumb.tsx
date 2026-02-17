"use client"

import Link from "next/link"
import { SCHOOL_PAGE_TEXT } from "../constants"

interface SchoolBreadcrumbProps {
  schoolName: string
}

export function SchoolBreadcrumb({ schoolName }: SchoolBreadcrumbProps) {
  return (
    <nav
      className="flex items-center gap-1 text-sm mb-8 p-3 bg-card/80 backdrop-blur-sm rounded-xl border border-border/50 w-fit shadow-sm animate-fade-in"
      aria-label="Breadcrumb"
    >
      <Link
        href="/"
        className="flex items-center gap-1.5 text-muted-foreground hover:text-primary transition-colors px-2 py-1 rounded-lg hover:bg-primary/10"
      >
        {SCHOOL_PAGE_TEXT.breadcrumbHome}
      </Link>
      <span className="text-muted-foreground/50">/</span>
      <Link
        href="/okullar"
        className="flex items-center gap-1.5 text-muted-foreground hover:text-primary transition-colors px-2 py-1 rounded-lg hover:bg-primary/10"
      >
        {SCHOOL_PAGE_TEXT.breadcrumbSchools}
      </Link>
      <span className="text-muted-foreground/50">/</span>
      <span className="text-foreground font-semibold px-2 py-1 bg-primary/10 rounded-lg text-primary">
        {schoolName}
      </span>
    </nav>
  )
}
