'use client';

import React from 'react';
import { ClinicalDomainPage } from '@/components/ui/ClinicalDomainPage';

export default function Page() {
  return (
    <ClinicalDomainPage
      code="IA"
      title="Intelligence Artificielle"
      category="Avancé"
      description="Aide à la décision clinique, analyse prédictive et assistance au codage CIM-10"
    />
  );
}
