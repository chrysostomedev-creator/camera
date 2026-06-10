"use client";

import React, { useMemo, useState } from 'react';
import { Bell, BellOff } from 'lucide-react';
import { ALERTS } from '../../../core/mockData';
import PageHeader from '../../../components/ui/PageHeader';
import DataTable, { DataColumn } from '../../../components/ui/DataTable';

interface NotificationRow {
  id: string;
  label: string;
  message: string;
  time: string;
  unread: boolean;
}

export default function NotificationsPage() {
  const [query, setQuery] = useState('');

  const notifications = useMemo<NotificationRow[]>(() => {
    return ALERTS.map((alert) => ({
      id: alert.id,
      label: `Alerte ${alert.type}`,
      message: alert.message,
      time: new Date(alert.timestamp).toLocaleString(),
      unread: !alert.resolu,
    })).filter((notification) => {
      return (
        notification.label.toLowerCase().includes(query.toLowerCase()) ||
        notification.message.toLowerCase().includes(query.toLowerCase())
      );
    });
  }, [query]);

  const columns: DataColumn<NotificationRow>[] = [
    { key: 'label', label: 'Notification', render: (item) => <span className="font-medium">{item.label}</span> },
    { key: 'message', label: 'Message', render: (item) => <span className="text-sm text-[--color-text-secondary]">{item.message}</span> },
    { key: 'time', label: 'Horodatage', render: (item) => <span className="mono text-xs text-slate-500">{item.time}</span> },
    { key: 'status', label: 'Lu', render: (item) => (
        <span className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs ${item.unread ? 'bg-[--color-accent-1]/15 text-[--color-accent-1]' : 'bg-emerald-100 text-emerald-700'}`}>
          {item.unread ? <Bell size={12} /> : <BellOff size={12} />} {item.unread ? 'Non lu' : 'Lu'}
        </span>
      ) },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Notifications"
        subtitle="Toutes les alertes et mises à jour système en un seul flux"
      />

      <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-lg font-semibold text-[--color-text]">Flux de notifications</h2>
            <p className="mt-1 text-sm text-[--color-text-secondary]">Gardez un œil sur les incidents critiques et les tâches récentes.</p>
          </div>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Rechercher dans les notifications"
            className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-[--color-primary-alt] focus:ring-2 focus:ring-[--color-primary-alt]/20 md:w-80"
          />
        </div>
        <div className="mt-6">
          <DataTable columns={columns} data={notifications} noDataMessage="Aucune notification trouvée" />
        </div>
      </div>
    </div>
  );
}
