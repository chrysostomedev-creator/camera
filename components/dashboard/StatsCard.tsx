"use client";

import React from 'react';
import type { LucideIcon } from 'lucide-react';

interface Props {
  label: string;
  value: number;
  color?: string;
  icon: LucideIcon;
  trend?: 'up' | 'down';
}

export default function StatsCard({ label, value, color = 'var(--color-primary-alt)', icon: Icon, trend }: Props) {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-center gap-4">
        <div className="flex h-14 w-14 items-center justify-center rounded-3xl" style={{ background: `${color}16`, color }}>
          <Icon size={24} />
        </div>
        <div className="space-y-1">
          <p className="text-3xl font-semibold text-[--color-text]">{value}</p>
          <p className="text-xs uppercase tracking-[0.2em] text-[--color-text-secondary]">{label}</p>
        </div>
        {trend ? (
          <span className={`ml-auto rounded-full px-3 py-1 text-sm ${trend === 'up' ? 'bg-emerald-100 text-emerald-700' : 'bg-[--color-accent-1]/10 text-[--color-accent-1]'}`}>
            {trend === 'up' ? '↑' : '↓'}
          </span>
        ) : null}
      </div>
    </div>
  );
}
