import React, { useEffect, useRef, useState } from 'react';
import { Flame, Sparkles, Wind, Zap, PowerOff } from 'lucide-react';
import { TriggerType } from '../types/sfx';

export interface ActiveEffectEvent {
  id: number;
  type: TriggerType;
  intensity?: number;
  label?: string;
}

interface StageSimulatorProps {
  externalTrigger?: ActiveEffectEvent | null;
  compact?: boolean;
  showControls?: boolean;
  activeCueName?: string;
  onManualTrigger?: (type: TriggerType) => void;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  kind: 'flame' | 'ember' | 'cryo' | 'spark';
  color: string;
}

export const StageSimulator: React.FC<StageSimulatorProps> = ({
  externalTrigger,
  compact = false,
  showControls = true,
  activeCueName,
  onManualTrigger,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<Particle[]>([]);
  const laserPulseRef = useRef<number>(0.35);
  const laserModeRef = useRef<'ambient' | 'sweep' | 'blackout'>('ambient');
  const stageFlashRef = useRef<number>(0);
  const [lastTriggered, setLastTriggered] = useState<string>('Standby Truss Rig');

  const spawnEffect = (type: TriggerType, intensity = 100, customLabel?: string) => {
    const scale = Math.max(0.4, intensity / 100);
    const canvas = canvasRef.current;
    const width = canvas ? canvas.clientWidth || 720 : 720;
    const height = canvas ? canvas.clientHeight || 420 : 420;
    const deckY = height * 0.84;
    const trussY = height * 0.16;

    if (type === 'pyro') {
      laserModeRef.current = 'sweep';
      stageFlashRef.current = 0.85 * scale;
      const mortarPositions = [0.16, 0.34, 0.66, 0.84];
      mortarPositions.forEach((px) => {
        const originX = width * px;
        for (let i = 0; i < 42; i++) {
          const angle = -Math.PI / 2 + (Math.random() - 0.5) * 0.24;
          const speed = (5.2 + Math.random() * 6.5) * scale;
          particlesRef.current.push({
            x: originX + (Math.random() - 0.5) * 10,
            y: deckY,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            life: 0,
            maxLife: 32 + Math.random() * 24,
            size: 6 + Math.random() * 14,
            kind: 'flame',
            color: i % 3 === 0 ? '#fff2cc' : i % 2 === 0 ? '#ff6b35' : '#e50914',
          });
        }
        for (let i = 0; i < 24; i++) {
          particlesRef.current.push({
            x: originX,
            y: deckY - 12,
            vx: (Math.random() - 0.5) * 4.5,
            vy: -(4 + Math.random() * 8) * scale,
            life: 0,
            maxLife: 55 + Math.random() * 40,
            size: 1.5 + Math.random() * 2.2,
            kind: 'ember',
            color: '#ffb59d',
          });
        }
      });
      setLastTriggered(customLabel || 'GX-80 Liquid Flame Volley');
    } else if (type === 'laser') {
      laserModeRef.current = 'sweep';
      laserPulseRef.current = 1.0 * scale;
      stageFlashRef.current = 0.35 * scale;
      setLastTriggered(customLabel || 'AETHER-60 Class-4 RGB Fan');
    } else if (type === 'cryo') {
      const jetPositions = [0.22, 0.5, 0.78];
      jetPositions.forEach((px) => {
        const originX = width * px;
        for (let i = 0; i < 48; i++) {
          const angle = -Math.PI / 2 + (Math.random() - 0.5) * 0.36;
          const speed = (4.0 + Math.random() * 5.2) * scale;
          particlesRef.current.push({
            x: originX + (Math.random() - 0.5) * 12,
            y: deckY,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            life: 0,
            maxLife: 45 + Math.random() * 35,
            size: 10 + Math.random() * 22,
            kind: 'cryo',
            color: '#e3e2e8',
          });
        }
      });
      setLastTriggered(customLabel || 'CRYO-DUAL High-Pressure CO2');
    } else if (type === 'spark') {
      const sparkPositions = [0.2, 0.38, 0.62, 0.8];
      sparkPositions.forEach((px) => {
        const originX = width * px;
        for (let i = 0; i < 55; i++) {
          particlesRef.current.push({
            x: originX + (Math.random() - 0.5) * 8,
            y: trussY + 8,
            vx: (Math.random() - 0.5) * 2.2,
            vy: (1.8 + Math.random() * 4.5) * scale,
            life: 0,
            maxLife: 50 + Math.random() * 35,
            size: 1.5 + Math.random() * 2.2,
            kind: 'spark',
            color: i % 2 === 0 ? '#fff8e7' : '#ff9f43',
          });
        }
      });
      setLastTriggered(customLabel || 'SPARK-C12 Cold-Spark Curtain');
    }
  };

  const triggerBlackout = () => {
    laserModeRef.current = 'blackout';
    laserPulseRef.current = 0;
    stageFlashRef.current = 0;
    particlesRef.current = [];
    setLastTriggered('Stage Blackout');
  };

  useEffect(() => {
    if (externalTrigger) {
      spawnEffect(externalTrigger.type, externalTrigger.intensity ?? 100, externalTrigger.label);
    }
  }, [externalTrigger]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let frameId = 0;
    let time = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(320, Math.floor(rect.width * dpr));
      canvas.height = Math.max(220, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const render = () => {
      const width = canvas.clientWidth || 720;
      const height = canvas.clientHeight || 420;
      time += prefersReducedMotion ? 0.005 : 0.025;

      // Deep stage obsidian base
      ctx.fillStyle = '#0b0c10';
      ctx.fillRect(0, 0, width, height);

      // Subtle arena atmospheric vignette
      const bgGrad = ctx.createRadialGradient(
        width * 0.5,
        height * 0.45,
        width * 0.05,
        width * 0.5,
        height * 0.55,
        width * 0.72
      );
      const flashAlpha = stageFlashRef.current * 0.22;
      bgGrad.addColorStop(0, `rgba(229, 9, 20, ${0.08 + flashAlpha})`);
      bgGrad.addColorStop(0.55, 'rgba(26, 27, 32, 0.35)');
      bgGrad.addColorStop(1, 'rgba(11, 12, 16, 0.96)');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, width, height);

      stageFlashRef.current *= 0.92;
      if (laserModeRef.current === 'sweep') {
        laserPulseRef.current = Math.max(0.32, laserPulseRef.current * 0.985);
      }

      const trussY = height * 0.16;
      const deckY = height * 0.84;

      // Overhead arena truss structure
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.12)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(width * 0.06, trussY);
      ctx.lineTo(width * 0.94, trussY);
      ctx.moveTo(width * 0.06, trussY - 14);
      ctx.lineTo(width * 0.94, trussY - 14);
      const step = (width * 0.88) / 16;
      for (let i = 0; i <= 16; i++) {
        const x = width * 0.06 + i * step;
        ctx.moveTo(x, trussY - 14);
        ctx.lineTo(x, trussY);
        if (i < 16) {
          ctx.moveTo(x, trussY - 14);
          ctx.lineTo(x + step, trussY);
        }
      }
      ctx.stroke();

      // Perspective stage floor grid
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.06)';
      ctx.beginPath();
      ctx.moveTo(0, deckY);
      ctx.lineTo(width, deckY);
      for (let i = -6; i <= 6; i++) {
        ctx.moveTo(width * 0.5 + i * 48, deckY);
        ctx.lineTo(width * 0.5 + i * 115, height);
      }
      ctx.stroke();

      // Laser array beams from overhead truss
      if (laserModeRef.current !== 'blackout') {
        const emitters = [0.18, 0.38, 0.5, 0.62, 0.82];
        const intensity = laserPulseRef.current;

        ctx.save();
        ctx.globalCompositeOperation = 'screen';
        emitters.forEach((pos, idx) => {
          const originX = width * pos;
          const beamCount = laserPulseRef.current > 0.55 ? 5 : 3;
          for (let b = 0; b < beamCount; b++) {
            const spread = (b - (beamCount - 1) / 2) * 0.24;
            const sway = Math.sin(time * (1.2 + idx * 0.15) + b) * 0.22;
            const targetX = originX + Math.sin(spread + sway) * height * 0.95;
            const targetY = height * 0.98;

            const beamGrad = ctx.createLinearGradient(originX, trussY, targetX, targetY);
            const isPrimary = idx === 2 || b % 2 === 0;
            const beamColor = isPrimary
              ? `rgba(229, 9, 20, ${0.42 * intensity})`
              : `rgba(255, 107, 53, ${0.32 * intensity})`;

            beamGrad.addColorStop(0, `rgba(255, 210, 204, ${0.72 * intensity})`);
            beamGrad.addColorStop(0.25, beamColor);
            beamGrad.addColorStop(1, 'rgba(229, 9, 20, 0)');

            ctx.strokeStyle = beamGrad;
            ctx.lineWidth = laserPulseRef.current > 0.6 ? 2.6 : 1.5;
            ctx.beginPath();
            ctx.moveTo(originX, trussY + 2);
            ctx.lineTo(targetX, targetY);
            ctx.stroke();
          }

          // Emitter diode point
          ctx.fillStyle = `rgba(255, 180, 170, ${0.7 + 0.3 * intensity})`;
          ctx.beginPath();
          ctx.arc(originX, trussY + 2, 2.5, 0, Math.PI * 2);
          ctx.fill();
        });
        ctx.restore();
      }

      // Particle simulation (Flame, Ember, Cryo, Spark)
      const nextParticles: Particle[] = [];
      for (const p of particlesRef.current) {
        p.life += 1;
        if (p.life >= p.maxLife) continue;

        const progress = p.life / p.maxLife;
        p.x += p.vx;
        p.y += p.vy;

        if (p.kind === 'flame') {
          p.vy *= 0.96;
          p.vx += (Math.random() - 0.5) * 0.28;
          const alpha = (1 - progress) * 0.85;
          const radius = p.size * (1 - progress * 0.45);
          ctx.save();
          ctx.globalCompositeOperation = 'screen';
          const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, radius * 1.4);
          grad.addColorStop(0, `rgba(255, 240, 200, ${alpha})`);
          grad.addColorStop(0.4, `rgba(255, 107, 53, ${alpha * 0.9})`);
          grad.addColorStop(1, 'rgba(229, 9, 20, 0)');
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(p.x, p.y, radius * 1.4, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        } else if (p.kind === 'cryo') {
          p.vy *= 0.955;
          p.vx *= 0.98;
          const alpha = (1 - progress) * 0.34;
          const radius = p.size * (1 + progress * 1.3);
          ctx.fillStyle = `rgba(227, 226, 232, ${alpha})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
          ctx.fill();
        } else if (p.kind === 'spark') {
          p.vy += 0.08;
          const alpha = 1 - progress;
          ctx.fillStyle = `rgba(255, 196, 120, ${alpha})`;
          ctx.fillRect(p.x, p.y, p.size, p.size * 2.2);
        } else {
          p.vy += 0.06;
          const alpha = 1 - progress;
          ctx.fillStyle = `rgba(255, 120, 75, ${alpha})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
        }

        nextParticles.push(p);
      }
      particlesRef.current = nextParticles;

      // Deck mortar nozzles
      [0.16, 0.34, 0.66, 0.84].forEach((px) => {
        const mx = width * px;
        ctx.fillStyle = '#292a2e';
        ctx.fillRect(mx - 6, deckY - 6, 12, 6);
        ctx.fillStyle = '#e50914';
        ctx.fillRect(mx - 3, deckY - 7, 6, 1.5);
      });

      frameId = requestAnimationFrame(render);
    };

    frameId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  const handleManual = (type: TriggerType) => {
    spawnEffect(type, 100);
    onManualTrigger?.(type);
  };

  return (
    <div className="glass-panel rounded-lg overflow-hidden flex flex-col h-full">
      <div className="flex items-center justify-between px-4 py-3 border-b border-white/[0.08] bg-[#121317]/90">
        <div className="flex items-center gap-3 min-w-0">
          <span className="text-xs font-mono uppercase tracking-[0.08em] text-[#9496a1] whitespace-nowrap">
            Stage Pre-Vis
          </span>
          <span aria-hidden="true" className="text-white/20">
            /
          </span>
          <span className="text-xs font-medium text-[#e3e2e8] truncate">
            {activeCueName || lastTriggered}
          </span>
        </div>
        <span className="text-xs font-mono tabular-nums text-[#ffb4aa] whitespace-nowrap shrink-0">
          DMX 44 Hz
        </span>
      </div>

      <div className={`relative w-full bg-[#0b0c10] ${compact ? 'h-56 sm:h-64' : 'min-h-[300px] lg:flex-1'}`}>
        <canvas
          ref={canvasRef}
          aria-label="Live arena stage visualizer showing laser arrays, flame mortars, cryogenic jets, and cold sparks"
          className="w-full h-full block"
        />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#0b0c10]/85 to-transparent" />
      </div>

      {showControls && (
        <div className="p-3 sm:p-4 border-t border-white/[0.08] bg-[#121317]/95 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => handleManual('pyro')}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded text-xs font-semibold bg-[#e50914] text-white hover:bg-[#ff3b30] laser-btn-glow transition-all cursor-pointer whitespace-nowrap"
            >
              <Flame className="w-3.5 h-3.5" />
              Fire Pyro
            </button>
            <button
              type="button"
              onClick={() => handleManual('laser')}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded text-xs font-semibold bg-white/[0.04] border border-white/15 text-[#e3e2e8] hover:border-[#ff3b30] hover:text-white transition-colors cursor-pointer whitespace-nowrap"
            >
              <Zap className="w-3.5 h-3.5 text-[#ffb4aa]" />
              Sweep Lasers
            </button>
            <button
              type="button"
              onClick={() => handleManual('cryo')}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded text-xs font-semibold bg-white/[0.04] border border-white/15 text-[#e3e2e8] hover:border-[#ff3b30] hover:text-white transition-colors cursor-pointer whitespace-nowrap"
            >
              <Wind className="w-3.5 h-3.5 text-[#e3e2e8]" />
              Cryo Burst
            </button>
            <button
              type="button"
              onClick={() => handleManual('spark')}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded text-xs font-semibold bg-white/[0.04] border border-white/15 text-[#e3e2e8] hover:border-[#ff3b30] hover:text-white transition-colors cursor-pointer whitespace-nowrap"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#ff6b35]" />
              Cold Sparks
            </button>
          </div>
          <button
            type="button"
            onClick={triggerBlackout}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded text-xs font-mono uppercase tracking-[0.06em] text-[#9496a1] hover:text-white border border-transparent hover:border-white/10 transition-colors cursor-pointer whitespace-nowrap"
          >
            <PowerOff className="w-3.5 h-3.5" />
            Blackout
          </button>
        </div>
      )}
    </div>
  );
};
