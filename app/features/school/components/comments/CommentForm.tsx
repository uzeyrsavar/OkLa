"use client"

import { Send, User, CheckCircle2, AlertCircle, Loader2 } from "lucide-react"
import { useEffect, useRef, useState } from "react"
import { COMMENT_TEXT } from "../../constants"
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
  schoolSıra: number
  // Sayfayı yenilemeden listeyi güncellemek için gerekli prop
  onCommentAdded: (newComment: yorumlarTypes) => void 
}

export function CommentForm({
  rating,
  hoverRating,
  comment,
  onRatingChange,
  onRatingHover,
  onRatingHoverEnd,
  onCommentChange,
  schoolSıra,
  onCommentAdded,
}: CommentFormProps) {
  
  // UI Durumları
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)
  
  const successTimerRef = useRef<number | null>(null)

  // Temizlik: Component unmount olduğunda timer'ı temizle
  useEffect(() => {
    return () => {
      if (successTimerRef.current) window.clearTimeout(successTimerRef.current)
    }
  }, [])

  async function handleCommentSubmit() {
    // Validasyonlar
    if (!comment.trim()) {
      setErrorMessage("Lütfen bir yorum yazın.")
      return
    }
    if (rating === 0) {
      setErrorMessage("Lütfen bir puan verin.")
      return
    }

    setIsSubmitting(true)
    setErrorMessage(null)

    try {
      const { data: { user } } = await supabase.auth.getUser()

      if (!user) {
        setErrorMessage("Yorum yapmak için giriş yapmalısınız.")
        setIsSubmitting(false)
        return
      }

      const rawMeta = user.user_metadata
      const userMeta: yorumlarTypes["USER_METADATA"] = {
        sub: user.id,
        name: rawMeta?.name ?? rawMeta?.full_name ?? "Anonim",
        email: user.email,
        picture: rawMeta?.avatar_url ?? rawMeta?.picture,
      }

      // Hook'u çağır (addComment fonksiyonun .select().single() döndürmeli)
      const newAddedComment = await addComment(
        comment, 
        schoolSıra, 
        user.id, 
        userMeta
      )

      if (newAddedComment) {
        // 1. Parent state'i güncelle (Sayfa yenilemeden yorumun görünmesini sağlar)
        onCommentAdded(newAddedComment)

        // 2. Formu temizle
        onCommentChange("")
        onRatingChange(0)

        // 3. Başarı bildirimi göster
        setShowSuccess(true)
        successTimerRef.current = window.setTimeout(() => {
          setShowSuccess(false)
        }, 3000)
      }
    } catch (err: any) {
      setErrorMessage(err.message || "Yorum gönderilirken bir hata oluştu.")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="comment-input-area relative">
      <div className="input-flex-wrapper">
        <div className="user-avatar-placeholder">
          <User className="icon-md" />
        </div>

        <div className="input-content w-full">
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
            <span className="rating-desc-text text-indigo-600 font-medium ml-2 transition-all">
              {rating} / 5 Yıldız Seçildi
            </span>
          )}

          <div className="relative mt-4">
            <textarea
              value={comment}
              onChange={(e) => {
                onCommentChange(e.target.value)
                if (errorMessage) setErrorMessage(null)
              }}
              className={`custom-textarea w-full p-4 rounded-2xl border transition-all outline-none ${
                errorMessage ? "border-red-300 bg-red-50" : "border-slate-200 focus:border-indigo-500"
              }`}
              rows={4}
              placeholder={COMMENT_TEXT.placeholder}
              disabled={isSubmitting}
            />
          </div>

          {/* Hata Mesajı */}
          {errorMessage && (
            <div className="flex items-center gap-2 text-red-500 text-sm mt-2 animate-in fade-in slide-in-from-top-1">
              <AlertCircle className="w-4 h-4" />
              {errorMessage}
            </div>
          )}

          <div className="comment-form-actions flex items-center gap-4 mt-4 h-12">
            <button 
              type="button" 
              className="btn-primary-gradient flex items-center gap-2 px-6 py-2.5 bg-indigo-600 text-white rounded-xl font-bold hover:shadow-lg disabled:opacity-50 transition-all"
              onClick={handleCommentSubmit}
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Send className="w-4 h-4" />
              )}
              {isSubmitting ? "Gönderiliyor..." : COMMENT_TEXT.submit}
            </button>

            {/* Başarı Bildirimi */}
            {showSuccess && (
              <div className="flex items-center gap-2 text-emerald-600 font-bold animate-in zoom-in duration-300">
                <CheckCircle2 className="w-5 h-5" />
                <span>Yorumunuz başarıyla eklendi!</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}