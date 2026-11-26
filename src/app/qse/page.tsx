'use client';

import React from 'react';
import { ClinicalDomainPage } from '@/components/ui/ClinicalDomainPage';

export default function Page() {
  return (
    <ClinicalDomainPage
      code="QSE"
      title="Qualité, Sécurité, Environnement"
      category="Administration"
      description="Signalements des événements indésirables, vigilances et hygiène"
    />
  );
}
