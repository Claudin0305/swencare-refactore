'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useApp } from '@/context/AppContext';
import { HarmonizedTabs } from '@/components/ui/HarmonizedTabs';
import { DataTable, DataTableEntityCell, DataTableBadge, ColumnDef } from '@/components/ui/DataTable';
import { getNavigationForRole } from '@/data/navigationMatrix';
import {
  FileText,
  Search,
  MoreHorizontal,
  Printer,
  CheckCircle2,
  Clock,
  Download,
  Check
} from 'lucide-react';
import clsx from 'clsx';

interface InvoiceRecord {
  id: string;
  numeroFacture: string;
  nda: string;
  patientNom: string;
  organisme: string;
  partAssurance: string;
  partPatient: string;
  total: string;
  statut: 'emise' | 'validee_ofatma' | 'soldee';
  dateEmission: string;
}

const initialInvoices: InvoiceRecord[] = [
  {
    id: '1',
    numeroFacture: 'FAC-2026-0412',
    nda: 'NDA-2026-0814',
    patientNom: 'CÉLESTIN, Marie-Rose',
    organisme: 'OFATMA (70%)',
    partAssurance: '8 750 HTG',
    partPatient: '3 750 HTG',
    total: '12 500 HTG',
    statut: 'validee_ofatma',
    dateEmission: '25/11/2026 14:00'
  },
  {
    id: '2',
    numeroFacture: 'FAC-2026-0411',
    nda: 'NDA-2026-0815',
    patientNom: 'PIERRE, Jean-Baptiste',
    organisme: 'Payant direct',
    partAssurance: '0 HTG',
    partPatient: '2 500 HTG',
    total: '2 500 HTG',
    statut: 'soldee',
    dateEmission: '25/11/2026 11:20'
  },
  {
    id: '3',
    numeroFacture: 'FAC-2026-0410',
    nda: 'NDA-2026-0818',
    patientNom: 'JEAN, Michel-Ange',
    organisme: 'Assurance AIC (80%)',
    partAssurance: '28 000 HTG',
    partPatient: '7 000 HTG',
    total: '35 000 HTG',
    statut: 'emise',
    dateEmission: '25/11/2026 10:45'
  }
];

export function BillingModule() {
  const { user, activeTabId, setActiveTabId } = useApp();
  const navItems = getNavigationForRole(user.role);
  const currentNav = navItems.find((n) => n.id === 'facturation');
  const tabs = currentNav?.tabs || [
    { id: 'factures-en-cours', label: 'Factures du jour', badge: '3' },
    { id: 'bordereaux-ofatma', label: 'Bordereaux OFATMA' },
    { id: 'rejets-litiges', label: 'Litiges Tiers Payant' }
  ];

  const [invoices, setInvoices] = useState<InvoiceRecord[]>(initialInvoices);
  const [activeMenuId, setActiveMenuId] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const filteredInvoices = invoices.filter(
    (inv) =>
      inv.patientNom.toLowerCase().includes(search.toLowerCase()) ||
      inv.numeroFacture.toLowerCase().includes(search.toLowerCase()) ||
      inv.nda.toLowerCase().includes(search.toLowerCase()) ||
      inv.organisme.toLowerCase().includes(search.toLowerCase())
  );

  const columns: ColumnDef<InvoiceRecord>[] = [
    {
      key: 'numeroFacture',
      header: 'N° Facture',
      width: 'w-36',
      render: (inv) => (
        <span className="font-mono text-xs font-medium text-slate-700 bg-slate-100 border border-slate-200/60 px-2 py-0.5 rounded-md">
          {inv.numeroFacture}
        </span>
      )
    },
    {
      key: 'patient',
      header: 'Patient & NDA',
      render: (inv) => (
        <DataTableEntityCell
          avatarText={inv.patientNom.charAt(0)}
          title={inv.patientNom}
          subtitle={inv.nda}
        />
      )
    },
    {
      key: 'organisme',
      header: 'Organisme / Couverture',
      render: (inv) => (
        <span className="text-xs text-slate-700 font-medium">
          {inv.organisme}
        </span>
      )
    },
    {
      key: 'partAssurance',
      header: 'Part Assurance',
      render: (inv) => (
        <span className="font-mono text-xs text-slate-700 font-medium">
          {inv.partAssurance}
        </span>
      )
    },
    {
      key: 'partPatient',
      header: 'Part Patient',
      render: (inv) => (
        <span className="font-mono text-xs text-slate-700 font-medium">
          {inv.partPatient}
        </span>
      )
    },
    {
      key: 'total',
      header: 'Total Facturé',
      render: (inv) => (
        <span className="font-mono text-xs font-semibold text-slate-900">
          {inv.total}
        </span>
      )
    },
    {
      key: 'statut',
      header: 'Statut',
      render: (inv) => (
        <DataTableBadge
          variant={
            inv.statut === 'validee_ofatma'
              ? 'success'
              : inv.statut === 'soldee'
              ? 'info'
              : 'warning'
          }
        >
          {inv.statut === 'validee_ofatma'
            ? 'Validée OFATMA'
            : inv.statut === 'soldee'
            ? 'Soldée'
            : 'Émise'}
        </DataTableBadge>
      )
    }
  ];

  return (
    <div className="space-y-6">
      {/* En-tête Facturation */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-4 sm:p-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#0F52BA] text-white flex items-center justify-center font-bold">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-lg md:text-xl font-bold text-slate-900 tracking-tight">
                Facturation & Tiers Payant Hospitalier
              </h1>
              <p className="text-xs text-slate-500 font-normal mt-0.5">
                Bordereaux de télétransmission OFATMA, AIC et factures directes
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Onglets harmonisés et Tableau de Factures (Style TailAdmin) */}
      <div className="space-y-4">
        <HarmonizedTabs tabs={tabs} activeTabId={activeTabId} onTabChange={setActiveTabId} />

        <DataTable<InvoiceRecord>
          toolbarActions={
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Rechercher facture, NDA..."
                className="pl-8 pr-3 py-1.5 text-xs border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-clinical-primary focus:bg-white bg-gray-50 text-gray-900 placeholder:text-gray-400 transition-all w-52 sm:w-60"
              />
            </div>
          }
          columns={columns}
          data={filteredInvoices}
          keyField="id"
          pageSize={8}
          renderRowActions={(inv, closeMenu) => (
            <>
              <button
                type="button"
                onClick={() => {
                  showToast(`Impression de la facture ${inv.numeroFacture} (PDF certifié)`);
                  closeMenu();
                }}
                className="w-full px-4 py-2 text-xs flex items-center gap-2.5 text-gray-800 font-medium hover:bg-gray-50 cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5 text-gray-500" />
                <span>Imprimer facture PDF</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  showToast(`Bordereau télétransmis à l'assureur pour ${inv.nda}`);
                  closeMenu();
                }}
                className="w-full px-4 py-2 text-xs flex items-center gap-2.5 text-gray-800 font-medium hover:bg-gray-50 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5 text-gray-500" />
                <span>Télétransmettre bordereau</span>
              </button>
            </>
          )}
          emptyMessage="Aucune facture trouvée."
        />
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
