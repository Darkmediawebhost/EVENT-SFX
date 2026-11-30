import React, { useMemo, useState } from 'react';
import { ArrowRight, Check, Minus, Plus, Search } from 'lucide-react';
import { RIG_SYSTEMS } from '../data/sfxData';
import { FxCategory, RiderItem, RigUnit, ScreenId } from '../types/sfx';
import { HardwareSchematic } from './HardwareSchematic';

interface RigSystemsScreenProps {
  selectedCategory: 'All' | FxCategory;
  onSelectCategory: (cat: 'All' | FxCategory) => void;
  riderItems: RiderItem[];
  onUpdateRiderQty: (unitId: string, delta: number) => void;
  onNavigate: (screen: ScreenId) => void;
}

export const RigSystemsScreen: React.FC<RigSystemsScreenProps> = ({
  selectedCategory,
  onSelectCategory,
  riderItems,
  onUpdateRiderQty,
  onNavigate,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedUnitId, setSelectedUnitId] = useState<string>(RIG_SYSTEMS[0].id);

  const filteredUnits = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return RIG_SYSTEMS.filter((unit) => {
      const catMatch = selectedCategory === 'All' || unit.category === selectedCategory;
      const textMatch =
        !q ||
        unit.title.toLowerCase().includes(q) ||
        unit.model.toLowerCase().includes(q) ||
        unit.summary.toLowerCase().includes(q);
      return catMatch && textMatch;
    });
  }, [selectedCategory, searchQuery]);

  const activeUnit: RigUnit = useMemo(() => {
    return (
      filteredUnits.find((u) => u.id === selectedUnitId) ||
      filteredUnits[0] ||
      RIG_SYSTEMS[0]
    );
  }, [filteredUnits, selectedUnitId]);

  const getQty = (unitId: string) =>
    riderItems.find((item) => item.unitId === unitId)?.quantity ?? 0;

  return (
    <div className="space-y-8">
      {/* Header & Filter Bar */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-white/[0.08] pb-6">
        <div className="space-y-1">
          <p className="text-xs font-medium tracking-[0.06em] text-[#ffb4aa]">
            Touring Hardware Fleet
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
            Rig Systems &amp; Flight-Case Spec Sheets
          </h1>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <div className="flex flex-wrap items-center gap-1 p-1 rounded bg-[#121317] border border-white/[0.08]">
            {(['All', 'Pyrotechnics', 'Lasers', 'Atmospherics', 'Control'] as const).map(
              (cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => onSelectCategory(cat)}
                  className={`px-3 py-1.5 rounded text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    selectedCategory === cat
                      ? 'bg-[#e50914] text-white'
                      : 'text-[#9496a1] hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              )
            )}
          </div>

          <div className="relative sm:w-56">
            <Search className="w-4 h-4 text-[#9496a1] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search model or spec"
              aria-label="Search rig hardware"
              className="w-full pl-9 pr-3 py-2 rounded bg-[#0e0f15] border border-[#2a2c39] text-xs text-white placeholder-[#9496a1] focus:outline-none focus:border-[#e50914]"
            />
          </div>
        </div>
      </div>

      {/* Hardware Grid + Spec Sheet Inspector */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Catalog Grid */}
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
          {filteredUnits.length === 0 ? (
            <div className="sm:col-span-2 rounded-lg border border-white/[0.08] bg-[#121317] p-10 text-center space-y-3">
              <p className="text-sm text-[#9496a1]">No rig units match that filter.</p>
              <button
                type="button"
                onClick={() => {
                  onSelectCategory('All');
                  setSearchQuery('');
                }}
                className="px-4 py-2 rounded text-xs font-semibold bg-[#e50914] text-white cursor-pointer"
              >
                Show All Systems
              </button>
            </div>
          ) : (
            filteredUnits.map((unit) => {
              const isSelected = activeUnit.id === unit.id;
              const qtyInRider = getQty(unit.id);

              return (
                <div
                  key={unit.id}
                  onClick={() => setSelectedUnitId(unit.id)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedUnitId(unit.id);
                    }
                  }}
                  role="button"
                  tabIndex={0}
                  className={`rounded-lg border p-4 flex flex-col justify-between gap-4 transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-[#1a1b20] border-[#e50914] laser-glow'
                      : 'bg-[#121317] border-white/[0.08] hover:border-white/25'
                  }`}
                >
                  <div className="space-y-3">
                    <HardwareSchematic type={unit.schematicType} model={unit.model} />

                    <div className="text-xs text-[#9496a1] flex items-center justify-between gap-2">
                      <span>
                        {unit.category} <span aria-hidden="true">·</span> {unit.weightKg} kg
                      </span>
                      <span className="font-mono tabular-nums text-white">
                        ${unit.dayRateUsd}/day
                      </span>
                    </div>

                    <h2 className="font-display text-lg font-bold text-white leading-snug">
                      {unit.title}
                    </h2>

                    <p className="text-xs leading-relaxed text-[#9496a1] line-clamp-2">
                      {unit.summary}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-white/[0.06] flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] tabular-nums text-[#ffb4aa]">
                      {unit.outputSpec}
                    </span>

                    {qtyInRider > 0 ? (
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-400 tabular-nums">
                        <Check className="w-3.5 h-3.5" />
                        {qtyInRider} in rider
                      </span>
                    ) : (
                      <span className="text-xs text-[#9496a1]">Inspect specs</span>
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Right Flight-Case Spec Sheet */}
        <aside className="lg:col-span-5 glass-panel rounded-lg p-6 space-y-6 lg:sticky lg:top-24">
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-4 text-xs text-[#9496a1]">
              <span>
                {activeUnit.category} <span aria-hidden="true">·</span> Model {activeUnit.model}
              </span>
              <span className="font-mono tabular-nums text-[#ffb4aa]">
                ${activeUnit.dayRateUsd} / Show Day
              </span>
            </div>
            <h2 className="font-display text-2xl font-bold text-white">
              {activeUnit.title}
            </h2>
            <p className="text-sm leading-relaxed text-[#9496a1]">{activeUnit.summary}</p>
          </div>

          {/* Technical Spec List (Flight-case checklist rows) */}
          <div className="divide-y divide-white/[0.06] border-y border-white/[0.06] text-xs">
            <div className="py-3 flex items-center justify-between gap-4">
              <span className="text-[#9496a1]">Peak Output</span>
              <span className="font-mono tabular-nums font-medium text-white text-right">
                {activeUnit.outputSpec}
              </span>
            </div>
            <div className="py-3 flex items-center justify-between gap-4">
              <span className="text-[#9496a1]">DMX / Control Footprint</span>
              <span className="font-mono tabular-nums font-medium text-white text-right">
                {activeUnit.dmxFootprint}
              </span>
            </div>
            <div className="py-3 flex items-center justify-between gap-4">
              <span className="text-[#9496a1]">Electrical Load</span>
              <span className="font-mono tabular-nums font-medium text-white text-right">
                {activeUnit.powerDraw}
              </span>
            </div>
            <div className="py-3 flex items-center justify-between gap-4">
              <span className="text-[#9496a1]">Unit Rigging Weight</span>
              <span className="font-mono tabular-nums font-medium text-white text-right">
                {activeUnit.weightKg} kg
              </span>
            </div>
            <div className="py-3 flex items-center justify-between gap-4">
              <span className="text-[#9496a1]">Mounting Hardware</span>
              <span className="font-medium text-white text-right">
                {activeUnit.riggingSpec}
              </span>
            </div>
            <div className="py-3 flex items-center justify-between gap-4">
              <span className="text-[#9496a1]">Certifications</span>
              <span className="font-mono text-[#ffb4aa] text-right">
                {activeUnit.certification}
              </span>
            </div>
          </div>

          {/* Rider Allocation Controls */}
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-4">
              <span className="text-xs font-medium text-[#e3e2e8]">
                Allocate to Production Rider
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  aria-label={`Remove one ${activeUnit.title}`}
                  onClick={() => onUpdateRiderQty(activeUnit.id, -1)}
                  disabled={getQty(activeUnit.id) === 0}
                  className="p-2 rounded bg-[#1a1b20] border border-white/10 text-white hover:border-[#ff3b30] disabled:opacity-40 cursor-pointer"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="w-10 text-center font-mono text-sm font-semibold tabular-nums text-white">
                  {getQty(activeUnit.id)}
                </span>
                <button
                  type="button"
                  aria-label={`Add one ${activeUnit.title}`}
                  onClick={() => onUpdateRiderQty(activeUnit.id, 1)}
                  className="p-2 rounded bg-[#1a1b20] border border-white/10 text-white hover:border-[#ff3b30] cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                if (getQty(activeUnit.id) === 0) {
                  onUpdateRiderQty(activeUnit.id, 2);
                }
                onNavigate('tours');
              }}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded text-xs font-semibold bg-[#e50914] text-white hover:bg-[#ff3b30] laser-btn-glow transition-all cursor-pointer"
            >
              {getQty(activeUnit.id) > 0
                ? 'Review Production Rider & Book'
                : 'Add Pair to Rider & Continue'}
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
};
