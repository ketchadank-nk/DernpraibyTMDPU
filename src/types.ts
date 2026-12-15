export type AppTab = 'explore' | 'herbs' | 'trails' | 'journal' | 'planner';

export type HerbCategory =
  | 'ห้ามเลือด-สมานแผล'
  | 'แก้พิษ-แมลงสัตว์กัดต่อย'
  | 'ทางเดินอาหาร'
  | 'แก้ไข้-ทางเดินหายใจ'
  | 'บำรุงกำลัง-คลายกล้ามเนื้อ';

export type HerbRarity = 'พบได้ทั่วไป' | 'พบตามถิ่นเฉพาะ' | 'หายากควรอนุรักษ์';

export type BotanicalMotif =
  | 'serrated-leaf'
  | 'rhizome'
  | 'lanceolate-flower'
  | 'fan-leaf'
  | 'vine-climber'
  | 'berry-tree'
  | 'aromatic-spice'
  | 'rosette';

export interface HerbGallerySlide {
  partLabel: 'ภาพรวมต้น' | 'ลักษณะใบ' | 'ดอก / ผล / เหง้า';
  caption: string;
  imageUrl?: string;
}

export interface Herb {
  id: string;
  thaiName: string;
  englishName: string;
  scientificName: string;
  localNames: string;
  category: HerbCategory;
  habitat: string;
  rarity: HerbRarity;
  imageUrl?: string;
  botanicalMotif: BotanicalMotif;
  accentHue: string;
  gallerySlides: HerbGallerySlide[];
  generalMode: {
    identification: string;
    trailUse: string;
    caution: string;
  };
  traditionalMode: {
    family: string;
    rasa: string;
    properties: string;
    partsUsed: string;
    contraindications: string;
  };
}

export type TrailRegion = 'ภาคเหนือ' | 'ภาคอีสาน' | 'ภาคกลาง-ตะวันออก' | 'ภาคใต้';
export type TrailDifficulty = 'ง่าย' | 'ปานกลาง' | 'ท้าทาย';

export interface Trail {
  id: string;
  name: string;
  parkName: string;
  province: string;
  region: TrailRegion;
  difficulty: TrailDifficulty;
  distanceKm: number;
  elevationGainM: number;
  maxAltitudeM: number;
  durationText: string;
  recommendedDays: number;
  entryFeeThb: number;
  guideRequired: boolean;
  guideFeeEstimateThb: number;
  bestSeason: string;
  highlights: string;
  forestType: string;
  featuredHerbIds: string[];
  coordinates: {
    lat: number;
    lng: number;
  };
}

export type ObservationType = 'สมุนไพร' | 'สัตว์ป่า' | 'เส้นทาง';
export type PrivacyLevel = 'private' | 'public';

export interface JournalPhotos {
  main?: string;
  leaf?: string;
  flowerFruit?: string;
  bark?: string;
}

export interface JournalEntry {
  id: string;
  createdAt: string;
  type: ObservationType;
  herbId?: string;
  name: string;
  gpsLat: string;
  gpsLng: string;
  altitudeM: number | null;
  notes: string;
  privacy: PrivacyLevel;
  photos: JournalPhotos;
  trailName?: string;
}

export interface ChecklistItem {
  id: string;
  label: string;
  category: 'อุปกรณ์เดินป่า' | 'ชุดปฐมพยาบาลและเดินยา' | 'เครื่องแต่งกาย' | 'นำทางและเอกสาร';
  checked: boolean;
  isCustom?: boolean;
}

export interface BudgetState {
  people: number;
  days: number;
  entryFeePerPerson: number;
  transportTotal: number;
  foodPerPersonPerDay: number;
  guideOrPorterTotal: number;
  miscTotal: number;
  linkedTrailName?: string;
}
