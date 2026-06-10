"use client";

import React from 'react';
import type { CameraStatus } from '../../types';

interface Props {
  status: CameraStatus;
}

export default function CameraStatusBadge({ status }: Props) {
  const getColor = () => {
    switch (status) {
      case 'ONLINE': return 'var(--color-online)';
      case 'OFFLINE': return 'var(--color-offline)';
      case 'MAINTENANCE': return '#64748B';
      default: return '#94A3B8';
    }
  };

  return (
    <div className="flex items-center gap-2">
      <span style={{ background: getColor() }} className={`w-2 h-2 rounded-full inline-block ${status === 'ONLINE' ? 'animate-pulse' : ''}`} />
      <span className="text-xs text-gray-600">{status}</span>
    </div>
  );
}
