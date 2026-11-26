'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useApp } from '@/context/AppContext';
import { HarmonizedTabs } from '@/components/ui/HarmonizedTabs';
import { DataTable, DataTableEntityCell, DataTableBadge, ColumnDef } from '@/components/ui/DataTable';
import { getNavigationForRole } from '@/data/navigationMatrix';
import {
  Stethoscope,
  CheckCircle2,
  Clock,
  AlertTriangle,
  User,
  ShieldCheck,
  Check,
  MoreHorizontal,
  Search,
  Activity
} from 'lucide-react';
import clsx from 'clsx';

interface NursingTask {
  id: string;
  lit: string;
  patientNom: string;
  ipp: string;
  soin: string;
  posologie: string;
  horaire: string;
  statut: 'en_attente' | 'administre' | 'retarde';
  cinqBValide: boolean;
  alerte?: string;
}

const initialTasks: NursingTask[] = [
  {
    id: '1',
    lit: 'CHI-201-L1',
    patientNom: 'CÉLESTIN, Marie-Rose',
    ipp: 'P-001294',
    soin: 'Ceftriaxone 1g Injectable',
    posologie: '1g IV direct lent en 5 min',
    horaire: '18:00',
    statut: 'en_attente',
    cinqBValide: true,
    alerte: 'Allergie Pénicilline (Ceftriaxone OK sous surveillance)'
  },
  {
    id: '2',
    lit: 'CHI-202-L1',
    patientNom: 'PIERRE, Jean-Baptiste',
    ipp: 'P-000843',
    soin: 'Paracétamol Perfalgon 1g',
    posologie: '1g IV perfusion 15 min',
    horaire: '18:00',
    statut: 'administre',
    cinqBValide: true
  },
  {
    id: '3',
    lit: 'MED-101-L1',
    patientNom: 'AUGUSTE, Kervens',
    ipp: 'P-003421',
    soin: 'Sérum Salé 0.9% 500ml + Surveillance Diurèse',
    posologie: 'IV continue 80 ml/h',
    horaire: '18:30',
    statut: 'en_attente',
    cinqBValide: true
  },
  {
    id: '4',
    lit: 'SIN-001-L1',
    patientNom: 'JEAN, Michel-Ange',
    ipp: 'P-009941',
    soin: 'Insuline Rapide (Contrôle Dextro préalable)',
    posologie: '4 UI SC selon protocole',
    horaire: '18:30',
    statut: 'en_attente',
    cinqBValide: true,
    alerte: 'Glycémie capillaire requise avant injection'
  }
];

