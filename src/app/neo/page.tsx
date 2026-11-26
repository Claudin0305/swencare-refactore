'use client';

import React from 'react';
import { ClinicalDomainPage } from '@/components/ui/ClinicalDomainPage';

export default function Page() {
  return (
    <ClinicalDomainPage
      code="NEO"
      title="Néonatologie"
      category="Services"
      description="Surveillance intensive néonatale, incubateurs et soins kangourou"
    />
  );
}
