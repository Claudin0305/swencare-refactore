'use client';

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useApp } from '@/context/AppContext';
import { HarmonizedTabs } from '@/components/ui/HarmonizedTabs';
import { getNavigationForRole } from '@/data/navigationMatrix';
import {
  BedDouble,
  CheckCircle2,
  Clock,
  AlertCircle,
  Sparkles,
  Layers,
  ArrowRight,
  ShieldAlert,
  UserCheck,
  Check,
  Building,
  SprayCan
} from 'lucide-react';
import clsx from 'clsx';

interface BedItem {
  id: string;
  code: string;
  uf: string;
  room: string;
  type: string;
  status: 'libre' | 'occupe' | 'aNettoyer' | 'horsService';
  patient?: string;
  ipp?: string;
  duration?: string;
  isolationProtocol?: string;
}

interface BedRequest {
  id: string;
  patientNom: string;
  ipp: string;
  serviceOrigine: string;
  serviceCible: string;
  priorite: 'urgente' | 'standard';
  dateDemande: string;
}

const initialBeds: BedItem[] = [
  { id: '1', code: 'CHI-201-L1', uf: 'Chirurgie', room: 'Ch. 201', type: 'Chirurgie standard', status: 'occupe', patient: 'CÉLESTIN, M.', ipp: 'P-001294', duration: 'J+2' },
  { id: '2', code: 'CHI-201-L2', uf: 'Chirurgie', room: 'Ch. 201', type: 'Chirurgie standard', status: 'aNettoyer' },
  { id: '3', code: 'CHI-202-L1', uf: 'Chirurgie', room: 'Ch. 202', type: 'Chirurgie standard', status: 'libre' },
  { id: '4', code: 'MED-101-L1', uf: 'Médecine', room: 'Ch. 101', type: 'Médecine interne', status: 'occupe', patient: 'AUGUSTE, K.', ipp: 'P-003421', duration: 'J+4' },
  { id: '5', code: 'MED-101-L2', uf: 'Médecine', room: 'Ch. 101', type: 'Médecine interne', status: 'occupe', patient: 'BENOÎT, R.', ipp: 'P-002910', duration: 'J+1' },
  { id: '6', code: 'MED-102-L1', uf: 'Médecine', room: 'Ch. 102', type: 'Chambre Isolement', status: 'aNettoyer', isolationProtocol: 'Isolement Contact & Gouttelettes' },
  { id: '7', code: 'MAT-301-L1', uf: 'Maternité', room: 'Ch. 301', type: 'Suite de couches', status: 'occupe', patient: 'DORVAL, E.', ipp: 'P-002109', duration: 'J+1' },
  { id: '8', code: 'MAT-301-L2', uf: 'Maternité', room: 'Ch. 301', type: 'Suite de couches', status: 'libre' },
  { id: '9', code: 'SIN-001-L1', uf: 'Soins Intensifs', room: 'Box 1', type: 'Réanimation', status: 'occupe', patient: 'JEAN, M.', ipp: 'P-009941', duration: 'J+3' },
  { id: '10', code: 'SIN-001-L2', uf: 'Soins Intensifs', room: 'Box 2', type: 'Réanimation', status: 'libre' },
  { id: '11', code: 'PED-401-L1', uf: 'Pédiatrie', room: 'Ch. 401', type: 'Pédiatrie générale', status: 'aNettoyer' },
  { id: '12', code: 'PED-401-L2', uf: 'Pédiatrie', room: 'Ch. 401', type: 'Pédiatrie générale', status: 'libre' }
];

const mockRequests: BedRequest[] = [
  {
    id: 'req-1',
    patientNom: 'THEODORE, Paul',
    ipp: 'P-005128',
    serviceOrigine: 'Urgences',
    serviceCible: 'Soins Intensifs (Réanimation)',
    priorite: 'urgente',
    dateDemande: 'Il y a 25 min'
  },
  {
    id: 'req-2',
    patientNom: 'JOSEPH, Martine',
    ipp: 'P-004992',
    serviceOrigine: 'Salle d\'accouchement',
    serviceCible: 'Maternité (Suite de couches)',
    priorite: 'standard',
    dateDemande: 'Il y a 45 min'
  }
];

