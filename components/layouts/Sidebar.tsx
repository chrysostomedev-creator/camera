    "use client";
    import Image from 'next/image';
    import React from 'react';
    import Link from 'next/link';
    import { useRouter, usePathname } from 'next/navigation';
    import { AnimatePresence, motion } from 'framer-motion';
    import { Camera, Home, Settings, AlertTriangle, Bell, X, Grid, LogOut, LucideIcon } from 'lucide-react';

    interface SidebarProps {
    open?: boolean;
    onClose?: () => void;
    className?: string;
    }

    interface NavItem {
    href: string;
    label: string;
    icon: LucideIcon;
    }

    const nav: NavItem[] = [
    { href: '/admin/dashboard', label: 'Dashboard', icon: Home },
    { href: '/admin/cameras', label: 'Caméras', icon: Camera },
    { href: '/admin/installations', label: 'Installations', icon: Grid },
    { href: '/admin/alertes', label: 'Alertes', icon: AlertTriangle },
    { href: '/admin/notifications', label: 'Notifications', icon: Bell },
    { href: '/admin/settings', label: 'Paramètres', icon: Settings },
    ];

    export default function Sidebar({ open = false, onClose, className = '' }: SidebarProps) {
    const pathname = usePathname();
    const router = useRouter();

    function handleLogout() {
        localStorage.removeItem('camadmin_auth');
        router.push('/admin/login');
    }

    return (
        <AnimatePresence>
        <motion.aside
            initial={{ x: -300, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -300, opacity: 0 }}
            transition={{ duration: 0.28 }}
            className={`
            fixed inset-y-0 left-0 z-40 flex w-72 shrink-0 flex-col p-6 shadow-xl
            md:relative md:inset-auto md:z-auto md:translate-x-0
            ${open ? 'translate-x-0' : '-translate-x-full'}
            bg-[#071a2f] text-white ${className}
            `}
        >
            {/* Header */}
            <div className="flex items-center justify-between gap-3 mb-8">
                   <Link href="/admin/dashboard" className="flex items-center">
  <Image
    src="/logo.jpg"
    alt="CAM Admin"
    width={160}
    height={40}
    className="h-8 w-auto"
    priority
  />
</Link>
                <button
                    onClick={onClose}
                    className="rounded-2xl border border-white/20 p-2 text-white transition hover:bg-white/10 md:hidden"
                >
                    <X size={18} />
                </button>
            </div>

            {/* Nav */}
            <nav className="flex-1">
            {nav.map((item) => {
                const active = pathname === item.href;
                return (
                <Link key={item.href} href={item.href} className="block mb-2">
                    <div
                    className={`flex items-center gap-3 rounded-3xl px-4 py-3 text-sm transition ${
                        active
                        ? 'bg-white/15 border-l-4 border-[--color-accent-1] text-white shadow-sm'
                        : 'text-slate-100 hover:bg-white/10'
                    }`}
                    >
                    <item.icon size={18} />
                    <span>{item.label}</span>
                    {item.label === 'Alertes' && (
                        <span className="ml-auto rounded-full bg-[--color-accent-1] px-2 py-0.5 text-xs font-semibold text-white">
                        3
                        </span>
                    )}
                    </div>
                </Link>
                );
            })}
            </nav>

            {/* Footer utilisateur */}
            <div className="mt-auto rounded-3xl bg-white/5 p-4 shadow-inner">
            <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-lg font-semibold text-white">
                A
                </div>
                <div className="flex-1 text-sm">
                <div className="font-semibold text-white">Admin</div>
                <div className="text-xs text-slate-200">camadmin@ci.local</div>
                </div>
                <button
                type="button"
                onClick={handleLogout}
                className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-white/10 text-white transition hover:bg-white/20"
                >
                <LogOut size={16} />
                </button>
            </div>
            </div>
        </motion.aside>
        </AnimatePresence>
    );
    }