"use client"

import { Star } from "lucide-react"

interface StarRatingProps {
  value: number
  hoverValue?: number
  size?: "sm" | "md" | "lg"
  interactive?: boolean
  onChange?: (value: number) => void
  onHover?: (value: number) => void
  onHoverEnd?: () => void
}

const STAR_VALUES = [1, 2, 3, 4, 5]

export function StarRating({
  value,
  hoverValue = 0,
  size = "sm",
  interactive = false,
  onChange,
  onHover,
  onHoverEnd,
}: StarRatingProps) {
  const activeValue = interactive ? hoverValue || value : value

  return (
    <div className="star-rating-container" role="radiogroup" aria-label="Star rating">
      {STAR_VALUES.map((star) => (
        <button
          key={star}
          type="button"
          className={`star-btn ${interactive ? "interactive" : "static"}`}
          onClick={() => interactive && onChange?.(star)}
          onMouseEnter={() => interactive && onHover?.(star)}
          onMouseLeave={() => interactive && onHoverEnd?.()}
          aria-checked={star === activeValue}
          aria-label={`${star} yÄ±ldÄ±z`}
          role="radio"
        >
          <Star
            className={`icon-${size} ${
              star <= activeValue ? "star-active" : "star-inactive"
            }`}
          />
        </button>
      ))}
    </div>
  )
}
