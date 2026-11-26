'use client';

import React from 'react';
import { ClinicalDomainPage } from '@/components/ui/ClinicalDomainPage';

export default function Page() {
  return (
    <ClinicalDomainPage
      code="SOP"
      title="Salle d’opération"
      category="Services"
      description="Pilotage des salles de chirurgie, protocoles d'asepsie et SSPI"
    />
  );
}
