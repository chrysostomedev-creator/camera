"use client";

import React from 'react';
import Link from 'next/link';
import { Camera as CameraIcon, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';
import type { Camera } from '../../types';
import CameraStatusBadge from './CameraStatusBadge';
import CameraTypeTag from './CameraTypeTag';

interface Props {
  camera: Camera;
  href?: string;
}

export default function CameraCard({ camera, href }: Props) {
  const content = (
    <motion.article whileHover={{ scale: 1.01 }} className="group bg-white p-4 rounded-3xl shadow-sm transition hover:shadow-md">
      <div className="flex items-start gap-3">
        <div className="w-20 h-14 rounded-2xl bg-slate-100 flex items-center justify-center">
          <CameraIcon size={28} className="text-slate-400" />
        </div>

        <div className="flex-1">
          <div className="flex items-center justify-between gap-3">
            <h4 className="font-semibold text-sm text-[--color-text]">{camera.nom}</h4>
            <CameraStatusBadge status={camera.status} />
          </div>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <CameraTypeTag type={camera.type} />
            <div className="flex items-center text-sm text-[--color-text-secondary] gap-1">
              <MapPin size={14} />
              <span>{camera.localisation}</span>
            </div>
          </div>

          <div className="mt-4 flex flex-col gap-2 text-xs text-[--color-text-secondary]">
            <div className="mono">{camera.adresseIP || '—'}</div>
            <div>Dernière connexion : {new Date(camera.derniereConnexion).toLocaleString()}</div>
          </div>
        </div>
      </div>
    </motion.article>
  );

  if (!href) {
    return content;
  }

  return (
    <Link href={href} aria-label={`Voir détails de ${camera.nom}`}>{content}</Link>
  );
}
