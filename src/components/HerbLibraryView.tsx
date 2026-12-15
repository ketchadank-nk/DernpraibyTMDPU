import React, { useState, useMemo } from 'react';
import { Search, Download, Check, BookOpen, UserCheck, ChevronRight } from 'lucide-react';
import { Herb, HerbCategory } from '../types';
import { BotanicalVisual } from './BotanicalVisual';

interface HerbLibraryViewProps {
  herbs: Herb[];
  savedOfflineIds: string[];
  allOfflineSynced: boolean;
  onSyncAllOffline: () => void;
  onSelectHerb: (herb: Herb) => void;
}

const CATEGORIES: Array<'ทั้งหมด' | HerbCategory> = [
  'ทั้งหมด',
  'ห้ามเลือด-สมานแผล',
  'แก้พิษ-แมลงสัตว์กัดต่อย',
  'ทางเดินอาหาร',
  'แก้ไข้-ทางเดินหายใจ',
  'บำรุงกำลัง-คลายกล้ามเนื้อ',
];

export const HerbLibraryView: React.FC<HerbLibraryViewProps> = ({
  herbs,
  savedOfflineIds,
  allOfflineSynced,
  onSyncAllOffline,
  onSelectHerb,
}) => {
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'ทั้งหมด' | HerbCategory>('ทั้งหมด');
  const [onlyOffline, setOnlyOffline] = useState(false);
  const [previewMode, setPreviewMode] = useState<'general' | 'traditional'>('general');

  const filteredHerbs = useMemo(() => {
    return herbs.filter((h) => {
      if (selectedCategory !== 'ทั้งหมด' && h.category !== selectedCategory) return false;
      if (onlyOffline && !savedOfflineIds.includes(h.id)) return false;
      if (!query.trim()) return true;
      const q = query.toLowerCase().trim();
      return (
        h.thaiName.toLowerCase().includes(q) ||
        h.englishName.toLowerCase().includes(q) ||
        h.scientificName.toLowerCase().includes(q) ||
        h.localNames.toLowerCase().includes(q) ||
        h.traditionalMode.properties.toLowerCase().includes(q) ||
        h.generalMode.trailUse.toLowerCase().includes(q)
      );
    });
  }, [herbs, selectedCategory, onlyOffline, savedOfflineIds, query]);

  return (
    <div className="space-y-6">
      {/* Section Header & Offline Sync Control */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#DEDBD0] pb-5">
        <div>
          <p className="text-xs font-medium text-[#526454]">
            ฐานข้อมูลนำร่อง {herbs.length} ชนิด · เก็บในเครื่องเพื่อเปิดดูในป่าแบบไม่มีสัญญาณ
          </p>
          <h1 className="text-2xl md:text-3xl font-bold text-[#142616] mt-1">
            คลังข้อมูลสมุนไพร 2 โหมด
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => setOnlyOffline((v) => !v)}
            aria-pressed={onlyOffline}
            className={`min-h-[42px] px-3.5 py-2 rounded-xl text-xs font-medium border transition-colors whitespace-nowrap shrink-0 ${
              onlyOffline
                ? 'bg-[#1E3F20] text-white border-[#1E3F20]'
                : 'bg-white text-[#142616] border-[#DEDBD0] hover:bg-[#ECEAE2]'
            }`}
          >
            ที่บันทึกออฟไลน์ ({savedOfflineIds.length})
          </button>

          <button
            type="button"
            onClick={onSyncAllOffline}
            className={`min-h-[42px] px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 border ${
              allOfflineSynced
                ? 'bg-[#7A9E7E]/20 text-[#1E3F20] border-[#7A9E7E]'
                : 'bg-[#1E3F20] text-white border-[#1E3F20] hover:bg-[#142616]'
            }`}
          >
            {allOfflineSynced ? (
              <>
                <Check className="w-4 h-4" />
                <span>ดาวน์โหลด Offline ครบแล้ว</span>
              </>
            ) : (
              <>
                <Download className="w-4 h-4" />
                <span>ดาวน์โหลดทั้งหมดไว้ดูออฟไลน์</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Search + Preview Mode Switch */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 items-center">
        <div className="lg:col-span-7 relative">
          <Search className="w-4 h-4 text-[#526454] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="ค้นหาชื่อไทย, ชื่อวิทยาศาสตร์, ชื่อท้องถิ่น หรือสรรพคุณ..."
            className="w-full min-h-[44px] pl-10 pr-4 py-2.5 rounded-xl bg-white border border-[#DEDBD0] focus:border-[#1E3F20] focus:outline-none text-sm text-[#142616]"
          />
        </div>

        <div className="lg:col-span-5 flex items-center justify-between sm:justify-end gap-2">
          <span className="text-xs text-[#526454] whitespace-nowrap">มุมมองการ์ด:</span>
          <div className="inline-flex p-1 rounded-xl bg-[#ECEAE2] border border-[#DEDBD0]">
            <button
              type="button"
              onClick={() => setPreviewMode('general')}
              className={`min-h-[36px] px-3 py-1 rounded-lg text-xs font-medium flex items-center gap-1.5 transition-colors whitespace-nowrap ${
                previewMode === 'general'
                  ? 'bg-white text-[#1E3F20] shadow-xs'
                  : 'text-[#526454] hover:text-[#142616]'
              }`}
            >
              <UserCheck className="w-3.5 h-3.5" />
              <span>คนทั่วไป</span>
            </button>
            <button
              type="button"
              onClick={() => setPreviewMode('traditional')}
              className={`min-h-[36px] px-3 py-1 rounded-lg text-xs font-medium flex items-center gap-1.5 transition-colors whitespace-nowrap ${
                previewMode === 'traditional'
                  ? 'bg-white text-[#1E3F20] shadow-xs'
                  : 'text-[#526454] hover:text-[#142616]'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>แพทย์แผนไทย</span>
            </button>
          </div>
        </div>
      </div>

      {/* Interactive Category Filter Bar */}
      <div className="-mx-3.5 px-3.5 sm:mx-0 sm:px-0 flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelectedCategory(cat)}
            className={`min-h-[38px] px-3.5 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 border ${
              selectedCategory === cat
                ? 'bg-[#1E3F20] text-white border-[#1E3F20]'
                : 'bg-white text-[#526454] border-[#DEDBD0] hover:text-[#142616] hover:bg-[#ECEAE2]'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Results Grid */}
      {filteredHerbs.length === 0 ? (
        <div className="bg-white rounded-2xl border border-[#DEDBD0] p-10 text-center">
          <p className="text-base font-semibold text-[#142616]">ไม่พบสมุนไพรที่ตรงกับเงื่อนไข</p>
          <p className="text-sm text-[#526454] mt-1">
            ลองเปลี่ยนคำค้นหา หรือล้างตัวกรองหมวดหมู่เพื่อดูข้อมูลทั้งหมด
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setSelectedCategory('ทั้งหมด');
              setOnlyOffline(false);
            }}
            className="mt-4 min-h-[42px] px-4 py-2 rounded-xl bg-[#1E3F20] text-white text-xs font-medium"
          >
            แสดงสมุนไพรทั้งหมด
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4">
          {filteredHerbs.map((herb) => {
            const isOffline = savedOfflineIds.includes(herb.id);
            return (
              <button
                key={herb.id}
                type="button"
                onClick={() => onSelectHerb(herb)}
                className="group text-left bg-white rounded-2xl border border-[#DEDBD0] hover:border-[#7A9E7E] overflow-hidden flex flex-row sm:flex-col transition-all duration-150 focus-visible:outline-2 focus-visible:outline-[#1E3F20] min-h-[120px]"
              >
                <div className="w-28 sm:w-full shrink-0 aspect-square sm:aspect-[4/3] bg-[#ECEAE2] overflow-hidden relative">
                  <BotanicalVisual
                    imageUrl={herb.imageUrl}
                    alt={`${herb.thaiName} (${herb.scientificName})`}
                    motif={herb.botanicalMotif}
                    accentHue={herb.accentHue}
                    scientificName={herb.scientificName}
                    className="w-full h-full group-hover:scale-[1.02] transition-transform duration-200"
                  />
                </div>

                <div className="p-3.5 sm:p-4 flex-1 flex flex-col min-w-0">
                  {/* Unboxed zero-pill metadata line */}
                  <div className="text-[11px] sm:text-xs text-[#526454] flex items-center justify-between gap-2">
                    <span className="truncate">
                      {herb.category} · {herb.rarity}
                    </span>
                    {isOffline && (
                      <span className="text-[#1E3F20] font-medium shrink-0">ออฟไลน์</span>
                    )}
                  </div>

                  <h3 className="text-base sm:text-lg font-bold text-[#142616] mt-1 group-hover:text-[#1E3F20] transition-colors truncate">
                    {herb.thaiName}{' '}
                    <span className="text-xs sm:text-sm font-normal text-[#526454]">
                      ({herb.englishName})
                    </span>
                  </h3>

                  <p className="font-scientific italic text-xs text-[#526454] mt-0.5 truncate">
                    {herb.scientificName}
                  </p>

                  {/* Dynamic 2-mode snippet */}
                  <div className="mt-2 sm:mt-3 pt-2 sm:pt-3 border-t border-[#ECEAE2] text-xs md:text-sm text-[#142616]/90 line-clamp-2 leading-relaxed">
                    {previewMode === 'general' ? (
                      <>
                        <span className="font-semibold text-[#1E3F20]">ในป่า: </span>
                        {herb.generalMode.trailUse}
                      </>
                    ) : (
                      <>
                        <span className="font-semibold text-[#1E3F20]">
                          {herb.traditionalMode.rasa}:{' '}
                        </span>
                        {herb.traditionalMode.properties}
                      </>
                    )}
                  </div>

                  <div className="mt-auto pt-2 sm:pt-3 flex items-center justify-between text-xs font-medium text-[#1E3F20]">
                    <span>เปิดดู 2 โหมด</span>
                    <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};
