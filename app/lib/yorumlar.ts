import { yorumlarTypes } from "../yorumTypes"
import { supabase } from "./supabase"

export async function GetSchoolComments(OkulSıra:number){
    const {data , error } = await supabase
    .from('yorumlar')
    .select('*')
    .eq('YORUM_KURUM_SIRA', OkulSıra)
    //yorumları filteri sıralama
    .order('YORUM_BEGENI_SAYISI',{ ascending: false }).order('YORUM_REPORT_SAYISI',{ ascending: true })
    

    if(data){
        
        return data
   
    }else {
        console.error(error.message)
        return null
    }
    

}


export async function addComment(
  comment: string,
  kurumID: number,
  userID: string,
  userMeta: yorumlarTypes["USER_METADATA"]
) {
  const { data, error } = await supabase
    .from('yorumlar')
    .insert({
      KULLANICI_UID: userID,
      YORUM_METNİ: comment,
      YORUM_KURUM_SIRA: kurumID,
      USER_METADATA: userMeta,
      YORUM_REPORT: false,
      YORUM_REPORT_SAYISI: 0,
      YORUM_BEGENI_SAYISI: 0,
      YORUM_TARİH: new Date().toISOString()
    })
    .select() // BU SATIR ÖNEMLİ: Yeni eklenen satırı döndürür
    .single();

  if (error) {
    console.error("Yorum ekleme hatası:", error);
    throw error;
  }

  return data; // Yeni yorum objesi döner
}


export async function addLikeForComment(user:string,commentID:string){

  const {data,error} = await supabase
    .from('yorum_begeni')
    .select('*')
    .eq('begenilen_user_uid', user)
    .eq('begenilen_yorum_id', commentID)
    .maybeSingle()
  if(data){
    alert('yorum zaten begenilmiş')
    
    
  }else if(error){
    alert(error?.message)
  }
  else{
    
    const {data,error} = await supabase
    .from('yorum_begeni')
    .insert({
      begenilen_user_uid:user,
      begenilen_yorum_id: commentID
    })

    if (!error) {
      const { data, error: selectError } = await supabase
        .from('yorumlar')
        .select('YORUM_BEGENI_SAYISI')
        .eq('YORUM_ID', commentID)
        .single()

      if (!selectError && data) {
        const commentLastLike = data.YORUM_BEGENI_SAYISI + 1

        await supabase
          .from('yorumlar')
          .update({ YORUM_BEGENI_SAYISI: commentLastLike })
          .eq('YORUM_ID', commentID)
      }
}




    alert('Yorum Beğenildi.')

    if(error) alert('Yorum Beğenilemedi! '+ error.message)

   

  }

  
}







export async function reportComment(reporterUID: string, commentID: string) {
  // Önce bu kullanıcı daha önce raporlamış mı kontrol et
  const { data: existingReport } = await supabase
    .from('yorum_raporları')
    .select('*')
    .eq('raporlayan_user_uid', reporterUID)
    .eq('raporlanan_yorum_id', commentID)
    .maybeSingle();

  if (existingReport) {
    alert('Bu yorumu zaten raporladınız.');
    return;
  }

  // Rapor kaydını ekle
  const { error: reportError } = await supabase
    .from('yorum_raporları')
    .insert({
      raporlayan_user_uid: reporterUID,
      raporlanan_yorum_id: commentID
    });

  if (reportError) {
    alert('Rapor iletilemedi: ' + reportError.message);
    return;
  }

  // Yorumlar tablosundaki sayacı artır
  const { data: currentComment } = await supabase
    .from('yorumlar')
    .select('YORUM_REPORT_SAYISI')
    .eq('YORUM_ID', commentID)
    .single();

  if (currentComment) {
    await supabase
      .from('yorumlar')
      .update({ YORUM_REPORT_SAYISI: (currentComment.YORUM_REPORT_SAYISI || 0) + 1 })
      .eq('YORUM_ID', commentID);
  }

  alert('Raporunuz incelenmek üzere iletildi.');
}