export function NursingRoundModule() {
  const { user, activeTabId, setActiveTabId } = useApp();
  const navItems = getNavigationForRole(user.role);
  const currentNav = navItems.find((n) => n.id === 'tournee-soins');
  const tabs = currentNav?.tabs || [
    { id: 'tournee-18h', label: 'Tournée 18h00', badge: '3' },
    { id: 'transmissions', label: 'Transmissions ciblées' },
    { id: 'constantes', label: 'Saisie des Constantes' }
  ];

  const [tasks, setTasks] = useState<NursingTask[]>(initialTasks);
  const [activeMenuId, setActiveMenuId] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('tous');

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const handleValidateMAR = (id: string, nom: string) => {
    setTasks(tasks.map((t) => (t.id === id ? { ...t, statut: 'administre' } : t)));
    showToast(`Administration validée dans le MAR pour ${nom} (Règle 5B contrôlée).`);
  };

  const filteredTasks = tasks.filter((t) => {
    const matchSearch =
      t.patientNom.toLowerCase().includes(search.toLowerCase()) ||
      t.lit.toLowerCase().includes(search.toLowerCase()) ||
      t.soin.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === 'tous' || t.statut === statusFilter;
    return matchSearch && matchStatus;
  });

  const columns: ColumnDef<NursingTask>[] = [
    {
      key: 'lit',
      header: 'Lit',
      width: 'w-32',
      render: (t) => (
        <span className="font-mono text-xs font-semibold text-gray-800 bg-gray-100 border border-gray-200/80 px-2 py-0.5 rounded-md whitespace-nowrap">
          {t.lit}
        </span>
      )
    },
    {
      key: 'patient',
      header: 'Patient & IPP',
      render: (t) => (
        <div>
          <DataTableEntityCell
            avatarText={t.patientNom.charAt(0)}
            title={t.patientNom}
            subtitle={t.ipp}
          />
          {t.alerte && (
            <span className="inline-flex items-center gap-1 mt-1 px-2 py-0.5 rounded-full text-[10px] font-medium bg-rose-50 text-rose-700 border border-rose-200/80">
              <AlertTriangle className="w-2.5 h-2.5 text-rose-500 shrink-0" />
              <span>{t.alerte}</span>
            </span>
          )}
        </div>
      )
    },
    {
      key: 'soin',
      header: 'Prescription / Soin',
      render: (t) => (
        <span className="text-xs font-semibold text-gray-900">{t.soin}</span>
      )
    },
    {
      key: 'posologie',
      header: 'Posologie & Voie',
      render: (t) => (
        <span className="text-xs text-gray-700 font-normal">{t.posologie}</span>
      )
    },
    {
      key: 'horaire',
      header: 'Horaire',
      render: (t) => (
        <span className="font-mono text-xs font-medium text-gray-700">{t.horaire}</span>
      )
    },
    {
      key: 'statut',
      header: 'Statut MAR',
      render: (t) => (
        <DataTableBadge variant={t.statut === 'administre' ? 'success' : 'warning'}>
          {t.statut === 'administre' ? 'Administré' : 'À administrer'}
        </DataTableBadge>
      )
    },
    {
      key: 'action',
      header: 'Action',
      align: 'center',
      width: 'w-32',
      render: (t) =>
        t.statut === 'administre' ? (
          <span className="text-xs text-emerald-600 font-medium flex items-center justify-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>Signé MAR</span>
          </span>
        ) : (
          <button
            type="button"
            onClick={() => handleValidateMAR(t.id, t.patientNom)}
            className="px-3 py-1.5 text-xs font-semibold text-white bg-clinical-primary hover:bg-clinical-primary-hover rounded-xl shadow-2xs transition-colors cursor-pointer whitespace-nowrap"
          >
            Valider (5B)
          </button>
        )
    }
  ];

  return (
    <div className="space-y-6">
      {/* 1. EN-TÊTE DE LA PAGE */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-xl md:text-2xl font-bold text-slate-900 tracking-tight">
            Plan de Soins & Tournée Infirmière (MAR)
          </h1>
          <p className="text-xs text-slate-600 font-medium mt-1">
            Chirurgie générale & Médecine · Poste de garde 14h - 22h · Sécurisation 5B en boucle fermée
          </p>
        </div>

        <div className="flex items-center gap-2 px-3.5 py-2 bg-blue-50 border border-blue-200/80 rounded-xl text-xs font-semibold text-clinical-primary">
          <ShieldCheck className="w-4 h-4 text-clinical-primary" />
          <span>Règle des 5B Active (Sécurisation administration)</span>
        </div>
      </div>

      {/* 2. CARTES SYNTHÉTIQUES KPI (Style TailAdmin Logistics "Value-First") */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-4 sm:p-5 rounded-2xl border border-gray-200/90 shadow-2xs flex items-center justify-between gap-3 overflow-hidden">
          <div className="min-w-0 flex-1">
            <h4 className="text-2xl font-bold text-gray-900 font-mono tracking-tight block">
              12
            </h4>
            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 mt-1">
              <span className="text-xs text-gray-500 font-medium truncate">Soins programmés</span>
              <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold bg-gray-100 text-gray-700 shrink-0 whitespace-nowrap">
                Tournée 18h
              </span>
            </div>
          </div>
          <div className="w-11 h-11 rounded-2xl bg-gray-50 border border-gray-100 flex items-center justify-center shrink-0">
            <Stethoscope className="w-5 h-5 text-clinical-primary" />
          </div>
        </div>

        <div className="bg-white p-4 sm:p-5 rounded-2xl border border-gray-200/90 shadow-2xs flex items-center justify-between gap-3 overflow-hidden">
          <div className="min-w-0 flex-1">
            <h4 className="text-2xl font-bold text-clinical-primary font-mono tracking-tight block">
              75%
            </h4>
            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 mt-1">
              <span className="text-xs text-gray-500 font-medium truncate">Taux d'administration</span>
              <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-50 text-emerald-600 shrink-0 whitespace-nowrap">
                Conforme
              </span>
            </div>
          </div>
          <div className="w-11 h-11 rounded-2xl bg-emerald-50/60 border border-emerald-100/80 flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-5 h-5 text-emerald-600" />
          </div>
        </div>

        <div className="bg-white p-4 sm:p-5 rounded-2xl border border-gray-200/90 shadow-2xs flex items-center justify-between gap-3 overflow-hidden">
          <div className="min-w-0 flex-1">
            <h4 className="text-2xl font-bold text-amber-600 font-mono tracking-tight block">
              3
            </h4>
            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 mt-1">
              <span className="text-xs text-gray-500 font-medium truncate">À administrer</span>
              <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold bg-amber-50 text-amber-700 shrink-0 whitespace-nowrap">
                Prioritaire
              </span>
            </div>
          </div>
          <div className="w-11 h-11 rounded-2xl bg-amber-50/60 border border-amber-100/80 flex items-center justify-center shrink-0">
            <Clock className="w-5 h-5 text-amber-600" />
          </div>
        </div>

        <div className="bg-white p-4 sm:p-5 rounded-2xl border border-gray-200/90 shadow-2xs flex items-center justify-between gap-3 overflow-hidden">
          <div className="min-w-0 flex-1">
            <h4 className="text-2xl font-bold text-rose-600 font-mono tracking-tight block">
              1
            </h4>
            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 mt-1">
              <span className="text-xs text-gray-500 font-medium truncate">Alerte allergie</span>
              <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold bg-rose-50 text-rose-700 shrink-0 whitespace-nowrap">
                Surveillance
              </span>
            </div>
          </div>
          <div className="w-11 h-11 rounded-2xl bg-rose-50/60 border border-rose-100/80 flex items-center justify-center shrink-0">
            <AlertTriangle className="w-5 h-5 text-rose-600" />
          </div>
        </div>
      </div>

      {/* 3. TABLEAU DU PLAN DE SOINS (Style TailAdmin Logistics épuré) */}
      <DataTable<NursingTask>
        statusTabs={[
          { id: 'tous', label: 'Tous les soins', count: tasks.length },
          { id: 'en_attente', label: 'À administrer', count: tasks.filter(t => t.statut === 'en_attente').length },
          { id: 'administre', label: 'Administrés', count: tasks.filter(t => t.statut === 'administre').length }
        ]}
        activeStatusTab={statusFilter}
        onStatusTabChange={setStatusFilter}
        toolbarActions={
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-gray-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Rechercher lit, patient, soin..."
              className="pl-7 pr-2.5 py-1.5 text-xs border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-clinical-primary focus:bg-white bg-gray-50 text-gray-900 placeholder:text-gray-400 transition-all w-48 sm:w-60"
            />
          </div>
        }
        columns={columns}
        data={filteredTasks}
        keyField="id"
        pageSize={8}
        emptyMessage="Aucune tâche de soins trouvée."
      />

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
