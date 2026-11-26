'use client';

import React from 'react';
import { ClinicalDomainPage } from '@/components/ui/ClinicalDomainPage';

export default function Page() {
  return (
    <ClinicalDomainPage
      code="IMG"
      title="Imagerie & Radiologie"
      category="Imagerie"
      description="Radiologie conventionnelle, échographie, scanner et archivage PACS"
    />
  );
}
