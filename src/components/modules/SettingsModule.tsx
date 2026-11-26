'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useApp } from '@/context/AppContext';
import { HarmonizedTabs } from '@/components/ui/HarmonizedTabs';
import { DataTable, DataTableEntityCell, DataTableBadge, ColumnDef } from '@/components/ui/DataTable';
import { getNavigationForRole } from '@/data/navigationMatrix';
import {
  Settings,
  Building2,
  Users,
  ShieldAlert,
  Save,
  Check,
  Sliders
} from 'lucide-react';
import clsx from 'clsx';
import { EmployeeDirectoryTable } from './EmployeeDirectoryTable';

interface ServiceStructure {
  id: string;
  code: string;
  nom: string;
  capaciteLits: number;
  responsable: string;
  statut: 'actif' | 'maintenance';
}

const initialServices: ServiceStructure[] = [
  { id: '1', code: 'UF-CHI', nom: 'Chirurgie Générale & Viscérale', capaciteLits: 24, responsable: 'Dr. V. Beaubrun', statut: 'actif' },
  { id: '2', code: 'UF-MED', nom: 'Médecine Interne & Cardiologie', capaciteLits: 30, responsable: 'Dr. M. Joseph', statut: 'actif' },
  { id: '3', code: 'UF-MAT', nom: 'Maternité & Obstétrique', capaciteLits: 16, responsable: 'Dr. R. Moïse', statut: 'actif' },
  { id: '4', code: 'UF-SIN', nom: 'Soins Intensifs / Réanimation', capaciteLits: 8, responsable: 'Dr. P. Théodore', statut: 'actif' },
  { id: '5', code: 'UF-URG', nom: 'Urgences Médico-Chirurgicales', capaciteLits: 12, responsable: 'Dr. C. Métellus', statut: 'actif' }
];

export function SettingsModule() {
  const { user, activeTabId, setActiveTabId } = useApp();
  const navItems = getNavigationForRole(user.role);
  const currentNav = navItems.find((n) => n.id === 'parametrage');
  const tabs = currentNav?.tabs || [
    { id: 'unites-fonctionnelles', label: 'Unités Fonctionnelles (UF)' },
    { id: 'livret-therapeutique', label: 'Livret Thérapeutique' },
    { id: 'habilitations-rbac', label: 'Habilitations & Rôles' }
  ];

  const [services] = useState<ServiceStructure[]>(initialServices);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const columns: ColumnDef<ServiceStructure>[] = [
    {
      key: 'code',
      header: 'Code UF',
      width: 'w-32',
      render: (s) => (
        <span className="font-mono text-xs font-medium text-slate-700 bg-slate-100 border border-slate-200/60 px-2 py-0.5 rounded-md">
          {s.code}
        </span>
      )
    },
    {
      key: 'nom',
      header: 'Nom du Service',
      render: (s) => (
        <span className="text-xs font-semibold text-slate-900">
          {s.nom}
        </span>
      )
    },
    {
      key: 'capacite',
      header: 'Capacité Lits',
      render: (s) => (
        <span className="font-mono text-xs font-medium text-slate-700">
          {s.capaciteLits} lits
        </span>
      )
    },
    {
      key: 'responsable',
      header: 'Médecin Chef de Service',
      render: (s) => (
        <span className="text-xs text-slate-700 font-medium">
          {s.responsable}
        </span>
      )
    },
    {
      key: 'statut',
      header: 'Statut',
      render: () => (
        <DataTableBadge variant="success">
          Actif & Opérationnel
        </DataTableBadge>
      )
    },
    {
      key: 'action',
      header: 'Action',
      align: 'center',
      width: 'w-28',
      render: (s) => (
        <button
          type="button"
          onClick={() => showToast(`Paramètres de l'UF ${s.code} enregistrés`)}
          className="px-2.5 py-1 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-medium rounded-md border border-slate-200 transition-colors cursor-pointer"
        >
          Configurer
        </button>
      )
    }
  ];

  return (
    <div className="space-y-6">
      {/* En-tête Paramétrage */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-4 sm:p-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#0F52BA] text-white flex items-center justify-center font-bold">
              <Settings className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-lg md:text-xl font-bold text-slate-900 tracking-tight">
                Paramétrage & Configuration Établissement
              </h1>
              <p className="text-xs text-slate-500 font-normal mt-0.5">
                Cartographie des UF, référentiel médicamenteux et politique de sécurité multi-tenant
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Onglets harmonisés */}
      <div className="space-y-4">
        <HarmonizedTabs tabs={tabs} activeTabId={activeTabId} onTabChange={setActiveTabId} />

        {activeTabId === 'rbac' ? (
          <EmployeeDirectoryTable
            onAction={(u, action) => {
              if (action === 'edit') showToast(`Édition du compte de ${u.name}`);
              else if (action === 'resetPassword') showToast(`Lien de réinitialisation envoyé à ${u.email}`);
              else if (action === 'email') showToast(`Notification envoyée à ${u.email}`);
            }}
          />
        ) : (
          <DataTable<ServiceStructure>
            columns={columns}
            data={services}
            keyField="id"
            pageSize={8}
            emptyMessage="Aucun service configuré."
          />
        )}
      </div>

      {/* Toast de notification moderne */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-6 right-6 z-50 bg-slate-900 text-white px-5 py-3 rounded-2xl shadow-2xl flex items-center gap-3 border border-slate-700 text-xs font-semibold"
          >
            <div className="w-6 h-6 rounded-full bg-[#0F52BA] flex items-center justify-center text-white shrink-0">
              <Check className="w-3.5 h-3.5" />
            </div>
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
