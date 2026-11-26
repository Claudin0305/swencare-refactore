'use client';

import React from 'react';
import { ClinicalDomainPage } from '@/components/ui/ClinicalDomainPage';

export default function Page() {
  return (
    <ClinicalDomainPage
      code="URG"
      title="Urgences & Soins critiques"
      category="Services"
      description="Triage IOA, réanimation d'urgence, déchocage et lits UHCD"
    />
  );
}
