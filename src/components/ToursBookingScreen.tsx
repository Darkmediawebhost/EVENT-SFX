import React, { useMemo, useState } from 'react';
import { CheckCircle2, Minus, Plus, Trash2 } from 'lucide-react';
import { RIG_SYSTEMS, TOUR_PRESETS } from '../data/sfxData';
import { RiderItem, ScreenId, TourPreset } from '../types/sfx';

interface ToursBookingScreenProps {
  riderItems: RiderItem[];
  onUpdateRiderQty: (unitId: string, delta: number) => void;
  onApplyPreset: (preset: TourPreset) => void;
  onClearRider: () => void;
  onNavigate: (screen: ScreenId) => void;
}

interface BookingFormState {
  productionName: string;
  directorName: string;
  email: string;
  venueType: 'Indoor Arena' | 'Outdoor Stadium' | 'Festival Mainstage';
  loadInDate: string;
  showDays: string;
  notes: string;
}

export const ToursBookingScreen: React.FC<ToursBookingScreenProps> = ({
  riderItems,
  onUpdateRiderQty,
  onApplyPreset,
  onClearRider,
  onNavigate,
}) => {
  const [form, setForm] = useState<BookingFormState>({
    productionName: '',
    directorName: '',
    email: '',
    venueType: 'Indoor Arena',
    loadInDate: '2026-07-18',
    showDays: '3',
    notes: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof BookingFormState, string>>>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const detailedItems = useMemo(() => {
    return riderItems
      .map((item) => {
        const unit = RIG_SYSTEMS.find((u) => u.id === item.unitId);
        if (!unit || item.quantity <= 0) return null;
        return { ...item, unit };
      })
      .filter((entry): entry is { unitId: string; quantity: number; unit: (typeof RIG_SYSTEMS)[number] } =>
        Boolean(entry)
      );
  }, [riderItems]);

  const totals = useMemo(() => {
    const days = Math.max(1, Number(form.showDays) || 1);
    const totalUnits = detailedItems.reduce((acc, i) => acc + i.quantity, 0);
    const totalWeightKg = detailedItems.reduce((acc, i) => acc + i.quantity * i.unit.weightKg, 0);
    const totalPowerKw = detailedItems.reduce((acc, i) => acc + i.quantity * i.unit.powerKw, 0);
    const dayRate = detailedItems.reduce((acc, i) => acc + i.quantity * i.unit.dayRateUsd, 0);
    const estCrew = totalUnits === 0 ? 0 : Math.max(2, Math.ceil(totalUnits / 7));
    return {
      totalUnits,
      totalWeightKg,
      totalPowerKw,
      dayRate,
      totalEstimate: dayRate * days,
      estCrew,
    };
  }, [detailedItems, form.showDays]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Partial<Record<keyof BookingFormState, string>> = {};

    if (!form.productionName.trim()) {
      nextErrors.productionName = 'Enter a tour or production title.';
    }
    if (!form.directorName.trim()) {
      nextErrors.directorName = 'Enter the production director or manager name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Enter a valid production email address.';
    }
    if (!form.loadInDate) {
      nextErrors.loadInDate = 'Select a target load-in date.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const code = `SFX-${new Date().getFullYear()}-${String(Math.floor(1000 + Math.random() * 9000))}`;
    setSubmittedRef(code);
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-white/[0.08] pb-6">
        <div className="space-y-1">
          <p className="text-xs font-medium tracking-[0.06em] text-[#ffb4aa]">
            Touring &amp; Festival Advance
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
            Production Rider &amp; Show Booking
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs text-[#9496a1] mr-1">Load Preset:</span>
          {TOUR_PRESETS.map((preset) => (
            <button
              key={preset.id}
              type="button"
              onClick={() => {
                onApplyPreset(preset);
                setSubmittedRef(null);
              }}
              className="px-3 py-1.5 rounded text-xs font-medium bg-[#121317] border border-white/10 text-[#e3e2e8] hover:border-[#e50914] hover:text-white transition-colors cursor-pointer whitespace-nowrap"
            >
              {preset.name}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Active Rider Manifest */}
        <section className="lg:col-span-6 rounded-lg border border-white/[0.08] bg-[#121317] p-6 space-y-6">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h2 className="font-display text-xl font-bold text-white">
                Active Hardware Manifest
              </h2>
              <p className="text-xs text-[#9496a1]">
                Pre-plumbed rolling cart allocation for your advance sheet
              </p>
            </div>
            {detailedItems.length > 0 && (
              <button
                type="button"
                onClick={onClearRider}
                className="inline-flex items-center gap-1 text-xs text-[#9496a1] hover:text-[#ff3b30] cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                Clear
              </button>
            )}
          </div>

          {detailedItems.length === 0 ? (
            <div className="py-10 px-4 rounded border border-dashed border-white/15 text-center space-y-3">
              <p className="text-sm text-[#9496a1]">
                Your production rider has no units allocated yet. Load a tour preset above or pick
                individual hardware from Rig Systems.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('systems')}
                className="px-4 py-2 rounded text-xs font-semibold bg-[#e50914] text-white hover:bg-[#ff3b30] cursor-pointer"
              >
                Browse Rig Systems
              </button>
            </div>
          ) : (
            <div className="divide-y divide-white/[0.06] border-y border-white/[0.06]">
              {detailedItems.map(({ unit, quantity }) => (
                <div
                  key={unit.id}
                  className="py-3.5 flex items-center justify-between gap-4"
                >
                  <div className="min-w-0">
                    <div className="text-sm font-medium text-white truncate">
                      {unit.title}
                    </div>
                    <div className="text-xs text-[#9496a1] font-mono tabular-nums">
                      {unit.model} · ${(unit.dayRateUsd * quantity).toLocaleString()}/day
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      aria-label={`Decrease ${unit.title}`}
                      onClick={() => onUpdateRiderQty(unit.id, -1)}
                      className="p-1.5 rounded bg-[#1a1b20] border border-white/10 text-white hover:border-[#ff3b30] cursor-pointer"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="w-7 text-center font-mono text-xs font-semibold tabular-nums text-white">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      aria-label={`Increase ${unit.title}`}
                      onClick={() => onUpdateRiderQty(unit.id, 1)}
                      className="p-1.5 rounded bg-[#1a1b20] border border-white/10 text-white hover:border-[#ff3b30] cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Calculated Engineering & Budget Totals */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-2">
            <div>
              <div className="text-[11px] uppercase tracking-[0.06em] text-[#9496a1]">Units</div>
              <div className="font-mono text-lg font-bold text-white tabular-nums">
                {totals.totalUnits}
              </div>
            </div>
            <div>
              <div className="text-[11px] uppercase tracking-[0.06em] text-[#9496a1]">
                Power Draw
              </div>
              <div className="font-mono text-lg font-bold text-white tabular-nums">
                {totals.totalPowerKw.toFixed(1)} kW
              </div>
            </div>
            <div>
              <div className="text-[11px] uppercase tracking-[0.06em] text-[#9496a1]">
                Rig Weight
              </div>
              <div className="font-mono text-lg font-bold text-white tabular-nums">
                {totals.totalWeightKg.toLocaleString()} kg
              </div>
            </div>
            <div>
              <div className="text-[11px] uppercase tracking-[0.06em] text-[#9496a1]">
                Est. ({form.showDays || 1}d)
              </div>
              <div className="font-mono text-lg font-bold text-[#ffb4aa] tabular-nums">
                ${totals.totalEstimate.toLocaleString()}
              </div>
            </div>
          </div>

          <div className="text-xs text-[#9496a1] pt-2 border-t border-white/[0.06] tabular-nums">
            Recommended Crew Allocation: {totals.estCrew} Certified Pyrotechnicians &amp; Laser
            Safety Officers
          </div>
        </section>

        {/* Right: Validated Booking & Permit Advance Form */}
        <section className="lg:col-span-6 glass-panel rounded-lg p-6">
          {submittedRef ? (
            <div className="py-8 space-y-5">
              <div className="flex items-center gap-3 text-emerald-400">
                <CheckCircle2 className="w-6 h-6 shrink-0" />
                <span className="text-xs font-mono uppercase tracking-[0.08em]">
                  Advance Dossier Logged
                </span>
              </div>

              <h2 className="font-display text-2xl font-bold text-white">
                Production Hold Confirmed: {submittedRef}
              </h2>

              <p className="text-sm leading-relaxed text-[#9496a1]">
                We have registered the hardware manifest ({totals.totalUnits} units,{' '}
                {totals.totalPowerKw.toFixed(1)} kW draw) for{' '}
                <strong className="text-white">{form.productionName}</strong> targeting load-in on{' '}
                <strong className="text-white">{form.loadInDate}</strong>. A touring project
                engineer will send fire-marshal and FAA variance worksheets to{' '}
                <span className="text-[#ffb4aa]">{form.email}</span>.
              </p>

              <div className="pt-4 border-t border-white/[0.08] flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => setSubmittedRef(null)}
                  className="px-4 py-2.5 rounded text-xs font-semibold bg-[#e50914] text-white hover:bg-[#ff3b30] cursor-pointer"
                >
                  Edit Booking Details
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('console')}
                  className="px-4 py-2.5 rounded text-xs font-semibold bg-white/[0.04] border border-white/15 text-white hover:border-[#ff3b30] cursor-pointer"
                >
                  Test Cues in Console
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div className="space-y-1">
                <h2 className="font-display text-xl font-bold text-white">
                  Request Production Advance &amp; Permits
                </h2>
                <p className="text-xs text-[#9496a1]">
                  Submit venue specs to lock equipment availability and municipal pyro permits.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label htmlFor="prod-name" className="block text-xs font-medium text-[#e3e2e8]">
                    Tour / Event Name
                  </label>
                  <input
                    id="prod-name"
                    type="text"
                    value={form.productionName}
                    onChange={(e) => setForm({ ...form, productionName: e.target.value })}
                    placeholder="Solstice Arena Tour"
                    className="w-full px-3 py-2.5 rounded bg-[#0e0f15] border border-[#2a2c39] text-sm text-white placeholder-[#525462] focus:outline-none focus:border-[#e50914]"
                  />
                  {errors.productionName && (
                    <p className="text-xs text-[#ff6b35]">{errors.productionName}</p>
                  )}
                </div>

                <div className="space-y-1">
                  <label htmlFor="dir-name" className="block text-xs font-medium text-[#e3e2e8]">
                    Production Director
                  </label>
                  <input
                    id="dir-name"
                    type="text"
                    value={form.directorName}
                    onChange={(e) => setForm({ ...form, directorName: e.target.value })}
                    placeholder="Jordan Vance"
                    className="w-full px-3 py-2.5 rounded bg-[#0e0f15] border border-[#2a2c39] text-sm text-white placeholder-[#525462] focus:outline-none focus:border-[#e50914]"
                  />
                  {errors.directorName && (
                    <p className="text-xs text-[#ff6b35]">{errors.directorName}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label htmlFor="prod-email" className="block text-xs font-medium text-[#e3e2e8]">
                    Production Email
                  </label>
                  <input
                    id="prod-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="advance@touring.live"
                    className="w-full px-3 py-2.5 rounded bg-[#0e0f15] border border-[#2a2c39] text-sm text-white placeholder-[#525462] focus:outline-none focus:border-[#e50914]"
                  />
                  {errors.email && <p className="text-xs text-[#ff6b35]">{errors.email}</p>}
                </div>

                <div className="space-y-1">
                  <label htmlFor="venue-type" className="block text-xs font-medium text-[#e3e2e8]">
                    Venue Classification
                  </label>
                  <select
                    id="venue-type"
                    value={form.venueType}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        venueType: e.target.value as BookingFormState['venueType'],
                      })
                    }
                    className="w-full px-3 py-2.5 rounded bg-[#0e0f15] border border-[#2a2c39] text-sm text-white focus:outline-none focus:border-[#e50914]"
                  >
                    <option value="Indoor Arena">Indoor Arena (Cold-Spark / Cryo / Laser)</option>
                    <option value="Outdoor Stadium">Outdoor Stadium (Full Pyro &amp; Flame)</option>
                    <option value="Festival Mainstage">Festival Mainstage</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label htmlFor="load-in" className="block text-xs font-medium text-[#e3e2e8]">
                    Target Load-In Date
                  </label>
                  <input
                    id="load-in"
                    type="date"
                    value={form.loadInDate}
                    onChange={(e) => setForm({ ...form, loadInDate: e.target.value })}
                    className="w-full px-3 py-2.5 rounded bg-[#0e0f15] border border-[#2a2c39] text-sm font-mono tabular-nums text-white focus:outline-none focus:border-[#e50914]"
                  />
                  {errors.loadInDate && (
                    <p className="text-xs text-[#ff6b35]">{errors.loadInDate}</p>
                  )}
                </div>

                <div className="space-y-1">
                  <label htmlFor="show-days" className="block text-xs font-medium text-[#e3e2e8]">
                    Show Days
                  </label>
                  <input
                    id="show-days"
                    type="number"
                    min={1}
                    max={90}
                    value={form.showDays}
                    onChange={(e) => setForm({ ...form, showDays: e.target.value })}
                    className="w-full px-3 py-2.5 rounded bg-[#0e0f15] border border-[#2a2c39] text-sm font-mono tabular-nums text-white focus:outline-none focus:border-[#e50914]"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label htmlFor="rig-notes" className="block text-xs font-medium text-[#e3e2e8]">
                  Trim Height, Power Tie-In &amp; Fire Marshal Notes
                </label>
                <textarea
                  id="rig-notes"
                  rows={3}
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                  placeholder="Specify 400A cam-lok availability, catwalk trim height, or timecode desk protocol..."
                  className="w-full px-3 py-2.5 rounded bg-[#0e0f15] border border-[#2a2c39] text-sm text-white placeholder-[#525462] focus:outline-none focus:border-[#e50914]"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded text-sm font-semibold bg-[#e50914] text-white hover:bg-[#ff3b30] laser-btn-glow transition-all cursor-pointer"
              >
                Submit Production Advance
              </button>
            </form>
          )}
        </section>
      </div>
    </div>
  );
};
