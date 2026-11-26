'use client';

import React from 'react';
import { ClinicalDomainPage } from '@/components/ui/ClinicalDomainPage';

export default function Page() {
  return (
    <ClinicalDomainPage
      code="PHA"
      title="Pharmacie & Approvisionnement"
      category="Pharmacie"
      description="Dispensation nominative, gestion de la PUI et traçabilité des lots"
    />
  );
}
