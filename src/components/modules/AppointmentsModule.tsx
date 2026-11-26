'use client';

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useApp } from '@/context/AppContext';
import { HarmonizedTabs } from '@/components/ui/HarmonizedTabs';
import { DataTable, DataTableEntityCell, DataTableBadge, ColumnDef } from '@/components/ui/DataTable';
import { getNavigationForRole } from '@/data/navigationMatrix';
import { Calendar, Search, PlusCircle, Clock, CheckCircle2, XCircle, X, Check, User } from 'lucide-react';
import clsx from 'clsx';

interface AppointmentItem {
  id: string;
  patientNom: string;
  ipp: string;
  praticien: string;
  specialite: string;
  heure: string;
  statut: 'arrive' | 'confirme' | 'planifie' | 'noShow';
  motif: string;
}

const mockAppointments: AppointmentItem[] = [
  { id: 'a1', patientNom: 'CÉLESTIN, Marie-Rose', ipp: 'P-001294', praticien: 'Dr. V. Beaubrun', specialite: 'Chirurgie', heure: '09h00', statut: 'arrive', motif: 'Contrôle post-opératoire J+15' },
  { id: 'a2', patientNom: 'PIERRE, Jean-Baptiste', ipp: 'P-000843', praticien: 'Dr. R. Jean-Louis', specialite: 'Médecine interne', heure: '09h30', statut: 'arrive', motif: 'Suivi HTA & Bilan biologique' },
  { id: 'a3', patientNom: 'BENOÎT, Ronald', ipp: 'P-002910', praticien: 'Dr. V. Beaubrun', specialite: 'Chirurgie', heure: '10h15', statut: 'confirme', motif: 'Consultation pré-anesthésique' },
  { id: 'a4', patientNom: 'DORVAL, Esther', ipp: 'P-002109', praticien: 'Dr. E. Faustin', specialite: 'Obstétrique', heure: '11h00', statut: 'confirme', motif: 'Échographie T3' },
  { id: 'a5', patientNom: 'THEODORE, Paul', ipp: 'P-005128', praticien: 'Dr. R. Jean-Louis', specialite: 'Médecine interne', heure: '11h45', statut: 'noShow', motif: 'Renouvellement traitement' }
];

