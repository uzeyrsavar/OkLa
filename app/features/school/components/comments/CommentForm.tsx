"use client"

import { Send, User } from "lucide-react"
import { useEffect, useRef, useState } from "react"
import { COMMENT_TEXT } from "../../constants"
import { OptionGroup } from "./OptionGroup"
import { StarRating } from "./StarRating"
import { supabase } from "@/app/lib/supabase"
import { addComment } from "@/app/lib/yorumlar"
import { yorumlarTypes } from "@/app/yorumTypes"

interface CommentFormProps {
  rating: number
  hoverRating: number
  comment: string
  commentType: string
  category: string
  onRatingChange: (value: number) => void
  onRatingHover: (value: number) => void
  onRatingHoverEnd: () => void
  onCommentChange: (value: string) => void
  onTypeChange: (value: string) => void
  onCategoryChange: (value: string) => void
  schoolSıra:number
}

export function CommentForm({
  rating,
  hoverRating,
  comment,
  commentType,
  category,
  onRatingChange,
  onRatingHover,
  onRatingHoverEnd,
  onCommentChange,
  onTypeChange,
  onCategoryChange,
  schoolSıra,
}: CommentFormProps) {
  const [showSuccess, setShowSuccess] = useState(false)
  const successTimerRef = useRef<number | null>(null)

  useEffect(() => {
    return () => {
      if (successTimerRef.current) {
        window.clearTimeout(successTimerRef.current)
      }
    }
  }, [])

  const handleSubmit = () => {
    setShowSuccess(true)
    if (successTimerRef.current) {
      window.clearTimeout(successTimerRef.current)
    }
    successTimerRef.current = window.setTimeout(() => {
      setShowSuccess(false)
    }, 1400)
  }




async function newComment(comment: string) {
  const { data } = await supabase.auth.getUser()

  if (!data.user) return
  if (!schoolSıra) return
  if (!comment) return

  const rawMeta = data.user.user_metadata

  const userMeta: yorumlarTypes["USER_METADATA"] = {
    sub: data.user.id,
    name: rawMeta?.name ?? "Anonim",
    email: data.user.email ?? undefined,
    picture: rawMeta?.picture,
    avatar_url: rawMeta?.avatar_url,
    full_name: rawMeta?.full_name,
    provider_id: rawMeta?.provider_id,
    email_verified: rawMeta?.email_verified,
    phone_verified: rawMeta?.phone_verified,
    iss: rawMeta?.iss
  }

  addComment(comment, schoolSıra, data.user.id, userMeta)
}


  return (
    <div className="comment-input-area">
      <div className="input-flex-wrapper">
        <div className="user-avatar-placeholder">
          <User className="icon-md" />
        </div>

        <div className="input-content">
          <label className="input-label">{COMMENT_TEXT.ratingLabel}</label>

          <StarRating
            value={rating}
            hoverValue={hoverRating}
            size="lg"
            interactive
            onChange={onRatingChange}
            onHover={onRatingHover}
            onHoverEnd={onRatingHoverEnd}
          />

          {rating > 0 && (
            <span className="rating-desc-text">{COMMENT_TEXT.ratingSelected}</span>
          )}

         {/*  <div className="comment-option-grid">
            <OptionGroup
              label="Yorum Türü"
              value={commentType}
              onChange={onTypeChange}
              variant="pill"
              options={[
                { value: "Düz Yorum", label: "Düz Yorum" },
                { value: "Şikayet", label: "Şikayet" },
                { value: "İstek", label: "İstek" },
              ]}
            />

            <OptionGroup
              label="Kategori"
              value={category}
              onChange={onCategoryChange}
              variant="card"
              options={[
                { value: "Genel", label: "Genel", description: "Okul deneyimi" },
                { value: "Kafetarya", label: "Kafetarya", description: "Yemek ve servis" },
                { value: "Öğretmenler", label: "Öğretmenler", description: "Eğitim kalitesi" },
                { value: "Öğrenciler", label: "Öğrenciler", description: "Sosyal ortam" },
              ]}
            />
          </div> */}

          <textarea
            value={comment}
            onChange={(e) => onCommentChange(e.target.value)}
            className="custom-textarea"
            rows={4}
            placeholder={COMMENT_TEXT.placeholder}
          />

          <div className="comment-form-actions" data-success={showSuccess} >
            <button type="button" className="btn-primary-gradient" onClick={()=> newComment(comment)}>
              <Send className="icon-sm" />
              {COMMENT_TEXT.submit}
            </button>
            <span className="submit-success">Gönderildi</span>
          </div>
        </div>
      </div>
    </div>
  )
}
