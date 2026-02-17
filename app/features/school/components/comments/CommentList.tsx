"use client"

import { COMMENT_TEXT } from "../../constants"
import type { yorumlarTypes } from "../../types"
import { CommentItem } from "./CommentItem"

type CommentListStatus = "loading" | "error" | "empty" | "success"

interface CommentListProps {
  status: CommentListStatus
  comments: yorumlarTypes[]
  activeMenuId: string | null
  onToggleMenu: (commentId: string) => void
}

const SKELETON_ITEMS = Array.from({ length: 3 })

export function CommentList({
  status,
  comments,
  activeMenuId,
  onToggleMenu,
}: CommentListProps) {
  if (status === "loading") {
    return (
      <div className="comment-skeleton-list" aria-busy="true" aria-live="polite">
        {SKELETON_ITEMS.map((_, index) => (
          <div key={index} className="comment-skeleton">
            <div className="skeleton-avatar" />
            <div className="skeleton-content">
              <div className="skeleton-line short" />
              <div className="skeleton-line" />
              <div className="skeleton-line" />
              <div className="skeleton-line medium" />
            </div>
          </div>
        ))}
      </div>
    )
  }

  if (status === "error") {
    return (
      <div className="state-message error" role="alert">
        Yorumlar yüklenirken bir hata oluştu.
      </div>
    )
  }

  if (status === "empty") {
    return (
      <div className="empty-state" role="status" aria-live="polite">
        <div className="empty-state-icon" />
        <p>{COMMENT_TEXT.empty}</p>
        <span className="empty-state-subtitle">İlk yorumu siz yazın.</span>
      </div>
    )
  }

  return (
    <>
      {comments.map((comment) => (
        <CommentItem
          key={comment.YORUM_ID}
          comment={comment}
          isMenuOpen={activeMenuId === comment.YORUM_ID}
          onToggleMenu={() => onToggleMenu(comment.YORUM_ID)}
        />
      ))}
    </>
  )
}
