'use client';

import React from 'react';
import { ClinicalDomainPage } from '@/components/ui/ClinicalDomainPage';

export default function Page() {
  return (
    <ClinicalDomainPage
      code="LAB"
      title="Laboratoire"
      category="Laboratoire"
      description="Analyses de biologie médicale, hématologie, biochimie et validation"
    />
  );
}
