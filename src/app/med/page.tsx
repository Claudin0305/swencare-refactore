'use client';

import React from 'react';
import { ClinicalDomainPage } from '@/components/ui/ClinicalDomainPage';

export default function Page() {
  return (
    <ClinicalDomainPage
      code="MED"
      title="Médecine interne"
      category="Services"
      description="Gestion des unités d'hospitalisation de médecine générale et spécialités"
    />
  );
}
