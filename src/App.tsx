import React, { useState, useEffect } from 'react';
import {
  Compass,
  Leaf,
  Mountain,
  BookMarked,
  Backpack,
  Plus,
  WifiOff,
} from 'lucide-react';
import { AppTab, BudgetState, ChecklistItem, Herb, JournalEntry, Trail } from './types';
import { HERBS_DATA } from './data/herbs';
import { TRAILS_DATA } from './data/trails';
import { DEFAULT_CHECKLIST_ITEMS, INITIAL_JOURNAL_ENTRIES } from './data/checklist';
import { DernPraiLogo } from './components/DernPraiLogo';
import { ExploreHomeView } from './components/ExploreHomeView';
import { HerbLibraryView } from './components/HerbLibraryView';
import { TrailsView } from './components/TrailsView';
import { JournalView } from './components/JournalView';
import { PlannerView } from './components/PlannerView';
import { HerbDetailModal } from './components/HerbDetailModal';
import { FieldJournalForm } from './components/FieldJournalForm';

const STORAGE_KEYS = {
  OFFLINE_HERBS: 'dernprai_offline_herb_ids_v1',
  OFFLINE_CACHE_DATA: 'dernprai_offline_herbs_payload_v1',
  JOURNAL: 'dernprai_journal_entries_v1',
  CHECKLIST: 'dernprai_checklist_v1',
  BUDGET: 'dernprai_budget_v1',
};

