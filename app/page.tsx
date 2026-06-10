"use client";

import React, { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function Home() {
  const router = useRouter();

  useEffect(() => {
    // Redirection client-side : si l'utilisateur est authentifié, aller au dashboard
    const auth = typeof window !== 'undefined' ? localStorage.getItem('camadmin_auth') : null;
    if (auth === 'true') {
      router.replace('/admin/dashboard');
    } else {
      router.replace('/admin/login');
    }
  }, [router]);

  return (
    <div className="min-h-screen flex items-center justify-center" style={{ background: 'var(--color-bg)' }}>
      <div className="text-center">
        <svg className="mx-auto mb-4 animate-spin" width="36" height="36" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="12" cy="12" r="10" stroke="var(--color-primary-alt)" strokeWidth="3" strokeOpacity="0.2" />
          <path d="M22 12a10 10 0 00-10-10" stroke="var(--color-primary-alt)" strokeWidth="3" strokeLinecap="round" />
        </svg>
        <div className="text-sm text-gray-600">Redirection en cours…</div>
      </div>
    </div>
  );
}
