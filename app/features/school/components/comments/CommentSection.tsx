"use client"

import { MessageCircle } from "lucide-react"
import { useCallback, useEffect, useState } from "react"
import { COMMENT_TEXT } from "../../constants"
import { getSchoolComments } from "../../services/comment.service"
import type { yorumlarTypes } from "../../types"
import { CommentForm } from "./CommentForm"
import { CommentList } from "./CommentList"

interface CommentSectionProps {
  schoolSıra: number
}

type CommentStatus = "loading" | "error" | "empty" | "success"

export function CommentSection({ schoolSıra }: CommentSectionProps) {
  const [newRating, setNewRating] = useState(0)
  const [hoverRating, setHoverRating] = useState(0)
  const [newComment, setNewComment] = useState("")
  const [commentType, setCommentType] = useState("Düz Yorum")
  const [category, setCategory] = useState("Genel")
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null)
  const [status, setStatus] = useState<CommentStatus>("loading")
  const [comments, setComments] = useState<yorumlarTypes[]>([])
  const handleNewComment = (newComment: yorumlarTypes) => {
    setComments((prevComments) => [newComment, ...prevComments]);
  };

  const commentCount = comments.length

  const loadComments = useCallback(async () => {
    setStatus("loading")
    const { data, error } = await getSchoolComments(schoolSıra)
    if (!data || error) {
      setComments([])
      setStatus(error ? "error" : "empty")
      return
    }
    setComments(data)
    setStatus(data.length === 0 ? "empty" : "success")
  }, [schoolSıra])

  useEffect(() => {
    if (!schoolSıra) return
    loadComments()
  }, [loadComments, schoolSıra])

  const handleToggleMenu = useCallback(
    (commentId: string) => {
      setActiveDropdown((current) => (current === commentId ? null : commentId))
    },
    [setActiveDropdown]
  )

  return (
    <div className="comments-main-card fade-in-up">
      <h2 className="section-title">
        <div className="title-icon-bg">
          <MessageCircle className="icon-md text-primary" />
        </div>
        <span className="section-title-text">{COMMENT_TEXT.title}</span>
        <span className="count-badge">({commentCount})</span>
      </h2>

      <CommentForm
        rating={newRating}
        hoverRating={hoverRating}
        comment={newComment}
        commentType={commentType}
        category={category}
        onRatingChange={setNewRating}
        onRatingHover={setHoverRating}
        onRatingHoverEnd={() => setHoverRating(0)}
        onCommentChange={setNewComment}
        onTypeChange={setCommentType}
        onCategoryChange={setCategory}
        schoolSıra={schoolSıra}
        onCommentAdded={handleNewComment}
      />

      <div className="comments-list">
        <CommentList
          status={status}
          comments={comments}
          activeMenuId={activeDropdown}
          onToggleMenu={handleToggleMenu}
        />
      </div>

      <div className="load-more-container">
        <button type="button" className="btn-secondary-outline">
          {COMMENT_TEXT.loadMore}
        </button>
      </div>
    </div>
  )
}
