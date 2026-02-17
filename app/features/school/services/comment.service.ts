import { GetSchoolComments } from "@/app/lib/yorumlar"
import type { yorumlarTypes } from "../types"
import type { ServiceResult } from "./school.service"

/** Fetch comments for a given school. */
export async function getSchoolComments(
  schoolSira: number
): Promise<ServiceResult<yorumlarTypes[]>> {
  try {
    const data = await GetSchoolComments(schoolSira)
    if (!data) {
      return { data: null, error: "COMMENTS_NOT_FOUND" }
    }
    return { data, error: null }
  } catch (error) {
    const message = error instanceof Error ? error.message : "UNKNOWN_ERROR"
    return { data: null, error: message }
  }
}
