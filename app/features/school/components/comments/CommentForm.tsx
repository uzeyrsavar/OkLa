"use client"

import { useState, useCallback } from "react"
import { Check, Loader2, Send, User } from "lucide-react"
import { COMMENT_TEXT } from "../../constants"
import { OptionGroup } from "./OptionGroup"
import { StarRating } from "./StarRating"

type CommentSubmitData = {
  text: string
  rating: number
  type: string
  category: string
}

interface CommentFormProps {
  isSubmitting?: boolean
  submitError?: string | null
  onSubmit: (data: CommentSubmitData) => Promise<boolean> | boolean
}

const commentTypes = [
  { value: "review", label: "Yorum" },
  { value: "question", label: "Soru" },
  { value: "complaint", label: "Sikayet" },
  { value: "suggestion", label: "Istek" },
]

const categories = [
  { value: "academics", label: "Akademik", description: "Dersler ve mufredat" },
  { value: "facilities", label: "Fiziksel", description: "Bina ve imkanlar" },
  { value: "staff", label: "Kadro", description: "Ogretmen ve yonetim" },
  { value: "community", label: "Sosyal", description: "Kultur ve etkinlik" },
]

export function CommentForm({
  isSubmitting = false,
  submitError,
  onSubmit,
}: CommentFormProps) {
  const [text, setText] = useState("")
  const [rating, setRating] = useState(0)
  const [hoveredRating, setHoveredRating] = useState(0)
  const [type, setType] = useState("review")
  const [category, setCategory] = useState("")
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = useCallback(async () => {
    if (!text.trim() || rating === 0 || isSubmitting) return

    const success = await onSubmit({ text, rating, type, category })
    if (!success) return

    setText("")
    setRating(0)
    setType("review")
    setCategory("")
    setSubmitted(true)
    window.setTimeout(() => setSubmitted(false), 2500)
  }, [text, rating, type, category, onSubmit, isSubmitting])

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
            hoverValue={hoveredRating}
            onChange={setRating}
            onHover={setHoveredRating}
            onHoverEnd={() => setHoveredRating(0)}
            size="md"
            interactive
          />
          <span className="rating-desc-text">
            {rating > 0
              ? `${rating}/5 ${COMMENT_TEXT.ratingSelected}`
              : "1-5 arasi puan secin"}
          </span>

          <div className="comment-option-grid">
            <OptionGroup
              label="Yorum Turu"
              value={type}
              options={commentTypes}
              onChange={setType}
            />
            <OptionGroup
              label="Kategori"
              value={category}
              options={categories}
              variant="card"
              onChange={(nextValue) =>
                setCategory((current) => (current === nextValue ? "" : nextValue))
              }
            />
          </div>

          <label htmlFor="school-comment-input" className="input-label">
            Yorumunuz
          </label>

          <textarea
            id="school-comment-input"
            value={text}
            onChange={(event) => setText(event.target.value)}
            placeholder={COMMENT_TEXT.placeholder}
            rows={3}
            className={`custom-textarea ${submitError ? "is-error" : ""}`}
            disabled={isSubmitting}
          />

          {submitError && (
            <p className="form-error-message" role="alert">
              {submitError}
            </p>
          )}

          <div
            className="comment-form-actions"
            data-success={submitted ? "true" : "false"}
          >
            <button
              type="button"
              onClick={handleSubmit}
              disabled={!text.trim() || rating === 0 || isSubmitting}
              className="btn-primary-gradient"
            >
              {isSubmitting ? (
                <Loader2 className="icon-sm spin" />
              ) : submitted ? (
                <Check className="icon-sm" />
              ) : (
                <Send className="icon-sm" />
              )}
              {isSubmitting
                ? "Gonderiliyor..."
                : submitted
                  ? "Gonderildi"
                  : COMMENT_TEXT.submit}
            </button>
            <span className={`submit-success ${submitted ? "visible" : ""}`}>
              Yorumunuz paylasildi.
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}

export type { CommentSubmitData }
