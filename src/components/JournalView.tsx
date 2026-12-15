import React, { useState, useMemo } from 'react';
import {
  Plus,
  Lock,
  Globe,
  MapPin,
  Trash2,
  Download,
  Leaf,
  Mountain,
  Compass,
} from 'lucide-react';
import { JournalEntry, PrivacyLevel } from '../types';

interface JournalViewProps {
  entries: JournalEntry[];
  onOpenNewForm: () => void;
  onTogglePrivacy: (id: string) => void;
  onDeleteEntry: (id: string) => void;
}

export const JournalView: React.FC<JournalViewProps> = ({
  entries,
  onOpenNewForm,
  onTogglePrivacy,
  onDeleteEntry,
}) => {
  const [privacyFilter, setPrivacyFilter] = useState<'all' | PrivacyLevel>('all');

  const filteredEntries = useMemo(() => {
    return entries.filter((entry) => {
      if (privacyFilter !== 'all' && entry.privacy !== privacyFilter) return false;
      return true;
    });
  }, [entries, privacyFilter]);

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(entries, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `dernprai-field-journal-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const formatDate = (iso: string) => {
    try {
      return new Intl.DateTimeFormat('th-TH', {
        dateStyle: 'medium',
        timeStyle: 'short',
      }).format(new Date(iso));
    } catch {
      return iso;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#DEDBD0] pb-5">
        <div>
          <p className="text-xs font-medium text-[#526454]">
            บันทึกพิกัด GPS และภาพถ่ายแยกส่วนในพื้นที่สำรวจ · เก็บในอุปกรณ์ของคุณแบบออฟไลน์
          </p>
          <h1 className="text-2xl md:text-3xl font-bold text-[#142616] mt-1">
            สมุดบันทึกภาคสนาม (Field Journal)
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {entries.length > 0 && (
            <button
              type="button"
              onClick={handleExportJson}
              className="min-h-[42px] px-3.5 py-2 rounded-xl bg-white hover:bg-[#ECEAE2] border border-[#DEDBD0] text-xs font-medium text-[#142616] flex items-center gap-1.5 whitespace-nowrap"
            >
              <Download className="w-4 h-4" />
              <span>ส่งออกข้อมูล (JSON)</span>
            </button>
          )}

          <button
            type="button"
            onClick={onOpenNewForm}
            className="min-h-[42px] px-4 py-2 rounded-xl bg-[#D9822B] hover:bg-[#C17121] text-white text-xs md:text-sm font-semibold flex items-center gap-1.5 whitespace-nowrap"
          >
            <Plus className="w-4 h-4" />
            <span>บันทึกการสำรวจใหม่</span>
          </button>
        </div>
      </div>

      {/* Privacy Filter */}
      <div className="flex items-center gap-1.5">
        {(
          [
            { key: 'all', label: `ทั้งหมด (${entries.length})` },
            {
              key: 'private',
              label: `ส่วนตัว (${entries.filter((e) => e.privacy === 'private').length})`,
            },
            {
              key: 'public',
              label: `สาธารณะ (${entries.filter((e) => e.privacy === 'public').length})`,
            },
          ] as const
        ).map((tab) => (
          <button
            key={tab.key}
            type="button"
            onClick={() => setPrivacyFilter(tab.key)}
            className={`min-h-[38px] px-3.5 py-1.5 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap ${
              privacyFilter === tab.key
                ? 'bg-[#1E3F20] text-white border-[#1E3F20]'
                : 'bg-white text-[#526454] border-[#DEDBD0] hover:text-[#142616]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Entries List */}
      {filteredEntries.length === 0 ? (
        <div className="bg-white rounded-2xl border border-[#DEDBD0] p-10 text-center">
          <p className="text-base font-semibold text-[#142616]">ยังไม่มีบันทึกภาคสนามในหมวดนี้</p>
          <p className="text-sm text-[#526454] mt-1">
            เริ่มบันทึกสมุนไพร เส้นทาง หรือสัตว์ป่าที่พบพร้อมพิกัด GPS อัตโนมัติ
          </p>
          <button
            type="button"
            onClick={onOpenNewForm}
            className="mt-4 min-h-[44px] px-5 py-2.5 rounded-xl bg-[#D9822B] text-white text-sm font-semibold inline-flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            <span>สร้างบันทึกแรก</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredEntries.map((entry) => {
            const TypeIcon =
              entry.type === 'สมุนไพร' ? Leaf : entry.type === 'เส้นทาง' ? Mountain : Compass;
            const subPhotos = [
              { label: 'ใบ', src: entry.photos.leaf },
              { label: 'ดอก/ผล', src: entry.photos.flowerFruit },
              { label: 'เปลือก', src: entry.photos.bark },
            ].filter((p) => Boolean(p.src));

            return (
              <article
                key={entry.id}
                className="bg-white rounded-2xl border border-[#DEDBD0] overflow-hidden flex flex-col"
              >
                {entry.photos.main && (
                  <div className="aspect-[16/9] w-full bg-[#ECEAE2] overflow-hidden">
                    <img
                      src={entry.photos.main}
                      alt={entry.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}

                <div className="p-5 flex-1 flex flex-col">
                  {/* Unboxed Metadata */}
                  <div className="flex items-center justify-between gap-2 text-xs text-[#526454]">
                    <span className="inline-flex items-center gap-1.5 font-medium text-[#1E3F20]">
                      <TypeIcon className="w-3.5 h-3.5" />
                      <span>{entry.type}</span>
                      <span aria-hidden="true">·</span>
                      <span>{formatDate(entry.createdAt)}</span>
                    </span>

                    <button
                      type="button"
                      onClick={() => onTogglePrivacy(entry.id)}
                      title="คลิกเพื่อสลับสถานะความเป็นส่วนตัว"
                      className={`inline-flex items-center gap-1 text-xs font-medium px-2 py-1 rounded-md border transition-colors whitespace-nowrap ${
                        entry.privacy === 'private'
                          ? 'bg-[#F7F6F2] text-[#1E3F20] border-[#DEDBD0]'
                          : 'bg-[#7A9E7E]/15 text-[#1E3F20] border-[#7A9E7E]/40'
                      }`}
                    >
                      {entry.privacy === 'private' ? (
                        <>
                          <Lock className="w-3 h-3" />
                          <span>ส่วนตัว</span>
                        </>
                      ) : (
                        <>
                          <Globe className="w-3 h-3" />
                          <span>สาธารณะ</span>
                        </>
                      )}
                    </button>
                  </div>

                  <h3 className="text-lg font-bold text-[#142616] mt-2">{entry.name}</h3>

                  {entry.trailName && (
                    <p className="text-xs text-[#526454] mt-0.5">{entry.trailName}</p>
                  )}

                  {/* GPS & Altitude */}
                  <div className="mt-3 px-3 py-2 rounded-xl bg-[#F7F6F2] border border-[#DEDBD0] font-mono tabular-nums text-xs text-[#142616] flex flex-wrap items-center gap-x-3 gap-y-1">
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-[#D9822B]" />
                      {entry.gpsLat}° N, {entry.gpsLng}° E
                    </span>
                    {entry.altitudeM !== null && (
                      <span className="text-[#526454]">ความสูง {entry.altitudeM} ม.รทก.</span>
                    )}
                  </div>

                  {entry.notes && (
                    <p className="mt-3 text-sm text-[#142616]/90 leading-relaxed">{entry.notes}</p>
                  )}

                  {/* Sub-photos for research */}
                  {subPhotos.length > 0 && (
                    <div className="mt-3 grid grid-cols-3 gap-2">
                      {subPhotos.map((sp) => (
                        <div
                          key={sp.label}
                          className="relative h-16 rounded-lg overflow-hidden border border-[#DEDBD0]"
                        >
                          <img
                            src={sp.src}
                            alt={sp.label}
                            className="w-full h-full object-cover"
                          />
                          <span className="absolute bottom-0 inset-x-0 bg-[#142616]/70 text-white text-[10px] px-1.5 py-0.5 text-center">
                            {sp.label}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="mt-auto pt-4 flex items-center justify-end border-t border-[#ECEAE2]">
                    <button
                      type="button"
                      onClick={() => onDeleteEntry(entry.id)}
                      className="min-h-[36px] px-2.5 py-1 rounded-lg text-xs text-[#526454] hover:text-red-700 hover:bg-red-50 flex items-center gap-1 transition-colors"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>ลบบันทึก</span>
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};
