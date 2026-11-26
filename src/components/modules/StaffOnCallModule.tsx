'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useApp } from '@/context/AppContext';
import { HarmonizedTabs } from '@/components/ui/HarmonizedTabs';
import { DataTable, DataTableEntityCell, DataTableBadge, ColumnDef } from '@/components/ui/DataTable';
import { getNavigationForRole } from '@/data/navigationMatrix';
import {
  Calendar,
  Phone,
  ShieldCheck,
  CheckCircle2,
  Clock,
  UserCheck,
  Check
} from 'lucide-react';
import clsx from 'clsx';
import { EmployeeDirectoryTable } from './EmployeeDirectoryTable';

interface StaffOnCall {
  id: string;
  nom: string;
  role: string;
  specialite: string;
  service: string;
  creneau: string;
  telephoneInterne: string;
  statut: 'en_poste' | 'astreinte_joignable' | 'releve_prevue';
}

const initialStaff: StaffOnCall[] = [
  {
    id: '1',
    nom: 'Dr. Valérie Beaubrun',
    role: 'Praticien Hospitalier Senior',
    specialite: 'Chirurgie viscérale & générale',
    service: 'Bloc & Chirurgie',
    creneau: 'Garde 24h (08h - 08h J+1)',
    telephoneInterne: '#911 - DECT 402',
    statut: 'en_poste'
  },
  {
    id: '2',
    nom: 'Dr. Marc-Antoine Joseph',
    role: 'Médecin Urgentiste',
    specialite: 'Médecine d\'urgence & Réanimation',
    service: 'Urgences médico-chirurgicales',
    creneau: 'Garde active 12h (14h - 02h)',
    telephoneInterne: '#911 - DECT 405',
    statut: 'en_poste'
  },
  {
    id: '3',
    nom: 'Inf. Nadège Duperval',
    role: 'Infirmière DE / Cheffe d\'équipe',
    specialite: 'Soins critiques',
    service: 'Soins Intensifs & Chirurgie',
    creneau: 'Poste 14h - 22h',
    telephoneInterne: 'DECT 312',
    statut: 'en_poste'
  },
  {
    id: '4',
    nom: 'Dr. Rose-Laure Moïse',
    role: 'Gynécologue-Obstétricienne',
    specialite: 'Maternité & Néonatalogie',
    service: 'Maternité & Salle d\'accouchement',
    creneau: 'Astreinte opérationnelle nuit',
    telephoneInterne: 'DECT 208',
    statut: 'astreinte_joignable'
  }
];

export function StaffOnCallModule() {
  const { user, activeTabId, setActiveTabId } = useApp();
  const navItems = getNavigationForRole(user.role);
  const currentNav = navItems.find((n) => n.id === 'equipe');
  const tabs = currentNav?.tabs || [
    { id: 'garde-active', label: 'Garde active' },
    { id: 'annuaire', label: 'Annuaire Personnel' },
    { id: 'planning-semaine', label: 'Planning de la semaine' },
    { id: 'astreintes', label: 'Astreintes opérationnelles' }
  ];

  const [staffList, setStaffList] = useState<StaffOnCall[]>(initialStaff);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const columns: ColumnDef<StaffOnCall>[] = [
    {
      key: 'praticien',
      header: 'Praticien / Soignant',
      render: (s) => (
        <DataTableEntityCell
          avatarText={s.nom.replace(/^(Dr\.|Inf\.)\s*/, '').charAt(0)}
          title={s.nom}
          subtitle={s.telephoneInterne}
        />
      )
    },
    {
      key: 'role',
      header: 'Rôle & Spécialité',
      render: (s) => (
        <div>
          <p className="text-xs font-semibold text-slate-900">{s.role}</p>
          <p className="text-[11px] text-slate-500 font-normal">{s.specialite}</p>
        </div>
      )
    },
    {
      key: 'service',
      header: 'Service d\'affectation',
      render: (s) => (
        <span className="text-xs text-slate-700 font-medium">
          {s.service}
        </span>
      )
    },
    {
      key: 'creneau',
      header: 'Créneau horaire',
      render: (s) => (
        <span className="font-mono text-xs text-slate-600 font-medium">
          {s.creneau}
        </span>
      )
    },
    {
      key: 'statut',
      header: 'Statut',
      render: (s) => (
        <DataTableBadge variant={s.statut === 'en_poste' ? 'success' : 'info'}>
          {s.statut === 'en_poste' ? 'En poste actif' : 'Astreinte joignable'}
        </DataTableBadge>
      )
    },
    {
      key: 'action',
      header: 'Appel',
      align: 'center',
      width: 'w-28',
      render: (s) => (
        <button
          type="button"
          onClick={() => showToast(`Appel DECT interne composé vers ${s.telephoneInterne} (${s.nom})`)}
          className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-slate-900 hover:bg-slate-800 text-white text-xs font-medium rounded-md shadow-2xs transition-colors cursor-pointer"
        >
          <Phone className="w-3 h-3" />
          <span>Joindre</span>
        </button>
      )
    }
  ];

  return (
    <div className="space-y-6">
      {/* En-tête Gardes & Équipe */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-4 sm:p-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#0F52BA] text-white flex items-center justify-center font-bold">
              <Calendar className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-lg md:text-xl font-bold text-slate-900 tracking-tight">
                Tableau des Gardes & Continuité des Soins
              </h1>
              <p className="text-xs text-slate-500 font-normal mt-0.5">
                Permanence médicale H24, urgences et astreintes opérationnelles
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs font-medium text-slate-700">
            <ShieldCheck className="w-4 h-4 text-[#0F52BA]" />
            <span>Ligne d'urgence interne : <strong className="font-semibold text-slate-900">#911</strong></span>
          </div>
        </div>
      </div>

      {/* Onglets harmonisés */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-2">
        <HarmonizedTabs tabs={tabs} activeTabId={activeTabId} onTabChange={setActiveTabId} />

        <div className="p-4 sm:p-5">
          {activeTabId === 'annuaire' ? (
            <EmployeeDirectoryTable
              onAction={(u, action) => {
                if (action === 'edit') showToast(`Édition du compte de ${u.name}`);
                else if (action === 'resetPassword') showToast(`Lien de réinitialisation envoyé à ${u.email}`);
                else if (action === 'email') showToast(`Notification envoyée à ${u.email}`);
              }}
            />
          ) : (
            <div className="space-y-4">
              {/* Tableau Garde avec DataTable */}
              <DataTable<StaffOnCall>
                columns={columns}
                data={staffList}
                keyField="id"
                pageSize={8}
                emptyMessage="Aucun membre d'équipe enregistré."
              />
            </div>
          )}
        </div>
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
