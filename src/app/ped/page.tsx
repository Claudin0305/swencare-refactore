'use client';

import React from 'react';
import { ClinicalDomainPage } from '@/components/ui/ClinicalDomainPage';

export default function Page() {
  return (
    <ClinicalDomainPage
      code="PED"
      title="Pédiatrie"
      category="Services"
      description="Hospitalisation pédiatrique, urgences et surveillance de l'enfant"
    />
  );
}
