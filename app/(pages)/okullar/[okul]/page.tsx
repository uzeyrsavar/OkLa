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
    <div className="school-page-shell">
      <div className="school-page-bg" aria-hidden="true">
        <div className="bg-orb orb-one" />
        <div className="bg-orb orb-two" />
        <div className="bg-orb orb-three" />
      </div>

      {status === "loading" && (
        <div className="school-loading-state">{SCHOOL_PAGE_TEXT.loading}</div>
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
          title="Bir seyler ters gitti"
          description="Okul bilgileri yuklenirken bir hata olustu."
          actionHref="/okullar"
          actionLabel={SCHOOL_PAGE_TEXT.backToSchools}
        />
      )}

      {status === "success" && schoolData && (
        <div className="school-page-content">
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
          <CommentSection schoolSira={schoolData.KURUM_SIRA} />
        </div>
      )}
    </div>
  )
}