export function AppointmentsModule() {
  const { user, activeTabId, setActiveTabId } = useApp();
  const navItems = getNavigationForRole(user.role);
  const currentNav = navItems.find((n) => n.id === 'agendas');
  const tabs = currentNav?.tabs || [];

  const [appointments, setAppointments] = useState<AppointmentItem[]>(mockAppointments);
  const [search, setSearch] = useState('');
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    patientNom: '',
    ipp: '',
    praticien: 'Dr. V. Beaubrun',
    specialite: 'Chirurgie',
    heure: '14h00',
    motif: 'Consultation spécialisée'
  });

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const handleCreateAppointment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.patientNom || !formData.ipp) return;

    const newItem: AppointmentItem = {
      id: `a-${Date.now()}`,
      patientNom: formData.patientNom,
      ipp: formData.ipp,
      praticien: formData.praticien,
      specialite: formData.specialite,
      heure: formData.heure,
      statut: 'confirme',
      motif: formData.motif
    };

    setAppointments([newItem, ...appointments]);
    setIsModalOpen(false);
    setFormData({
      patientNom: '',
      ipp: '',
      praticien: 'Dr. V. Beaubrun',
      specialite: 'Chirurgie',
      heure: '14h00',
      motif: 'Consultation spécialisée'
    });
    showToast(`Rendez-vous programmé avec succès pour ${newItem.patientNom}`);
  };

  const filteredAppointments = useMemo(() => {
    return appointments.filter((a) =>
      a.patientNom.toLowerCase().includes(search.toLowerCase()) ||
      a.praticien.toLowerCase().includes(search.toLowerCase()) ||
      a.motif.toLowerCase().includes(search.toLowerCase())
    );
  }, [appointments, search]);

  const columns: ColumnDef<AppointmentItem>[] = [
    {
      key: 'heure',
      header: 'Heure',
      width: 'w-24',
      render: (a) => (
        <span className="font-mono text-xs font-medium text-slate-700 bg-slate-100 border border-slate-200/60 px-2 py-0.5 rounded-md">
          {a.heure}
        </span>
      )
    },
    {
      key: 'patient',
      header: 'Patient & IPP',
      render: (a) => (
        <DataTableEntityCell
          avatarText={a.patientNom.charAt(0)}
          title={a.patientNom}
          subtitle={`IPP : ${a.ipp}`}
        />
      )
    },
    {
      key: 'praticien',
      header: 'Praticien',
      render: (a) => (
        <div>
          <p className="text-sm font-semibold text-slate-900">{a.praticien}</p>
          <p className="text-xs text-slate-400 font-normal">{a.specialite}</p>
        </div>
      )
    },
    {
      key: 'motif',
      header: 'Motif de consultation',
      render: (a) => <span className="text-sm text-slate-700 font-normal">{a.motif}</span>
    },
    {
      key: 'statut',
      header: 'Statut',
      render: (a) => (
        <DataTableBadge
          variant={
            a.statut === 'arrive'
              ? 'success'
              : a.statut === 'confirme'
              ? 'info'
              : a.statut === 'planifie'
              ? 'neutral'
              : 'danger'
          }
        >
          {a.statut === 'arrive' ? '● Présent' : a.statut}
        </DataTableBadge>
      )
    }
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-start sm:items-center justify-between gap-3 sm:gap-4">
        <div className="min-w-0">
          <h1 className="text-lg sm:text-xl md:text-2xl font-bold text-slate-900 tracking-tight">
            Agendas & Rendez-vous (ADM-02)
          </h1>
          <p className="text-xs text-slate-500 font-normal mt-0.5 line-clamp-1 sm:line-clamp-none">
            {user.siteName} · Planification des consultations externes et rappels SMS/WhatsApp
          </p>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="inline-flex items-center gap-1.5 px-3 sm:px-4 py-2 sm:py-2.5 bg-clinical-primary hover:bg-clinical-primary-hover text-white text-xs font-semibold rounded-xl shadow-2xs transition-colors cursor-pointer shrink-0 whitespace-nowrap self-start sm:self-auto"
        >
          <PlusCircle className="w-4 h-4 shrink-0" />
          <span className="hidden sm:inline">Prendre un rendez-vous</span>
          <span className="sm:hidden">Prendre RDV</span>
        </button>
      </div>

      {/* KPI Value-First (Style TailAdmin Logistics) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="flex items-center gap-3.5 bg-white p-4 sm:p-5 rounded-2xl border border-gray-200/90 shadow-2xs overflow-hidden">
          <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-gray-100 flex items-center justify-center shrink-0 text-clinical-primary">
            <Calendar className="w-5 h-5 sm:w-6 sm:h-6 text-clinical-primary" />
          </div>
          <div className="min-w-0 flex-1">
            <h4 className="text-2xl font-bold text-gray-900 font-mono tracking-tight">
              32
            </h4>
            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 mt-0.5">
              <span className="text-xs text-gray-500 truncate">RDV programmés</span>
              <span className="inline-flex items-center px-2 py-0.2 rounded-full text-[10px] font-medium bg-gray-100 text-gray-600 shrink-0 whitespace-nowrap">
                4 praticiens
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3.5 bg-white p-4 sm:p-5 rounded-2xl border border-gray-200/90 shadow-2xs overflow-hidden">
          <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-gray-100 flex items-center justify-center shrink-0 text-clinical-primary">
            <CheckCircle2 className="w-5 h-5 sm:w-6 sm:h-6 text-clinical-primary" />
          </div>
          <div className="min-w-0 flex-1">
            <h4 className="text-2xl font-bold text-clinical-primary font-mono tracking-tight">
              18
            </h4>
            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 mt-0.5">
              <span className="text-xs text-gray-500 truncate">Patients arrivés</span>
              <span className="inline-flex items-center px-2 py-0.2 rounded-full text-[10px] font-medium bg-emerald-50 text-emerald-600 shrink-0 whitespace-nowrap">
                En attente
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3.5 bg-white p-4 sm:p-5 rounded-2xl border border-gray-200/90 shadow-2xs overflow-hidden">
          <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-gray-100 flex items-center justify-center shrink-0 text-emerald-600">
            <Clock className="w-5 h-5 sm:w-6 sm:h-6 text-emerald-600" />
          </div>
          <div className="min-w-0 flex-1">
            <h4 className="text-2xl font-bold text-emerald-600 font-mono tracking-tight">
              92%
            </h4>
            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 mt-0.5">
              <span className="text-xs text-gray-500 truncate">Taux de présence</span>
              <span className="inline-flex items-center px-2 py-0.2 rounded-full text-[10px] font-medium bg-blue-50 text-blue-600 shrink-0 whitespace-nowrap">
                Rappels SMS
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3.5 bg-white p-4 sm:p-5 rounded-2xl border border-gray-200/90 shadow-2xs overflow-hidden">
          <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-gray-100 flex items-center justify-center shrink-0 text-amber-600">
            <XCircle className="w-5 h-5 sm:w-6 sm:h-6 text-amber-600" />
          </div>
          <div className="min-w-0 flex-1">
            <h4 className="text-2xl font-bold text-amber-600 font-mono tracking-tight">
              3
            </h4>
            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 mt-0.5">
              <span className="text-xs text-gray-500 truncate">À reprogrammer</span>
              <span className="inline-flex items-center px-2 py-0.2 rounded-full text-[10px] font-medium bg-amber-50 text-amber-700 shrink-0 whitespace-nowrap">
                CRC
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <HarmonizedTabs tabs={tabs} activeTabId={activeTabId} onTabChange={setActiveTabId} />

        <DataTable<AppointmentItem>
          toolbarActions={
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Filtrer patient, médecin..."
                className="pl-8 pr-3 py-1.5 text-xs border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-clinical-primary focus:bg-white bg-gray-50 text-gray-900 placeholder:text-gray-400 transition-all w-52 sm:w-60"
              />
            </div>
          }
          columns={columns}
          data={filteredAppointments}
          keyField="id"
          selectable
          selectedIds={selectedIds}
          onSelectionChange={setSelectedIds}
          pageSize={8}
          renderRowActions={(a, closeMenu) => (
            <>
              <button
                type="button"
                onClick={() => {
                  setAppointments(appointments.map(item => item.id === a.id ? { ...item, statut: 'arrive' } : item));
                  closeMenu();
                }}
                className="w-full px-4 py-2 text-xs flex items-center gap-2.5 text-emerald-800 font-medium hover:bg-emerald-50 cursor-pointer"
              >
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                <span>Marquer arrivé</span>
              </button>
              <button
                type="button"
                onClick={closeMenu}
                className="w-full px-4 py-2 text-xs flex items-center gap-2.5 text-gray-800 font-medium hover:bg-gray-50 cursor-pointer"
              >
                <Clock className="w-3.5 h-3.5 text-gray-500" />
                <span>Déplacer créneau</span>
              </button>
              <div className="border-t border-gray-100 my-1" />
              <button
                type="button"
                onClick={() => {
                  setAppointments(appointments.filter(item => item.id !== a.id));
                  closeMenu();
                }}
                className="w-full px-4 py-2 text-xs flex items-center gap-2.5 text-rose-600 font-medium hover:bg-rose-50 cursor-pointer"
              >
                <XCircle className="w-3.5 h-3.5 text-rose-500" />
                <span>Annuler RDV</span>
              </button>
            </>
          )}
        />
      </div>
      {/* Modale de prise de rendez-vous */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs"
              onClick={() => setIsModalOpen(false)}
            />

            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 15 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 15 }}
              className="relative w-full max-w-lg bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden z-10"
            >
              <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-slate-50/50">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-xl bg-clinical-primary flex items-center justify-center text-white">
                    <Calendar className="w-4 h-4" />
                  </div>
                  <div>
                    <h2 className="text-sm font-bold text-slate-900">Prendre un Rendez-vous</h2>
                    <p className="text-[11px] text-slate-500">Programmation consultation externe & rappel patient</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="p-1 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={handleCreateAppointment} className="p-6 space-y-4 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="font-semibold text-slate-700 block mb-1">
                      Nom complet du patient <span className="text-red-500 font-bold ml-0.5">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Ex: DORVAL, Pierre"
                      value={formData.patientNom}
                      onChange={(e) => setFormData({ ...formData, patientNom: e.target.value })}
                      className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-clinical-primary"
                    />
                  </div>

                  <div>
                    <label className="font-semibold text-slate-700 block mb-1">
                      Identifiant Patient (IPP) <span className="text-red-500 font-bold ml-0.5">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Ex: P-003891"
                      value={formData.ipp}
                      onChange={(e) => setFormData({ ...formData, ipp: e.target.value })}
                      className="w-full px-3 py-2 border border-slate-200 rounded-lg font-mono focus:outline-none focus:ring-2 focus:ring-clinical-primary"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="font-semibold text-slate-700 block mb-1">
                      Praticien consultant
                    </label>
                    <select
                      value={formData.praticien}
                      onChange={(e) => setFormData({ ...formData, praticien: e.target.value })}
                      className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-clinical-primary bg-white cursor-pointer"
                    >
                      <option value="Dr. V. Beaubrun">Dr. V. Beaubrun (Chirurgie)</option>
                      <option value="Dr. R. Jean-Louis">Dr. R. Jean-Louis (Médecine)</option>
                      <option value="Dr. E. Faustin">Dr. E. Faustin (Obstétrique)</option>
                      <option value="Dr. M. Joseph">Dr. M. Joseph (Urgences)</option>
                    </select>
                  </div>

                  <div>
                    <label className="font-semibold text-slate-700 block mb-1">
                      Heure de consultation
                    </label>
                    <input
                      type="text"
                      value={formData.heure}
                      onChange={(e) => setFormData({ ...formData, heure: e.target.value })}
                      className="w-full px-3 py-2 border border-slate-200 rounded-lg font-mono focus:outline-none focus:ring-2 focus:ring-clinical-primary"
                    />
                  </div>
                </div>

                <div>
                  <label className="font-semibold text-slate-700 block mb-1">
                    Motif de consultation
                  </label>
                  <input
                    type="text"
                    value={formData.motif}
                    onChange={(e) => setFormData({ ...formData, motif: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-clinical-primary"
                  />
                </div>

                <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="px-4 py-2 border border-slate-200 text-slate-700 rounded-xl hover:bg-slate-50 transition-colors cursor-pointer font-medium"
                  >
                    Annuler
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-clinical-primary hover:bg-clinical-primary-hover text-white rounded-xl font-semibold shadow-xs transition-colors cursor-pointer"
                  >
                    Confirmer le rendez-vous
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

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
