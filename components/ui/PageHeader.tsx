"use client";

import React, { ReactNode } from 'react';

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  actions?: ReactNode;
}

export default function PageHeader({ title, subtitle, actions }: PageHeaderProps) {
  return (
    <div className="flex flex-col gap-4 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm md:flex-row md:items-center md:justify-between">
      <div>
        <p className="text-sm uppercase tracking-[0.28em] text-[--color-primary-alt]">Administration</p>
        <h1 className="mt-3 text-2xl font-semibold text-[--color-text]">{title}</h1>
        {subtitle ? <p className="mt-2 text-sm text-[--color-text-secondary]">{subtitle}</p> : null}
      </div>
      {actions ? <div className="flex items-center gap-3">{actions}</div> : null}
    </div>
  );
}
