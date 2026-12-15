import React, { useState, useEffect } from 'react';
import {
  Camera,
  MapPin,
  Lock,
  Globe,
  RefreshCw,
  Check,
  X,
  Leaf,
  Mountain,
  Compass,
} from 'lucide-react';
import { Herb, JournalEntry, JournalPhotos, ObservationType, PrivacyLevel, Trail } from '../types';

interface FieldJournalFormProps {
  herbs: Herb[];
  trails: Trail[];
  preselectedHerb?: Herb | null;
  onCancel: () => void;
  onSave: (entry: JournalEntry) => void;
}

/**
 * Compress uploaded image files into lightweight data URLs so field observations
 * persist cleanly in localStorage even offline.
 */
async function compressImageFile(file: File, maxSize = 900): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const scale = Math.min(1, maxSize / Math.max(img.width, img.height));
        const width = Math.round(img.width * scale);
        const height = Math.round(img.height * scale);
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(reader.result as string);
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', 0.78));
      };
      img.onerror = reject;
      img.src = reader.result as string;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

export const FieldJournalForm: React.FC<FieldJournalFormProps> = ({
  herbs,
  trails,
  preselectedHerb,
  onCancel,
  onSave,
}) => {
  const [type, setType] = useState<ObservationType>('สมุนไพร');
  const [name, setName] = useState(
    preselectedHerb ? `${preselectedHerb.thaiName} (${preselectedHerb.scientificName})` : ''
  );
  const [herbId, setHerbId] = useState<string | undefined>(preselectedHerb?.id);
  const [trailName, setTrailName] = useState('');
  const [gpsLat, setGpsLat] = useState('14.4389');
  const [gpsLng, setGpsLng] = useState('101.3722');
  const [altitudeM, setAltitudeM] = useState<string>('780');
  const [gpsStatus, setGpsStatus] = useState<'idle' | 'loading' | 'live' | 'fallback'>('idle');
  const [notes, setNotes] = useState('');
  const [privacy, setPrivacy] = useState<PrivacyLevel>(
    preselectedHerb?.rarity === 'หายากควรอนุรักษ์' ? 'private' : 'private'
  );
  const [photos, setPhotos] = useState<JournalPhotos>({});
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [showHerbSuggestions, setShowHerbSuggestions] = useState(false);

  const fetchCurrentGps = () => {
    if (!('geolocation' in navigator)) {
      setGpsStatus('fallback');
      return;
    }
    setGpsStatus('loading');
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setGpsLat(pos.coords.latitude.toFixed(4));
        setGpsLng(pos.coords.longitude.toFixed(4));
        if (pos.coords.altitude !== null) {
          setAltitudeM(String(Math.round(pos.coords.altitude)));
        }
        setGpsStatus('live');
      },
      () => {
        setGpsStatus('fallback');
      },
      { enableHighAccuracy: true, timeout: 6000 }
    );
  };

  useEffect(() => {
    fetchCurrentGps();
  }, []);

  const handlePhotoUpload = async (
    slot: keyof JournalPhotos,
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const compressed = await compressImageFile(file);
      setPhotos((prev) => ({ ...prev, [slot]: compressed }));
    } catch {
      setErrorMsg('ไม่สามารถอ่านไฟล์รูปภาพได้ กรุณาลองใหม่อีกครั้ง');
    }
  };

  const removePhoto = (slot: keyof JournalPhotos) => {
    setPhotos((prev) => {
      const next = { ...prev };
      delete next[slot];
      return next;
    });
  };

  const filteredHerbs = name.trim()
    ? herbs
        .filter(
          (h) =>
            h.thaiName.toLowerCase().includes(name.toLowerCase()) ||
            h.scientificName.toLowerCase().includes(name.toLowerCase())
        )
        .slice(0, 6)
    : herbs.slice(0, 6);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setErrorMsg('กรุณาระบุชื่อสิ่งที่พบ หรือเลือกจากคลังสมุนไพร');
      return;
    }

    const entry: JournalEntry = {
      id: `journal-${Date.now()}`,
      createdAt: new Date().toISOString(),
      type,
      herbId: type === 'สมุนไพร' ? herbId : undefined,
      name: name.trim(),
      gpsLat: gpsLat.trim() || '14.4389',
      gpsLng: gpsLng.trim() || '101.3722',
      altitudeM: altitudeM ? Number(altitudeM) : null,
      notes: notes.trim(),
      privacy,
      photos,
      trailName: trailName.trim() || undefined,
    };
    onSave(entry);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#142616]/55 backdrop-blur-xs flex items-end md:items-center justify-center md:p-6"
      role="dialog"
      aria-modal="true"
      aria-label="บันทึกการสำรวจภาคสนาม"
    >
      <form
        onSubmit={handleSubmit}
        className="bg-[#F7F6F2] w-full h-[100dvh] md:h-auto md:max-h-[92vh] md:max-w-2xl md:rounded-2xl border-0 md:border md:border-[#DEDBD0] flex flex-col overflow-hidden shadow-2xl"
      >
        {/* Top App Bar matching Wireframe 2: [ยกเลิก] เดินไพร: บันทึกการสำรวจ [บันทึก] */}
        <header className="h-12 md:h-14 shrink-0 px-2.5 md:px-5 bg-white border-b border-[#DEDBD0] flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={onCancel}
            className="min-h-[44px] px-2.5 text-sm font-medium text-[#526454] hover:text-[#142616] hover:bg-[#F7F6F2] rounded-lg transition-colors whitespace-nowrap shrink-0"
          >
            ยกเลิก
          </button>

          <h2 className="text-sm md:text-base font-semibold text-[#142616] truncate">
            บันทึกการสำรวจ
          </h2>

          <button
            type="submit"
            className="min-h-[38px] px-4 py-1.5 rounded-lg bg-[#D9822B] hover:bg-[#C17121] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
          >
            บันทึก
          </button>
        </header>

        {/* Scrollable Form Body */}
        <div className="flex-1 overflow-y-auto p-3.5 md:p-6 pb-[calc(1.5rem+env(safe-area-inset-bottom,0px))] space-y-4 md:space-y-5">
          {errorMsg && (
            <div className="p-3 rounded-xl bg-[#D9822B]/15 border border-[#D9822B]/40 text-sm text-[#6E3B08]">
              {errorMsg}
            </div>
          )}

          {/* Photo Capture Section: Main + 3 research sub-slots */}
          <section aria-label="ภาพถ่ายภาคสนาม">
            <div className="relative">
              {photos.main ? (
                <div className="relative rounded-xl overflow-hidden border border-[#DEDBD0] aspect-[16/9] bg-[#ECEAE2]">
                  <img
                    src={photos.main}
                    alt="รูปถ่ายหลักการสำรวจ"
                    className="w-full h-full object-cover"
                  />
                  <button
                    type="button"
                    onClick={() => removePhoto('main')}
                    aria-label="ลบรูปถ่ายหลัก"
                    className="absolute top-2 right-2 w-9 h-9 rounded-full bg-[#142616]/75 text-white flex items-center justify-center hover:bg-[#142616]"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <label className="cursor-pointer flex flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-[#7A9E7E] bg-white hover:bg-[#ECEAE2]/50 transition-colors aspect-[16/9] p-4 text-center">
                  <div className="w-11 h-11 rounded-full bg-[#1E3F20]/10 text-[#1E3F20] flex items-center justify-center">
                    <Camera className="w-5 h-5" />
                  </div>
                  <span className="text-sm font-semibold text-[#1E3F20]">+ เพิ่มรูปถ่ายหลัก</span>
                  <span className="text-xs text-[#526454]">
                    แตะเพื่อถ่ายภาพกลางป่าหรือเลือกจากคลังภาพในเครื่อง
                  </span>
                  <input
                    type="file"
                    accept="image/*"
                    capture="environment"
                    className="hidden"
                    onChange={(e) => handlePhotoUpload('main', e)}
                  />
                </label>
              )}
            </div>

            {/* 3 Research part slots: [+ ใบหน้า-หลัง] [+ ดอก/ผล] [+ เปลือก] */}
            <div className="grid grid-cols-3 gap-2.5 mt-3">
              {(
                [
                  { key: 'leaf', label: '+ ใบหน้า-หลัง' },
                  { key: 'flowerFruit', label: '+ ดอก/ผล' },
                  { key: 'bark', label: '+ เปลือก' },
                ] as const
              ).map((slot) => {
                const url = photos[slot.key];
                return url ? (
                  <div
                    key={slot.key}
                    className="relative h-20 rounded-xl overflow-hidden border border-[#DEDBD0] bg-[#ECEAE2]"
                  >
                    <img src={url} alt={slot.label} className="w-full h-full object-cover" />
                    <button
                      type="button"
                      onClick={() => removePhoto(slot.key)}
                      aria-label={`ลบ ${slot.label}`}
                      className="absolute top-1 right-1 w-6 h-6 rounded-full bg-[#142616]/75 text-white flex items-center justify-center"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ) : (
                  <label
                    key={slot.key}
                    className="cursor-pointer h-20 rounded-xl border border-dashed border-[#DEDBD0] bg-white hover:border-[#7A9E7E] hover:bg-[#ECEAE2]/40 transition-colors flex flex-col items-center justify-center px-2 text-center"
                  >
                    <Camera className="w-4 h-4 text-[#526454] mb-1" />
                    <span className="text-xs font-medium text-[#1E3F20]">{slot.label}</span>
                    <input
                      type="file"
                      accept="image/*"
                      capture="environment"
                      className="hidden"
                      onChange={(e) => handlePhotoUpload(slot.key, e)}
                    />
                  </label>
                );
              })}
            </div>
          </section>

          {/* Observation Type */}
          <section className="bg-white rounded-xl border border-[#DEDBD0] p-4 space-y-4">
            <div>
              <span className="block text-xs font-semibold text-[#526454] mb-2">ประเภทสิ่งที่พบ</span>
              <div className="grid grid-cols-3 gap-2">
                {(
                  [
                    { val: 'สมุนไพร', icon: Leaf },
                    { val: 'สัตว์ป่า', icon: Compass },
                    { val: 'เส้นทาง', icon: Mountain },
                  ] as const
                ).map(({ val, icon: Icon }) => (
                  <button
                    key={val}
                    type="button"
                    onClick={() => setType(val)}
                    className={`min-h-[44px] px-3 py-2 rounded-lg text-xs md:text-sm font-medium border flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap ${
                      type === val
                        ? 'bg-[#1E3F20] text-white border-[#1E3F20]'
                        : 'bg-[#F7F6F2] text-[#142616] border-[#DEDBD0] hover:bg-[#ECEAE2]'
                    }`}
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    <span>{val}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Name input + Quick-pick from Herb Library */}
            <div className="relative">
              <label htmlFor="obs-name" className="block text-xs font-semibold text-[#526454] mb-1.5">
                ชื่อที่พบ (พิมพ์ชื่อ หรือเลือกจากคลังข้อมูล)
              </label>
              <input
                id="obs-name"
                type="text"
                value={name}
                onFocus={() => type === 'สมุนไพร' && setShowHerbSuggestions(true)}
                onChange={(e) => {
                  setName(e.target.value);
                  setHerbId(undefined);
                  setShowHerbSuggestions(true);
                }}
                placeholder={
                  type === 'สมุนไพร'
                    ? 'เช่น สาบเสือ, ขมิ้นชัน, รางจืด...'
                    : 'เช่น นกเงือก, จุดชมวิวกิ่วแม่ปาน...'
                }
                className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl bg-[#F7F6F2] border border-[#DEDBD0] focus:border-[#1E3F20] focus:outline-none text-sm text-[#142616]"
              />

              {type === 'สมุนไพร' && showHerbSuggestions && filteredHerbs.length > 0 && (
                <div className="mt-1.5 rounded-xl bg-white border border-[#DEDBD0] shadow-md divide-y divide-[#DEDBD0] max-h-44 overflow-y-auto">
                  <div className="px-3 py-1.5 text-[11px] font-medium text-[#526454] flex items-center justify-between bg-[#F7F6F2]">
                    <span>เลือกด่วนจากคลังสมุนไพร</span>
                    <button
                      type="button"
                      onClick={() => setShowHerbSuggestions(false)}
                      className="text-[#1E3F20] hover:underline"
                    >
                      ปิด
                    </button>
                  </div>
                  {filteredHerbs.map((h) => (
                    <button
                      key={h.id}
                      type="button"
                      onClick={() => {
                        setName(`${h.thaiName} (${h.scientificName})`);
                        setHerbId(h.id);
                        setShowHerbSuggestions(false);
                        if (h.rarity === 'หายากควรอนุรักษ์') {
                          setPrivacy('private');
                        }
                      }}
                      className="w-full px-3 py-2 text-left hover:bg-[#F7F6F2] flex items-center justify-between gap-2 text-sm"
                    >
                      <span className="font-medium text-[#142616]">{h.thaiName}</span>
                      <span className="font-scientific italic text-xs text-[#526454] truncate">
                        {h.scientificName}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Optional Trail Association */}
            <div>
              <label htmlFor="obs-trail" className="block text-xs font-semibold text-[#526454] mb-1.5">
                เส้นทางเดินป่า / อุทยานฯ (ไม่บังคับ)
              </label>
              <select
                id="obs-trail"
                value={trailName}
                onChange={(e) => setTrailName(e.target.value)}
                className="w-full min-h-[44px] px-3.5 py-2 rounded-xl bg-[#F7F6F2] border border-[#DEDBD0] focus:border-[#1E3F20] focus:outline-none text-sm text-[#142616]"
              >
                <option value="">ระบุพิกัดอิสระ / ไม่ระบุเส้นทาง</option>
                {trails.map((t) => (
                  <option key={t.id} value={t.parkName}>
                    {t.parkName} — {t.province}
                  </option>
                ))}
              </select>
            </div>
          </section>

          {/* GPS Coordinates & Elevation */}
          <section className="bg-white rounded-xl border border-[#DEDBD0] p-4 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#1E3F20]">
                <MapPin className="w-4 h-4 text-[#D9822B]" />
                <span>
                  พิกัด GPS{' '}
                  {gpsStatus === 'live'
                    ? '(ดึงจากอุปกรณ์แล้ว)'
                    : gpsStatus === 'loading'
                    ? '(กำลังค้นหาสัญญาณ...)'
                    : '(ค่าอ้างอิง / แก้ไขได้)'}
                </span>
              </div>
              <button
                type="button"
                onClick={fetchCurrentGps}
                className="min-h-[36px] px-2.5 py-1 rounded-lg bg-[#F7F6F2] hover:bg-[#ECEAE2] border border-[#DEDBD0] text-xs font-medium text-[#1E3F20] flex items-center gap-1.5 whitespace-nowrap"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${gpsStatus === 'loading' ? 'animate-spin' : ''}`} />
                <span>อัปเดต GPS</span>
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              <div>
                <label className="block text-[11px] text-[#526454] mb-1">ละติจูด (° N)</label>
                <input
                  type="text"
                  inputMode="decimal"
                  value={gpsLat}
                  onChange={(e) => setGpsLat(e.target.value)}
                  className="w-full min-h-[44px] px-3 py-1.5 rounded-lg bg-[#F7F6F2] border border-[#DEDBD0] font-mono text-xs md:text-sm tabular-nums text-[#142616]"
                />
              </div>
              <div>
                <label className="block text-[11px] text-[#526454] mb-1">ลองจิจูด (° E)</label>
                <input
                  type="text"
                  inputMode="decimal"
                  value={gpsLng}
                  onChange={(e) => setGpsLng(e.target.value)}
                  className="w-full min-h-[44px] px-3 py-1.5 rounded-lg bg-[#F7F6F2] border border-[#DEDBD0] font-mono text-xs md:text-sm tabular-nums text-[#142616]"
                />
              </div>
              <div className="col-span-2 sm:col-span-1">
                <label className="block text-[11px] text-[#526454] mb-1">ความสูง (ม.รทก.)</label>
                <input
                  type="number"
                  inputMode="numeric"
                  value={altitudeM}
                  onChange={(e) => setAltitudeM(e.target.value)}
                  className="w-full min-h-[44px] px-3 py-1.5 rounded-lg bg-[#F7F6F2] border border-[#DEDBD0] font-mono text-xs md:text-sm tabular-nums text-[#142616]"
                />
              </div>
            </div>
          </section>

          {/* Field Notes */}
          <section className="bg-white rounded-xl border border-[#DEDBD0] p-4">
            <label htmlFor="obs-notes" className="block text-xs font-semibold text-[#526454] mb-2">
              บันทึกเพิ่มเติม (สภาพดิน / แสง / ลักษณะเด่นที่สังเกตได้)
            </label>
            <textarea
              id="obs-notes"
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="เช่น พบขึ้นตามริมลำธารหินปูน แสงรำไร ใบมีกลิ่นฉุนเมื่อขยี้..."
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F6F2] border border-[#DEDBD0] focus:border-[#1E3F20] focus:outline-none text-sm text-[#142616] leading-relaxed"
            />
          </section>

          {/* Privacy Toggle: Private (Recommended for rare herbs) vs Public */}
          <section className="bg-white rounded-xl border border-[#DEDBD0] p-4">
            <span className="block text-xs font-semibold text-[#526454] mb-2.5">
              ความเป็นส่วนตัวของพิกัดนี้
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => setPrivacy('private')}
                className={`min-h-[48px] px-3.5 py-2.5 rounded-xl border text-left flex items-center justify-between gap-2 transition-colors ${
                  privacy === 'private'
                    ? 'bg-[#1E3F20] text-white border-[#1E3F20]'
                    : 'bg-[#F7F6F2] text-[#142616] border-[#DEDBD0] hover:bg-[#ECEAE2]'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Lock className="w-4 h-4 shrink-0" />
                  <div>
                    <p className="text-xs font-semibold">ส่วนตัว (Private)</p>
                    <p
                      className={`text-[11px] ${
                        privacy === 'private' ? 'text-white/80' : 'text-[#526454]'
                      }`}
                    >
                      แนะนำสำหรับสมุนไพรหายาก
                    </p>
                  </div>
                </div>
                {privacy === 'private' && <Check className="w-4 h-4 shrink-0" />}
              </button>

              <button
                type="button"
                onClick={() => setPrivacy('public')}
                className={`min-h-[48px] px-3.5 py-2.5 rounded-xl border text-left flex items-center justify-between gap-2 transition-colors ${
                  privacy === 'public'
                    ? 'bg-[#1E3F20] text-white border-[#1E3F20]'
                    : 'bg-[#F7F6F2] text-[#142616] border-[#DEDBD0] hover:bg-[#ECEAE2]'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Globe className="w-4 h-4 shrink-0" />
                  <div>
                    <p className="text-xs font-semibold">สาธารณะ (Public)</p>
                    <p
                      className={`text-[11px] ${
                        privacy === 'public' ? 'text-white/80' : 'text-[#526454]'
                      }`}
                    >
                      แชร์เพื่อการเรียนรู้ร่วมกัน
                    </p>
                  </div>
                </div>
                {privacy === 'public' && <Check className="w-4 h-4 shrink-0" />}
              </button>
            </div>
          </section>
        </div>
      </form>
    </div>
  );
};
