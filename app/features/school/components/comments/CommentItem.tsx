"use client"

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
import { useEffect, useState } from "react"

interface CommentItemProps {
  comment: yorumlarTypes
  isMenuOpen: boolean
  onToggleMenu: () => void
}

export function CommentItem({ comment, isMenuOpen, onToggleMenu }: CommentItemProps) {

  async function handleLike() {
    const {data,error} = await supabase.auth.getUser()
    if(data){
      const likeUser= data.user?.id 
      if(likeUser) addLikeForComment(likeUser,comment.YORUM_ID)
      
      
    }
    
    
  }

  

  const avatarTheme = comment.USER_METADATA.picture === "primary" ? "blue" : "accent"

  const typeBadgeClass = comment.YORUM_TURU
    ? comment.YORUM_TURU === "Şikayet"
      ? "badge-complaint"
      : comment.YORUM_TURU === "İstek"
        ? "badge-request"
        : "badge-default"
    : "badge-default"

  return (
    <div className="comment-item-card">
      <div className="comment-layout">
        <div className={`avatar-box ${avatarTheme}`}>
          <User className="icon-md" />
        </div>

        <div className="comment-body">
          <div className="comment-header">
            <div className="comment-author">
              <h4 className="user-name">{comment.USER_METADATA.name}</h4>
              <p className="comment-date">{comment.YORUM_TARİH}</p>
            </div>

            <div className="dropdown-relative">
              <button
                type="button"
                onClick={onToggleMenu}
                aria-expanded={isMenuOpen}
                aria-label="Yorum menüsü"
                className="btn-icon-sm"
              >
                <MoreVertical className="icon-sm" />
              </button>

              {isMenuOpen && (
                <div className="custom-dropdown-menu" role="menu">
                  <button type="button" className="dropdown-item" role="menuitem">
                    <Edit3 className="icon-xs" /> Düzenle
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
            <button type="button" className="action-icon" aria-label="Beğen" onClick={()=> handleLike()}>
              <ThumbsUp className="icon-xs" />
              <span className="action-count">{comment.YORUM_BEGENI_SAYISI}</span>
            </button>

            <button type="button" className="action-icon" aria-label="Beğenme" >
              <ThumbsDown className="icon-xs" />
              <span className="action-count">{comment.YORUM_REPORT_SAYISI}</span>
            </button>

            <button
              type="button"
              className="action-icon danger"
              aria-label="Raporla"
            >
              <Flag className="icon-xs" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
