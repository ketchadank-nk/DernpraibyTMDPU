import React from 'react';
import {
  ArrowRight,
  Plus,
  BookOpen,
  Compass,
  Calculator,
  Download,
  Check,
  ChevronRight,
} from 'lucide-react';
import { AppTab, Herb, Trail } from '../types';
import { BotanicalVisual } from './BotanicalVisual';

interface ExploreHomeViewProps {
  herbs: Herb[];
  trails: Trail[];
  journalCount: number;
  savedOfflineCount: number;
  allOfflineSynced: boolean;
  onSyncAllOffline: () => void;
  onNavigate: (tab: AppTab) => void;
  onSelectHerb: (herb: Herb) => void;
  onOpenNewJournal: () => void;
  onCalculateBudgetForTrail: (trail: Trail) => void;
}

export const ExploreHomeView: React.FC<ExploreHomeViewProps> = ({
  herbs,
  trails,
  journalCount,
  savedOfflineCount,
  allOfflineSynced,
  onSyncAllOffline,
  onNavigate,
  onSelectHerb,
  onOpenNewJournal,
  onCalculateBudgetForTrail,
}) => {
  const featuredHerbs = herbs.slice(0, 4);
  const featuredTrails = trails.slice(0, 3);

  return (
    <div className="space-y-7 md:space-y-10">
      {/* 2-Column Hero Split (items-stretch for equal column height on desktop) */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-4 md:gap-6 items-stretch">
        <div className="lg:col-span-6 bg-white rounded-2xl border border-[#DEDBD0] p-4 md:p-8 flex flex-col justify-between">
          <div>
            <p className="text-xs font-semibold text-[#1E3F20] tracking-wide">
              เดินป่า · เดินยา · บันทึกภาคสนาม
            </p>
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#142616] mt-1.5 leading-tight">
              คู่มือเดินป่าและศึกษาสมุนไพรไทยสำหรับนักเดินทาง
            </h1>
            <p className="mt-2.5 md:mt-4 text-sm md:text-base text-[#526454] leading-relaxed max-w-xl">
              ผสานความน่าเชื่อถือทางวิชาการเภสัชกรรมแผนไทยเข้ากับเครื่องมือเดินป่าที่ใช้งานง่ายกลางธรรมชาติ
              เปิดดูข้อมูลสมุนไพรได้ 2 โหมดแบบออฟไลน์ พร้อมบันทึกพิกัด GPS และคำนวณงบทริปในที่เดียว
            </p>
          </div>

          <div className="mt-5 md:mt-7 pt-4 md:pt-5 border-t border-[#ECEAE2] flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-3">
            <button
              type="button"
              onClick={() => onNavigate('herbs')}
              className="min-h-[46px] px-5 py-2.5 rounded-xl bg-[#1E3F20] hover:bg-[#142616] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
            >
              <BookOpen className="w-4 h-4" />
              <span>สำรวจคลังสมุนไพร 2 โหมด</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={onOpenNewJournal}
              className="min-h-[44px] px-4 py-2.5 rounded-xl bg-[#F7F6F2] hover:bg-[#ECEAE2] border border-[#DEDBD0] text-[#142616] text-sm font-medium inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
            >
              <Plus className="w-4 h-4 text-[#D9822B]" />
              <span>บันทึกการสำรวจ</span>
            </button>
          </div>
        </div>

        <div className="lg:col-span-6 relative rounded-2xl overflow-hidden border border-[#DEDBD0] aspect-[16/10] lg:aspect-auto bg-[#ECEAE2]">
          <img
            src="/src/assets/images/hero_thai_forest_trail_1797307638978.jpg"
            alt="เส้นทางเดินป่าในผืนป่าดิบเขาของประเทศไทยยามเช้า"
            referrerPolicy="no-referrer"
            className="w-full h-full lg:h-full object-cover"
          />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#142616]/85 via-[#142616]/35 to-transparent p-5 pt-14 text-white">
            <p className="text-xs text-[#F7F6F2]/80">ภาคสนามเชิงนิเวศ · ระบบนิเวศป่าดิบเขา</p>
            <p className="text-sm md:text-base font-semibold mt-0.5">
              พกพาคลังสมุนไพรไทยติดเครื่องได้แม้อยู่ในพื้นที่อับสัญญาณ
            </p>
          </div>
        </div>
      </section>

      {/* 4-Column Full-Width KPI / Readiness Strip */}
      <section
        aria-label="สรุปข้อมูลพร้อมใช้งาน"
        className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4"
      >
        <div className="bg-white rounded-2xl border border-[#DEDBD0] p-4 md:p-5">
          <p className="text-xs text-[#526454]">คลังสมุนไพรนำร่อง</p>
          <p className="font-mono tabular-nums text-2xl font-bold text-[#142616] mt-1">
            {herbs.length} ชนิด
          </p>
          <p className="text-xs text-[#526454] mt-1">สลับโหมดทั่วไปและแพทย์แผนไทย</p>
        </div>

        <div className="bg-white rounded-2xl border border-[#DEDBD0] p-4 md:p-5">
          <p className="text-xs text-[#526454]">ฐานข้อมูลเส้นทาง</p>
          <p className="font-mono tabular-nums text-2xl font-bold text-[#142616] mt-1">
            {trails.length} เส้นทาง
          </p>
          <p className="text-xs text-[#526454] mt-1">ครอบคลุม 4 ภูมิภาคทั่วไทย</p>
        </div>

        <div className="bg-white rounded-2xl border border-[#DEDBD0] p-4 md:p-5">
          <p className="text-xs text-[#526454]">สมุดบันทึกภาคสนาม</p>
          <p className="font-mono tabular-nums text-2xl font-bold text-[#142616] mt-1">
            {journalCount} รายการ
          </p>
          <p className="text-xs text-[#526454] mt-1">พร้อมพิกัด GPS และความเป็นส่วนตัว</p>
        </div>

        <div className="bg-white rounded-2xl border border-[#DEDBD0] p-4 md:p-5 flex flex-col justify-between">
          <div>
            <p className="text-xs text-[#526454]">ชุดข้อมูลออฟไลน์</p>
            <p className="font-mono tabular-nums text-2xl font-bold text-[#1E3F20] mt-1">
              {savedOfflineCount}/{herbs.length}
            </p>
          </div>
          <button
            type="button"
            onClick={onSyncAllOffline}
            className="mt-2 text-left text-xs font-semibold text-[#D9822B] hover:underline inline-flex items-center gap-1"
          >
            {allOfflineSynced ? (
              <>
                <Check className="w-3.5 h-3.5" />
                <span>บันทึกครบพร้อมเข้าป่า</span>
              </>
            ) : (
              <>
                <Download className="w-3.5 h-3.5" />
                <span>ดาวน์โหลดทั้งหมดลงเครื่อง</span>
              </>
            )}
          </button>
        </div>
      </section>

      {/* Featured Herbs Spotlight */}
      <section className="space-y-4">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-xs text-[#526454]">สมุนไพรพบบ่อยริมเส้นทาง</p>
            <h2 className="text-xl md:text-2xl font-bold text-[#142616] mt-0.5">
              สมุนไพรเด่นสำหรับนักเดินป่า
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('herbs')}
            className="text-xs md:text-sm font-semibold text-[#1E3F20] hover:underline inline-flex items-center gap-1 whitespace-nowrap"
          >
            <span>ดูทั้งหมด {herbs.length} ชนิด</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
          {featuredHerbs.map((herb) => (
            <button
              key={herb.id}
              type="button"
              onClick={() => onSelectHerb(herb)}
              className="group text-left bg-white rounded-2xl border border-[#DEDBD0] hover:border-[#7A9E7E] overflow-hidden flex flex-row sm:flex-col transition-all min-h-[108px]"
            >
              <div className="w-28 sm:w-full shrink-0 aspect-square sm:aspect-[4/3] bg-[#ECEAE2] overflow-hidden">
                <BotanicalVisual
                  imageUrl={herb.imageUrl}
                  alt={herb.thaiName}
                  motif={herb.botanicalMotif}
                  accentHue={herb.accentHue}
                  scientificName={herb.scientificName}
                  className="w-full h-full group-hover:scale-[1.02] transition-transform duration-200"
                />
              </div>
              <div className="p-3.5 sm:p-4 flex-1 flex flex-col justify-center sm:justify-start min-w-0">
                <p className="text-[11px] text-[#526454] truncate">{herb.category}</p>
                <h3 className="text-base font-bold text-[#142616] mt-0.5 sm:mt-1 truncate">
                  {herb.thaiName}
                </h3>
                <p className="font-scientific italic text-xs text-[#526454] truncate">
                  {herb.scientificName}
                </p>
                <p className="mt-1.5 sm:mt-2.5 text-xs text-[#142616]/85 line-clamp-2 leading-relaxed">
                  {herb.generalMode.trailUse}
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Featured Trails & Trip Planning */}
      <section className="space-y-4">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-xs text-[#526454]">เส้นทางธรรมชาติและแหล่งเรียนรู้พฤกษศาสตร์</p>
            <h2 className="text-xl md:text-2xl font-bold text-[#142616] mt-0.5">
              เส้นทางเดินป่ายอดนิยม
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('trails')}
            className="text-xs md:text-sm font-semibold text-[#1E3F20] hover:underline inline-flex items-center gap-1 whitespace-nowrap"
          >
            <span>ดูทั้งหมด {trails.length} เส้นทาง</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {featuredTrails.map((trail) => (
            <div
              key={trail.id}
              className="bg-white rounded-2xl border border-[#DEDBD0] p-5 flex flex-col justify-between gap-4"
            >
              <div>
                <p className="text-xs text-[#526454]">
                  {trail.region} · จ.{trail.province} · {trail.difficulty}
                </p>
                <h3 className="text-lg font-bold text-[#142616] mt-1">{trail.name}</h3>
                <p className="text-xs font-medium text-[#1E3F20] mt-0.5 flex items-center gap-1">
                  <Compass className="w-3.5 h-3.5 text-[#7A9E7E]" />
                  <span>{trail.parkName}</span>
                </p>

                <div className="mt-3 pt-3 border-t border-[#ECEAE2] grid grid-cols-3 gap-2 font-mono tabular-nums text-xs">
                  <div>
                    <span className="text-[#526454] block font-sans">ระยะทาง</span>
                    <span className="font-semibold text-[#142616]">{trail.distanceKm} กม.</span>
                  </div>
                  <div>
                    <span className="text-[#526454] block font-sans">สูงสุด</span>
                    <span className="font-semibold text-[#142616]">{trail.maxAltitudeM} ม.</span>
                  </div>
                  <div>
                    <span className="text-[#526454] block font-sans">ค่าเข้า</span>
                    <span className="font-semibold text-[#142616]">{trail.entryFeeThb} ฿</span>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onCalculateBudgetForTrail(trail)}
                className="min-h-[40px] w-full px-3 py-2 rounded-xl bg-[#F7F6F2] hover:bg-[#ECEAE2] border border-[#DEDBD0] text-xs font-semibold text-[#1E3F20] flex items-center justify-center gap-1.5 transition-colors"
              >
                <Calculator className="w-3.5 h-3.5" />
                <span>คำนวณงบเส้นทางนี้</span>
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
