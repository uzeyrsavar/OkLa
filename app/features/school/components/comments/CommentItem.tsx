"use client"

import { useMemo, useState } from "react"
import {
  Edit3,
  Flag,
  MoreVertical,
  ThumbsDown,
  ThumbsUp,
  Trash2,
  User,
} from "lucide-react"

import type { yorumlarTypes } from "../../types"
import { addLikeForComment } from "@/app/lib/yorumlar"
import { supabase } from "@/app/lib/supabase"

interface CommentItemProps {
  comment: yorumlarTypes
  isMenuOpen: boolean
  onToggleMenu: () => void
}

export function CommentItem({ comment, isMenuOpen, onToggleMenu }: CommentItemProps) {
  const [likeCount, setLikeCount] = useState(comment.YORUM_BEGENI_SAYISI ?? 0)
  const [isLikeLoading, setIsLikeLoading] = useState(false)

  async function handleLike() {
    if (isLikeLoading) return

    setIsLikeLoading(true)
    try {
      const {
        data: { user },
      } = await supabase.auth.getUser()

      if (!user) return

      await addLikeForComment(user.id, comment.YORUM_ID)
      setLikeCount((current) => current + 1)
    } finally {
      setIsLikeLoading(false)
    }
  }

  const avatarTheme = comment.USER_METADATA?.picture === "primary" ? "blue" : "accent"
  const displayName = comment.USER_METADATA?.name || "Anonim"

  const typeBadgeClass = useMemo(() => {
    const typeValue = (comment.YORUM_TURU || "").toLowerCase()
    if (typeValue.includes("sikayet")) return "badge-complaint"
    if (typeValue.includes("istek")) return "badge-request"
    return "badge-default"
  }, [comment.YORUM_TURU])

  return (
    <div className="comment-item-card">
      <div className="comment-layout">
        <div className={`avatar-box ${avatarTheme}`}>
          <User className="icon-md" />
        </div>

        <div className="comment-body">
          <div className="comment-header">
            <div className="comment-author">
              <h4 className="user-name">{displayName}</h4>
              <p className="comment-date">{comment.YORUM_TARİH}</p>
            </div>

            <div className="dropdown-relative">
              <button
                type="button"
                onClick={onToggleMenu}
                aria-expanded={isMenuOpen}
                aria-label="Yorum menusu"
                className="btn-icon-sm"
              >
                <MoreVertical className="icon-sm" />
              </button>

              {isMenuOpen && (
                <div className="custom-dropdown-menu" role="menu">
                  <button type="button" className="dropdown-item" role="menuitem">
                    <Edit3 className="icon-xs" /> Duzenle
                  </button>

                  <button type="button" className="dropdown-item delete" role="menuitem">
                    <Trash2 className="icon-xs" /> Sil
                  </button>
                </div>
              )}
            </div>
          </div>

          <div className="comment-badges">
            {comment.YORUM_TURU && (
              <span className={`badge ${typeBadgeClass}`}>{comment.YORUM_TURU}</span>
            )}

            {comment.KATEGORI && (
              <span className="badge badge-category">{comment.KATEGORI}</span>
            )}
          </div>

          <p className="comment-text">{comment.YORUM_METNİ}</p>

          <div className="comment-actions-row">
            <button
              type="button"
              className="action-icon"
              aria-label="Begen"
              onClick={handleLike}
              disabled={isLikeLoading}
            >
              <ThumbsUp className="icon-xs" />
              <span className="action-count">{likeCount}</span>
            </button>

            <button type="button" className="action-icon" aria-label="Begenme">
              <ThumbsDown className="icon-xs" />
              <span className="action-count">{comment.YORUM_REPORT_SAYISI}</span>
            </button>

            <button type="button" className="action-icon danger" aria-label="Raporla">
              <Flag className="icon-xs" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
