'use client';

import React from 'react';
import { ClinicalDomainPage } from '@/components/ui/ClinicalDomainPage';

export default function Page() {
  return (
    <ClinicalDomainPage
      code="MAT"
      title="Maternité"
      category="Services"
      description="Suites de couches, consultations prénatales et suivi périnatal"
    />
  );
}
