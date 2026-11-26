'use client';

import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useApp } from '@/context/AppContext';
import { HarmonizedTabs } from '@/components/ui/HarmonizedTabs';
import { DataTable, DataTableEntityCell, DataTableBadge, ColumnDef } from '@/components/ui/DataTable';
import { getNavigationForRole } from '@/data/navigationMatrix';
import {
  UserPlus,
  Search,
  Filter,
  MoreHorizontal,
  MoreVertical,
  X,
  CheckCircle2,
  AlertTriangle,
  Clock,
  Building,
  Bed,
  FileText,
  Printer,
  ArrowRightLeft,
  Trash2,
  Eye,
  Check
} from 'lucide-react';
import { z } from 'zod';
import clsx from 'clsx';

// Schéma Zod de validation de l'admission (ADM-03)
const AdmissionFormSchema = z.object({
  ipp: z.string().min(5, 'L\'IPP patient est requis (ex: P-001294)'),
  nomComplet: z.string().min(3, 'Le nom et prénom du patient sont requis'),
  typePriseEnCharge: z.enum(['hospitalisation', 'ambulatoire', 'urgences', 'externe']),
  ufAccueil: z.string().min(1, 'L\'unité fonctionnelle d\'accueil est requise'),
  praticienResponsable: z.string().min(3, 'Le praticien responsable est requis'),
  couverture: z.string().min(1, 'La couverture financière est requise'),
  litId: z.string().optional()
});

type AdmissionFormData = z.infer<typeof AdmissionFormSchema>;

interface AdmissionRecord {
  id: string;
  nda: string;
  ipp: string;
  nomComplet: string;
  age: number;
  sexe: 'M' | 'F';
  typePriseEnCharge: 'hospitalisation' | 'ambulatoire' | 'urgences' | 'externe';
  ufAccueil: string;
  litAffecte: string;
  couverture: string;
  dateAdmission: string;
  statut: 'ouvert' | 'preadmis' | 'clos';
}

const initialAdmissions: AdmissionRecord[] = [
  {
    id: '1',
    nda: 'NDA-2026-0814',
    ipp: 'P-001294',
    nomComplet: 'CÉLESTIN, Marie-Rose',
    age: 38,
    sexe: 'F',
    typePriseEnCharge: 'hospitalisation',
    ufAccueil: 'Chirurgie générale',
    litAffecte: 'L-45 (Ch. 204)',
    couverture: 'OFATMA (70%)',
    dateAdmission: '25/11/2026 08:30',
    statut: 'ouvert'
  },
  {
    id: '2',
    nda: 'NDA-2026-0815',
    ipp: 'P-000843',
    nomComplet: 'PIERRE, Jean-Baptiste',
    age: 52,
    sexe: 'M',
    typePriseEnCharge: 'ambulatoire',
    ufAccueil: 'Médecine interne',
    litAffecte: 'Sans lit fixe',
    couverture: 'Payant direct (Espèces)',
    dateAdmission: '25/11/2026 09:15',
    statut: 'ouvert'
  },
  {
    id: '3',
    nda: 'NDA-2026-0816',
    ipp: 'P-002109',
    nomComplet: 'DORVAL, Esther',
    age: 26,
    sexe: 'F',
    typePriseEnCharge: 'hospitalisation',
    ufAccueil: 'Maternité & Obstétrique',
    litAffecte: 'L-12 (Ch. 102)',
    couverture: 'Programme Maternité Sans Risque',
    dateAdmission: '25/11/2026 10:00',
    statut: 'ouvert'
  },
  {
    id: '4',
    nda: 'NDA-2026-0817',
    ipp: 'P-003421',
    nomComplet: 'AUGUSTE, Kervens',
    age: 14,
    sexe: 'M',
    typePriseEnCharge: 'urgences',
    ufAccueil: 'Urgences pédiatriques',
    litAffecte: 'Box 3 (Observation)',
    couverture: 'Payant direct (MonCash)',
    dateAdmission: '25/11/2026 11:45',
    statut: 'ouvert'
  },
  {
    id: '5',
    nda: 'NDA-2026-0818',
    ipp: 'P-009941',
    nomComplet: 'JEAN, Michel-Ange',
    age: 63,
    sexe: 'M',
    typePriseEnCharge: 'hospitalisation',
    ufAccueil: 'Soins Intensifs / Réanimation',
    litAffecte: 'SIN-001-L1',
    couverture: 'Assurance AIC (80%)',
    dateAdmission: '25/11/2026 13:20',
    statut: 'ouvert'
  }
];

