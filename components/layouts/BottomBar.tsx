"use client";

import React from 'react';
import Link from 'next/link';
import { Home, Camera, AlertTriangle, Bell, Grid } from 'lucide-react';

export default function BottomBar() {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 md:hidden bg-[--color-primary] text-white border-t border-white/10">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-3">
        <Link href="/admin/dashboard" className="flex flex-col items-center text-[10px] uppercase tracking-[0.14em] text-white/80">
          <Home size={18} />
          <span>Accueil</span>
        </Link>
        <Link href="/admin/cameras" className="flex flex-col items-center text-[10px] uppercase tracking-[0.14em] text-white/80">
          <Camera size={18} />
          <span>Caméras</span>
        </Link>
        <Link href="/admin/alertes" className="flex flex-col items-center text-[10px] uppercase tracking-[0.14em] text-white/80">
          <AlertTriangle size={18} />
          <span>Alertes</span>
        </Link>
        <Link href="/admin/installations" className="flex flex-col items-center text-[10px] uppercase tracking-[0.14em] text-white/80">
          <Grid size={18} />
          <span>Sites</span>
        </Link>
        <Link href="/admin/notifications" className="flex flex-col items-center text-[10px] uppercase tracking-[0.14em] text-white/80">
          <Bell size={18} />
          <span>Notifs</span>
        </Link>
      </div>
    </nav>
  );
}
