"use client"

import type { ReactNode } from "react"

type OptionItem = {
  value: string
  label: string
  description?: string
  icon?: ReactNode
}

interface OptionGroupProps {
  label: string
  value: string
  options: OptionItem[]
  onChange: (value: string) => void
  variant?: "pill" | "card"
  className?: string
}

export function OptionGroup({
  label,
  value,
  options,
  onChange,
  variant = "pill",
  className = "",
}: OptionGroupProps) {
  return (
    <div className={`option-group ${variant} ${className}`}>
      <div className="option-group-header">
        <span className="option-group-label">{label}</span>
      </div>

      <div className={`option-group-grid ${variant}`} role="radiogroup" aria-label={label}>
        {options.map((option) => {
          const isSelected = option.value === value
          return (
            <button
              key={option.value}
              type="button"
              className={`option-item ${variant}`}
              data-selected={isSelected}
              role="radio"
              aria-checked={isSelected}
              onClick={() => onChange(option.value)}
            >
              {option.icon && <span className="option-icon">{option.icon}</span>}
              <span className="option-text">
                <span className="option-label">{option.label}</span>
                {option.description && (
                  <span className="option-description">{option.description}</span>
                )}
              </span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
