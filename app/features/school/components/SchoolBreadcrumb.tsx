"use client"

import Link from "next/link"
import { SCHOOL_PAGE_TEXT } from "../constants"

interface SchoolBreadcrumbProps {
  schoolName: string
}

export function SchoolBreadcrumb({ schoolName }: SchoolBreadcrumbProps) {
  return (
    <nav className="school-breadcrumb" aria-label="Breadcrumb">
      <Link href="/" className="breadcrumb-link">
        {SCHOOL_PAGE_TEXT.breadcrumbHome}
      </Link>
      <span className="breadcrumb-separator">/</span>
      <Link href="/okullar" className="breadcrumb-link">
        {SCHOOL_PAGE_TEXT.breadcrumbSchools}
      </Link>
      <span className="breadcrumb-separator">/</span>
      <span className="breadcrumb-current">{schoolName}</span>
    </nav>
  )
}
