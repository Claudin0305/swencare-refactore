'use client';

import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useApp } from '@/context/AppContext';
import { HarmonizedTabs } from '@/components/ui/HarmonizedTabs';
import { DataTable, DataTableEntityCell, DataTableBadge, ColumnDef } from '@/components/ui/DataTable';
import { getNavigationForRole } from '@/data/navigationMatrix';
import {
  CreditCard,
  Smartphone,
  Banknote,
  Receipt,
  Search,
  MoreHorizontal,
  PlusCircle,
  X,
  CheckCircle2,
  Check,
  Printer,
  FileText,
  RotateCcw,
  Coins,
  DollarSign
} from 'lucide-react';
import { z } from 'zod';
import clsx from 'clsx';

const PaymentFormSchema = z.object({
  patientRef: z.string().min(3, 'Le dossier patient/NDA est requis'),
  mode: z.enum(['moncash', 'natcash', 'especes_htg', 'especes_usd']),
  montant: z.number().min(1, 'Le montant doit être supérieur à 0'),
  referenceTransaction: z.string().optional()
}).refine((data) => {
  if (data.mode === 'moncash' || data.mode === 'natcash') {
    return !!data.referenceTransaction && data.referenceTransaction.length >= 6;
  }
  return true;
}, {
  message: 'La référence de transaction mobile money est obligatoire (RG-FIN04-02)',
  path: ['referenceTransaction']
});

type PaymentFormData = z.infer<typeof PaymentFormSchema>;

interface CashierReceipt {
  id: string;
  numeroRecu: string;
  patientNom: string;
  nda: string;
  mode: string;
  montant: string;
  reference: string;
  dateHeure: string;
  caissier: string;
}

const initialReceipts: CashierReceipt[] = [
  {
    id: 'r1',
    numeroRecu: 'REC-2026-0042',
    patientNom: 'CÉLESTIN, Marie-Rose',
    nda: 'NDA-2026-0814',
    mode: 'Digicel MonCash',
    montant: '2 500 HTG',
    reference: 'MC-992019842',
    dateHeure: '25/11/2026 14:15',
    caissier: 'Nadine Célestin'
  },
  {
    id: 'r2',
    numeroRecu: 'REC-2026-0041',
    patientNom: 'PIERRE, Jean-Baptiste',
    nda: 'NDA-2026-0815',
    mode: 'Espèces (HTG)',
    montant: '4 800 HTG',
    reference: 'CAISSE-DIR-01',
    dateHeure: '25/11/2026 13:50',
    caissier: 'Nadine Célestin'
  },
  {
    id: 'r3',
    numeroRecu: 'REC-2026-0040',
    patientNom: 'DORVAL, Esther',
    nda: 'NDA-2026-0816',
    mode: 'Espèces (USD)',
    montant: '$45.00 USD',
    reference: 'TX-USD-881',
    dateHeure: '25/11/2026 11:20',
    caissier: 'Nadine Célestin'
  },
  {
    id: 'r4',
    numeroRecu: 'REC-2026-0039',
    patientNom: 'JEAN, Michel-Ange',
    nda: 'NDA-2026-0818',
    mode: 'Natcom NatCash',
    montant: '7 200 HTG',
    reference: 'NC-44120912',
    dateHeure: '25/11/2026 10:05',
    caissier: 'Nadine Célestin'
  }
];