const DEFAULT_BUDGET: BudgetState = {
  people: 4,
  days: 2,
  entryFeePerPerson: 40,
  transportTotal: 1800,
  foodPerPersonPerDay: 250,
  guideOrPorterTotal: 0,
  miscTotal: 400,
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [activeTab, setActiveTab] = useState<AppTab>('explore');
  const [selectedHerb, setSelectedHerb] = useState<Herb | null>(null);
  const [showJournalForm, setShowJournalForm] = useState(false);
  const [journalPreselectedHerb, setJournalPreselectedHerb] = useState<Herb | null>(null);
  const [isOffline, setIsOffline] = useState(!navigator.onLine);

  const [savedOfflineIds, setSavedOfflineIds] = useState<string[]>(() =>
    readStorage<string[]>(STORAGE_KEYS.OFFLINE_HERBS, [
      'chromolaena-odorata',
      'curcuma-longa',
      'andrographis-paniculata',
      'centella-asiatica',
    ])
  );

  const [journalEntries, setJournalEntries] = useState<JournalEntry[]>(() =>
    readStorage<JournalEntry[]>(STORAGE_KEYS.JOURNAL, INITIAL_JOURNAL_ENTRIES)
  );

  const [checklist, setChecklist] = useState<ChecklistItem[]>(() =>
    readStorage<ChecklistItem[]>(STORAGE_KEYS.CHECKLIST, DEFAULT_CHECKLIST_ITEMS)
  );

  const [budget, setBudget] = useState<BudgetState>(() =>
    readStorage<BudgetState>(STORAGE_KEYS.BUDGET, DEFAULT_BUDGET)
  );

  // Persist changes locally for true offline field readiness
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.OFFLINE_HERBS, JSON.stringify(savedOfflineIds));
      const cachedHerbs = HERBS_DATA.filter((h) => savedOfflineIds.includes(h.id));
      localStorage.setItem(STORAGE_KEYS.OFFLINE_CACHE_DATA, JSON.stringify(cachedHerbs));
    } catch {
      // Ignore quota errors
    }
  }, [savedOfflineIds]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.JOURNAL, JSON.stringify(journalEntries));
    } catch {
      // Ignore quota errors
    }
  }, [journalEntries]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.CHECKLIST, JSON.stringify(checklist));
    } catch {
      // Ignore quota errors
    }
  }, [checklist]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.BUDGET, JSON.stringify(budget));
    } catch {
      // Ignore quota errors
    }
  }, [budget]);

  useEffect(() => {
    const goOnline = () => setIsOffline(false);
    const goOffline = () => setIsOffline(true);
    window.addEventListener('online', goOnline);
    window.addEventListener('offline', goOffline);
    return () => {
      window.removeEventListener('online', goOnline);
      window.removeEventListener('offline', goOffline);
    };
  }, []);

  const allOfflineSynced = savedOfflineIds.length >= HERBS_DATA.length;

  const handleToggleOfflineHerb = (herbId: string) => {
    setSavedOfflineIds((prev) =>
      prev.includes(herbId) ? prev.filter((id) => id !== herbId) : [...prev, herbId]
    );
  };

  const handleSyncAllOffline = () => {
    if (allOfflineSynced) {
      setSavedOfflineIds([]);
    } else {
      setSavedOfflineIds(HERBS_DATA.map((h) => h.id));
    }
  };

  const handleOpenJournalWithHerb = (herb: Herb | null) => {
    setSelectedHerb(null);
    setJournalPreselectedHerb(herb);
    setShowJournalForm(true);
  };

  const handleSaveJournalEntry = (entry: JournalEntry) => {
    setJournalEntries((prev) => [entry, ...prev]);
    setShowJournalForm(false);
    setJournalPreselectedHerb(null);
    setActiveTab('journal');
  };

  const handleTogglePrivacy = (id: string) => {
    setJournalEntries((prev) =>
      prev.map((entry) =>
        entry.id === id
          ? { ...entry, privacy: entry.privacy === 'private' ? 'public' : 'private' }
          : entry
      )
    );
  };

  const handleDeleteJournalEntry = (id: string) => {
    setJournalEntries((prev) => prev.filter((entry) => entry.id !== id));
  };

  const handleCalculateBudgetForTrail = (trail: Trail) => {
    setBudget((prev) => ({
      ...prev,
      days: trail.recommendedDays,
      entryFeePerPerson: trail.entryFeeThb,
      guideOrPorterTotal: trail.guideFeeEstimateThb,
      linkedTrailName: trail.parkName,
    }));
    setActiveTab('planner');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleChecklist = (id: string) => {
    setChecklist((prev) =>
      prev.map((item) => (item.id === id ? { ...item, checked: !item.checked } : item))
    );
  };

  const handleAddChecklistItem = (label: string, category: ChecklistItem['category']) => {
    setChecklist((prev) => [
      ...prev,
      { id: `custom-${Date.now()}`, label, category, checked: false, isCustom: true },
    ]);
  };

  const handleDeleteChecklistItem = (id: string) => {
    setChecklist((prev) => prev.filter((item) => item.id !== id));
  };

  const handleResetChecklist = () => {
    setChecklist((prev) => prev.map((item) => ({ ...item, checked: false })));
  };

  const navItems: Array<{ id: AppTab; label: string; mobileLabel: string; icon: React.ElementType }> = [
    { id: 'explore', label: 'ภาพรวม', mobileLabel: 'หน้าหลัก', icon: Compass },
    { id: 'herbs', label: 'คลังสมุนไพร', mobileLabel: 'สมุนไพร', icon: Leaf },
    { id: 'trails', label: 'เส้นทางเดินป่า', mobileLabel: 'เส้นทาง', icon: Mountain },
    { id: 'journal', label: 'สมุดภาคสนาม', mobileLabel: 'บันทึก', icon: BookMarked },
    { id: 'planner', label: 'งบ & เป้', mobileLabel: 'วางแผน', icon: Backpack },
  ];

  return (
    <div className="min-h-[100dvh] bg-[#F7F6F2] text-[#142616] flex flex-col overflow-x-hidden">
      {/* Top Bar Contract: 3 zones (1-line Brand Wordmark — 5 single-line nav links — 1 primary CTA) */}
      <header className="sticky top-0 z-30 h-12 md:h-16 bg-[#F7F6F2]/95 backdrop-blur-md border-b border-[#DEDBD0]">
        <div className="max-w-6xl mx-auto h-full px-3.5 md:px-6 flex items-center justify-between gap-3 md:gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <button
            type="button"
            onClick={() => setActiveTab('explore')}
            className="min-h-[44px] flex items-center gap-2 text-[#1E3F20] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#1E3F20] rounded-lg"
          >
            <DernPraiLogo size={26} />
            <span className="text-base md:text-lg font-bold tracking-tight">เดินไพร</span>
          </button>

          {/* Zone 2: 5 concise single-line navigation links (Desktop) */}
          <nav
            aria-label="เมนูหลัก"
            className="hidden md:flex items-center gap-6 text-sm font-medium"
          >
            {navItems.map((item) => {
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setActiveTab(item.id);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className={`py-1 transition-colors whitespace-nowrap shrink-0 border-b-2 ${
                    active
                      ? 'text-[#1E3F20] border-[#1E3F20] font-semibold'
                      : 'text-[#526454] border-transparent hover:text-[#142616]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Single Primary Action */}
          <div className="shrink-0">
            <button
              type="button"
              onClick={() => handleOpenJournalWithHerb(null)}
              className="min-h-[38px] md:min-h-[40px] px-3 md:px-4 py-1.5 md:py-2 rounded-xl bg-[#D9822B] hover:bg-[#C17121] active:scale-[0.98] text-white text-xs md:text-sm font-semibold inline-flex items-center gap-1.5 transition-all whitespace-nowrap shrink-0"
            >
              <Plus className="w-4 h-4" />
              <span className="sm:hidden">บันทึก</span>
              <span className="hidden sm:inline">บันทึกการสำรวจ</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Canvas */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-3.5 md:px-6 pt-4 pb-24 md:py-8 md:pb-12">
        {/* Real offline network indicator (inline inside main so sticky cap stays <=15%) */}
        {isOffline && (
          <div className="mb-4 rounded-xl bg-[#1E3F20] text-[#F7F6F2] text-xs py-2.5 px-3.5 flex items-center gap-2">
            <WifiOff className="w-4 h-4 text-[#D9822B] shrink-0" />
            <span>
              กำลังใช้งานโหมดออฟไลน์ — ข้อมูลสมุนไพร ({savedOfflineIds.length} ชนิด) และสมุดบันทึกในเครื่องพร้อมใช้งาน
            </span>
          </div>
        )}
        {activeTab === 'explore' && (
          <ExploreHomeView
            herbs={HERBS_DATA}
            trails={TRAILS_DATA}
            journalCount={journalEntries.length}
            savedOfflineCount={savedOfflineIds.length}
            allOfflineSynced={allOfflineSynced}
            onSyncAllOffline={handleSyncAllOffline}
            onNavigate={(tab) => {
              setActiveTab(tab);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onSelectHerb={setSelectedHerb}
            onOpenNewJournal={() => handleOpenJournalWithHerb(null)}
            onCalculateBudgetForTrail={handleCalculateBudgetForTrail}
          />
        )}

        {activeTab === 'herbs' && (
          <HerbLibraryView
            herbs={HERBS_DATA}
            savedOfflineIds={savedOfflineIds}
            allOfflineSynced={allOfflineSynced}
            onSyncAllOffline={handleSyncAllOffline}
            onSelectHerb={setSelectedHerb}
          />
        )}

        {activeTab === 'trails' && (
          <TrailsView
            trails={TRAILS_DATA}
            herbs={HERBS_DATA}
            onSelectHerb={setSelectedHerb}
            onCalculateBudgetForTrail={handleCalculateBudgetForTrail}
          />
        )}

        {activeTab === 'journal' && (
          <JournalView
            entries={journalEntries}
            onOpenNewForm={() => handleOpenJournalWithHerb(null)}
            onTogglePrivacy={handleTogglePrivacy}
            onDeleteEntry={handleDeleteJournalEntry}
          />
        )}

        {activeTab === 'planner' && (
          <PlannerView
            budget={budget}
            onChangeBudget={setBudget}
            checklist={checklist}
            onToggleChecklist={handleToggleChecklist}
            onAddChecklistItem={handleAddChecklistItem}
            onDeleteChecklistItem={handleDeleteChecklistItem}
            onResetChecklist={handleResetChecklist}
          />
        )}
      </main>

      {/* Quiet Editorial Footer (Desktop) */}
      <footer className="hidden md:block border-t border-[#DEDBD0] bg-[#F7F6F2] py-6">
        <div className="max-w-6xl mx-auto px-6 flex flex-wrap items-center justify-between gap-4 text-xs text-[#526454]">
          <p>
            เดินไพร (DernPrai) · คู่มือศึกษาสมุนไพรไทยและเส้นทางธรรมชาติแบบพกพา
          </p>
          <p>
            หมายเหตุ: ข้อมูลสมุนไพรมีไว้เพื่อการศึกษาและปฐมพยาบาลเบื้องต้น ไม่ใช้แทนการวินิจฉัยทางการแพทย์
          </p>
        </div>
      </footer>

      {/* Mobile Bottom Tab Bar (Fixed thumb zone, compact h-14 + safe-area inset) */}
      <nav
        aria-label="แถบนำทางมือถือ"
        className="md:hidden fixed bottom-0 left-0 right-0 z-30 bg-white/95 backdrop-blur-md border-t border-[#DEDBD0] pb-safe"
      >
        <div className="h-14 grid grid-cols-5 items-center">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setActiveTab(item.id);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`h-full min-h-[44px] flex flex-col items-center justify-center gap-0.5 transition-colors ${
                  active ? 'text-[#1E3F20]' : 'text-[#526454]'
                }`}
              >
                <Icon className={`w-5 h-5 ${active ? 'stroke-[2.3]' : 'stroke-[1.8]'}`} />
                <span className={`text-[10px] tracking-tight whitespace-nowrap ${active ? 'font-bold' : 'font-medium'}`}>
                  {item.mobileLabel}
                </span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Wireframe 1: Herb Detail Screen (2-Mode) */}
      {selectedHerb && (
        <HerbDetailModal
          herb={selectedHerb}
          isSavedOffline={savedOfflineIds.includes(selectedHerb.id)}
          onToggleOffline={handleToggleOfflineHerb}
          onClose={() => setSelectedHerb(null)}
          onLogObservation={(herb) => handleOpenJournalWithHerb(herb)}
        />
      )}

      {/* Wireframe 2: Field Journal Capture Screen */}
      {showJournalForm && (
        <FieldJournalForm
          herbs={HERBS_DATA}
          trails={TRAILS_DATA}
          preselectedHerb={journalPreselectedHerb}
          onCancel={() => {
            setShowJournalForm(false);
            setJournalPreselectedHerb(null);
          }}
          onSave={handleSaveJournalEntry}
        />
      )}
    </div>
  );
}
