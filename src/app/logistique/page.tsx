'use client';

import React from 'react';
import { ClinicalDomainPage } from '@/components/ui/ClinicalDomainPage';

export default function Page() {
  return (
    <ClinicalDomainPage
      code="LOG"
      title="Logistique"
      category="Administration"
      description="Gestion des approvisionnements hôteliers, stocks et parc biomédical"
    />
  );
}