export function BedManagementModule() {
  const { user, activeTabId, setActiveTabId } = useApp();
  const navItems = getNavigationForRole(user.role);
  const currentNav = navItems.find((n) => n.id === 'lits');
  const tabs = currentNav?.tabs || [];

  const [beds, setBeds] = useState<BedItem[]>(initialBeds);
  const [requests, setRequests] = useState<BedRequest[]>(mockRequests);
  const [selectedUfFilter, setSelectedUfFilter] = useState<string>('tous');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  // Mettre à jour un lit de 'aNettoyer' vers 'libre'
  const handleMarkClean = (bedId: string) => {
    const targetBed = beds.find((b) => b.id === bedId);
    setBeds(
      beds.map((b) => (b.id === bedId ? { ...b, status: 'libre' } : b))
    );
    showToast(`Lit ${targetBed?.code} désinfecté et marqué disponible.`);
  };

  // Filtrage selon l'onglet actif
  const displayedBeds = useMemo(() => {
    if (activeTabId === 'a-nettoyer') {
      return beds.filter((b) => b.status === 'aNettoyer');
    }
    if (activeTabId === 'isolement') {
      return beds.filter((b) => b.type.toLowerCase().includes('isolement') || !!b.isolationProtocol);
    }
    if (activeTabId === 'cartographie') {
      if (selectedUfFilter === 'tous') return beds;
      return beds.filter((b) => b.uf.toLowerCase() === selectedUfFilter.toLowerCase());
    }
    return beds;
  }, [beds, activeTabId, selectedUfFilter]);

  const cleaningCount = useMemo(() => beds.filter((b) => b.status === 'aNettoyer').length, [beds]);
  const freeCount = useMemo(() => beds.filter((b) => b.status === 'libre').length, [beds]);
  const occupiedCount = useMemo(() => beds.filter((b) => b.status === 'occupe').length, [beds]);

  return (
    <div className="space-y-6 relative">
      {/* Toast moderne pour la gestion des lits (Remplace les alert()) */}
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

      {/* 1. EN-TÊTE DU MODULE */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-xl md:text-2xl font-bold text-slate-900 tracking-tight">
            Gestion des Lits & Capacité (ADM-05)
          </h1>
          <p className="text-xs text-slate-700 font-semibold mt-1">
            {user.siteName} · Vue temps réel et pilotage capacitaire par unité fonctionnelle
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs px-3 py-1 bg-slate-100 text-slate-700 font-medium rounded-lg border border-slate-200">
            Taux d'occupation : {Math.round((occupiedCount / beds.length) * 100)}%
          </span>
        </div>
      </div>

      {/* 2. CARTES KPI VALUE-FIRST TAILADMIN LOGISTICS */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {/* KPI 1 : Lits Occupés */}
        <div className="bg-white p-4 sm:p-5 rounded-2xl border border-gray-200/90 shadow-2xs flex items-center justify-between gap-3 overflow-hidden">
          <div className="min-w-0 flex-1">
            <span className="text-2xl font-bold text-gray-900 tracking-tight font-mono block">
              {occupiedCount}
            </span>
            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 mt-1">
              <span className="text-xs text-gray-500 font-medium truncate">
                sur {beds.length} lits
              </span>
              <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold bg-blue-50 text-blue-600 shrink-0 whitespace-nowrap">
                {Math.round((occupiedCount / beds.length) * 100)}% occupation
              </span>
            </div>
          </div>
          <div className="w-11 h-11 rounded-2xl bg-gray-50 border border-gray-100 flex items-center justify-center shrink-0">
            <BedDouble className="w-5 h-5 text-gray-600" />
          </div>
        </div>

        {/* KPI 2 : Lits Disponibles */}
        <div className="bg-white p-4 sm:p-5 rounded-2xl border border-gray-200/90 shadow-2xs flex items-center justify-between gap-3 overflow-hidden">
          <div className="min-w-0 flex-1">
            <span className="text-2xl font-bold text-emerald-600 tracking-tight font-mono block">
              {freeCount}
            </span>
            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 mt-1">
              <span className="text-xs text-gray-500 font-medium truncate">
                Lits disponibles
              </span>
              <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-50 text-emerald-600 shrink-0 whitespace-nowrap">
                Immédiats
              </span>
            </div>
          </div>
          <div className="w-11 h-11 rounded-2xl bg-emerald-50/60 border border-emerald-100/80 flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-5 h-5 text-emerald-600" />
          </div>
        </div>

        {/* KPI 3 : À Nettoyer / Libérés */}
        <div className="bg-white p-4 sm:p-5 rounded-2xl border border-gray-200/90 shadow-2xs flex items-center justify-between gap-3 overflow-hidden">
          <div className="min-w-0 flex-1">
            <span className="text-2xl font-bold text-amber-600 tracking-tight font-mono block">
              {cleaningCount}
            </span>
            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 mt-1">
              <span className="text-xs text-gray-500 font-medium truncate">
                À bio-nettoyer
              </span>
              <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold bg-amber-50 text-amber-700 shrink-0 whitespace-nowrap">
                File hôtelière
              </span>
            </div>
          </div>
          <div className="w-11 h-11 rounded-2xl bg-amber-50/60 border border-amber-100/80 flex items-center justify-center shrink-0">
            <SprayCan className="w-5 h-5 text-amber-600" />
          </div>
        </div>

        {/* KPI 4 : Affectations en attente */}
        <div className="bg-white p-4 sm:p-5 rounded-2xl border border-gray-200/90 shadow-2xs flex items-center justify-between gap-3 overflow-hidden">
          <div className="min-w-0 flex-1">
            <span className="text-2xl font-bold text-rose-600 tracking-tight font-mono block">
              {requests.length}
            </span>
            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 mt-1">
              <span className="text-xs text-gray-500 font-medium truncate">
                Attente mutation
              </span>
              <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold bg-rose-50 text-rose-700 shrink-0 whitespace-nowrap">
                Urgences → UF
              </span>
            </div>
          </div>
          <div className="w-11 h-11 rounded-2xl bg-rose-50/60 border border-rose-100/80 flex items-center justify-center shrink-0">
            <Clock className="w-5 h-5 text-rose-600" />
          </div>
        </div>
      </div>

      {/* 3. CONTENEUR ONGLETS HARMONISÉS */}
      <div className="bg-white rounded-2xl border border-gray-200/90 shadow-2xs p-2">
        <HarmonizedTabs
          tabs={tabs}
          activeTabId={activeTabId}
          onTabChange={setActiveTabId}
        />

        <div className="p-4 sm:p-5">
          {/* VUE 1 : CARTOGRAPHIE PAR SERVICE */}
          {activeTabId === 'cartographie' && (
            <div className="space-y-4">
              {/* Filtres par UF */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-gray-100">
                <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
                  <span className="text-[11px] font-semibold text-gray-400 mr-1">Service :</span>
                  {['tous', 'Chirurgie', 'Médecine', 'Maternité', 'Soins Intensifs', 'Pédiatrie'].map((uf) => (
                    <button
                      key={uf}
                      onClick={() => setSelectedUfFilter(uf)}
                      className={clsx(
                        'px-2.5 py-1 text-xs rounded-lg font-medium transition-colors cursor-pointer capitalize',
                        selectedUfFilter === uf
                          ? 'bg-clinical-primary text-white font-medium shadow-2xs'
                          : 'text-gray-600 hover:bg-gray-100'
                      )}
                    >
                      {uf}
                    </button>
                  ))}
                </div>

                {/* Légende */}
                <div className="flex items-center gap-3 text-xs">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                    <span className="text-gray-600 font-medium">Libre ({freeCount})</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-blue-500" />
                    <span className="text-gray-600 font-medium">Occupé ({occupiedCount})</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                    <span className="text-gray-600 font-medium">À nettoyer ({cleaningCount})</span>
                  </div>
                </div>
              </div>

              {/* Grille cartographique */}
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-3">
                {displayedBeds.map((bed) => renderBedCard(bed, handleMarkClean))}
              </div>
            </div>
          )}

          {/* VUE 2 : LITS À NETTOYER (File de travail hôtelière - RG-ADM05-02) */}
          {activeTabId === 'a-nettoyer' && (
            <div className="space-y-4">
              <div className="p-3.5 bg-amber-50/80 border border-amber-200 rounded-xl flex items-start gap-2.5 text-xs text-amber-900">
                <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold block">Règle de gestion RG-ADM05-02 :</span>
                  <span>
                    Un lit au statut « à nettoyer » ne peut pas être affecté à un nouveau patient. Le passage au statut « libre » est validé par l'agent hôtelier après bio-nettoyage.
                  </span>
                </div>
              </div>

              {displayedBeds.length === 0 ? (
                <div className="text-center py-10 text-slate-400 text-xs">
                  <CheckCircle2 className="w-8 h-8 text-emerald-500 mx-auto mb-2" />
                  <p className="font-bold text-slate-700">Aucun lit en attente de nettoyage</p>
                  <p className="text-[11px] text-slate-400">Tous les lits libérés ont été désinfectés et validés.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {displayedBeds.map((bed) => (
                    <div key={bed.id} className="p-4 bg-amber-50/40 border border-amber-200 rounded-2xl flex flex-col justify-between space-y-3">
                      <div>
                        <div className="flex items-center justify-between">
                          <span className="font-mono font-bold text-slate-900">{bed.code}</span>
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-400 text-amber-950">
                            À nettoyer
                          </span>
                        </div>
                        <p className="text-xs text-slate-600 mt-1">{bed.uf} · {bed.room} ({bed.type})</p>
                        <p className="text-[11px] text-amber-800 font-medium mt-1">
                          Libéré lors de la sortie administrative
                        </p>
                      </div>

                      <button
                        onClick={() => handleMarkClean(bed.id)}
                        className="w-full flex items-center justify-center gap-2 py-2 bg-[#0F52BA] hover:bg-[#0A3882] text-white text-xs font-semibold rounded-xl transition-colors cursor-pointer shadow-xs"
                      >
                        <Check className="w-3.5 h-3.5" />
                        <span>Valider nettoyage → Marquer libre</span>
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* VUE 3 : AFFECTATIONS EN ATTENTE */}
          {activeTabId === 'affectations' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between pb-2 border-b border-slate-200">
                <h3 className="text-xs font-bold text-slate-900">
                  Demandes d'affectation de lits en attente ({requests.length})
                </h3>
                <span className="text-[11px] text-[#0F52BA] font-bold">
                  {freeCount} lit(s) disponible(s) immédiatement
                </span>
              </div>

              <div className="divide-y divide-slate-100 border border-slate-200 rounded-xl overflow-hidden">
                {requests.map((req) => (
                  <div key={req.id} className="p-4 bg-white flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-slate-900 text-sm">{req.patientNom}</span>
                        <span className="font-mono text-slate-800 font-bold bg-slate-100 px-2 py-0.5 rounded">
                          {req.ipp}
                        </span>
                        {req.priorite === 'urgente' && (
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-red-100 text-red-800 border border-red-300">
                            Urgence vitale
                          </span>
                        )}
                      </div>
                      <p className="text-slate-800 mt-1.5 flex items-center gap-2 font-medium">
                        <span>Origine : <strong className="text-slate-900">{req.serviceOrigine}</strong></span>
                        <ArrowRight className="w-3.5 h-3.5 text-slate-600" />
                        <span>Destination : <strong className="text-[#0F52BA] font-bold">{req.serviceCible}</strong></span>
                      </p>
                      <p className="text-xs text-slate-600 font-semibold mt-1">{req.dateDemande}</p>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        showToast(`Lit attribué en ${req.serviceCible} pour ${req.patientNom}`);
                        setRequests(requests.filter((r) => r.id !== req.id));
                      }}
                      className="px-4 py-2 bg-[#0F52BA] hover:bg-[#0A3882] text-white text-xs font-bold rounded-xl shadow-xs cursor-pointer self-start sm:self-auto"
                    >
                      Affecter un lit libre
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* VUE 4 : ISOLEMENT & ÉQUIPEMENTS */}
          {activeTabId === 'isolement' && (
            <div className="space-y-4">
              <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl flex items-start gap-2.5 text-xs text-slate-800">
                <ShieldAlert className="w-4 h-4 text-[#0F52BA] shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold block">Chambres et Lits d'Isolement Sécurisés :</span>
                  <span>Gestion des contraintes de non-mixité, protocoles infectieux et monitorage avancé.</span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                {displayedBeds.map((bed) => renderBedCard(bed, handleMarkClean))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function renderBedCard(bed: BedItem, onMarkClean: (id: string) => void) {
  const isOccupied = bed.status === 'occupe';
  const isFree = bed.status === 'libre';
  const isCleaning = bed.status === 'aNettoyer';
  const isOut = bed.status === 'horsService';

  return (
    <div
      key={bed.id}
      className={clsx(
        'p-4 rounded-2xl border transition-all text-xs flex flex-col justify-between min-h-[148px]',
        isFree && 'bg-white border-gray-200/90 shadow-2xs hover:border-emerald-300',
        isOccupied && 'bg-white border-gray-200/90 shadow-2xs',
        isCleaning && 'bg-amber-50/40 border-amber-200/80 shadow-2xs',
        isOut && 'bg-gray-50 border-gray-200/80 opacity-60'
      )}
    >
      <div className="flex items-start justify-between gap-2">
        <div>
          <span className="font-mono font-bold text-gray-900 text-sm block">{bed.code}</span>
          <span className="text-[11px] text-gray-500 font-medium">{bed.uf} · {bed.room}</span>
        </div>
        <span
          className={clsx(
            'inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold tracking-wide whitespace-nowrap',
            isFree && 'bg-emerald-50 text-emerald-600',
            isOccupied && 'bg-blue-50 text-blue-600',
            isCleaning && 'bg-amber-50 text-amber-700 border border-amber-200/60',
            isOut && 'bg-gray-100 text-gray-600'
          )}
        >
          {isFree ? 'Libre' : isOccupied ? 'Occupé' : isCleaning ? 'À nettoyer' : 'Hors service'}
        </span>
      </div>

      <div className="mt-3 pt-2.5 border-t border-gray-100">
        {isOccupied ? (
          <div>
            <p className="font-semibold text-gray-900 truncate">{bed.patient}</p>
            <p className="text-[11px] text-gray-500 font-mono mt-0.5">{bed.ipp} · Séjour {bed.duration}</p>
          </div>
        ) : isCleaning ? (
          <div>
            <p className="text-[11px] text-amber-800 font-medium mb-2">Libéré il y a 35 min</p>
            <button
              onClick={() => onMarkClean(bed.id)}
              className="w-full text-xs py-1.5 px-3 bg-clinical-primary hover:bg-clinical-primary-hover text-white rounded-xl font-semibold transition-colors cursor-pointer shadow-2xs"
            >
              Valider nettoyage
            </button>
          </div>
        ) : isFree ? (
          <p className="text-[11px] text-emerald-600 font-medium">Prêt pour nouvelle admission</p>
        ) : (
          <p className="text-[11px] text-gray-400">Maintenance technique</p>
        )}
      </div>
    </div>
  );
}
