import { FindSchoolOnSlug } from "@/app/lib/okul"
import type { schoolTypes } from "../types"

export type ServiceResult<T> = {
  data: T | null
  error: string | null
}

/** Fetch a single school by its slug. */
export async function getSchoolBySlug(
  slug: string
): Promise<ServiceResult<schoolTypes>> {
  try {
    const data = await FindSchoolOnSlug(slug)
    if (!data) {
      return { data: null, error: "NOT_FOUND" }
    }
    return { data, error: null }
  } catch (error) {
    const message = error instanceof Error ? error.message : "UNKNOWN_ERROR"
    return { data: null, error: message }
  }
}
