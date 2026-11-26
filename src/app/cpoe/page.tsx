'use client';

import React from 'react';
import { ClinicalDomainPage } from '@/components/ui/ClinicalDomainPage';

export default function Page() {
  return (
    <ClinicalDomainPage
      code="CPOE"
      title="Prescription & Circuit du médicament"
      category="Services"
      description="Prescription informatisée CPOE, livret thérapeutique et sécurisation 5B"
    />
  );
}
