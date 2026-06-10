"use client";

import React, { useMemo, useState } from 'react';
import { AlertTriangle, Plus, CircleDot } from 'lucide-react';
import { ALERTS } from '../../../core/mockData';
import PageHeader from '../../../components/ui/PageHeader';
import DataTable, { DataColumn } from '../../../components/ui/DataTable';
import DrawerForm from '../../../components/ui/DrawerForm';

interface AlertRow {
  id: string;
  cameraId: string;
  type: string;
  message: string;
  timestamp: string;
  resolu: boolean;
}

export default function AlertesPage() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');

  const data = useMemo<AlertRow[]>(() => {
    return ALERTS.filter((alert) => {
      return (
        alert.cameraId.toLowerCase().includes(query.toLowerCase()) ||
        alert.type.toLowerCase().includes(query.toLowerCase()) ||
        alert.message.toLowerCase().includes(query.toLowerCase())
      );
    });
  }, [query]);

  const columns: DataColumn<AlertRow>[] = [
    { key: 'camera', label: 'Caméra', render: (item) => item.cameraId },
    { key: 'type', label: 'Type', render: (item) => <span className="inline-flex rounded-full bg-[--color-primary-alt]/10 px-2 py-1 text-xs text-[--color-primary-alt]">{item.type}</span> },
    { key: 'message', label: 'Message', render: (item) => <span className="text-sm text-[--color-text-secondary]">{item.message}</span> },
    { key: 'received', label: 'Reçu', render: (item) => <span className="mono text-xs text-slate-500">{new Date(item.timestamp).toLocaleString()}</span> },
    { key: 'status', label: 'Statut', render: (item) => (
        <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${item.resolu ? 'bg-emerald-100 text-emerald-700' : 'bg-[--color-accent-1]/15 text-[--color-accent-1]'}`}>
          <CircleDot className="mr-1" size={12} />
          {item.resolu ? 'Résolu' : 'Actif'}
        </span>
      ) },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Alertes"
        subtitle="Vue centrale des alertes et incidents en cours"
        actions={
          <button onClick={() => setOpen(true)} className="inline-flex items-center gap-2 rounded-full bg-[--color-primary-alt] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[--color-primary]">
            <Plus size={16} /> Nouvelle alerte
          </button>
        }
      />

      <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-4">
          <div className="flex flex-col gap-3 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-sm text-[--color-text-secondary]">Filtrer les alertes</p>
              <h2 className="mt-1 text-lg font-semibold text-[--color-text]">Recherche rapide</h2>
            </div>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Rechercher par caméra ou message"
              className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-[--color-primary-alt] focus:ring-2 focus:ring-[--color-primary-alt]/20 md:w-80"
            />
          </div>

          <DataTable columns={columns} data={data} />
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-3 text-[--color-primary-alt]">
            <AlertTriangle size={22} />
            <h3 className="text-lg font-semibold">Tendances</h3>
          </div>
          <div className="mt-5 space-y-4 text-sm text-[--color-text-secondary]">
            <p>3 alertes actives, dont 1 dégradation réseau 4G et 1 caméra offline.</p>
            <p>Statut de disponibilité : <span className="font-semibold text-[--color-text]">79%</span></p>
            <p>Priorité maximale sur les caméras IP et 4G.</p>
          </div>
        </div>
      </div>

      <DrawerForm open={open} title="Créer une alerte" onClose={() => setOpen(false)}>
        <form className="space-y-5">
          <div>
            <label className="mb-2 block text-sm font-medium text-[--color-text-secondary]">Caméra</label>
            <input className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none" placeholder="cam-001" />
          </div>
          <div>
            <label className="mb-2 block text-sm font-medium text-[--color-text-secondary]">Type d’alerte</label>
            <select className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none">
              <option>OFFLINE</option>
              <option>SIGNAL_FAIBLE</option>
              <option>MAINTENANCE_REQUISE</option>
              <option>INTRUSION</option>
            </select>
          </div>
          <div>
            <label className="mb-2 block text-sm font-medium text-[--color-text-secondary]">Message</label>
            <textarea rows={4} className="w-full resize-none rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none" placeholder="Décrivez le déclencheur ou la zone concernée." />
          </div>
          <button type="button" onClick={() => setOpen(false)} className="w-full rounded-3xl bg-[--color-primary-alt] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[--color-primary]">
            Enregistrer l’alerte
          </button>
        </form>
      </DrawerForm>
    </div>
  );
}
