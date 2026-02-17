"use client"

import { useCallback, useEffect, useMemo, useState } from "react"
import { useParams } from "next/navigation"
import { SchoolBreadcrumb } from "@/app/features/school/components/SchoolBreadcrumb"
import { SchoolHeader } from "@/app/features/school/components/SchoolHeader"
import { SchoolInfo } from "@/app/features/school/components/SchoolInfo"
import { SchoolState } from "@/app/features/school/components/SchoolState"
import { SchoolStats } from "@/app/features/school/components/SchoolStats"
import { CommentSection } from "@/app/features/school/components/comments/CommentSection"
import { SCHOOL_PAGE_TEXT } from "@/app/features/school/constants"
import { getSchoolBySlug } from "@/app/features/school/services/school.service"
import type { schoolTypes } from "@/app/features/school/types"
import "./school.css"

type SchoolStatus = "loading" | "success" | "notFound" | "error"

export default function OkulDetay() {
  const [isFavorited, setIsFavorited] = useState(false)
  const [isSaved, setIsSaved] = useState(false)
  const [status, setStatus] = useState<SchoolStatus>("loading")
  const [schoolData, setSchoolData] = useState<schoolTypes | null>(null)

  const params = useParams<{ okul?: string | string[] }>()
  const schoolSlug = useMemo(() => {
    if (!params.okul) return ""
    return Array.isArray(params.okul) ? params.okul[0] : params.okul
  }, [params.okul])

  const loadSchool = useCallback(async () => {
    if (!schoolSlug) {
      setSchoolData(null)
      setStatus("notFound")
      return
    }
    setStatus("loading")
    const { data, error } = await getSchoolBySlug(schoolSlug)
    if (!data) {
      setSchoolData(null)
      setStatus(error === "NOT_FOUND" ? "notFound" : "error")
      return
    }
    setSchoolData(data)
    setStatus("success")
  }, [schoolSlug])

  useEffect(() => {
    loadSchool()
  }, [loadSchool])

  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-background to-secondary/20">
      {/* Background decorative elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-sky-500/5 rounded-full blur-3xl" />
        <div className="absolute top-1/2 right-0 w-64 h-64 bg-blue-400/5 rounded-full blur-3xl" />
      </div>

      {status === "loading" && (
        <div className="relative flex items-center justify-center h-screen text-muted-foreground text-lg">
          {SCHOOL_PAGE_TEXT.loading}
        </div>
      )}

      {status === "notFound" && (
        <SchoolState
          title={SCHOOL_PAGE_TEXT.notFoundTitle}
          actionHref="/okullar"
          actionLabel={SCHOOL_PAGE_TEXT.backToSchools}
        />
      )}

      {status === "error" && (
        <SchoolState
          title="Bir ÅŸeyler ters gitti"
          description="Okul bilgileri yÃ¼klenirken bir hata oluÅŸtu."
          actionHref="/okullar"
          actionLabel={SCHOOL_PAGE_TEXT.backToSchools}
        />
      )}

      {status === "success" && schoolData && (
        <div className="relative max-w-7xl mx-auto px-4 py-8">
          <SchoolBreadcrumb schoolName={schoolData.KURUM_ADI} />

          <SchoolHeader
            schoolData={schoolData}
            isFavorited={isFavorited}
            isSaved={isSaved}
            onFavoriteToggle={() => setIsFavorited((value) => !value)}
            onSaveToggle={() => setIsSaved((value) => !value)}
          />

          <SchoolStats schoolData={schoolData} />
          <SchoolInfo schoolData={schoolData} />
          <CommentSection schoolSıra={schoolData.KURUM_SIRA} />
        </div>
      )}
    </div>
  )
}
