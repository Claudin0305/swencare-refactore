'use client';

import React from 'react';
import { ClinicalDomainPage } from '@/components/ui/ClinicalDomainPage';

export default function Page() {
  return (
    <ClinicalDomainPage
      code="MOR"
      title="Décès et chambre mortuaire"
      category="Services"
      description="Constats médico-légaux, traçabilité d'état civil et chambre mortuaire"
    />
  );
}
