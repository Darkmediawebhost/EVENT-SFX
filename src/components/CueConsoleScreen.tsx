import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Lock, Pause, Play, Plus, RotateCcw, Search, ShieldAlert, Unlock, Zap } from 'lucide-react';
import { INITIAL_CUES, STAGE_ZONES } from '../data/sfxData';
import { CueStatus, FxCategory, ShowCue, StageZone, TriggerType } from '../types/sfx';
import { ActiveEffectEvent, StageSimulator } from './StageSimulator';

const TOTAL_SHOW_SECONDS = 45;

function formatSmpte(seconds: number): string {
  const clamped = Math.max(0, seconds);
  const mins = Math.floor(clamped / 60);
  const secs = Math.floor(clamped % 60);
  const frames = Math.floor((clamped % 1) * 30);
  return `00:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}.${String(frames).padStart(2, '0')}`;
}

export const CueConsoleScreen: React.FC = () => {
  const [cues, setCues] = useState<ShowCue[]>(INITIAL_CUES);
  const [masterArmed, setMasterArmed] = useState<boolean>(true);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [playheadSec, setPlayheadSec] = useState<number>(0);
  const [bpm, setBpm] = useState<number>(128);
  const [categoryFilter, setCategoryFilter] = useState<'All' | FxCategory>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [armedZones, setArmedZones] = useState<Record<StageZone, boolean>>({
    'Downstage Left': true,
    'Downstage Right': true,
    'Catwalk Truss': true,
    'FOH Delay Tower': true,
  });
  const [stageEvent, setStageEvent] = useState<ActiveEffectEvent | null>(null);
  const [activeCueName, setActiveCueName] = useState<string>('Timecode Ready');
  const [showAddForm, setShowAddForm] = useState<boolean>(false);
  const [newCueName, setNewCueName] = useState<string>('');
  const [newCueCategory, setNewCueCategory] = useState<FxCategory>('Pyrotechnics');
  const [newCueZone, setNewCueZone] = useState<StageZone>('Downstage Left');
  const [newCueSeconds, setNewCueSeconds] = useState<string>('18');
  const [safetyMessage, setSafetyMessage] = useState<string>('');

  const firedInRunRef = useRef<Set<string>>(new Set());

  useEffect(() => {
    if (!isPlaying) return;

    const interval = window.setInterval(() => {
      setPlayheadSec((prev) => {
        const next = prev + 0.1;
        if (next >= TOTAL_SHOW_SECONDS) {
          setIsPlaying(false);
          return TOTAL_SHOW_SECONDS;
        }
        return Number(next.toFixed(1));
      });
    }, 100);

    return () => window.clearInterval(interval);
  }, [isPlaying]);

  useEffect(() => {
    if (!isPlaying || !masterArmed) return;

    const matchingCue = cues.find(
      (cue) =>
        armedZones[cue.zone] &&
        cue.status !== 'Bypassed' &&
        !firedInRunRef.current.has(cue.id) &&
        playheadSec >= cue.seconds &&
        playheadSec < cue.seconds + 0.5
    );

    if (matchingCue) {
      firedInRunRef.current.add(matchingCue.id);
      setStageEvent({
        id: Date.now(),
        type: matchingCue.triggerType,
        intensity: matchingCue.intensity,
        label: `${matchingCue.id} · ${matchingCue.name}`,
      });
      setActiveCueName(`${matchingCue.id} · ${matchingCue.name}`);
      setCues((prev) =>
        prev.map((c) => (c.id === matchingCue.id ? { ...c, status: 'Fired' } : c))
      );
    }
  }, [playheadSec, isPlaying, masterArmed, armedZones, cues]);

  const handleReset = () => {
    setIsPlaying(false);
    setPlayheadSec(0);
    firedInRunRef.current.clear();
    setActiveCueName('Timecode Reset to 00:00:00.00');
    setCues((prev) =>
      prev.map((c) => (c.status === 'Fired' ? { ...c, status: 'Armed' } : c))
    );
  };

  const handleFireCue = (cue: ShowCue) => {
    if (!masterArmed) {
      setSafetyMessage('Master key is in Safe mode. Arm Master Interlock to fire live cues.');
      return;
    }
    if (!armedZones[cue.zone]) {
      setSafetyMessage(`${cue.zone} is disarmed. Enable zone interlock before firing ${cue.id}.`);
      return;
    }
    setSafetyMessage('');
    setStageEvent({
      id: Date.now(),
      type: cue.triggerType,
      intensity: cue.intensity,
      label: `${cue.id} · ${cue.name}`,
    });
    setActiveCueName(`${cue.id} · ${cue.name}`);
    setCues((prev) =>
      prev.map((c) => (c.id === cue.id ? { ...c, status: 'Fired' } : c))
    );
  };

  const handleToggleZone = (zone: StageZone) => {
    setSafetyMessage('');
    setArmedZones((prev) => ({ ...prev, [zone]: !prev[zone] }));
  };

  const handleCycleStatus = (cueId: string) => {
    setCues((prev) =>
      prev.map((cue) => {
        if (cue.id !== cueId) return cue;
        const order: CueStatus[] = ['Armed', 'Standby', 'Bypassed'];
        const nextIdx = (order.indexOf(cue.status === 'Fired' ? 'Armed' : cue.status) + 1) % order.length;
        return { ...cue, status: order[nextIdx] };
      })
    );
  };

  const handleAddCue = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newCueName.trim();
    if (!trimmed) return;
    const secNum = Math.max(0, Math.min(TOTAL_SHOW_SECONDS, Number(newCueSeconds) || 0));
    const triggerMap: Record<FxCategory, TriggerType> = {
      Pyrotechnics: 'pyro',
      Lasers: 'laser',
      Atmospherics: 'cryo',
      Control: 'spark',
    };
    const nextNum = 101 + cues.length;
    const created: ShowCue = {
      id: `Q-${nextNum}`,
      timecode: formatSmpte(secNum),
      seconds: secNum,
      name: trimmed,
      category: newCueCategory,
      triggerType: triggerMap[newCueCategory],
      zone: newCueZone,
      universe: newCueCategory === 'Lasers' ? 'U-02' : newCueCategory === 'Pyrotechnics' ? 'U-01' : 'U-03',
      intensity: 95,
      durationSec: 3.0,
      status: 'Armed',
    };
    setCues((prev) => [...prev, created].sort((a, b) => a.seconds - b.seconds));
    setNewCueName('');
    setShowAddForm(false);
  };

  const filteredCues = useMemo(() => {
    return cues.filter((cue) => {
      const matchesCat = categoryFilter === 'All' || cue.category === categoryFilter;
      const q = searchQuery.toLowerCase().trim();
      const matchesQuery =
        !q ||
        cue.name.toLowerCase().includes(q) ||
        cue.id.toLowerCase().includes(q) ||
        cue.zone.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [cues, categoryFilter, searchQuery]);

  return (
    <div className="space-y-8">
      {/* Header & Transport Bar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-white/[0.08] pb-6">
        <div className="space-y-1">
          <p className="text-xs font-medium tracking-[0.06em] text-[#ffb4aa]">
            SMPTE Show Control Desk
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
            Live Cue Stack &amp; Zone Interlock
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {/* Master Safety Interlock */}
          <button
            type="button"
            onClick={() => {
              setMasterArmed((prev) => !prev);
              setSafetyMessage('');
            }}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded text-xs font-semibold transition-all cursor-pointer whitespace-nowrap border ${
              masterArmed
                ? 'bg-[#e50914] border-[#e50914] text-white laser-btn-glow'
                : 'bg-[#1a1b20] border-white/15 text-[#9496a1] hover:text-white'
            }`}
          >
            {masterArmed ? <Unlock className="w-3.5 h-3.5" /> : <Lock className="w-3.5 h-3.5" />}
            {masterArmed ? 'Master Key: Armed' : 'Master Key: Safe'}
          </button>

          {/* Timecode Readout & Transport */}
          <div className="flex items-center gap-2 px-3 py-1.5 rounded bg-[#121317] border border-white/[0.08]">
            <span className="font-mono text-sm font-semibold text-white tabular-nums px-2">
              {formatSmpte(playheadSec)}
            </span>
            <button
              type="button"
              onClick={() => setIsPlaying((prev) => !prev)}
              aria-label={isPlaying ? 'Pause timecode playback' : 'Start timecode playback'}
              className="p-2 rounded bg-[#1f1f24] hover:bg-[#e50914] text-white transition-colors cursor-pointer"
            >
              {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            </button>
            <button
              type="button"
              onClick={handleReset}
              aria-label="Reset timecode to zero"
              className="p-2 rounded bg-[#1f1f24] hover:bg-[#292a2e] text-[#9496a1] hover:text-white transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Tempo Selector */}
          <div className="flex items-center gap-2 px-3 py-2 rounded bg-[#121317] border border-white/[0.08] text-xs">
            <span className="text-[#9496a1]">BPM</span>
            <select
              aria-label="Show tempo BPM"
              value={bpm}
              onChange={(e) => setBpm(Number(e.target.value))}
              className="bg-transparent text-white font-mono tabular-nums focus:outline-none cursor-pointer"
            >
              <option value={120} className="bg-[#121317]">120</option>
              <option value={128} className="bg-[#121317]">128</option>
              <option value={140} className="bg-[#121317]">140</option>
            </select>
          </div>
        </div>
      </div>

      {safetyMessage && (
        <div
          role="alert"
          className="flex items-center justify-between gap-4 px-4 py-3 rounded border border-[#e50914]/50 bg-[#e50914]/10 text-xs text-[#ffd2cc]"
        >
          <div className="flex items-center gap-2">
            <ShieldAlert className="w-4 h-4 text-[#ff3b30] shrink-0" />
            <span>{safetyMessage}</span>
          </div>
          <button
            type="button"
            onClick={() => setSafetyMessage('')}
            className="text-white hover:underline cursor-pointer whitespace-nowrap"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Split Workspace: Zone Matrix + Live Monitor */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-5 flex flex-col justify-between rounded-lg border border-white/[0.08] bg-[#121317] p-5 space-y-5">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-bold text-white">Zone Safety Matrix</h2>
              <span className="text-xs font-mono tabular-nums text-[#9496a1]">
                {Object.values(armedZones).filter(Boolean).length} / {STAGE_ZONES.length} Zones Armed
              </span>
            </div>

            <div className="divide-y divide-white/[0.06] border-y border-white/[0.06]">
              {STAGE_ZONES.map((zone) => {
                const armed = armedZones[zone];
                return (
                  <div
                    key={zone}
                    className="py-3 flex items-center justify-between gap-4"
                  >
                    <div>
                      <div className="text-sm font-medium text-white">{zone}</div>
                      <div className="text-xs text-[#9496a1]">
                        {armed ? 'Interlock closed · Ready for DMX trigger' : 'Zone isolated · Safed'}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleToggleZone(zone)}
                      className={`px-3 py-1.5 rounded text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                        armed
                          ? 'bg-[#e50914]/15 text-[#ffb4aa] border border-[#e50914]/50 hover:bg-[#e50914] hover:text-white'
                          : 'bg-[#1f1f24] text-[#9496a1] border border-white/10 hover:text-white'
                      }`}
                    >
                      {armed ? 'Armed' : 'Safed'}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Timecode Scrubber */}
          <div className="space-y-2 pt-2">
            <div className="flex items-center justify-between text-xs text-[#9496a1]">
              <span>Timeline Scrubber</span>
              <span className="font-mono tabular-nums text-white">
                {playheadSec.toFixed(1)}s / {TOTAL_SHOW_SECONDS}s
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={TOTAL_SHOW_SECONDS}
              step={0.5}
              value={playheadSec}
              aria-label="Timecode timeline scrubber"
              onChange={(e) => {
                firedInRunRef.current.clear();
                setPlayheadSec(Number(e.target.value));
              }}
              className="w-full accent-[#e50914] cursor-pointer"
            />
          </div>
        </div>

        <div className="lg:col-span-7">
          <StageSimulator
            compact
            showControls={false}
            externalTrigger={stageEvent}
            activeCueName={activeCueName}
          />
        </div>
      </div>

      {/* Cue Table Filter Toolbar */}
      <div className="space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-1 p-1 rounded bg-[#121317] border border-white/[0.08]">
            {(['All', 'Pyrotechnics', 'Lasers', 'Atmospherics'] as const).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategoryFilter(cat)}
                className={`px-3 py-1.5 rounded text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  categoryFilter === cat
                    ? 'bg-[#e50914] text-white'
                    : 'text-[#9496a1] hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <div className="relative flex-1 md:w-64">
              <Search className="w-4 h-4 text-[#9496a1] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Filter cues by ID, name, or zone"
                aria-label="Filter show cues"
                className="w-full pl-9 pr-3 py-2 rounded bg-[#0e0f15] border border-[#2a2c39] text-xs text-white placeholder-[#9496a1] focus:outline-none focus:border-[#e50914]"
              />
            </div>

            <button
              type="button"
              onClick={() => setShowAddForm((prev) => !prev)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded text-xs font-semibold bg-white/[0.04] border border-white/15 text-white hover:border-[#ff3b30] transition-colors cursor-pointer whitespace-nowrap"
            >
              <Plus className="w-3.5 h-3.5" />
              Add Cue
            </button>
          </div>
        </div>

        {showAddForm && (
          <form
            onSubmit={handleAddCue}
            className="p-4 rounded-lg border border-white/[0.08] bg-[#1a1b20] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 items-end"
          >
            <div className="space-y-1 lg:col-span-2">
              <label className="block text-xs text-[#9496a1]">Cue Name</label>
              <input
                type="text"
                required
                value={newCueName}
                onChange={(e) => setNewCueName(e.target.value)}
                placeholder="e.g. Encore Dual Flame Hit"
                className="w-full px-3 py-2 rounded bg-[#0e0f15] border border-[#2a2c39] text-xs text-white focus:outline-none focus:border-[#e50914]"
              />
            </div>
            <div className="space-y-1">
              <label className="block text-xs text-[#9496a1]">Category</label>
              <select
                value={newCueCategory}
                onChange={(e) => setNewCueCategory(e.target.value as FxCategory)}
                className="w-full px-3 py-2 rounded bg-[#0e0f15] border border-[#2a2c39] text-xs text-white focus:outline-none focus:border-[#e50914]"
              >
                <option value="Pyrotechnics">Pyrotechnics</option>
                <option value="Lasers">Lasers</option>
                <option value="Atmospherics">Atmospherics</option>
              </select>
            </div>
            <div className="space-y-1">
              <label className="block text-xs text-[#9496a1]">Stage Zone &amp; Time (s)</label>
              <div className="flex gap-2">
                <select
                  value={newCueZone}
                  onChange={(e) => setNewCueZone(e.target.value as StageZone)}
                  className="flex-1 px-2 py-2 rounded bg-[#0e0f15] border border-[#2a2c39] text-xs text-white focus:outline-none focus:border-[#e50914]"
                >
                  {STAGE_ZONES.map((z) => (
                    <option key={z} value={z}>
                      {z}
                    </option>
                  ))}
                </select>
                <input
                  type="number"
                  min={0}
                  max={TOTAL_SHOW_SECONDS}
                  value={newCueSeconds}
                  onChange={(e) => setNewCueSeconds(e.target.value)}
                  className="w-16 px-2 py-2 rounded bg-[#0e0f15] border border-[#2a2c39] text-xs font-mono tabular-nums text-white focus:outline-none focus:border-[#e50914]"
                />
              </div>
            </div>
            <div className="flex gap-2">
              <button
                type="submit"
                className="flex-1 px-3 py-2 rounded text-xs font-semibold bg-[#e50914] text-white hover:bg-[#ff3b30] cursor-pointer"
              >
                Save Cue
              </button>
              <button
                type="button"
                onClick={() => setShowAddForm(false)}
                className="px-3 py-2 rounded text-xs font-medium border border-white/10 text-[#9496a1] hover:text-white cursor-pointer"
              >
                Cancel
              </button>
            </div>
          </form>
        )}

        {/* High-Density Cue Table */}
        <div className="rounded-lg border border-white/[0.08] bg-[#121317] overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[780px]">
            <thead>
              <tr className="border-b border-white/[0.08] text-[11px] font-semibold uppercase tracking-[0.08em] text-[#9496a1]">
                <th className="py-3 px-4">Cue ID</th>
                <th className="py-3 px-4">Timecode</th>
                <th className="py-3 px-4">Description</th>
                <th className="py-3 px-4">Zone</th>
                <th className="py-3 px-4 text-right">DMX</th>
                <th className="py-3 px-4 text-right">Duration</th>
                <th className="py-3 px-4">State</th>
                <th className="py-3 px-4 text-right">Trigger</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.05] text-xs">
              {filteredCues.length === 0 ? (
                <tr>
                  <td colSpan={8} className="py-10 text-center text-[#9496a1]">
                    No cues match the current filter. Clear search or add a new cue.
                  </td>
                </tr>
              ) : (
                filteredCues.map((cue) => {
                  const zoneArmed = armedZones[cue.zone];
                  const isActiveWindow =
                    isPlaying && playheadSec >= cue.seconds && playheadSec < cue.seconds + 1.5;

                  return (
                    <tr
                      key={cue.id}
                      className={`h-11 transition-colors ${
                        isActiveWindow ? 'bg-[#e50914]/10' : 'hover:bg-white/[0.02]'
                      }`}
                    >
                      <td className="py-2.5 px-4 font-mono font-semibold text-white tabular-nums">
                        {cue.id}
                      </td>
                      <td className="py-2.5 px-4 font-mono text-[#ffb4aa] tabular-nums">
                        {cue.timecode}
                      </td>
                      <td className="py-2.5 px-4">
                        <span className="font-medium text-white">{cue.name}</span>
                        <span className="ml-2 text-[#9496a1]">· {cue.category}</span>
                      </td>
                      <td className="py-2.5 px-4 text-[#e3e2e8]">
                        {cue.zone}
                        {!zoneArmed && (
                          <span className="ml-1.5 text-[#9496a1]">(Safed)</span>
                        )}
                      </td>
                      <td className="py-2.5 px-4 text-right font-mono tabular-nums text-[#9496a1]">
                        {cue.universe}
                      </td>
                      <td className="py-2.5 px-4 text-right font-mono tabular-nums text-[#9496a1]">
                        {cue.durationSec.toFixed(1)}s
                      </td>
                      <td className="py-2.5 px-4">
                        <button
                          type="button"
                          onClick={() => handleCycleStatus(cue.id)}
                          title="Click to cycle cue state"
                          className={`font-medium cursor-pointer hover:underline ${
                            cue.status === 'Fired'
                              ? 'text-[#ff6b35]'
                              : cue.status === 'Armed'
                                ? 'text-emerald-400'
                                : cue.status === 'Standby'
                                  ? 'text-[#ffb4aa]'
                                  : 'text-[#9496a1]'
                          }`}
                        >
                          {cue.status}
                        </button>
                      </td>
                      <td className="py-2.5 px-4 text-right">
                        <button
                          type="button"
                          onClick={() => handleFireCue(cue)}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded text-xs font-semibold bg-[#1f1f24] border border-white/10 text-white hover:bg-[#e50914] hover:border-[#e50914] transition-colors cursor-pointer whitespace-nowrap"
                        >
                          <Zap className="w-3 h-3" />
                          Fire
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
