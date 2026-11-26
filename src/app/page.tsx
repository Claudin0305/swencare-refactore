'use client';

import React, { useState, useEffect } from 'react';
import { useApp } from '@/context/AppContext';
import { AdmissionsModule } from '@/components/modules/AdmissionsModule';
import { BedManagementModule } from '@/components/modules/BedManagementModule';
import { PatientRecordModule } from '@/components/modules/PatientRecordModule';
import { CashierModule } from '@/components/modules/CashierModule';
import { PatientsModule } from '@/components/modules/PatientsModule';
import { AppointmentsModule } from '@/components/modules/AppointmentsModule';
import { NursingRoundModule } from '@/components/modules/NursingRoundModule';
import { BillingModule } from '@/components/modules/BillingModule';
import { StaffOnCallModule } from '@/components/modules/StaffOnCallModule';
import { SettingsModule } from '@/components/modules/SettingsModule';
import { ModuleSkeleton } from '@/components/ui/Skeleton';

export default function Home() {
  const { activeModuleId } = useApp();
  const [isLoading, setIsLoading] = useState(false);

  // Transition fluide avec Skeleton lors d'un changement de module
  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 180);
    return () => clearTimeout(timer);
  }, [activeModuleId]);

  if (isLoading) {
    return <ModuleSkeleton />;
  }

  switch (activeModuleId) {
    case 'admissions':
      return <AdmissionsModule />;
    case 'registre-mpi':
      return <PatientsModule />;
    case 'agendas':
      return <AppointmentsModule />;
    case 'lits':
    case 'med':
    case 'mat':
    case 'neo':
    case 'ped':
    case 'sop':
    case 'mor':
      return <BedManagementModule />;
    case 'dossier-patient':
    case 'spe':
      return <PatientRecordModule />;
    case 'cpoe':
    case 'tournee-soins':
    case 'pha':
      return <NursingRoundModule />;
    case 'caisse':
      return <CashierModule />;
    case 'facturation':
      return <BillingModule />;
    case 'equipe':
    case 'qse':
    case 'logistique':
      return <StaffOnCallModule />;
    case 'parametrage':
    case 'interoperabilite':
    case 'ia':
      return <SettingsModule />;
    case 'urg':
    case 'bloc-operatoire':
    case 'lab':
    case 'img':
      return <PatientRecordModule />;
    default:
      return <AdmissionsModule />;
  }
}
