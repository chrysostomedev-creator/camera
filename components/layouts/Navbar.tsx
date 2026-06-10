"use client";

import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Menu, Search, Bell, User, LogOut } from 'lucide-react';

interface NavbarProps {
  title?: string;
  onOpenSidebar?: () => void;
}

export default function Navbar({ title = '', onOpenSidebar }: NavbarProps) {
  const router = useRouter();

  function handleLogout() {
    localStorage.removeItem('camadmin_auth');
    router.push('/admin/login');
  }

  return (
    <header className="sticky top-0 z-20 w-full bg-white/95 shadow-sm backdrop-blur-xl px-4 py-3 flex items-center justify-between gap-3 md:px-6">
      <div className="flex items-center gap-3">
        <button onClick={onOpenSidebar} className="inline-flex items-center justify-center rounded-full bg-slate-100 p-2 text-[--color-primary] transition hover:bg-slate-200 md:hidden">
          <Menu size={20} />
        </button>
     
      </div>
      <div className="flex items-center justify-end gap-3">
        <div className="relative hidden md:flex max-w-xs items-center bg-slate-100 px-3 py-2 rounded-full text-sm text-slate-600">
          <Search size={16} className="text-slate-400" />
          <input
            aria-label="Recherche"
            placeholder="Rechercher caméras, installations..."
            className="ml-2 min-w-0 flex-1 bg-transparent outline-none"
          />
        </div>
        <Link href="/admin/notifications" className="relative inline-flex items-center justify-center rounded-full bg-slate-100 p-2 text-[--color-primary] transition hover:bg-slate-200">
          <Bell size={18} />
          <span className="absolute -top-1 -right-1 inline-flex h-4 min-w-[1rem] items-center justify-center rounded-full bg-[--color-accent-1] px-1 text-[10px] font-semibold text-white">2</span>
        </Link>
        <div className="flex items-center gap-2">
          <Link href="/admin/profile" className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/90 px-3 py-2 text-sm font-medium text-[--color-text] transition hover:bg-slate-100">
            <User size={16} />
            Profil
          </Link>
          <button type="button" onClick={handleLogout} className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-[--color-primary] transition hover:bg-slate-200">
            <LogOut size={16} />
          </button>
        </div>
      </div>
    </header>
  );
}
