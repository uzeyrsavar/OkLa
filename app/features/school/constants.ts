import {
  Award,
  Building2,
  Calendar,
  Globe,
  GraduationCap,
  Hash,
  Mail,
  MapPin,
  Phone,
  TrendingUp,
  Users,
} from "lucide-react"

import type {
  ContactItem,
  InfoItem,
  SchoolStatItem,
  schoolTypes,
} from "./types"

/* PAGE TEXT */

export const SCHOOL_PAGE_TEXT = {
  loading: "Okul Yükleniyor...",
  notFoundTitle: "Okul Bulunamadı",
  backToSchools: "Geri Dön",
  breadcrumbHome: "Ana Sayfa",
  breadcrumbSchools: "Okullar",
} as const

/* COMMENTS */

export const COMMENT_TEXT = {
  title: "Yorumlar",
  ratingLabel: "Değerlendirmeniz",
  ratingSelected: "Seçildi",
  placeholder: "Bu okul hakkında düşüncelerinizi paylaşın...",
  submit: "Yorum Yap",
  empty: "Henüz yorum yapılmamış.",
  loadMore: "Daha Fazla Yorum Yükle",
} as const

/* STATS */

export const buildSchoolStats = (schoolData: schoolTypes): SchoolStatItem[] => [
  {
    label: "Kontenjan",
    value: schoolData.KURUM_TUR_KODU || 120,
    icon: Users,
    theme: "blue",
  },
  {
    label: "Yerleşme Oranı",
    value: "%98.5",
    icon: TrendingUp,
    theme: "indigo",
  },
  {
    label: "Taban Puan",
    value: 485.75,
    icon: Award,
    theme: "amber",
  },
  {
    label: "Başarı Sırası",
    value: "Top 10",
    icon: GraduationCap,
    theme: "emerald",
  },
]

/* SCHOOL INFO */

export const buildSchoolInfoItems = (schoolData: schoolTypes): InfoItem[] => [
  { label: "Okul Türü", value: schoolData.KURUM_TUR_ADI, icon: Building2 },
  { label: "İl", value: schoolData.IL_ADI, icon: MapPin },
  { label: "İlçe", value: schoolData.ILCE_ADI, icon: MapPin },
  { label: "Okul Kodu", value: schoolData.KURUM_SIRA, icon: Hash },
  { label: "Taban Puan", value: "Belirtilmemiş", icon: Award },
  { label: "Kuruluş Yılı", value: "1964", icon: Calendar },
]

/* CONTACT */

export const CONTACT_ITEMS: ContactItem[] = [
  { label: "Telefon", value: "(312) 123 45 67", icon: Phone },
  { label: "E-posta", value: "info@ankarafenlisesi.k12.tr", icon: Mail },
  { label: "Web Sitesi", value: "www.ankarafenlisesi.k12.tr", icon: Globe },
]
