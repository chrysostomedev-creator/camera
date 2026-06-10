"use client";

import React from 'react';
import type { CameraType } from '../../types';
import { CAMERA_TYPE_LABELS, CAMERA_TYPE_COLORS } from '../../core/constants';

interface Props {
  type: CameraType;
}

export default function CameraTypeTag({ type }: Props) {
  const color = CAMERA_TYPE_COLORS[type] || '#64748B';
  return (
    <span className="text-xs font-medium px-2 py-1 rounded-full" style={{ background: `${color}20`, color }}>
      {CAMERA_TYPE_LABELS[type]}
    </span>
  );
}
