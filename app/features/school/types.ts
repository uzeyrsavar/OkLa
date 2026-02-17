import type { LucideIcon } from "lucide-react"
import type { schoolTypes } from "@/app/schoolType"
import type { yorumlarTypes } from "@/app/yorumTypes"

export type { schoolTypes, yorumlarTypes }

export type SchoolStatItem = {
  label: string
  value: string | number
  icon: LucideIcon
  theme: "blue" | "indigo" | "amber" | "emerald"
}

export type InfoItem = {
  label: string
  value: string | number
  icon: LucideIcon
}

export type ContactItem = {
  label: string
  value: string
  icon: LucideIcon
}
