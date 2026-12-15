import { ChecklistItem, JournalEntry } from '../types';

export const DEFAULT_CHECKLIST_ITEMS: ChecklistItem[] = [
  { id: 'c1', label: 'รองเท้าเดินป่าดอกยางลึก / ถุงเท้ากันทาก', category: 'อุปกรณ์เดินป่า', checked: true },
  { id: 'c2', label: 'กระเป๋าเป้พร้อมผ้าคลุมกันฝน (Rain Cover)', category: 'อุปกรณ์เดินป่า', checked: false },
  { id: 'c3', label: 'ขวดน้ำดื่มอย่างน้อย 1.5 - 2 ลิตร และเกลือแร่', category: 'อุปกรณ์เดินป่า', checked: false },
  { id: 'c4', label: 'ไฟฉายคาดหัวและแบตเตอรี่สำรอง', category: 'อุปกรณ์เดินป่า', checked: false },
  { id: 'c5', label: 'ไม้เท้าเดินป่า (Trekking Pole) สำหรับทางชัน', category: 'อุปกรณ์เดินป่า', checked: false },
  { id: 'c6', label: 'ชุดทำแผลสด พลาสเตอร์ และผ้าพันแผลยืดหยุ่น', category: 'ชุดปฐมพยาบาลและเดินยา', checked: true },
  { id: 'c7', label: 'บาล์มสมุนไพร / น้ำมันไพลทาแก้ฟกช้ำและแมลงกัด', category: 'ชุดปฐมพยาบาลและเดินยา', checked: false },
  { id: 'c8', label: 'สเปรย์สมุนไพรตะไคร้หอมกันยุงและทาก', category: 'ชุดปฐมพยาบาลและเดินยา', checked: false },
  { id: 'c9', label: 'แว่นขยายพกพา 10x (สำหรับดูขนใบและเกสรสมุนไพร)', category: 'ชุดปฐมพยาบาลและเดินยา', checked: false },
  { id: 'c10', label: 'เสื้อแขนยาวระบายอากาศสีสุภาพและกางเกงเดินป่า', category: 'เครื่องแต่งกาย', checked: false },
  { id: 'c11', label: 'เสื้อกันฝนน้ำหนักเบาหรือเสื้อกันลม', category: 'เครื่องแต่งกาย', checked: false },
  { id: 'c12', label: 'หมวกปีกกว้างกันแดดและปลอกแขน', category: 'เครื่องแต่งกาย', checked: false },
  { id: 'c13', label: 'บัตรประชาชนและค่าธรรมเนียมเข้าอุทยานฯ', category: 'นำทางและเอกสาร', checked: false },
  { id: 'c14', label: 'ดาวน์โหลดคลังสมุนไพร Offline ในแอปเดินไพรแล้ว', category: 'นำทางและเอกสาร', checked: false },
  { id: 'c15', label: 'พาวเวอร์แบงก์และถุงซิปล็อกกันชื้นสำหรับมือถือ', category: 'นำทางและเอกสาร', checked: false },
];

export const INITIAL_JOURNAL_ENTRIES: JournalEntry[] = [
  {
    id: 'j-sample-1',
    createdAt: '2026-12-10T09:35:00+07:00',
    type: 'สมุนไพร',
    herbId: 'chromolaena-odorata',
    name: 'สาบเสือ (Chromolaena odorata)',
    gpsLat: '14.4389',
    gpsLng: '101.3722',
    altitudeM: 780,
    notes: 'พบขึ้นเป็นกลุ่มหนาแน่นบริเวณชายป่าโปร่งริมทางเดินผากล้วยไม้ ดินร่วนปนทราย แสงแดดส่องถึงครึ่งวัน เริ่มติดช่อดอกตูมสีขาวอมม่วงอ่อน',
    privacy: 'public',
    trailName: 'อุทยานแห่งชาติเขาใหญ่',
    photos: {
      main: '/src/assets/images/herb_chromolaena_odorata_1797307639202.jpg',
    },
  },
  {
    id: 'j-sample-2',
    createdAt: '2026-12-06T14:20:00+07:00',
    type: 'สมุนไพร',
    herbId: 'kaempferia-parviflora',
    name: 'กระชายดำ (Kaempferia parviflora)',
    gpsLat: '16.8712',
    gpsLng: '101.8495',
    altitudeM: 1245,
    notes: 'พบกอสมบูรณ์ใต้ร่มไม้บนลานหินทรายชื้น สังเกตขอบใบขลิบสีม่วงแดงชัดเจน บันทึกพิกัดส่วนตัวเพื่อร่วมอนุรักษ์พันธุ์พืชถิ่นเฉพาะ',
    privacy: 'private',
    trailName: 'อุทยานแห่งชาติภูกระดึง',
    photos: {},
  },
];
