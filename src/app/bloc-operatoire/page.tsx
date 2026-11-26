'use client';

import React from 'react';
import { ClinicalDomainPage } from '@/components/ui/ClinicalDomainPage';

export default function Page() {
  return (
    <ClinicalDomainPage
      code="BLOC"
      title="Bloc opératoire & Anesthésie"
      category="Programme"
      description="Planification opératoire, check-list HAS et fiches anesthésiques"
    />
  );
}
