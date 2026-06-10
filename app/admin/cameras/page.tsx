"use client";

import React, { useMemo, useState } from 'react';
import { CAMERAS } from '../../../core/mockData';
import CameraCard from '../../../components/cameras/CameraCard';
import PageHeader from '../../../components/ui/PageHeader';
import { CAMERA_TYPES } from '../../../core/constants';
import { Filter, Search } from 'lucide-react';

export default function CamerasPage() {
  const [query, setQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState<'ALL' | string>('ALL');
  const [statusFilter, setStatusFilter] = useState<'ALL' | string>('ALL');

  const filtered = useMemo(() => {
    return CAMERAS.filter((camera) => {
      const matchesQuery = [camera.nom, camera.adresseIP, camera.localisation]
        .filter(Boolean)
        .join(' ')
        .toLowerCase()
        .includes(query.toLowerCase());

      const matchesType = typeFilter === 'ALL' || camera.type === typeFilter;
      const matchesStatus = statusFilter === 'ALL' || camera.status === statusFilter;

      return matchesQuery && matchesType && matchesStatus;
    });
  }, [query, typeFilter, statusFilter]);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Gestion des Caméras"
        subtitle="Filtrez les caméras par type, statut et localisation"
      />

      <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-1 items-center gap-3 rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-[--color-text-secondary]">
            <Search size={16} />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Rechercher caméra, IP, localisation"
              className="w-full bg-transparent text-sm outline-none"
            />
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <select value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)} className="rounded-3xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none">
              <option value="ALL">Type : Tous</option>
              {CAMERA_TYPES.map((type) => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
            <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="rounded-3xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none">
              <option value="ALL">Statut : Tous</option>
              <option value="ONLINE">ONLINE</option>
              <option value="OFFLINE">OFFLINE</option>
              <option value="MAINTENANCE">MAINTENANCE</option>
            </select>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-3xl border border-slate-200 bg-slate-50 p-4 text-sm text-[--color-text-secondary]">
          <div className="flex items-center gap-2">
            <Filter size={16} />
            <span>{filtered.length} caméras correspondantes</span>
          </div>
          <div className="flex flex-wrap gap-2 text-xs uppercase tracking-[0.2em] text-[--color-text-secondary]">
            <span className="rounded-full bg-slate-100 px-3 py-1">Type : {typeFilter}</span>
            <span className="rounded-full bg-slate-100 px-3 py-1">Statut : {statusFilter}</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {filtered.map((camera) => (
          <CameraCard key={camera.id} camera={camera} href={`/admin/cameras/${camera.id}`} />
        ))}
      </div>
    </div>
  );
}
