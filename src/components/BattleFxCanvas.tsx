import React, { useEffect, useRef } from 'react';
import type { ElementType } from '../types/game';

export interface BattleFxEvent {
  id: number;
  kind: 'strike' | 'shield' | 'heal' | 'enemyHit';
  element: ElementType;
  label?: string;
}

interface BattleFxCanvasProps {
  event: BattleFxEvent | null;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  color: string;
  alpha: number;
  decay: number;
}

const ELEMENT_COLORS: Record<ElementType, string[]> = {
  Fire: ['#FB923C', '#EF4444', '#FDE047'],
  Water: ['#38BDF8', '#0284C7', '#BAE6FD'],
  Nature: ['#34D399', '#10B981', '#BBF7D0'],
  Lightning: ['#FACC15', '#FEF08A', '#38BDF8'],
  Earth: ['#A8A29E', '#D6D3D1', '#F59E0B'],
  Ice: ['#67E8F9', '#E0F2FE', '#818CF8'],
  Shadow: ['#A78BFA', '#7C3AED', '#F472B6'],
  Light: ['#FDE68A', '#F59E0B', '#FFFFFF'],
};

export const BattleFxCanvas: React.FC<BattleFxCanvasProps> = ({ event }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<Particle[]>([]);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    if (!event) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const w = canvas.width;
    const h = canvas.height;

    const palette = ELEMENT_COLORS[event.element] ?? ELEMENT_COLORS.Fire;
    const targetX = event.kind === 'strike' ? w * 0.74 : w * 0.26;
    const targetY = h * 0.56;
    const count = event.kind === 'strike' ? 38 : 26;

    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + Math.random() * 0.4;
      const speed = 1.6 + Math.random() * 4.5;
      particlesRef.current.push({
        x: targetX + (Math.random() - 0.5) * 24,
        y: targetY + (Math.random() - 0.5) * 24,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 0.8,
        radius: 3 + Math.random() * 5,
        color: palette[i % palette.length],
        alpha: 1,
        decay: 0.02 + Math.random() * 0.015,
      });
    }
  }, [event]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const list = particlesRef.current;
      for (let i = list.length - 1; i >= 0; i--) {
        const p = list[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.06;
        p.alpha -= p.decay;
        if (p.alpha <= 0) {
          list.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      rafRef.current = requestAnimationFrame(render);
    };

    rafRef.current = requestAnimationFrame(render);
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      width={960}
      height={420}
      className="absolute inset-0 w-full h-full pointer-events-none z-20"
    />
  );
};
