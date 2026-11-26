'use client';

import React from 'react';
import { ClinicalDomainPage } from '@/components/ui/ClinicalDomainPage';

export default function Page() {
  return (
    <ClinicalDomainPage
      code="SPE"
      title="Spécialités cliniques"
      category="Services"
      description="Cardiologie, ORL, ophtalmologie, chirurgie orthopédique et avis"
    />
  );
}
