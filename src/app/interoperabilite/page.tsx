'use client';

import React from 'react';
import { ClinicalDomainPage } from '@/components/ui/ClinicalDomainPage';

export default function Page() {
  return (
    <ClinicalDomainPage
      code="INT"
      title="Interopérabilité & Télésanté"
      category="Avancé"
      description="Passerelle d'échanges HL7 / FHIR, serveurs de terminologie et téléconsultation"
    />
  );
}
