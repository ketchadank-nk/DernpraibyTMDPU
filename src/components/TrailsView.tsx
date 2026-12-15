import React, { useState, useMemo } from 'react';
import { Search, MapPin, Calculator, ArrowUpRight, Compass } from 'lucide-react';
import { Herb, Trail, TrailDifficulty, TrailRegion } from '../types';

interface TrailsViewProps {
  trails: Trail[];
  herbs: Herb[];
  onSelectHerb: (herb: Herb) => void;
  onCalculateBudgetForTrail: (trail: Trail) => void;
}

const REGIONS: Array<'ทุกภูมิภาค' | TrailRegion> = [
  'ทุกภูมิภาค',
  'ภาคเหนือ',
  'ภาคอีสาน',
  'ภาคกลาง-ตะวันออก',
  'ภาคใต้',
];

const DIFFICULTIES: Array<'ทุกระดับ' | TrailDifficulty> = ['ทุกระดับ', 'ง่าย', 'ปานกลาง', 'ท้าทาย'];

export const TrailsView: React.FC<TrailsViewProps> = ({
  trails,
  herbs,
  onSelectHerb,
  onCalculateBudgetForTrail,
}) => {
  const [query, setQuery] = useState('');
  const [region, setRegion] = useState<'ทุกภูมิภาค' | TrailRegion>('ทุกภูมิภาค');
  const [difficulty, setDifficulty] = useState<'ทุกระดับ' | TrailDifficulty>('ทุกระดับ');

  const filteredTrails = useMemo(() => {
    return trails.filter((t) => {
      if (region !== 'ทุกภูมิภาค' && t.region !== region) return false;
      if (difficulty !== 'ทุกระดับ' && t.difficulty !== difficulty) return false;
      if (!query.trim()) return true;
      const q = query.toLowerCase().trim();
      return (
        t.name.toLowerCase().includes(q) ||
        t.parkName.toLowerCase().includes(q) ||
        t.province.toLowerCase().includes(q) ||
        t.highlights.toLowerCase().includes(q)
      );
    });
  }, [trails, region, difficulty, query]);

  const herbById = useMemo(() => {
    const map = new Map<string, Herb>();
    herbs.forEach((h) => map.set(h.id, h));
    return map;
  }, [herbs]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="border-b border-[#DEDBD0] pb-5">
        <p className="text-xs font-medium text-[#526454]">
          คัดเลือก {trails.length} เส้นทางยอดนิยม · ระบุระยะทาง ความชัน ค่าเข้า และสมุนไพรเด่นประจำถิ่น
        </p>
        <h1 className="text-2xl md:text-3xl font-bold text-[#142616] mt-1">
          ฐานข้อมูลเส้นทางเดินป่าและศึกษาสมุนไพร
        </h1>
      </div>

      {/* Filters */}
      <div className="space-y-3">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-3">
          <div className="lg:col-span-6 relative">
            <Search className="w-4 h-4 text-[#526454] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="ค้นหาชื่อเส้นทาง, อุทยานฯ หรือจังหวัด..."
              className="w-full min-h-[44px] pl-10 pr-4 py-2.5 rounded-xl bg-white border border-[#DEDBD0] focus:border-[#1E3F20] focus:outline-none text-sm text-[#142616]"
            />
          </div>

          <div className="lg:col-span-6 -mx-3.5 px-3.5 sm:mx-0 sm:px-0 flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
            {DIFFICULTIES.map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => setDifficulty(d)}
                className={`min-h-[42px] px-3.5 py-1.5 rounded-xl text-xs font-medium border transition-colors whitespace-nowrap shrink-0 ${
                  difficulty === d
                    ? 'bg-[#1E3F20] text-white border-[#1E3F20]'
                    : 'bg-white text-[#526454] border-[#DEDBD0] hover:text-[#142616] hover:bg-[#ECEAE2]'
                }`}
              >
                ระดับ: {d}
              </button>
            ))}
          </div>
        </div>

        <div className="-mx-3.5 px-3.5 sm:mx-0 sm:px-0 flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
          {REGIONS.map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setRegion(r)}
              className={`min-h-[38px] px-3.5 py-1.5 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap shrink-0 ${
                region === r
                  ? 'bg-[#7A9E7E]/25 text-[#1E3F20] border-[#7A9E7E]'
                  : 'bg-white text-[#526454] border-[#DEDBD0] hover:text-[#142616]'
              }`}
            >
              {r}
            </button>
          ))}
        </div>
      </div>

      {/* Trails Grid */}
      {filteredTrails.length === 0 ? (
        <div className="bg-white rounded-2xl border border-[#DEDBD0] p-10 text-center">
          <p className="text-base font-semibold text-[#142616]">ไม่พบเส้นทางเดินป่าที่ค้นหา</p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setRegion('ทุกภูมิภาค');
              setDifficulty('ทุกระดับ');
            }}
            className="mt-4 min-h-[42px] px-4 py-2 rounded-xl bg-[#1E3F20] text-white text-xs font-medium"
          >
            แสดงทุกเส้นทาง
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {filteredTrails.map((trail) => (
            <article
              key={trail.id}
              className="bg-white rounded-2xl border border-[#DEDBD0] p-5 flex flex-col justify-between gap-4"
            >
              <div>
                {/* Zero-pill unboxed metadata */}
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#526454]">
                  <span>
                    {trail.region} · จ.{trail.province} · {trail.forestType}
                  </span>
                  <span
                    className={`font-semibold ${
                      trail.difficulty === 'ท้าทาย'
                        ? 'text-[#D9822B]'
                        : trail.difficulty === 'ปานกลาง'
                        ? 'text-[#1E3F20]'
                        : 'text-[#526454]'
                    }`}
                  >
                    ความยาก: {trail.difficulty}
                  </span>
                </div>

                <h2 className="text-lg md:text-xl font-bold text-[#142616] mt-1.5">
                  {trail.name}
                </h2>
                <p className="text-xs md:text-sm font-medium text-[#1E3F20] mt-0.5 flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#7A9E7E] shrink-0" />
                  <span>{trail.parkName}</span>
                </p>

                {/* Tabular Key Metrics Grid (2x2 on 9:16 mobile, 4-col on sm+) */}
                <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-3 py-3 border-y border-[#ECEAE2]">
                  <div>
                    <p className="text-[11px] text-[#526454]">ระยะทาง</p>
                    <p className="font-mono tabular-nums text-sm md:text-base font-semibold text-[#142616] mt-0.5">
                      {trail.distanceKm.toFixed(1)} กม.
                    </p>
                  </div>
                  <div>
                    <p className="text-[11px] text-[#526454]">ไต่ความชัน</p>
                    <p className="font-mono tabular-nums text-sm md:text-base font-semibold text-[#142616] mt-0.5">
                      +{trail.elevationGainM} ม.
                    </p>
                  </div>
                  <div>
                    <p className="text-[11px] text-[#526454]">ค่าเข้าอุทยาน</p>
                    <p className="font-mono tabular-nums text-sm md:text-base font-semibold text-[#142616] mt-0.5">
                      {trail.entryFeeThb} ฿
                    </p>
                  </div>
                  <div>
                    <p className="text-[11px] text-[#526454]">ฤดูกาล</p>
                    <p className="text-xs md:text-sm font-semibold text-[#142616] mt-0.5">
                      {trail.bestSeason}
                    </p>
                  </div>
                </div>

                <p className="mt-3 text-xs md:text-sm text-[#142616]/90 leading-relaxed">
                  {trail.highlights}
                </p>

                {/* Featured Herbs Link Row */}
                <div className="mt-3.5">
                  <p className="text-[11px] font-semibold text-[#526454] mb-1.5">
                    สมุนไพรที่พบบ่อยในเส้นทาง (แตะเพื่อศึกษา 2 โหมด):
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {trail.featuredHerbIds.map((hid) => {
                      const h = herbById.get(hid);
                      if (!h) return null;
                      return (
                        <button
                          key={h.id}
                          type="button"
                          onClick={() => onSelectHerb(h)}
                          className="min-h-[34px] px-2.5 py-1 rounded-lg bg-[#F7F6F2] hover:bg-[#ECEAE2] border border-[#DEDBD0] text-xs font-medium text-[#1E3F20] inline-flex items-center gap-1 transition-colors whitespace-nowrap"
                        >
                          <span>{h.thaiName}</span>
                          <ArrowUpRight className="w-3 h-3" />
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Footer Actions */}
              <div className="pt-3 border-t border-[#ECEAE2] flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono tabular-nums text-[11px] text-[#526454] flex items-center gap-1">
                  <Compass className="w-3.5 h-3.5" />
                  {trail.coordinates.lat.toFixed(4)}° N, {trail.coordinates.lng.toFixed(4)}° E ·{' '}
                  {trail.durationText}
                </span>

                <button
                  type="button"
                  onClick={() => onCalculateBudgetForTrail(trail)}
                  className="min-h-[40px] px-3.5 py-2 rounded-xl bg-[#1E3F20] hover:bg-[#142616] text-white text-xs font-medium flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0"
                >
                  <Calculator className="w-3.5 h-3.5" />
                  <span>คำนวณงบเส้นทางนี้</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
};
