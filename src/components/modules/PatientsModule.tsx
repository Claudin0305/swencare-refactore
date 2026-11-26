'use client';

import React, { useState, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { useApp } from '@/context/AppContext';
import { HarmonizedTabs } from '@/components/ui/HarmonizedTabs';
import { DataTable, DataTableEntityCell, DataTableBadge, ColumnDef } from '@/components/ui/DataTable';
import { getNavigationForRole } from '@/data/navigationMatrix';
import { Users, Search, UserPlus, ShieldCheck, AlertCircle, Eye, Edit2, Baby, X, Check } from 'lucide-react';
import { NewPatientWizardModal, NewPatientData } from '@/components/ui/NewPatientWizardModal';
import clsx from 'clsx';

interface PatientItem {
  ipp: string;
  nomComplet: string;
  dateNaissance: string;
  age: number;
  sexe: 'M' | 'F';
  statutIdentite: 'qualifiee' | 'validee' | 'provisoire';
  telephone: string;
  commune: string;
  dernierSejour?: string;
}

const mockPatients: PatientItem[] = [
  { ipp: 'P-001294', nomComplet: 'CÉLESTIN, Marie-Rose', dateNaissance: '14/05/1988', age: 38, sexe: 'F', statutIdentite: 'qualifiee', telephone: '+509 3712-4491', commune: 'Port-au-Prince', dernierSejour: 'NDA-2026-0814 (Chirurgie)' },
  { ipp: 'P-000843', nomComplet: 'PIERRE, Jean-Baptiste', dateNaissance: '22/09/1974', age: 52, sexe: 'M', statutIdentite: 'qualifiee', telephone: '+509 4410-8822', commune: 'Delmas', dernierSejour: 'NDA-2026-0815 (Médecine)' },
  { ipp: 'P-002109', nomComplet: 'DORVAL, Esther', dateNaissance: '03/11/2000', age: 26, sexe: 'F', statutIdentite: 'validee', telephone: '+509 3804-9120', commune: 'Pétion-Ville', dernierSejour: 'NDA-2026-0816 (Maternité)' },
  { ipp: 'P-003421', nomComplet: 'AUGUSTE, Kervens', dateNaissance: '18/02/2012', age: 14, sexe: 'M', statutIdentite: 'validee', telephone: '+509 4218-0931', commune: 'Carrefour', dernierSejour: 'NDA-2026-0817 (Urgences)' },
  { ipp: 'P-009941', nomComplet: 'JEAN, Michel-Ange', dateNaissance: '11/07/1963', age: 63, sexe: 'M', statutIdentite: 'qualifiee', telephone: '+509 3655-1234', commune: 'Tabarre', dernierSejour: 'NDA-2026-0818 (Soins Intensifs)' },
  { ipp: 'P-005128', nomComplet: 'THEODORE, Paul', dateNaissance: '05/04/1982', age: 44, sexe: 'M', statutIdentite: 'provisoire', telephone: '+509 3102-7744', commune: 'Cité Soleil', dernierSejour: 'Urgences en attente lit' }
];

export function PatientsModule() {
  const router = useRouter();
  const { user, activeTabId, setActiveTabId, setActiveModuleId } = useApp();
  const navItems = getNavigationForRole(user.role);
  const currentNav = navItems.find((n) => n.id === 'registre-mpi');
  const tabs = currentNav?.tabs || [];

  const [patients, setPatients] = useState<PatientItem[]>(mockPatients);
  const [search, setSearch] = useState('');
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    nomComplet: '',
    dateNaissance: '15/06/1990',
    age: 36,
    sexe: 'F' as 'M' | 'F',
    telephone: '+509 ',
    commune: 'Port-au-Prince',
    statutIdentite: 'validee' as 'qualifiee' | 'validee' | 'provisoire'
  });

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const handleWizardSubmit = (newPatientData: NewPatientData) => {
    const formattedNom = `${newPatientData.nom.toUpperCase()}, ${newPatientData.prenom}`;
    
    // Calcul précis de l'âge à partir de la date de naissance
    let calculatedAge = 30;
    if (newPatientData.dateNaissance) {
      const birth = new Date(newPatientData.dateNaissance);
      const today = new Date();
      if (!isNaN(birth.getTime())) {
        calculatedAge = today.getFullYear() - birth.getFullYear();
        const m = today.getMonth() - birth.getMonth();
        if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) {
          calculatedAge--;
        }
      }
    }

    const newPatient: PatientItem = {
      ipp: `P-00${Math.floor(1000 + Math.random() * 9000)}`,
      nomComplet: formattedNom,
      dateNaissance: newPatientData.dateNaissance || '1995-05-03',
      age: calculatedAge,
      sexe: newPatientData.sexe === 'Féminin' ? 'F' : 'M',
      statutIdentite: 'validee',
      telephone: newPatientData.telephone || '+509 3000-0000',
      commune: newPatientData.adresse || 'Port-au-Prince',
      dernierSejour: `Attente ${newPatientData.serviceDemande || 'Consultation'}`
    };

    setPatients([newPatient, ...patients]);
    showToast(`Nouveau patient enregistré dans le MPI : ${newPatient.nomComplet} (${newPatient.ipp})`);
  };

  const filteredPatients = useMemo(() => {
    return patients.filter((p) =>
      p.nomComplet.toLowerCase().includes(search.toLowerCase()) ||
      p.ipp.toLowerCase().includes(search.toLowerCase()) ||
      p.telephone.includes(search) ||
      p.commune.toLowerCase().includes(search.toLowerCase())
    );
  }, [patients, search]);

  const columns: ColumnDef<PatientItem>[] = [
    {
      key: 'ipp',
      header: 'Dossier',
      width: 'w-28',
      render: (p) => (
        <span className="font-mono text-xs font-medium text-gray-500">
          {p.ipp}
        </span>
      )
    },
    {
      key: 'nomComplet',
      header: 'Patient',
      render: (p) => (
        <span className="text-xs sm:text-sm font-bold text-gray-900">
          {p.nomComplet}
        </span>
      )
    },
    {
      key: 'dateNaissance',
      header: 'Naissance',
      render: (p) => (
        <span className="font-mono text-xs text-gray-600">
          {p.dateNaissance}
        </span>
      )
    },
    {
      key: 'sexe',
      header: 'Sexe',
      render: (p) => (
        <span className="text-xs text-gray-700">
          {p.sexe === 'F' ? 'Féminin' : 'Masculin'}
        </span>
      )
    },
    {
      key: 'telephone',
      header: 'Téléphone',
      render: (p) => (
        <span className="font-mono text-xs text-gray-600">
          {p.telephone}
        </span>
      )
    },
    {
      key: 'action',
      header: '',
      align: 'right',
      render: (p) => (
        <button
          type="button"
          onClick={() => {
            setActiveModuleId('dossier-patient');
            setActiveTabId('synthese');
            router.push('/dossier-patient');
          }}
          className="px-3.5 py-1.5 text-xs font-semibold text-gray-700 bg-white hover:bg-gray-50 hover:text-clinical-primary border border-gray-200 rounded-xl transition-all cursor-pointer shadow-2xs whitespace-nowrap"
        >
          Ouvrir le dossier
        </button>
      )
    }
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-start sm:items-center justify-between gap-3 sm:gap-4">
        <div className="min-w-0">
          <h1 className="text-lg sm:text-xl md:text-2xl font-bold text-slate-900 tracking-tight">
            Registre Patients & MPI (ADM-01)
          </h1>
          <p className="text-xs text-slate-500 font-normal mt-0.5 line-clamp-1 sm:line-clamp-none">
            {user.siteName} · Master Patient Index · Attribution unique de l'IPP et identitovigilance
          </p>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="inline-flex items-center gap-1.5 px-3 sm:px-4 py-2 sm:py-2.5 bg-clinical-primary hover:bg-clinical-primary-hover text-white text-xs font-semibold rounded-xl shadow-2xs transition-colors cursor-pointer shrink-0 whitespace-nowrap self-start sm:self-auto"
        >
          <UserPlus className="w-4 h-4 shrink-0" />
          <span>Ajouter un patient</span>
        </button>
      </div>

      {/* KPI Value-First (Style TailAdmin Logistics) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="flex items-center gap-3.5 bg-white p-4 sm:p-5 rounded-2xl border border-gray-200/90 shadow-2xs overflow-hidden">
          <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-gray-100 flex items-center justify-center shrink-0 text-clinical-primary">
            <Users className="w-5 h-5 sm:w-6 sm:h-6 text-clinical-primary" />
          </div>
          <div className="min-w-0 flex-1">
            <h4 className="text-2xl font-bold text-gray-900 font-mono tracking-tight">
              14 820
            </h4>
            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 mt-0.5">
              <span className="text-xs text-gray-500 truncate">Patients actifs</span>
              <span className="inline-flex items-center px-2 py-0.2 rounded-full text-[10px] font-medium bg-emerald-50 text-emerald-600 shrink-0 whitespace-nowrap">
                IPP Uniques
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3.5 bg-white p-4 sm:p-5 rounded-2xl border border-gray-200/90 shadow-2xs overflow-hidden">
          <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-gray-100 flex items-center justify-center shrink-0 text-clinical-primary">
            <ShieldCheck className="w-5 h-5 sm:w-6 sm:h-6 text-clinical-primary" />
          </div>
          <div className="min-w-0 flex-1">
            <h4 className="text-2xl font-bold text-clinical-primary font-mono tracking-tight">
              89%
            </h4>
            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 mt-0.5">
              <span className="text-xs text-gray-500 truncate">Identités qualifiées</span>
              <span className="inline-flex items-center px-2 py-0.2 rounded-full text-[10px] font-medium bg-blue-50 text-blue-600 shrink-0 whitespace-nowrap">
                CIN vérifiée
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3.5 bg-white p-4 sm:p-5 rounded-2xl border border-gray-200/90 shadow-2xs overflow-hidden">
          <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-gray-100 flex items-center justify-center shrink-0 text-amber-600">
            <AlertCircle className="w-5 h-5 sm:w-6 sm:h-6 text-amber-600" />
          </div>
          <div className="min-w-0 flex-1">
            <h4 className="text-2xl font-bold text-amber-600 font-mono tracking-tight">
              2
            </h4>
            <div className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 mt-0.5">
              <span className="text-xs text-gray-500 truncate">Identitovigilance</span>
              <span className="inline-flex items-center px-2 py-0.2 rounded-full text-[10px] font-medium bg-amber-50 text-amber-700 shrink-0 whitespace-nowrap">
                Doublons
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3.5 bg-white p-4 sm:p-5 rounded-2xl border border-gray-200/90 shadow-2xs overflow-hidden">
          <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-gray-100 flex items-center justify-center shrink-0 text-gray-700">
            <Users className="w-5 h-5 sm:w-6 sm:h-6 text-gray-700" />
          </div>
          <div className="min-w-0 flex-1">
            <h4 className="text-2xl font-bold text-gray-900 font-mono tracking-tight">
              18
            </h4>
            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 mt-0.5">
              <span className="text-xs text-gray-500 truncate">Nouveau-nés</span>
              <span className="inline-flex items-center px-2 py-0.2 rounded-full text-[10px] font-medium bg-gray-100 text-gray-600 shrink-0 whitespace-nowrap">
                Maternité
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Barre de Recherche & Tableau des Patients avec Pagination */}
      <div className="space-y-4">
        <DataTable<PatientItem>
          toolbarActions={
            <div className="relative">
              <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Rechercher un patient..."
                className="pl-9 pr-4 py-2 text-xs bg-surface-card border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-clinical-primary text-gray-900 placeholder:text-gray-400 transition-all w-64 sm:w-80 shadow-2xs"
              />
            </div>
          }
          columns={columns}
          data={filteredPatients}
          keyField="ipp"
          selectable={false}
          pageSize={6}
        />
      </div>
      {/* Modale Wizard d'enregistrement nouveau patient (4 étapes) */}
      <NewPatientWizardModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleWizardSubmit}
      />

      {/* Toast Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-6 right-6 z-50 bg-slate-900 text-white px-5 py-3 rounded-2xl shadow-2xl flex items-center gap-3 border border-slate-700 text-xs font-semibold"
          >
            <div className="w-6 h-6 rounded-full bg-clinical-primary flex items-center justify-center text-white shrink-0">
              <Check className="w-3.5 h-3.5" />
            </div>
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
