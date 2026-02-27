import { yorumlarTypes } from "../yorumTypes"
import { supabase } from "./supabase"

export async function GetSchoolComments(okulSira: number) {
  const { data, error } = await supabase
    .from("yorumlar")
    .select("*")
    .eq("YORUM_KURUM_SIRA", okulSira)
    .order("YORUM_BEGENI_SAYISI", { ascending: false })
    .order("YORUM_REPORT_SAYISI", { ascending: true })

  if (data) return data

  console.error(error?.message)
  return null
}

export async function addComment(
  comment: string,
  kurumID: number,
  userID: string,
  userMeta: yorumlarTypes["USER_METADATA"],
  commentType?: string,
  category?: string
) {
  const { data, error } = await supabase
    .from("yorumlar")
    .insert({
      KULLANICI_UID: userID,
      ["YORUM_METN\u0130"]: comment,
      YORUM_KURUM_SIRA: kurumID,
      USER_METADATA: userMeta,
      YORUM_REPORT: false,
      YORUM_REPORT_SAYISI: 0,
      YORUM_BEGENI_SAYISI: 0,
      ["YORUM_TAR\u0130H"]: new Date().toISOString(),
      YORUM_TURU: commentType,
      KATEGORI: category,
    })
    .select()
    .single()

  if (error) {
    console.error("Yorum ekleme hatasi:", error)
    throw error
  }

  return data
}

export async function addLikeForComment(user: string, commentID: string) {
  const { data, error } = await supabase
    .from("yorum_begeni")
    .select("*")
    .eq("begenilen_user_uid", user)
    .eq("begenilen_yorum_id", commentID)
    .maybeSingle()

  if (data) {
    alert("yorum zaten begenilmis")
    return
  }

  if (error) {
    alert(error.message)
    return
  }

  const { error: insertError } = await supabase.from("yorum_begeni").insert({
    begenilen_user_uid: user,
    begenilen_yorum_id: commentID,
  })

  if (!insertError) {
    const { data: likeData, error: selectError } = await supabase
      .from("yorumlar")
      .select("YORUM_BEGENI_SAYISI")
      .eq("YORUM_ID", commentID)
      .single()

    if (!selectError && likeData) {
      const lastLikeCount = likeData.YORUM_BEGENI_SAYISI + 1
      await supabase
        .from("yorumlar")
        .update({ YORUM_BEGENI_SAYISI: lastLikeCount })
        .eq("YORUM_ID", commentID)
    }
  }

  alert("Yorum Begenildi.")
  if (insertError) alert(`Yorum Begenilemedi! ${insertError.message}`)
}

export async function reportComment(reporterUID: string, commentID: string) {
  const { data: existingReport } = await supabase
    .from("yorum_raporlar\u0131")
    .select("*")
    .eq("raporlayan_user_uid", reporterUID)
    .eq("raporlanan_yorum_id", commentID)
    .maybeSingle()

  if (existingReport) {
    alert("Bu yorumu zaten raporladiniz.")
    return
  }

  const { error: reportError } = await supabase.from("yorum_raporlar\u0131").insert({
    raporlayan_user_uid: reporterUID,
    raporlanan_yorum_id: commentID,
  })

  if (reportError) {
    alert(`Rapor iletilemedi: ${reportError.message}`)
    return
  }

  const { data: currentComment } = await supabase
    .from("yorumlar")
    .select("YORUM_REPORT_SAYISI")
    .eq("YORUM_ID", commentID)
    .single()

  if (currentComment) {
    await supabase
      .from("yorumlar")
      .update({ YORUM_REPORT_SAYISI: (currentComment.YORUM_REPORT_SAYISI || 0) + 1 })
      .eq("YORUM_ID", commentID)
  }

  alert("Raporunuz incelenmek uzere iletildi.")
}