export function AdmissionsModule() {
  const { user, activeTabId, setActiveTabId, setActiveModuleId } = useApp();
  const navItems = getNavigationForRole(user.role);
  const currentNav = navItems.find((n) => n.id === 'admissions');
  const tabs = currentNav?.tabs || [];

  const [admissions, setAdmissions] = useState<AdmissionRecord[]>(initialAdmissions);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTypeFilter, setSelectedTypeFilter] = useState<string>('tous');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeMenuId, setActiveMenuId] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  const toggleSelect = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const toggleSelectAll = () => {
    if (selectedIds.length === filteredAdmissions.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(filteredAdmissions.map((a) => a.id));
    }
  };

  // Formulaire modal state
  const [formData, setFormData] = useState<AdmissionFormData>({
    ipp: 'P-004512',
    nomComplet: 'METELLUS, Claudel',
    typePriseEnCharge: 'hospitalisation',
    ufAccueil: 'Chirurgie générale',
    praticienResponsable: 'Dr. V. Beaubrun',
    couverture: 'OFATMA (70%)',
    litId: 'L-48 (Ch. 206)'
  });
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const filteredAdmissions = useMemo(() => {
    return admissions.filter((item) => {
      const matchSearch =
        item.nomComplet.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.nda.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.ipp.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.ufAccueil.toLowerCase().includes(searchQuery.toLowerCase());

      const matchFilter =
        selectedTypeFilter === 'tous' || item.typePriseEnCharge === selectedTypeFilter;

      return matchSearch && matchFilter;
    });
  }, [admissions, searchQuery, selectedTypeFilter]);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      const target = event.target as HTMLElement;
      if (!target.closest('[data-dropdown-container="true"]')) {
        setActiveMenuId(null);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleCreateAdmission = (e: React.FormEvent) => {
    e.preventDefault();
    const result = AdmissionFormSchema.safeParse(formData);

    if (!result.success) {
      const errors: Record<string, string> = {};
      result.error.issues.forEach((issue) => {
        if (issue.path[0]) {
          errors[issue.path[0].toString()] = issue.message;
        }
      });
      setFormErrors(errors);
      return;
    }

    setFormErrors({});

    const newRecord: AdmissionRecord = {
      id: Date.now().toString(),
      nda: `NDA-2026-08${admissions.length + 15}`,
      ipp: formData.ipp,
      nomComplet: formData.nomComplet,
      age: 34,
      sexe: 'M',
      typePriseEnCharge: formData.typePriseEnCharge,
      ufAccueil: formData.ufAccueil,
      litAffecte: formData.litId || 'En attente d\'affectation',
      couverture: formData.couverture,
      dateAdmission: new Date().toLocaleDateString('fr-FR') + ' ' + new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }),
      statut: 'ouvert'
    };

    setAdmissions([newRecord, ...admissions]);
    setIsModalOpen(false);
    showToast(`Nouvelle admission créée avec succès : ${newRecord.nda}`);
  };

  const columns: ColumnDef<AdmissionRecord>[] = [
    {
      key: 'patient',
      header: 'Patient & Dossier',
      render: (adm) => (
        <DataTableEntityCell
          avatarText={adm.nomComplet.charAt(0)}
          title={adm.nomComplet}
          subtitle={`IPP : ${adm.ipp} · ${adm.nda}`}
        />
      )
    },
    {
      key: 'type',
      header: 'Statut Séjour',
      render: (adm) => (
        <DataTableBadge
          variant={
            adm.typePriseEnCharge === 'hospitalisation'
              ? 'success'
              : adm.typePriseEnCharge === 'ambulatoire'
              ? 'info'
              : 'danger'
          }
        >
          {adm.typePriseEnCharge}
        </DataTableBadge>
      )
    },
    {
      key: 'ufAccueil',
      header: 'Service (UF)',
      render: (adm) => <span className="text-sm text-slate-700 font-normal">{adm.ufAccueil}</span>
    },
    {
      key: 'lit',
      header: 'Lit Affecté',
      render: (adm) => <span className="font-mono text-sm text-slate-900 font-medium">{adm.litAffecte}</span>
    },
    {
      key: 'couverture',
      header: 'Couverture',
      render: (adm) => <DataTableBadge variant="purple">{adm.couverture}</DataTableBadge>
    },
    {
      key: 'date',
      header: 'Date d\'admission',
      render: (adm) => <span className="text-xs text-slate-500 font-normal">{adm.dateAdmission}</span>
    }
  ];

  return (
    <div className="space-y-6 relative">
      {/* Toast de notification moderne (Remplace les alert() du navigateur) */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-20 right-6 z-50 flex items-center gap-2.5 px-4 py-2.5 bg-slate-900 text-white text-xs font-semibold rounded-xl shadow-2xl border border-slate-700"
          >
            <Check className="w-4 h-4 text-emerald-400" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 1. EN-TÊTE DE LA PAGE */}
      <div className="flex items-start sm:items-center justify-between gap-3 sm:gap-4">
        <div className="min-w-0">
          <h1 className="text-lg sm:text-xl md:text-2xl font-bold text-slate-900 tracking-tight">
            Admissions & Séjours
          </h1>
          <p className="text-xs text-slate-500 font-normal mt-0.5 line-clamp-1 sm:line-clamp-none">
            {user.siteName} · Domaine ADM-03 · Gestion des dossiers de séjour et des venues
          </p>
        </div>

        <button
          onClick={() => {
            setFormErrors({});
            setIsModalOpen(true);
          }}
          className="inline-flex items-center gap-1.5 px-3 sm:px-4 py-2 sm:py-2.5 bg-clinical-primary hover:bg-clinical-primary-hover text-white text-xs font-semibold rounded-xl shadow-2xs transition-colors cursor-pointer shrink-0 whitespace-nowrap self-start sm:self-auto"
        >
          <UserPlus className="w-4 h-4 shrink-0" />
          <span className="hidden sm:inline">Nouvelle admission</span>
          <span className="sm:hidden">Admission</span>
        </button>
      </div>

      {/* 2. CARTES SYNTHÉTIQUES KPI (Style TailAdmin Logistics "Value-First") */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="flex items-center gap-3.5 bg-white p-4 sm:p-5 rounded-2xl border border-gray-200/90 shadow-2xs overflow-hidden">
          <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-gray-100 flex items-center justify-center shrink-0 text-clinical-primary">
            <Building className="w-5 h-5 sm:w-6 sm:h-6 text-clinical-primary" />
          </div>
          <div className="min-w-0 flex-1">
            <h4 className="text-2xl font-bold text-gray-900 font-mono tracking-tight">
              {admissions.length}
            </h4>
            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 mt-0.5">
              <span className="text-xs text-gray-500 truncate">Admissions actives</span>
              <span className="inline-flex items-center px-2 py-0.2 rounded-full text-[10px] font-medium bg-emerald-50 text-emerald-600 shrink-0 whitespace-nowrap">
                Ouverts
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3.5 bg-white p-4 sm:p-5 rounded-2xl border border-gray-200/90 shadow-2xs overflow-hidden">
          <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-gray-100 flex items-center justify-center shrink-0 text-clinical-primary">
            <Bed className="w-5 h-5 sm:w-6 sm:h-6 text-clinical-primary" />
          </div>
          <div className="min-w-0 flex-1">
            <h4 className="text-2xl font-bold text-clinical-primary font-mono tracking-tight">
              100%
            </h4>
            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 mt-0.5">
              <span className="text-xs text-gray-500 truncate">Lits affectés (&lt;4h)</span>
              <span className="inline-flex items-center px-2 py-0.2 rounded-full text-[10px] font-medium bg-blue-50 text-blue-600 shrink-0 whitespace-nowrap">
                Conforme
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3.5 bg-white p-4 sm:p-5 rounded-2xl border border-gray-200/90 shadow-2xs overflow-hidden">
          <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-gray-100 flex items-center justify-center shrink-0 text-amber-600">
            <AlertTriangle className="w-5 h-5 sm:w-6 sm:h-6 text-amber-600" />
          </div>
          <div className="min-w-0 flex-1">
            <h4 className="text-2xl font-bold text-amber-600 font-mono tracking-tight">
              2
            </h4>
            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 mt-0.5">
              <span className="text-xs text-gray-500 truncate">Urgences à régul.</span>
              <span className="inline-flex items-center px-2 py-0.2 rounded-full text-[10px] font-medium bg-amber-50 text-amber-700 shrink-0 whitespace-nowrap">
                Prioritaire
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3.5 bg-white p-4 sm:p-5 rounded-2xl border border-gray-200/90 shadow-2xs overflow-hidden">
          <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-gray-100 flex items-center justify-center shrink-0 text-gray-700">
            <FileText className="w-5 h-5 sm:w-6 sm:h-6 text-gray-700" />
          </div>
          <div className="min-w-0 flex-1">
            <h4 className="text-2xl font-bold text-gray-900 font-mono tracking-tight">
              5
            </h4>
            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 mt-0.5">
              <span className="text-xs text-gray-500 truncate">Prises OFATMA</span>
              <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-medium bg-gray-100 text-gray-700 shrink-0 whitespace-nowrap">
                En cours
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* 3. TABLEAU DES ADMISSIONS (Style TailAdmin Logistics épuré) */}
      <DataTable<AdmissionRecord>
        statusTabs={[
          { id: 'tous', label: 'Tous', count: admissions.length },
          { id: 'hospitalisation', label: 'Hospitalisation' },
          { id: 'ambulatoire', label: 'Ambulatoire' },
          { id: 'urgences', label: 'Urgences' }
        ]}
        activeStatusTab={selectedTypeFilter}
        onStatusTabChange={setSelectedTypeFilter}
        toolbarActions={
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-gray-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Rechercher..."
              className="pl-7 pr-2.5 py-1.5 text-xs border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-clinical-primary focus:bg-white bg-gray-50 text-gray-900 placeholder:text-gray-400 transition-all w-32 sm:w-36"
            />
          </div>
        }
        columns={columns}
        data={filteredAdmissions}
        keyField="id"
        selectable
        selectedIds={selectedIds}
        onSelectionChange={setSelectedIds}
        pageSize={8}
        renderRowActions={(adm, closeMenu) => (
          <>
            <button
              type="button"
              onClick={() => {
                setActiveModuleId('dossier-patient');
                setActiveTabId('synthese');
                closeMenu();
                showToast(`Ouverture du dossier de ${adm.nomComplet} (${adm.ipp})`);
              }}
              className="w-full px-4 py-2 text-xs flex items-center gap-2.5 text-gray-800 font-medium hover:bg-gray-50 transition-colors cursor-pointer"
            >
              <Eye className="w-3.5 h-3.5 text-clinical-primary" />
              <span>Voir le dossier</span>
            </button>
            <button
              type="button"
              onClick={() => {
                showToast(`Demande de mutation initiée pour le séjour ${adm.nda}`);
                closeMenu();
              }}
              className="w-full px-4 py-2 text-xs flex items-center gap-2.5 text-gray-800 font-medium hover:bg-gray-50 transition-colors cursor-pointer"
            >
              <ArrowRightLeft className="w-3.5 h-3.5 text-gray-500" />
              <span>Mutation / Transfert</span>
            </button>
            <button
              type="button"
              onClick={() => {
                showToast(`Impression lancée : Bracelet & Fiche ${adm.ipp}`);
                closeMenu();
              }}
              className="w-full px-4 py-2 text-xs flex items-center gap-2.5 text-gray-800 font-medium hover:bg-gray-50 transition-colors cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5 text-gray-500" />
              <span>Imprimer fiche & bracelet</span>
            </button>
            <div className="border-t border-gray-100 my-1" />
            <button
              type="button"
              onClick={() => {
                setAdmissions(admissions.filter((a) => a.id !== adm.id));
                closeMenu();
                showToast(`Séjour ${adm.nda} clôturé avec succès`);
              }}
              className="w-full px-4 py-2 text-xs flex items-center gap-2.5 text-rose-600 font-medium hover:bg-rose-50 transition-colors cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5 text-rose-500" />
              <span>Clôturer le séjour</span>
            </button>
          </>
        )}
      />

      {/* 4. MODALE DE FORMULAIRE AVEC VALIDATION ZOD */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop fixe : Ne se ferme PAS au clic extérieur pour sécuriser la saisie */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs"
            />

            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 15 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 15 }}
              transition={{ type: 'spring', damping: 25, stiffness: 350 }}
              className="relative w-full max-w-xl bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden z-10"
            >
              <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-slate-50/50">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-xl bg-[#0F52BA] flex items-center justify-center text-white">
                    <UserPlus className="w-4 h-4" />
                  </div>
                  <div>
                    <h2 className="text-sm font-bold text-slate-900">Nouvelle Admission Patient</h2>
                    <p className="text-[11px] text-slate-500">Attribution automatique de l'identifiant NDA de séjour</p>
                  </div>
                </div>
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="p-1 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={handleCreateAdmission} className="p-6 space-y-4 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="font-semibold text-slate-700 block mb-1">
                      Identifiant Patient (IPP) <span className="text-red-500 font-bold ml-0.5">*</span>
                    </label>
                    <input
                      type="text"
                      value={formData.ipp}
                      onChange={(e) => setFormData({ ...formData, ipp: e.target.value })}
                      className="w-full px-3 py-2 border border-slate-200 rounded-lg font-mono focus:outline-none focus:ring-2 focus:ring-[#0F52BA]"
                    />
                    {formErrors.ipp && (
                      <p className="text-red-600 text-[10px] mt-1">{formErrors.ipp}</p>
                    )}
                  </div>

                  <div>
                    <label className="font-semibold text-slate-700 block mb-1">
                      Nom complet du patient <span className="text-red-500 font-bold ml-0.5">*</span>
                    </label>
                    <input
                      type="text"
                      value={formData.nomComplet}
                      onChange={(e) => setFormData({ ...formData, nomComplet: e.target.value })}
                      className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0F52BA]"
                    />
                    {formErrors.nomComplet && (
                      <p className="text-red-600 text-[10px] mt-1">{formErrors.nomComplet}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="font-semibold text-slate-700 block mb-1">
                      Type de prise en charge <span className="text-red-500 font-bold ml-0.5">*</span>
                    </label>
                    <select
                      value={formData.typePriseEnCharge}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          typePriseEnCharge: e.target.value as AdmissionFormData['typePriseEnCharge']
                        })
                      }
                      className="w-full px-3 py-2 border border-slate-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-[#0F52BA]"
                    >
                      <option value="hospitalisation">Hospitalisation complète</option>
                      <option value="ambulatoire">Ambulatoire (Hôpital de jour)</option>
                      <option value="urgences">Urgences</option>
                      <option value="externe">Consultation externe</option>
                    </select>
                  </div>

                  <div>
                    <label className="font-semibold text-slate-700 block mb-1">
                      Unité Fonctionnelle (UF) <span className="text-red-500 font-bold ml-0.5">*</span>
                    </label>
                    <select
                      value={formData.ufAccueil}
                      onChange={(e) => setFormData({ ...formData, ufAccueil: e.target.value })}
                      className="w-full px-3 py-2 border border-slate-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-[#0F52BA]"
                    >
                      <option value="Chirurgie générale">Chirurgie générale (UF-CHI)</option>
                      <option value="Médecine interne">Médecine interne (UF-MED)</option>
                      <option value="Maternité & Obstétrique">Maternité & Obstétrique (UF-MAT)</option>
                      <option value="Urgences pédiatriques">Urgences pédiatriques (UF-PED)</option>
                      <option value="Soins Intensifs">Soins Intensifs (UF-SIN)</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="font-semibold text-slate-700 block mb-1">
                      Praticien responsable <span className="text-red-500 font-bold ml-0.5">*</span>
                    </label>
                    <input
                      type="text"
                      value={formData.praticienResponsable}
                      onChange={(e) =>
                        setFormData({ ...formData, praticienResponsable: e.target.value })
                      }
                      className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0F52BA]"
                    />
                  </div>

                  <div>
                    <label className="font-semibold text-slate-700 block mb-1">
                      Lit / Emplacement affecté
                    </label>
                    <input
                      type="text"
                      value={formData.litId || ''}
                      onChange={(e) => setFormData({ ...formData, litId: e.target.value })}
                      placeholder="Ex: L-48 (Ch. 206)"
                      className="w-full px-3 py-2 border border-slate-200 rounded-lg font-mono focus:outline-none focus:ring-2 focus:ring-[#0F52BA]"
                    />
                  </div>
                </div>

                <div>
                  <label className="font-semibold text-slate-700 block mb-1">
                    Couverture financière & Assurances <span className="text-red-500 font-bold ml-0.5">*</span>
                  </label>
                  <select
                    value={formData.couverture}
                    onChange={(e) => setFormData({ ...formData, couverture: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-[#0F52BA]"
                  >
                    <option value="OFATMA (70%)">OFATMA (Prise en charge 70%)</option>
                    <option value="Payant direct (Espèces)">Payant direct (Espèces)</option>
                    <option value="Payant direct (MonCash)">Payant direct (MonCash / NatCash)</option>
                    <option value="Assurance AIC (80%)">Assurance privée AIC (80%)</option>
                    <option value="Programme Maternité Sans Risque">Programme Maternité Sans Risque (Gratuité)</option>
                    <option value="Exonération Sociale (Indigence)">Exonération Sociale (Indigence)</option>
                  </select>
                </div>

                <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="px-4 py-2 border border-slate-200 rounded-xl text-slate-700 hover:bg-slate-50 font-semibold cursor-pointer"
                  >
                    Annuler
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 bg-[#0F52BA] hover:bg-[#0A3882] text-white font-semibold rounded-xl shadow-xs transition-colors cursor-pointer"
                  >
                    Enregistrer l'admission
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
