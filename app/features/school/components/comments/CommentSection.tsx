"use client"

import { MessageCircle } from "lucide-react"
import { useCallback, useEffect, useState } from "react"
import { COMMENT_TEXT } from "../../constants"
import { getSchoolComments } from "../../services/comment.service"
import type { yorumlarTypes } from "../../types"
import { CommentForm, type CommentSubmitData } from "./CommentForm"
import { CommentList } from "./CommentList"
import { supabase } from "@/app/lib/supabase"
import { addComment } from "@/app/lib/yorumlar"

interface CommentSectionProps {
  schoolSira: number
}

type CommentStatus = "loading" | "error" | "empty" | "success"
const COMMENTS_PER_PAGE = 5

const typeMap: Record<string, "Duz Yorum" | "Sikayet" | "Istek"> = {
  review: "Duz Yorum",
  question: "Istek",
  complaint: "Sikayet",
  suggestion: "Istek",
}

const categoryMap: Record<string, "Genel" | "Kafetarya" | "Ogretmenler" | "Ogrenciler"> = {
  academics: "Genel",
  facilities: "Kafetarya",
  staff: "Ogretmenler",
  community: "Ogrenciler",
}

export function CommentSection({ schoolSira }: CommentSectionProps) {
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null)
  const [status, setStatus] = useState<CommentStatus>("loading")
  const [comments, setComments] = useState<yorumlarTypes[]>([])
  const [visibleCount, setVisibleCount] = useState(COMMENTS_PER_PAGE)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)

  const commentCount = comments.length
  const visibleComments = comments.slice(0, visibleCount)
  const canLoadMore = visibleCount < commentCount

  const loadComments = useCallback(async () => {
    setStatus("loading")
    const { data, error } = await getSchoolComments(schoolSira)
    if (!data || error) {
      setComments([])
      setStatus(error ? "error" : "empty")
      return
    }
    setComments(data)
    setVisibleCount(COMMENTS_PER_PAGE)
    setStatus(data.length === 0 ? "empty" : "success")
  }, [schoolSira])

  useEffect(() => {
    if (!schoolSira) return
    loadComments()
  }, [loadComments, schoolSira])

  const handleToggleMenu = useCallback((commentId: string) => {
    setActiveDropdown((current) => (current === commentId ? null : commentId))
  }, [])

  const handleSubmitComment = useCallback(
    async (formData: CommentSubmitData) => {
      if (!formData.text.trim() || formData.rating === 0) {
        setSubmitError("Metin ve puan zorunludur.")
        return false
      }

      setIsSubmitting(true)
      setSubmitError(null)

      try {
        const {
          data: { user },
        } = await supabase.auth.getUser()

        if (!user) {
          setSubmitError("Yorum icin giris yapmalisiniz.")
          return false
        }

        const rawMeta = user.user_metadata
        const userMeta: yorumlarTypes["USER_METADATA"] = {
          sub: user.id,
          name: rawMeta?.name ?? rawMeta?.full_name ?? "Anonim",
          email: user.email,
          picture: rawMeta?.avatar_url ?? rawMeta?.picture,
        }

        const createdComment = await addComment(
          formData.text,
          schoolSira,
          user.id,
          userMeta,
          typeMap[formData.type] ?? "Duz Yorum",
          categoryMap[formData.category] ?? "Genel"
        )

        if (!createdComment) {
          setSubmitError("Yorum eklenemedi.")
          return false
        }

        setComments((prev) => [createdComment, ...prev])
        setVisibleCount((current) => Math.max(current, COMMENTS_PER_PAGE))
        setStatus("success")
        return true
      } catch (error: any) {
        setSubmitError(error?.message ?? "Yorum gonderilirken bir hata olustu.")
        return false
      } finally {
        setIsSubmitting(false)
      }
    },
    [schoolSira]
  )

  return (
    <div className="comments-main-card fade-in-up">
      <h2 className="section-title">
        <div className="title-icon-bg">
          <MessageCircle className="icon-md" />
        </div>
        <span className="section-title-text">{COMMENT_TEXT.title}</span>
        <span className="count-badge">({commentCount})</span>
      </h2>

      <CommentForm
        onSubmit={handleSubmitComment}
        isSubmitting={isSubmitting}
        submitError={submitError}
      />

      <div className="comments-list">
        <CommentList
          status={status}
          comments={visibleComments}
          activeMenuId={activeDropdown}
          onToggleMenu={handleToggleMenu}
        />
      </div>

      {status === "success" && canLoadMore && (
        <div className="load-more-container">
          <button
            type="button"
            className="btn-secondary-outline"
            onClick={() => setVisibleCount((current) => current + COMMENTS_PER_PAGE)}
          >
            {COMMENT_TEXT.loadMore}
          </button>
        </div>
      )}
    </div>
  )
}
