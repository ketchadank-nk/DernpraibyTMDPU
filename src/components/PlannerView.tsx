import React, { useState } from 'react';
import {
  Calculator,
  CheckSquare,
  Square,
  Plus,
  RotateCcw,
  Trash2,
  Users,
  Calendar,
} from 'lucide-react';
import { BudgetState, ChecklistItem } from '../types';

interface PlannerViewProps {
  budget: BudgetState;
  onChangeBudget: (next: BudgetState) => void;
  checklist: ChecklistItem[];
  onToggleChecklist: (id: string) => void;
  onAddChecklistItem: (label: string, category: ChecklistItem['category']) => void;
  onDeleteChecklistItem: (id: string) => void;
  onResetChecklist: () => void;
}

const CHECKLIST_CATEGORIES: ChecklistItem['category'][] = [
  'อุปกรณ์เดินป่า',
  'ชุดปฐมพยาบาลและเดินยา',
  'เครื่องแต่งกาย',
  'นำทางและเอกสาร',
];

export const PlannerView: React.FC<PlannerViewProps> = ({
  budget,
  onChangeBudget,
  checklist,
  onToggleChecklist,
  onAddChecklistItem,
  onDeleteChecklistItem,
  onResetChecklist,
}) => {
  const [newItemLabel, setNewItemLabel] = useState('');
  const [newItemCategory, setNewItemCategory] =
    useState<ChecklistItem['category']>('อุปกรณ์เดินป่า');

  const entryTotal = budget.entryFeePerPerson * budget.people;
  const foodTotal = budget.foodPerPersonPerDay * budget.people * budget.days;
  const grandTotal =
    entryTotal + budget.transportTotal + foodTotal + budget.guideOrPorterTotal + budget.miscTotal;
  const perPerson = budget.people > 0 ? Math.round(grandTotal / budget.people) : 0;

  const checkedCount = checklist.filter((item) => item.checked).length;
  const progressPct = checklist.length > 0 ? Math.round((checkedCount / checklist.length) * 100) : 0;

  const handleAddItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newItemLabel.trim()) return;
    onAddChecklistItem(newItemLabel.trim(), newItemCategory);
    setNewItemLabel('');
  };

  return (
    <div className="space-y-6">
      <div className="border-b border-[#DEDBD0] pb-5">
        <p className="text-xs font-medium text-[#526454]">
          วางแผนค่าใช้จ่ายหารเฉลี่ยต่อคน และรายการจัดกระเป๋าพร้อมชุดเดินยา
        </p>
        <h1 className="text-2xl md:text-3xl font-bold text-[#142616] mt-1">
          คำนวณงบประมาณ & รายการจัดกระเป๋า
        </h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Column 1: Budget Calculator */}
        <section
          aria-label="ระบบคำนวณงบประมาณทริปเดินป่า"
          className="lg:col-span-5 bg-white rounded-2xl border border-[#DEDBD0] p-4 md:p-6 space-y-5"
        >
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Calculator className="w-5 h-5 text-[#1E3F20]" />
              <h2 className="text-lg font-bold text-[#142616]">คำนวณงบเดินป่า</h2>
            </div>
            {budget.linkedTrailName && (
              <span className="text-xs font-medium text-[#D9822B] truncate max-w-[180px]">
                ทริป: {budget.linkedTrailName}
              </span>
            )}
          </div>

          {/* Summary Hero Card */}
          <div className="rounded-xl bg-[#1E3F20] text-[#F7F6F2] p-4 grid grid-cols-2 gap-4">
            <div>
              <p className="text-xs text-[#F7F6F2]/75">งบเฉลี่ยต่อคน</p>
              <p className="font-mono tabular-nums text-2xl md:text-3xl font-bold text-[#F7F6F2] mt-1">
                {perPerson.toLocaleString('th-TH')} ฿
              </p>
            </div>
            <div className="border-l border-white/15 pl-4">
              <p className="text-xs text-[#F7F6F2]/75">ค่าใช้จ่ายรวมทั้งทริป</p>
              <p className="font-mono tabular-nums text-xl md:text-2xl font-semibold text-[#D9822B] mt-1">
                {grandTotal.toLocaleString('th-TH')} ฿
              </p>
            </div>
          </div>

          {/* People & Days Steppers */}
          <div className="grid grid-cols-2 gap-3">
            <div className="p-3 rounded-xl bg-[#F7F6F2] border border-[#DEDBD0]">
              <label className="text-xs text-[#526454] flex items-center gap-1.5">
                <Users className="w-3.5 h-3.5" />
                <span>จำนวนคน</span>
              </label>
              <div className="mt-2 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() =>
                    onChangeBudget({ ...budget, people: Math.max(1, budget.people - 1) })
                  }
                  aria-label="ลดจำนวนคน"
                  className="w-10 h-10 rounded-lg bg-white border border-[#DEDBD0] font-bold text-[#142616] hover:bg-[#ECEAE2]"
                >
                  -
                </button>
                <span className="font-mono tabular-nums text-base font-bold text-[#142616]">
                  {budget.people}
                </span>
                <button
                  type="button"
                  onClick={() => onChangeBudget({ ...budget, people: budget.people + 1 })}
                  aria-label="เพิ่มจำนวนคน"
                  className="w-10 h-10 rounded-lg bg-white border border-[#DEDBD0] font-bold text-[#142616] hover:bg-[#ECEAE2]"
                >
                  +
                </button>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-[#F7F6F2] border border-[#DEDBD0]">
              <label className="text-xs text-[#526454] flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5" />
                <span>จำนวนวัน</span>
              </label>
              <div className="mt-2 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => onChangeBudget({ ...budget, days: Math.max(1, budget.days - 1) })}
                  aria-label="ลดจำนวนวัน"
                  className="w-10 h-10 rounded-lg bg-white border border-[#DEDBD0] font-bold text-[#142616] hover:bg-[#ECEAE2]"
                >
                  -
                </button>
                <span className="font-mono tabular-nums text-base font-bold text-[#142616]">
                  {budget.days}
                </span>
                <button
                  type="button"
                  onClick={() => onChangeBudget({ ...budget, days: budget.days + 1 })}
                  aria-label="เพิ่มจำนวนวัน"
                  className="w-10 h-10 rounded-lg bg-white border border-[#DEDBD0] font-bold text-[#142616] hover:bg-[#ECEAE2]"
                >
                  +
                </button>
              </div>
            </div>
          </div>

          {/* Expense Inputs */}
          <div className="space-y-3">
            <div>
              <div className="flex justify-between text-xs mb-1">
                <label htmlFor="budget-entry" className="font-medium text-[#142616]">
                  ค่าเข้าอุทยานฯ / ธรรมเนียม (บาท/คน)
                </label>
                <span className="font-mono tabular-nums text-[#526454]">
                  รวม {entryTotal.toLocaleString('th-TH')} ฿
                </span>
              </div>
              <input
                id="budget-entry"
                type="number"
                inputMode="numeric"
                min={0}
                value={budget.entryFeePerPerson}
                onChange={(e) =>
                  onChangeBudget({ ...budget, entryFeePerPerson: Math.max(0, Number(e.target.value)) })
                }
                className="w-full min-h-[44px] px-3 py-2 rounded-xl bg-[#F7F6F2] border border-[#DEDBD0] font-mono tabular-nums text-sm text-[#142616]"
              />
            </div>

            <div>
              <label htmlFor="budget-transport" className="block text-xs font-medium text-[#142616] mb-1">
                ค่าเดินทางรวมทั้งหมด — ค่าน้ำมัน / รถตู้ / รถโดยสาร (บาท)
              </label>
              <input
                id="budget-transport"
                type="number"
                inputMode="numeric"
                min={0}
                step={50}
                value={budget.transportTotal}
                onChange={(e) =>
                  onChangeBudget({ ...budget, transportTotal: Math.max(0, Number(e.target.value)) })
                }
                className="w-full min-h-[44px] px-3 py-2 rounded-xl bg-[#F7F6F2] border border-[#DEDBD0] font-mono tabular-nums text-sm text-[#142616]"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1">
                <label htmlFor="budget-food" className="font-medium text-[#142616]">
                  ค่าอาหารและน้ำดื่ม (บาท/คน/วัน)
                </label>
                <span className="font-mono tabular-nums text-[#526454]">
                  รวม {foodTotal.toLocaleString('th-TH')} ฿
                </span>
              </div>
              <input
                id="budget-food"
                type="number"
                inputMode="numeric"
                min={0}
                step={50}
                value={budget.foodPerPersonPerDay}
                onChange={(e) =>
                  onChangeBudget({
                    ...budget,
                    foodPerPersonPerDay: Math.max(0, Number(e.target.value)),
                  })
                }
                className="w-full min-h-[44px] px-3 py-2 rounded-xl bg-[#F7F6F2] border border-[#DEDBD0] font-mono tabular-nums text-sm text-[#142616]"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="budget-guide" className="block text-xs font-medium text-[#142616] mb-1">
                  ค่าผู้นำทาง / ลูกหาบ (บาท)
                </label>
                <input
                  id="budget-guide"
                  type="number"
                  inputMode="numeric"
                  min={0}
                  step={50}
                  value={budget.guideOrPorterTotal}
                  onChange={(e) =>
                    onChangeBudget({
                      ...budget,
                      guideOrPorterTotal: Math.max(0, Number(e.target.value)),
                    })
                  }
                  className="w-full min-h-[44px] px-3 py-2 rounded-xl bg-[#F7F6F2] border border-[#DEDBD0] font-mono tabular-nums text-sm text-[#142616]"
                />
              </div>
              <div>
                <label htmlFor="budget-misc" className="block text-xs font-medium text-[#142616] mb-1">
                  ค่าเช่าเต็นท์ / อื่นๆ (บาท)
                </label>
                <input
                  id="budget-misc"
                  type="number"
                  inputMode="numeric"
                  min={0}
                  step={50}
                  value={budget.miscTotal}
                  onChange={(e) =>
                    onChangeBudget({ ...budget, miscTotal: Math.max(0, Number(e.target.value)) })
                  }
                  className="w-full min-h-[44px] px-3 py-2 rounded-xl bg-[#F7F6F2] border border-[#DEDBD0] font-mono tabular-nums text-sm text-[#142616]"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Column 2: Interactive Packing Checklist */}
        <section
          aria-label="รายการจัดกระเป๋าเดินป่าและเดินยา"
          className="lg:col-span-7 bg-white rounded-2xl border border-[#DEDBD0] p-5 md:p-6 space-y-5"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-bold text-[#142616]">รายการจัดกระเป๋า (Checklist)</h2>
              <p className="text-xs text-[#526454] mt-0.5 tabular-nums">
                เตรียมพร้อมแล้ว {checkedCount} จาก {checklist.length} รายการ ({progressPct}%)
              </p>
            </div>

            <button
              type="button"
              onClick={onResetChecklist}
              className="min-h-[38px] px-3 py-1.5 rounded-lg bg-[#F7F6F2] hover:bg-[#ECEAE2] border border-[#DEDBD0] text-xs font-medium text-[#526454] flex items-center gap-1.5"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>รีเซ็ตการติ๊ก</span>
            </button>
          </div>

          {/* Progress bar */}
          <div className="w-full h-2 rounded-full bg-[#ECEAE2] overflow-hidden">
            <div
              className="h-full bg-[#1E3F20] transition-all duration-200"
              style={{ width: `${progressPct}%` }}
            />
          </div>

          {/* Add Custom Item Form */}
          <form onSubmit={handleAddItem} className="flex flex-col sm:flex-row gap-2">
            <input
              type="text"
              value={newItemLabel}
              onChange={(e) => setNewItemLabel(e.target.value)}
              placeholder="เพิ่มรายการของคุณเอง (เช่น ถุงนอน, สมุดสเก็ตช์ภาพ)..."
              className="flex-1 min-h-[42px] px-3.5 py-2 rounded-xl bg-[#F7F6F2] border border-[#DEDBD0] focus:border-[#1E3F20] focus:outline-none text-sm text-[#142616]"
            />
            <select
              value={newItemCategory}
              onChange={(e) => setNewItemCategory(e.target.value as ChecklistItem['category'])}
              className="min-h-[42px] px-3 py-2 rounded-xl bg-[#F7F6F2] border border-[#DEDBD0] text-xs font-medium text-[#142616]"
            >
              {CHECKLIST_CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
            <button
              type="submit"
              className="min-h-[42px] px-4 py-2 rounded-xl bg-[#1E3F20] hover:bg-[#142616] text-white text-xs font-semibold flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0"
            >
              <Plus className="w-4 h-4" />
              <span>เพิ่ม</span>
            </button>
          </form>

          {/* Categorized Checklists */}
          <div className="space-y-5">
            {CHECKLIST_CATEGORIES.map((category) => {
              const items = checklist.filter((i) => i.category === category);
              if (items.length === 0) return null;
              return (
                <div key={category} className="space-y-2">
                  <h3 className="text-xs font-semibold text-[#1E3F20] border-b border-[#ECEAE2] pb-1.5">
                    {category}
                  </h3>
                  <div className="divide-y divide-[#ECEAE2]">
                    {items.map((item) => (
                      <div
                        key={item.id}
                        className="flex items-center justify-between gap-2 py-1.5"
                      >
                        <button
                          type="button"
                          onClick={() => onToggleChecklist(item.id)}
                          className="flex-1 min-h-[42px] text-left flex items-center gap-3 py-1 rounded-lg hover:bg-[#F7F6F2] px-1.5 transition-colors"
                        >
                          {item.checked ? (
                            <CheckSquare className="w-5 h-5 text-[#1E3F20] shrink-0" />
                          ) : (
                            <Square className="w-5 h-5 text-[#7A9E7E] shrink-0" />
                          )}
                          <span
                            className={`text-sm ${
                              item.checked ? 'line-through text-[#526454]' : 'text-[#142616]'
                            }`}
                          >
                            {item.label}
                          </span>
                        </button>

                        {item.isCustom && (
                          <button
                            type="button"
                            onClick={() => onDeleteChecklistItem(item.id)}
                            aria-label={`ลบ ${item.label}`}
                            className="w-9 h-9 flex items-center justify-center text-[#526454] hover:text-red-700 rounded-lg"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
};
