"use client";

import React, { useMemo, useState } from 'react';
import { Building2, Plus } from 'lucide-react';
import { INSTALLATIONS } from '../../../core/mockData';
import PageHeader from '../../../components/ui/PageHeader';
import DataTable, { DataColumn } from '../../../components/ui/DataTable';
import DrawerForm from '../../../components/ui/DrawerForm';

interface InstallationRow {
  id: string;
  nomClient: string;
  adresse: string;
  quartier: string;
  ville: string;
  telephone: string;
  nombreCameras: number;
  dateInstallation: string;
}

export default function InstallationsPage() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');

  const data = useMemo<InstallationRow[]>(() => {
    return INSTALLATIONS.filter((installation) => {
      return (
        installation.nomClient.toLowerCase().includes(query.toLowerCase()) ||
        installation.quartier.toLowerCase().includes(query.toLowerCase()) ||
        installation.adresse.toLowerCase().includes(query.toLowerCase())
      );
    });
  }, [query]);

  const columns: DataColumn<InstallationRow>[] = [
    { key: 'client', label: 'Client', render: (item) => item.nomClient },
    { key: 'adresse', label: 'Adresse', render: (item) => <span className="text-sm text-[--color-text-secondary]">{item.adresse}</span> },
    { key: 'quartier', label: 'Quartier', render: (item) => item.quartier },
    { key: 'cameras', label: 'Caméras', render: (item) => <span className="font-semibold text-[--color-primary]">{item.nombreCameras}</span> },
    { key: 'tele', label: 'Téléphone', render: (item) => <span className="mono text-xs text-slate-500">{item.telephone}</span> },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Installations"
        subtitle="Suivi des sites clients et des caméras déployées"
        actions={
          <button onClick={() => setOpen(true)} className="inline-flex items-center gap-2 rounded-full bg-[--color-primary-alt] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[--color-primary]">
            <Plus size={16} /> Nouvelle installation
          </button>
        }
      />

      <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-lg font-semibold text-[--color-text]">Liste des installations</h2>
            <p className="mt-1 text-sm text-[--color-text-secondary]">Filtrer, explorer et préparer une nouvelle intervention.</p>
          </div>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Rechercher client ou quartier"
            className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-[--color-primary-alt] focus:ring-2 focus:ring-[--color-primary-alt]/20 md:w-80"
          />
        </div>

        <div className="mt-6">
          <DataTable columns={columns} data={data} />
        </div>
      </div>

      <DrawerForm open={open} title="Ajouter installation" onClose={() => setOpen(false)}>
        <form className="space-y-5">
          <div>
            <label className="mb-2 block text-sm font-medium text-[--color-text-secondary]">Nom du client</label>
            <input className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none" placeholder="Mme Traoré" />
          </div>
          <div>
            <label className="mb-2 block text-sm font-medium text-[--color-text-secondary]">Quartier</label>
            <input className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none" placeholder="Cocody" />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <input className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none" placeholder="Ville" />
            <input className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none" placeholder="Téléphone" />
          </div>
          <button type="button" onClick={() => setOpen(false)} className="w-full rounded-3xl bg-[--color-primary-alt] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[--color-primary]">
            Enregistrer l’installation
          </button>
        </form>
      </DrawerForm>
    </div>
  );
}
