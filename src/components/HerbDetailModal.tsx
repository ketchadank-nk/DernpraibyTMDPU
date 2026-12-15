import React, { useState, useRef } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Download,
  Check,
  AlertTriangle,
  Plus,
  BookOpen,
  UserCheck,
  Leaf,
  MapPin,
} from 'lucide-react';
import { Herb } from '../types';
import { BotanicalVisual } from './BotanicalVisual';

interface HerbDetailModalProps {
  herb: Herb;
  isSavedOffline: boolean;
  onToggleOffline: (herbId: string) => void;
  onClose: () => void;
  onLogObservation: (herb: Herb) => void;
}

export const HerbDetailModal: React.FC<HerbDetailModalProps> = ({
  herb,
  isSavedOffline,
  onToggleOffline,
  onClose,
  onLogObservation,
}) => {
  const [mode, setMode] = useState<'general' | 'traditional'>('general');
  const [slideIndex, setSlideIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);

  const slides = herb.gallerySlides;
  const activeSlide = slides[slideIndex] || slides[0];

  const handleNextSlide = () => {
    setSlideIndex((prev) => (prev + 1) % slides.length);
  };

  const handlePrevSlide = () => {
    setSlideIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const diff = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(diff) > 40) {
      if (diff < 0) handleNextSlide();
      else handlePrevSlide();
    }
    touchStartX.current = null;
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#142616]/50 backdrop-blur-xs flex items-end md:items-center justify-center md:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={`ข้อมูลสมุนไพร ${herb.thaiName}`}
    >
      <div className="bg-[#F7F6F2] w-full h-[100dvh] md:h-auto md:max-h-[92vh] md:max-w-3xl md:rounded-2xl border-0 md:border md:border-[#DEDBD0] flex flex-col overflow-hidden shadow-2xl">
        {/* Top App Bar matching Wireframe 1: [< กลับ]  เดินไพร: ข้อมูลสมุนไพร  [ดาวน์โหลด] */}
        <header className="h-12 md:h-14 shrink-0 px-2.5 md:px-5 bg-[#F7F6F2]/95 border-b border-[#DEDBD0] flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] px-2 flex items-center gap-1 text-sm font-medium text-[#1E3F20] hover:bg-[#ECEAE2] rounded-lg transition-colors whitespace-nowrap shrink-0"
          >
            <ChevronLeft className="w-5 h-5" />
            <span>กลับ</span>
          </button>

          <h2 className="text-sm md:text-base font-semibold text-[#142616] truncate">
            ข้อมูลสมุนไพร
          </h2>

          <button
            type="button"
            onClick={() => onToggleOffline(herb.id)}
            aria-pressed={isSavedOffline}
            className={`min-h-[38px] px-2.5 md:px-3 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 border ${
              isSavedOffline
                ? 'bg-[#1E3F20] text-[#F7F6F2] border-[#1E3F20]'
                : 'bg-white text-[#1E3F20] border-[#DEDBD0] hover:bg-[#ECEAE2]'
            }`}
          >
            {isSavedOffline ? (
              <>
                <Check className="w-3.5 h-3.5" />
                <span>ออฟไลน์แล้ว</span>
              </>
            ) : (
              <>
                <Download className="w-3.5 h-3.5" />
                <span>ดาวน์โหลด</span>
              </>
            )}
          </button>
        </header>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto pb-6">
          {/* Swipeable Photo / Specimen Gallery */}
          <div
            className="relative bg-[#ECEAE2] aspect-[16/10] md:aspect-[16/9] w-full overflow-hidden select-none"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            <BotanicalVisual
              imageUrl={activeSlide?.imageUrl || (slideIndex === 0 ? herb.imageUrl : undefined)}
              alt={`${herb.thaiName} - ${activeSlide?.partLabel}`}
              motif={herb.botanicalMotif}
              accentHue={herb.accentHue}
              partLabel={activeSlide?.partLabel}
              scientificName={herb.scientificName}
              className="w-full h-full"
            />

            {/* Measured bottom contrast scrim for caption */}
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#142616]/85 via-[#142616]/45 to-transparent p-4 pt-10 text-white">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold text-[#F7F6F2] tracking-wide">
                    ส่วนที่ {slideIndex + 1}/{slides.length} · {activeSlide?.partLabel}
                  </p>
                  <p className="text-xs md:text-sm text-[#F7F6F2]/90 mt-0.5 line-clamp-2">
                    {activeSlide?.caption}
                  </p>
                </div>
              </div>
            </div>

            {/* Prev/Next arrow buttons */}
            <button
              type="button"
              onClick={handlePrevSlide}
              aria-label="ภาพก่อนหน้า"
              className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#142616]/55 hover:bg-[#142616]/80 text-white flex items-center justify-center transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={handleNextSlide}
              aria-label="ภาพถัดไป"
              className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#142616]/55 hover:bg-[#142616]/80 text-white flex items-center justify-center transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* Part selector strip (ปัดซ้าย-ขวา ดู ใบ/ดอก/ผล) */}
          <div className="px-4 md:px-6 pt-3 flex items-center gap-2 overflow-x-auto border-b border-[#DEDBD0] bg-white pb-3">
            {slides.map((s, idx) => (
              <button
                key={s.partLabel}
                type="button"
                onClick={() => setSlideIndex(idx)}
                className={`min-h-[36px] px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  idx === slideIndex
                    ? 'bg-[#1E3F20] text-white'
                    : 'bg-[#F7F6F2] text-[#526454] hover:text-[#142616] hover:bg-[#ECEAE2]'
                }`}
              >
                {s.partLabel}
              </button>
            ))}
          </div>

          {/* Identity Block */}
          <div className="px-4 md:px-6 py-5 bg-white border-b border-[#DEDBD0]">
            <div className="text-xs text-[#526454] flex flex-wrap items-center gap-x-2 gap-y-1">
              <span>{herb.category}</span>
              <span aria-hidden="true">·</span>
              <span>{herb.habitat}</span>
              <span aria-hidden="true">·</span>
              <span>{herb.rarity}</span>
            </div>

            <h1 className="text-2xl md:text-3xl font-bold text-[#142616] mt-1.5">
              {herb.thaiName}{' '}
              <span className="text-lg md:text-xl font-medium text-[#526454]">
                ({herb.englishName})
              </span>
            </h1>

            <p className="mt-1 text-sm md:text-base text-[#1E3F20]">
              ชื่อวิทยาศาสตร์:{' '}
              <span className="font-scientific italic font-medium">{herb.scientificName}</span>
            </p>
            <p className="mt-1 text-xs md:text-sm text-[#526454]">
              ชื่อท้องถิ่น: {herb.localNames}
            </p>

            {/* 2-Mode Switcher Tab: [ โหมดคนทั่วไป ] | [ โหมดแพทย์แผนไทย ] */}
            <div
              className="mt-5 grid grid-cols-2 p-1 bg-[#ECEAE2] rounded-xl border border-[#DEDBD0]"
              role="tablist"
              aria-label="เลือกโหมดแสดงข้อมูลสมุนไพร"
            >
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'general'}
                onClick={() => setMode('general')}
                className={`min-h-[44px] px-3 py-2 rounded-lg text-xs md:text-sm font-semibold flex items-center justify-center gap-2 transition-colors whitespace-nowrap ${
                  mode === 'general'
                    ? 'bg-[#1E3F20] text-white shadow-xs'
                    : 'text-[#526454] hover:text-[#142616]'
                }`}
              >
                <UserCheck className="w-4 h-4 shrink-0" />
                <span>โหมดคนทั่วไป</span>
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={mode === 'traditional'}
                onClick={() => setMode('traditional')}
                className={`min-h-[44px] px-3 py-2 rounded-lg text-xs md:text-sm font-semibold flex items-center justify-center gap-2 transition-colors whitespace-nowrap ${
                  mode === 'traditional'
                    ? 'bg-[#1E3F20] text-white shadow-xs'
                    : 'text-[#526454] hover:text-[#142616]'
                }`}
              >
                <BookOpen className="w-4 h-4 shrink-0" />
                <span>โหมดแพทย์แผนไทย</span>
              </button>
            </div>
          </div>

          {/* Mode Body */}
          <div className="px-4 md:px-6 py-5 space-y-4">
            {mode === 'general' ? (
              <>
                <div className="bg-white rounded-xl border border-[#DEDBD0] p-4 md:p-5">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#1E3F20]">
                    <Leaf className="w-4 h-4 text-[#7A9E7E]" />
                    <span>จุดสังเกตในธรรมชาติ</span>
                  </div>
                  <p className="mt-2 text-sm md:text-base text-[#142616] leading-relaxed">
                    {herb.generalMode.identification}
                  </p>
                </div>

                <div className="bg-white rounded-xl border border-[#DEDBD0] p-4 md:p-5">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#1E3F20]">
                    <MapPin className="w-4 h-4 text-[#7A9E7E]" />
                    <span>ประโยชน์และการใช้งานในป่า</span>
                  </div>
                  <p className="mt-2 text-sm md:text-base text-[#142616] leading-relaxed">
                    {herb.generalMode.trailUse}
                  </p>
                </div>

                <div className="bg-[#D9822B]/10 rounded-xl border border-[#D9822B]/35 p-4 md:p-5">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#9A5612]">
                    <AlertTriangle className="w-4 h-4 text-[#D9822B] shrink-0" />
                    <span>ข้อควรระวัง (Safety Warning)</span>
                  </div>
                  <p className="mt-2 text-sm md:text-base text-[#4A2B09] leading-relaxed">
                    {herb.generalMode.caution}
                  </p>
                </div>
              </>
            ) : (
              <>
                <div className="bg-white rounded-xl border border-[#DEDBD0] divide-y divide-[#DEDBD0]">
                  <div className="p-4 md:p-5 flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-4">
                    <span className="text-xs font-semibold text-[#526454] sm:w-44 shrink-0">
                      ชื่อวงศ์ (Family)
                    </span>
                    <span className="font-mono text-sm font-semibold text-[#1E3F20]">
                      {herb.traditionalMode.family}
                    </span>
                  </div>

                  <div className="p-4 md:p-5 flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-4">
                    <span className="text-xs font-semibold text-[#526454] sm:w-44 shrink-0">
                      รสยา (Rasa)
                    </span>
                    <span className="text-sm md:text-base font-medium text-[#142616]">
                      {herb.traditionalMode.rasa}
                    </span>
                  </div>

                  <div className="p-4 md:p-5 flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-4">
                    <span className="text-xs font-semibold text-[#526454] sm:w-44 shrink-0">
                      สรรพคุณตามคัมภีร์
                    </span>
                    <span className="text-sm md:text-base text-[#142616] leading-relaxed">
                      {herb.traditionalMode.properties}
                    </span>
                  </div>

                  <div className="p-4 md:p-5 flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-4">
                    <span className="text-xs font-semibold text-[#526454] sm:w-44 shrink-0">
                      ส่วนที่ใช้และช่วงเก็บ
                    </span>
                    <span className="text-sm md:text-base text-[#142616] leading-relaxed">
                      {herb.traditionalMode.partsUsed}
                    </span>
                  </div>
                </div>

                <div className="bg-[#D9822B]/10 rounded-xl border border-[#D9822B]/35 p-4 md:p-5">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#9A5612]">
                    <AlertTriangle className="w-4 h-4 text-[#D9822B] shrink-0" />
                    <span>ข้อห้ามใช้และข้อควรระวังทางคลินิกแผนไทย</span>
                  </div>
                  <p className="mt-2 text-sm md:text-base text-[#4A2B09] leading-relaxed">
                    {herb.traditionalMode.contraindications}
                  </p>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Bottom Primary CTA matching Wireframe 1: [ + บันทึกว่าพบสมุนไพรชนิดนี้ ] */}
        <div className="shrink-0 p-3.5 md:p-4 pb-[calc(0.875rem+env(safe-area-inset-bottom,0px))] bg-white border-t border-[#DEDBD0]">
          <button
            type="button"
            onClick={() => onLogObservation(herb)}
            className="w-full min-h-[48px] px-5 py-3 rounded-xl bg-[#D9822B] hover:bg-[#C17121] active:scale-[0.99] text-white font-semibold text-sm md:text-base flex items-center justify-center gap-2 transition-all shadow-sm"
          >
            <Plus className="w-5 h-5" />
            <span>บันทึกว่าพบสมุนไพรชนิดนี้</span>
          </button>
        </div>
      </div>
    </div>
  );
};