export function CashierModule() {
  const { user, activeTabId, setActiveTabId } = useApp();
  const navItems = getNavigationForRole(user.role);
  const currentNav = navItems.find((n) => n.id === 'caisse');
  const tabs = currentNav?.tabs || [];

  const [receipts, setReceipts] = useState<CashierReceipt[]>(initialReceipts);
  const [searchReceipt, setSearchReceipt] = useState('');
  const [filterMode, setFilterMode] = useState('tous');
  const [activeMenuId, setActiveMenuId] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const columns: ColumnDef<CashierReceipt>[] = [
    {
      key: 'numeroRecu',
      header: 'N° Reçu',
      width: 'w-36',
      render: (r) => (
        <span className="font-mono text-xs font-medium text-slate-700 bg-slate-100 border border-slate-200/60 px-2 py-0.5 rounded-md">
          {r.numeroRecu}
        </span>
      )
    },
    {
      key: 'patient',
      header: 'Patient & NDA',
      render: (r) => (
        <DataTableEntityCell
          avatarText={r.patientNom.charAt(0)}
          title={r.patientNom}
          subtitle={r.nda}
        />
      )
    },
    {
      key: 'mode',
      header: 'Mode de règlement',
      render: (r) => (
        <DataTableBadge
          variant={
            r.mode.includes('MonCash')
              ? 'info'
              : r.mode.includes('NatCash')
              ? 'purple'
              : 'success'
          }
        >
          {r.mode}
        </DataTableBadge>
      )
    },
    {
      key: 'montant',
      header: 'Montant encaissé',
      render: (r) => <span className="font-mono text-sm font-semibold text-slate-900">{r.montant}</span>
    },
    {
      key: 'ref',
      header: 'Réf. Transaction',
      render: (r) => <span className="font-mono text-xs text-slate-600">{r.reference}</span>
    },
    {
      key: 'date',
      header: 'Date & Heure',
      render: (r) => <span className="text-xs text-slate-500">{r.dateHeure}</span>
    }
  ];

  // Formulaire state
  const [formData, setFormData] = useState<PaymentFormData>({
    patientRef: 'NDA-2026-0814 — CÉLESTIN, Marie-Rose',
    mode: 'moncash',
    montant: 3500,
    referenceTransaction: 'MC-8819203'
  });
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});

  // Fermer le menu d'option au clic extérieur de manière fiable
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

  const handleCreatePayment = (e: React.FormEvent) => {
    e.preventDefault();
    const result = PaymentFormSchema.safeParse(formData);
    if (!result.success) {
      const errors: Record<string, string> = {};
      result.error.issues.forEach((issue) => {
        if (issue.path[0]) errors[issue.path[0].toString()] = issue.message;
      });
      setFormErrors(errors);
      return;
    }

    setFormErrors({});
    const newRecu: CashierReceipt = {
      id: Date.now().toString(),
      numeroRecu: `REC-2026-00${receipts.length + 43}`,
      patientNom: formData.patientRef.split('—')[1]?.trim() || formData.patientRef,
      nda: formData.patientRef.split('—')[0]?.trim() || 'NDA-2026-NEW',
      mode:
        formData.mode === 'moncash'
          ? 'Digicel MonCash'
          : formData.mode === 'natcash'
          ? 'Natcom NatCash'
          : formData.mode === 'especes_usd'
          ? 'Espèces (USD)'
          : 'Espèces (HTG)',
      montant:
        formData.mode === 'especes_usd'
          ? `$${formData.montant}.00 USD`
          : `${formData.montant.toLocaleString()} HTG`,
      reference: formData.referenceTransaction || 'CAISSE-DIRECT',
      dateHeure: new Date().toLocaleDateString('fr-FR') + ' ' + new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }),
      caissier: user.name
    };

    setReceipts([newRecu, ...receipts]);
    setIsModalOpen(false);
  };

  const filteredReceipts = useMemo(() => {
    return receipts.filter((r) => {
      const matchSearch =
        r.patientNom.toLowerCase().includes(searchReceipt.toLowerCase()) ||
        r.numeroRecu.toLowerCase().includes(searchReceipt.toLowerCase()) ||
        r.reference.toLowerCase().includes(searchReceipt.toLowerCase()) ||
        r.nda.toLowerCase().includes(searchReceipt.toLowerCase());

      const matchFilter =
        filterMode === 'tous' ||
        (filterMode === 'moncash' && r.mode.includes('MonCash')) ||
        (filterMode === 'natcash' && r.mode.includes('NatCash')) ||
        (filterMode === 'especes' && r.mode.includes('Espèces'));

      return matchSearch && matchFilter;
    });
  }, [receipts, searchReceipt, filterMode]);

  return (
    <div className="space-y-6">
      {/* 1. EN-TÊTE CAISSE */}
      <div className="flex items-start sm:items-center justify-between gap-3 sm:gap-4">
        <div className="min-w-0">
          <h1 className="text-lg sm:text-xl md:text-2xl font-bold text-slate-900 tracking-tight">
            Caisse & Encaissements
          </h1>
          <p className="text-xs text-slate-500 font-normal mt-0.5 line-clamp-1 sm:line-clamp-none">
            {user.siteName} · Session #CS-2026-1125 · Caissier : {user.name}
          </p>
        </div>

        <button
          onClick={() => {
            setFormErrors({});
            setIsModalOpen(true);
          }}
          className="inline-flex items-center gap-1.5 px-3 sm:px-4 py-2 sm:py-2.5 bg-clinical-primary hover:bg-clinical-primary-hover text-white text-xs font-semibold rounded-xl shadow-2xs transition-colors cursor-pointer shrink-0 whitespace-nowrap self-start sm:self-auto"
        >
          <PlusCircle className="w-4 h-4 shrink-0" />
          <span className="hidden sm:inline">Nouvel encaissement</span>
          <span className="sm:hidden">Encaisser</span>
        </button>
      </div>

      {/* 2. KPI CAISSE (Style TailAdmin Logistics) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="flex items-center gap-3.5 bg-white p-4 sm:p-5 rounded-2xl border border-gray-200/90 shadow-2xs overflow-hidden">
          <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-gray-100 flex items-center justify-center shrink-0 text-clinical-primary">
            <Coins className="w-5 h-5 sm:w-6 sm:h-6 text-clinical-primary" />
          </div>
          <div className="min-w-0 flex-1">
            <h4 className="text-2xl font-bold text-gray-900 font-mono tracking-tight">
              152 000
            </h4>
            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 mt-0.5">
              <span className="text-xs text-gray-500 truncate">Total Encaissé (HTG)</span>
              <span className="inline-flex items-center px-2 py-0.2 rounded-full text-[10px] font-medium bg-emerald-50 text-emerald-600 shrink-0 whitespace-nowrap">
                Solde validé
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3.5 bg-white p-4 sm:p-5 rounded-2xl border border-gray-200/90 shadow-2xs overflow-hidden">
          <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-gray-100 flex items-center justify-center shrink-0 text-clinical-primary">
            <Smartphone className="w-5 h-5 sm:w-6 sm:h-6 text-clinical-primary" />
          </div>
          <div className="min-w-0 flex-1">
            <h4 className="text-2xl font-bold text-clinical-primary font-mono tracking-tight">
              65 500
            </h4>
            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 mt-0.5">
              <span className="text-xs text-gray-500 truncate">Mobile Money (HTG)</span>
              <span className="inline-flex items-center px-2 py-0.2 rounded-full text-[10px] font-medium bg-blue-50 text-blue-600 shrink-0 whitespace-nowrap">
                5 trans.
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3.5 bg-white p-4 sm:p-5 rounded-2xl border border-gray-200/90 shadow-2xs overflow-hidden">
          <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-gray-100 flex items-center justify-center shrink-0 text-gray-700">
            <DollarSign className="w-5 h-5 sm:w-6 sm:h-6 text-gray-700" />
          </div>
          <div className="min-w-0 flex-1">
            <h4 className="text-2xl font-bold text-gray-900 font-mono tracking-tight">
              $695.00
            </h4>
            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 mt-0.5">
              <span className="text-xs text-gray-500 truncate">Devise USD</span>
              <span className="inline-flex items-center px-2 py-0.2 rounded-full text-[10px] font-medium bg-gray-100 text-gray-600 shrink-0 whitespace-nowrap">
                Taux 132
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3.5 bg-white p-4 sm:p-5 rounded-2xl border border-gray-200/90 shadow-2xs overflow-hidden">
          <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-gray-100 flex items-center justify-center shrink-0 text-gray-700">
            <Receipt className="w-5 h-5 sm:w-6 sm:h-6 text-gray-700" />
          </div>
          <div className="min-w-0 flex-1">
            <h4 className="text-2xl font-bold text-gray-900 font-mono tracking-tight">
              {receipts.length}
            </h4>
            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 mt-0.5">
              <span className="text-xs text-gray-500 truncate">Reçus émis</span>
              <span className="inline-flex items-center px-2 py-0.2 rounded-full text-[10px] font-medium bg-gray-100 text-gray-600 shrink-0 whitespace-nowrap">
                Séquentiels
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* 3. CONTENEUR ET TABLEAU HARMONISÉ */}
      <div className="space-y-4">
        <HarmonizedTabs
          tabs={tabs}
          activeTabId={activeTabId}
          onTabChange={setActiveTabId}
        />

        <DataTable<CashierReceipt>
          statusTabs={[
            { id: 'tous', label: 'Tous', count: receipts.length },
            { id: 'moncash', label: 'MonCash' },
            { id: 'natcash', label: 'NatCash' },
            { id: 'especes', label: 'Espèces' }
          ]}
          activeStatusTab={filterMode}
          onStatusTabChange={setFilterMode}
          toolbarActions={
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchReceipt}
                onChange={(e) => setSearchReceipt(e.target.value)}
                placeholder="Rechercher reçu, patient..."
                className="pl-8 pr-3 py-1.5 text-xs border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-clinical-primary focus:bg-white bg-gray-50 text-gray-900 placeholder:text-gray-400 transition-all w-52 sm:w-60"
              />
            </div>
          }
          columns={columns}
          data={filteredReceipts}
          keyField="id"
          selectable
          selectedIds={selectedIds}
          onSelectionChange={setSelectedIds}
          pageSize={8}
          renderRowActions={(r, closeMenu) => (
            <>
              <button
                type="button"
                onClick={() => {
                  showToast(`Réimpression lancée : Reçu ${r.numeroRecu} (PDF bilingue FR/HT)`);
                  closeMenu();
                }}
                className="w-full px-4 py-2 text-xs flex items-center gap-2.5 text-gray-800 font-medium hover:bg-gray-50 cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5 text-gray-500" />
                <span>Réimprimer reçu (PDF)</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  showToast(`Consultation du dossier de facturation pour ${r.nda}`);
                  closeMenu();
                }}
                className="w-full px-4 py-2 text-xs flex items-center gap-2.5 text-gray-800 font-medium hover:bg-gray-50 cursor-pointer"
              >
                <FileText className="w-3.5 h-3.5 text-gray-500" />
                <span>Voir facture liée</span>
              </button>
              <div className="border-t border-gray-100 my-1" />
              <button
                type="button"
                onClick={() => {
                  setReceipts(receipts.filter((item) => item.id !== r.id));
                  closeMenu();
                  showToast(`Reçu ${r.numeroRecu} annulé par contre-écriture.`);
                }}
                className="w-full px-4 py-2 text-xs flex items-center gap-2.5 text-rose-600 font-medium hover:bg-rose-50 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5 text-rose-500" />
                <span>Annuler (Contre-écriture)</span>
              </button>
            </>
          )}
          emptyMessage="Aucun reçu d'encaissement trouvé."
        />
      </div>

      {/* 4. MODALE NOUVEL ENCAISSEMENT */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop fixe (Ne se ferme PAS au clic extérieur) */}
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
              className="relative w-full max-w-lg bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden z-10"
            >
              <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-slate-50/50">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-xl bg-[#0F52BA] flex items-center justify-center text-white">
                    <Receipt className="w-4 h-4" />
                  </div>
                  <div>
                    <h2 className="text-sm font-bold text-slate-900">Nouvel Encaissement</h2>
                    <p className="text-[11px] text-slate-500">Émission immédiate d'un reçu séquentiel</p>
                  </div>
                </div>
                <button onClick={() => setIsModalOpen(false)} className="p-1 text-slate-400 hover:text-slate-700">
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={handleCreatePayment} className="p-6 space-y-4 text-xs">
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">
                    Dossier patient / Séjour (NDA) <span className="text-red-500 font-bold ml-0.5">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.patientRef}
                    onChange={(e) => setFormData({ ...formData, patientRef: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0F52BA]"
                  />
                  {formErrors.patientRef && <p className="text-red-600 text-[10px] mt-1">{formErrors.patientRef}</p>}
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="font-semibold text-slate-700 block mb-1">
                      Mode de règlement <span className="text-red-500 font-bold ml-0.5">*</span>
                    </label>
                    <select
                      value={formData.mode}
                      onChange={(e) => setFormData({ ...formData, mode: e.target.value as any })}
                      className="w-full px-3 py-2 border border-slate-200 rounded-lg bg-white"
                    >
                      <option value="moncash">Digicel MonCash</option>
                      <option value="natcash">Natcom NatCash</option>
                      <option value="especes_htg">Espèces (HTG)</option>
                      <option value="especes_usd">Espèces (USD)</option>
                    </select>
                  </div>

                  <div>
                    <label className="font-semibold text-slate-700 block mb-1">
                      Montant <span className="text-red-500 font-bold ml-0.5">*</span>
                    </label>
                    <input
                      type="number"
                      value={formData.montant}
                      onChange={(e) => setFormData({ ...formData, montant: parseFloat(e.target.value) || 0 })}
                      className="w-full px-3 py-2 border border-slate-200 rounded-lg font-mono font-bold"
                    />
                  </div>
                </div>

                {(formData.mode === 'moncash' || formData.mode === 'natcash') && (
                  <div>
                    <label className="font-semibold text-slate-700 block mb-1">
                      Numéro de Transaction SMS <span className="text-red-500 font-bold ml-0.5">*</span> (Obligatoire - RG-FIN04-02)
                    </label>
                    <input
                      type="text"
                      value={formData.referenceTransaction || ''}
                      onChange={(e) => setFormData({ ...formData, referenceTransaction: e.target.value })}
                      placeholder="Ex: MC-99120984"
                      className="w-full px-3 py-2 border border-slate-200 rounded-lg font-mono"
                    />
                    {formErrors.referenceTransaction && (
                      <p className="text-red-600 text-[10px] mt-1">{formErrors.referenceTransaction}</p>
                    )}
                  </div>
                )}

                <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="px-4 py-2 border border-slate-200 rounded-xl text-slate-700 font-semibold cursor-pointer"
                  >
                    Annuler
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 bg-[#0F52BA] hover:bg-[#0A3882] text-white font-semibold rounded-xl shadow-xs transition-colors cursor-pointer"
                  >
                    Valider le paiement
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Toast de notification moderne (Remplace les alert() du navigateur) */}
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
