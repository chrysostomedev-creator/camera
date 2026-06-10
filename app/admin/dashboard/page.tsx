"use client";

import React from 'react';
import { CAMERAS, ALERTS } from '../../../core/mockData';
import StatsCard from '../../../components/dashboard/StatsCard';
import CameraCard from '../../../components/cameras/CameraCard';
import PageHeader from '../../../components/ui/PageHeader';
import DataTable, { DataColumn } from '../../../components/ui/DataTable';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import { Camera, Wifi, WifiOff, AlertTriangle } from 'lucide-react';

export default function DashboardPage() {
  const total = CAMERAS.length;
  const online = CAMERAS.filter((c) => c.status === 'ONLINE').length;
  const offline = CAMERAS.filter((c) => c.status === 'OFFLINE').length;
  const maintenance = CAMERAS.filter((c) => c.status === 'MAINTENANCE').length;

  const parType = CAMERAS.reduce<Record<string, number>>((acc, c) => {
    acc[c.type] = (acc[c.type] || 0) + 1;
    return acc;
  }, {});

  const pieData = Object.entries(parType).map(([key, value]) => ({ name: key, value }));
  const COLORS = ['#64748B', '#1E3A8A', '#7C3AED', '#0EA5E9'];

  const alertColumns: DataColumn<typeof ALERTS[0]>[] = [
    { key: 'camera', label: 'Caméra', render: (item) => item.cameraId },
    { key: 'type', label: 'Type', render: (item) => <span className="rounded-full bg-slate-100 px-3 py-1 text-xs text-[--color-primary]">{item.type}</span> },
    { key: 'message', label: 'Message', render: (item) => <span className="text-sm text-[--color-text-secondary]">{item.message}</span> },
    { key: 'time', label: 'Heure', render: (item) => <span className="mono text-xs text-slate-500">{new Date(item.timestamp).toLocaleString()}</span> },
    { key: 'status', label: 'Statut', render: (item) => <span className={`rounded-full px-3 py-1 text-xs font-semibold ${item.resolu ? 'bg-emerald-100 text-emerald-700' : 'bg-[--color-accent-1]/15 text-[--color-accent-1]'}`}>
        {item.resolu ? 'Résolu' : 'Actif'}
      </span> },
  ];

  return (
    <div className="space-y-6">
      <PageHeader title="Tableau de bord" subtitle="Synthèse en temps réel de vos caméras et alertes" />

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
        <StatsCard label="Total Caméras" value={total} icon={Camera} />
        <StatsCard label="En ligne" value={online} icon={Wifi} color="var(--color-online)" trend="up" />
        <StatsCard label="Hors ligne" value={offline} icon={WifiOff} color="var(--color-offline)" trend="down" />
        <StatsCard label="Alertes actives" value={ALERTS.filter((a) => !a.resolu).length} icon={AlertTriangle} color="var(--color-accent-1)" />
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.4fr_0.8fr]">
        <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="text-lg font-semibold text-[--color-text]">Dernières alertes</h2>
          <p className="mt-2 text-sm text-[--color-text-secondary]">Les incidents récents sont suivis dans ce tableau.</p>
          <div className="mt-5">
            <DataTable columns={alertColumns} data={ALERTS.slice(0, 5)} />
          </div>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="text-lg font-semibold text-[--color-text]">Répartition des caméras</h2>
          <div className="mt-5 h-52 w-full">
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie data={pieData} dataKey="value" innerRadius={50} outerRadius={80} paddingAngle={2}>
                  {pieData.map((entry, idx) => (
                    <Cell key={`cell-${idx}`} fill={COLORS[idx % COLORS.length]} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div>
        <h2 className="text-lg font-semibold text-[--color-text]">Dernières caméras installées</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CAMERAS.slice(0, 6).map((c) => (
            <CameraCard key={c.id} camera={c} />
          ))}
        </div>
      </div>
    </div>
  );
}
