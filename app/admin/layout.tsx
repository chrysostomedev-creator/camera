"use client";

import React, { useEffect, useState, ReactNode } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import Sidebar from '../../components/layouts/Sidebar';
import Navbar from '../../components/layouts/Navbar';
import BottomBar from '../../components/layouts/BottomBar';

interface Props {
  children: ReactNode;
}

export default function AdminLayout({ children }: Props) {
  const router = useRouter();
  const pathname = usePathname();
  const isLogin = pathname === '/admin/login';
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    const auth = typeof window !== 'undefined' ? localStorage.getItem('camadmin_auth') : null;
    if (!auth && !isLogin) router.replace('/admin/login');
    if (auth === 'true' && isLogin) router.replace('/admin/dashboard');
  }, [router, isLogin]);

  if (isLogin) {
    return <div className="min-h-screen bg-[--color-primary]">{children}</div>;
  }

  return (
    <div className="flex h-screen overflow-hidden bg-[--color-bg]">
      {/* Overlay mobile */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-30 bg-slate-950/40 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar dans le flux sur desktop, fixed sur mobile */}
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      {/* Colonne droite : navbar + contenu scrollable */}
      <div className="flex flex-1 flex-col min-w-0 overflow-hidden">
        <Navbar onOpenSidebar={() => setSidebarOpen(true)} />
        <main className="flex-1 overflow-y-auto p-4 md:p-6 pb-20 md:pb-6">
          {children}
        </main>
      </div>

      <BottomBar />
    </div>
  );
}