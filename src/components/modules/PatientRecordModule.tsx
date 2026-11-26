'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import {
  ShieldAlert,
  Sparkles,
  Plus,
  Check,
  FileText,
  Activity,
  Heart,
  Thermometer,
  Droplets,
  Clock,
  ArrowUpRight,
  ArrowDownRight,
  Eye,
  Download,
  Upload,
  CheckCircle2,
  Stethoscope,
  Pill,
  Send,
  ChevronRight,
  AlertCircle
} from 'lucide-react';
import clsx from 'clsx';

// Types des onglets du dossier patient
export type DossierTabId =
  | 'synthese'
  | 'constantes'
  | 'prescriptions'
  | 'resultats'
  | 'imagerie'
  | 'soins-infirmiers'
  | 'documents'
  | 'facturation';

interface DossierTab {
  id: DossierTabId;
  label: string;
}

const DOSSIER_TABS: DossierTab[] = [
  { id: 'synthese', label: 'Synthèse' },
  { id: 'constantes', label: 'Constantes' },
  { id: 'prescriptions', label: 'Prescriptions' },
  { id: 'resultats', label: 'Résultats' },
  { id: 'imagerie', label: 'Imagerie' },
  { id: 'soins-infirmiers', label: 'Soins infirmiers' },
  { id: 'documents', label: 'Documents' },
  { id: 'facturation', label: 'Facturation' },
];

export function PatientRecordModule() {
  const { user } = useApp();
  const [activeTab, setActiveTab] = useState<DossierTabId>('synthese');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  return (
    <div className="space-y-4">
      {/* 1. BANDEAU PATIENT PERSISTANT (STICKY HEADER HOSPITALIER) */}
      <div className="sticky top-16 z-20 bg-white/95 backdrop-blur-md rounded-2xl border border-gray-200/90 shadow-sticky-header p-4 sm:px-6 sm:py-4 transition-all">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          {/* Identité patient */}
          <div className="flex items-center gap-4 min-w-0">
            {/* Avatar patient clinique */}
            <div className="w-13 h-13 rounded-2xl bg-gradient-to-br from-slate-100 to-slate-200 border border-slate-200/80 flex flex-col items-center justify-center shrink-0 shadow-2xs text-slate-600">
              <span className="font-bold text-sm tracking-tight text-slate-700">ME</span>
              <span className="text-[9px] font-medium text-slate-400 uppercase -mt-0.5">DPI</span>
            </div>

            {/* Informations hiérarchisées en 2 lignes nettes */}
            <div className="min-w-0 space-y-1">
              {/* Ligne 1 : Nom, Démographie, IPP et Alerte vitale */}
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <h1 className="text-xl font-bold text-gray-900 tracking-tight">
                  Marie-Claude Estimé
                </h1>
                <span className="text-xs text-gray-500 font-normal">
                  F · 58 ans · 12/03/1968
                </span>
                <span className="px-2 py-0.5 rounded-md text-xs font-mono font-medium bg-gray-100 text-gray-700 border border-gray-200/80">
                  IPP 004 512 883
                </span>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-[#FEF2F2] text-[#DC2626] border border-[#FECACA] uppercase tracking-wider">
                  ALLERGIE PÉNICILLINE
                </span>
              </div>

              {/* Ligne 2 : Données du séjour */}
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-xs text-gray-500 font-normal">
                <span>Séjour <strong className="font-mono text-gray-800 font-medium">HOSP-2026-1184</strong></span>
                <span className="text-gray-300">·</span>
                <span>Lit <strong className="font-mono text-gray-800 font-medium">MED-2-14</strong></span>
                <span className="text-gray-300">·</span>
                <span>Entrée <strong className="text-gray-800 font-medium">02/08/2026 (J+4)</strong></span>
                <span className="text-gray-300">·</span>
                <span>Référent <strong className="text-gray-800 font-medium">Dr J. Pierre-Louis</strong></span>
              </div>
            </div>
          </div>

          {/* Boutons d'actions rapides du bandeau */}
          <div className="flex items-center gap-2.5 shrink-0 self-start lg:self-auto">
            <button
              type="button"
              onClick={() => showToast('Ouverture du module de prescription rapide CPOE')}
              className="px-4 py-2 bg-clinical-primary hover:bg-clinical-primary-hover text-white text-xs font-semibold rounded-xl shadow-2xs transition-all cursor-pointer"
            >
              Prescrire
            </button>
            <button
              type="button"
              onClick={() => showToast("Ouverture de l'éditeur de nouvelle observation")}
              className="px-3.5 py-2 bg-white hover:bg-gray-50 text-gray-700 border border-gray-200 rounded-xl text-xs font-semibold shadow-2xs transition-all cursor-pointer"
            >
              Nouvelle note
            </button>
            <button
              type="button"
              onClick={() => showToast("Assistant IA activé pour l'analyse du dossier")}
              className="px-3.5 py-2 bg-white hover:bg-gray-50 text-gray-700 border border-gray-200 rounded-xl text-xs font-semibold shadow-2xs transition-all cursor-pointer inline-flex items-center gap-1.5"
            >
              <Sparkles className="w-3.5 h-3.5 text-clinical-primary" />
              <span>Assistant IA</span>
            </button>
          </div>
        </div>
      </div>

      {/* 2. BARRE D'ONGLETS HARMONISÉS */}
      <div className="bg-white rounded-2xl border border-gray-200/90 shadow-2xs px-3 sm:px-4 py-2 overflow-x-auto hover-scrollbar">
        <div className="flex items-center gap-1 sm:gap-2 min-w-max border-b border-transparent">
          {DOSSIER_TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={clsx(
                  'px-3.5 py-2 text-xs font-semibold rounded-xl transition-all cursor-pointer whitespace-nowrap',
                  isActive
                    ? 'bg-clinical-secondary/10 text-clinical-secondary border-b-2 border-clinical-secondary font-bold'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                )}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* 3. GRILLE DE CONTENU PRINCIPALE : Colonne gauche persistante + Colonne droite dynamique */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* COLONNE GAUCHE PERSISTANTE (Antécédents, Traitement, Documents GED) */}
        <div className="lg:col-span-4 xl:col-span-3 space-y-4">
          {/* Card Antécédents */}
          <div className="bg-white rounded-2xl border border-gray-200/90 p-4 sm:p-5 shadow-2xs">
            <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3.5">
              Antécédents
            </h3>
            <ul className="space-y-3 text-xs">
              <li className="flex items-start gap-2.5">
                <span className="w-2 h-2 rounded-full bg-amber-500 mt-1.5 shrink-0" />
                <div>
                  <p className="font-bold text-gray-900">Hypertension artérielle</p>
                  <p className="text-gray-500 text-[11px]">Depuis 2014 · traitée</p>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="w-2 h-2 rounded-full bg-amber-500 mt-1.5 shrink-0" />
                <div>
                  <p className="font-bold text-gray-900">Diabète de type 2</p>
                  <p className="text-gray-500 text-[11px]">Depuis 2019 · équilibré</p>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="w-2 h-2 rounded-full bg-red-500 mt-1.5 shrink-0" />
                <div>
                  <p className="font-bold text-red-700">Allergie pénicilline</p>
                  <p className="text-gray-500 text-[11px]">Réaction cutanée 2021</p>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="w-2 h-2 rounded-full bg-amber-500 mt-1.5 shrink-0" />
                <div>
                  <p className="font-bold text-gray-900">Insuffisance rénale modérée</p>
                  <p className="text-gray-500 text-[11px]">DFG 48 mL/min · 2024</p>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="w-2 h-2 rounded-full bg-amber-500 mt-1.5 shrink-0" />
                <div>
                  <p className="font-bold text-gray-900">Cholécystectomie</p>
                  <p className="text-gray-500 text-[11px]">Intervention 2016</p>
                </div>
              </li>
            </ul>
          </div>

          {/* Card Traitement en cours */}
          <div className="bg-white rounded-2xl border border-gray-200/90 p-4 sm:p-5 shadow-2xs">
            <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3.5">
              Traitement en cours
            </h3>
            <ul className="space-y-3 text-xs">
              <div>
                <p className="font-bold text-gray-900">Amlodipine 5 mg</p>
                <p className="text-gray-500 text-[11px]">1 cp/j · matin</p>
              </div>
              <div>
                <p className="font-bold text-gray-900">Metformine 850 mg</p>
                <p className="text-gray-500 text-[11px]">2 cp/j · matin et soir</p>
              </div>
              <div>
                <p className="font-bold text-gray-900">Paracétamol 1 g</p>
                <p className="text-gray-500 text-[11px]">Si douleur · max 3 g/j</p>
              </div>
              <div>
                <p className="font-bold text-gray-900">Énoxaparine 4000 UI</p>
                <p className="text-gray-500 text-[11px]">1 inj./j · sous-cutanée</p>
              </div>
            </ul>
          </div>

          {/* Card Documents GED (toujours accessible) */}
          <div className="bg-white rounded-2xl border border-gray-200/90 p-4 sm:p-5 shadow-2xs">
            <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3.5">
              Documents (GED)
            </h3>
            <ul className="space-y-2.5 text-xs">
              <li className="flex items-center justify-between gap-2 p-1.5 hover:bg-gray-50 rounded-lg transition-colors">
                <div>
                  <p className="font-bold text-gray-900 text-xs">Compte rendu d'hospitalisation</p>
                  <p className="text-gray-500 text-[10px]">05/08/2026</p>
                </div>
                <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
              </li>
              <li className="flex items-center justify-between gap-2 p-1.5 hover:bg-gray-50 rounded-lg transition-colors">
                <div>
                  <p className="font-bold text-gray-900 text-xs">Radiographie thoracique</p>
                  <p className="text-gray-500 text-[10px]">03/08/2026</p>
                </div>
                <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
              </li>
              <li className="flex items-center justify-between gap-2 p-1.5 hover:bg-gray-50 rounded-lg transition-colors">
                <div>
                  <p className="font-bold text-gray-900 text-xs">Bilan biologique complet</p>
                  <p className="text-gray-500 text-[10px]">02/08/2026</p>
                </div>
                <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
              </li>
              <li className="flex items-center justify-between gap-2 p-1.5 hover:bg-gray-50 rounded-lg transition-colors">
                <div>
                  <p className="font-bold text-gray-900 text-xs">Consentement soins</p>
                  <p className="text-gray-500 text-[10px]">02/08/2026</p>
                </div>
                <span className="text-[10px] font-semibold text-amber-600 shrink-0">en file</span>
              </li>
            </ul>
          </div>
        </div>

        {/* COLONNE DROITE : VUE DÉTAILLÉE SELON L'ONGLET SÉLECTIONNÉ */}
        <div className="lg:col-span-8 xl:col-span-9 space-y-5">
          {/* 1. ONGLET SYNTHÈSE */}
          {activeTab === 'synthese' && (
            <div className="space-y-5">
              {/* Constantes & signes vitaux avec Sparklines */}
              <div className="bg-white rounded-2xl border border-gray-200/90 p-4 sm:p-5 shadow-2xs">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-sm font-bold text-gray-900">
                    Constantes & signes vitaux
                  </h3>
                  <span className="text-xs text-gray-500">7 derniers jours</span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
                  {/* TA */}
                  <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-100 flex flex-col justify-between">
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-gray-500 font-medium">TA</span>
                      <span className="text-base sm:text-lg font-bold font-mono text-gray-900">138/86</span>
                    </div>
                    <p className="text-[10px] text-gray-400 font-mono mt-0.5">mmHg · 08 h 10</p>
                    <svg className="w-full h-8 mt-2" viewBox="0 0 100 25" preserveAspectRatio="none">
                      <path d="M0,18 Q20,10 40,16 T80,12 T100,14" fill="none" stroke="#D97706" strokeWidth="2" strokeLinecap="round" />
                    </svg>
                  </div>

                  {/* FC */}
                  <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-100 flex flex-col justify-between">
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-gray-500 font-medium">FC</span>
                      <span className="text-base sm:text-lg font-bold font-mono text-gray-900">82</span>
                    </div>
                    <p className="text-[10px] text-gray-400 font-mono mt-0.5">bpm · 08 h 10</p>
                    <svg className="w-full h-8 mt-2" viewBox="0 0 100 25" preserveAspectRatio="none">
                      <path d="M0,15 Q25,8 50,15 T75,10 T100,12" fill="none" stroke="#0F52BA" strokeWidth="2" strokeLinecap="round" />
                    </svg>
                  </div>

                  {/* T° */}
                  <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-100 flex flex-col justify-between">
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-gray-500 font-medium">T°</span>
                      <span className="text-base sm:text-lg font-bold font-mono text-amber-600">37,8</span>
                    </div>
                    <p className="text-[10px] text-gray-400 font-mono mt-0.5">°C · 08 h 10</p>
                    <svg className="w-full h-8 mt-2" viewBox="0 0 100 25" preserveAspectRatio="none">
                      <path d="M0,8 Q30,12 60,18 T100,22" fill="none" stroke="#D97706" strokeWidth="2" strokeLinecap="round" />
                    </svg>
                  </div>

                  {/* SpO2 */}
                  <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-100 flex flex-col justify-between">
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-gray-500 font-medium">SpO2</span>
                      <span className="text-base sm:text-lg font-bold font-mono text-emerald-600">96</span>
                    </div>
                    <p className="text-[10px] text-gray-400 font-mono mt-0.5">% · 08 h 10</p>
                    <svg className="w-full h-8 mt-2" viewBox="0 0 100 25" preserveAspectRatio="none">
                      <path d="M0,20 Q30,18 60,12 T100,8" fill="none" stroke="#0D9488" strokeWidth="2" strokeLinecap="round" />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Notes cliniques & observations */}
              <div className="bg-white rounded-2xl border border-gray-200/90 p-4 sm:p-5 shadow-2xs">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-sm font-bold text-gray-900">
                    Notes cliniques & observations
                  </h3>
                  <button
                    type="button"
                    onClick={() => showToast('Ajout d\'une note clinique')}
                    className="text-xs font-semibold text-clinical-secondary hover:underline cursor-pointer"
                  >
                    + Ajouter
                  </button>
                </div>

                <div className="space-y-4">
                  {/* Note Dr Pierre-Louis */}
                  <div className="p-4 rounded-xl bg-slate-50/60 border border-gray-100 space-y-2.5">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-xs text-gray-900">Dr J. Pierre-Louis</span>
                        <span className="text-[11px] text-gray-500">06/08 · 08 h 25 · Observation médicale</span>
                      </div>
                      <span className="text-[11px] font-medium text-emerald-600">Synchronisé</span>
                    </div>
                    <p className="text-xs text-gray-700 leading-relaxed">
                      Amélioration clinique nette à J+4. Auscultation : quelques râles crépitants persistants en base droite, moins étendus qu'hier. Apyrexie non encore obtenue, T° 37,8 °C. Poursuite de l'antibiothérapie en cours, réévaluation à 48 h. Kinésithérapie respiratoire maintenue biquotidienne.
                    </p>
                    <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-teal-50 text-teal-700 border border-teal-200 text-[11px] font-medium">
                      <span>Codage CIM-10 proposé par IA · <strong>J18.9</strong> · confiance 0,88 — à valider</span>
                    </div>
                  </div>

                  {/* Note Infirmier */}
                  <div className="p-4 rounded-xl bg-slate-50/60 border border-gray-100 space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-xs text-gray-900">M. Charles, IDE</span>
                        <span className="text-[11px] text-gray-500">06/08 · 06 h 40 · Transmission ciblée</span>
                      </div>
                      <span className="text-[11px] font-medium text-emerald-600">Synchronisé</span>
                    </div>
                    <p className="text-xs text-gray-700 leading-relaxed">
                      Nuit calme, patiente reposée. Constantes relevées à 06 h. Prise du traitement complète. Autonomie au fauteuil retrouvée, marche accompagnée sur 20 mètres.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 2. ONGLET CONSTANTES */}
          {activeTab === 'constantes' && (
            <div className="space-y-5">
              {/* Courbes de surveillance */}
              <div className="bg-white rounded-2xl border border-gray-200/90 p-4 sm:p-5 shadow-2xs">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-sm font-bold text-gray-900">Courbes de surveillance</h3>
                  <span className="text-xs text-gray-500">7 derniers jours · 3 relevés par jour</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-100">
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-gray-600 font-medium">Tension artérielle (cible &lt; 140/90)</span>
                      <span className="text-base font-bold font-mono text-amber-600">138/86 <span className="text-xs font-normal text-gray-500">mmHg</span></span>
                    </div>
                    <svg className="w-full h-14 mt-3" viewBox="0 0 200 40" preserveAspectRatio="none">
                      <path d="M0,25 Q40,15 80,22 T160,18 T200,20" fill="none" stroke="#D97706" strokeWidth="2.5" />
                    </svg>
                  </div>

                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-100">
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-gray-600 font-medium">Fréquence cardiaque (60 – 100)</span>
                      <span className="text-base font-bold font-mono text-gray-900">82 <span className="text-xs font-normal text-gray-500">bpm</span></span>
                    </div>
                    <svg className="w-full h-14 mt-3" viewBox="0 0 200 40" preserveAspectRatio="none">
                      <path d="M0,20 Q50,10 100,22 T150,14 T200,16" fill="none" stroke="#0F52BA" strokeWidth="2.5" />
                    </svg>
                  </div>

                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-100">
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-gray-600 font-medium">Température (36,0 – 37,5)</span>
                      <span className="text-base font-bold font-mono text-amber-600">37,8 <span className="text-xs font-normal text-gray-500">°C</span></span>
                    </div>
                    <svg className="w-full h-14 mt-3" viewBox="0 0 200 40" preserveAspectRatio="none">
                      <path d="M0,15 Q60,20 120,28 T200,32" fill="none" stroke="#D97706" strokeWidth="2.5" />
                    </svg>
                  </div>

                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-100">
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-gray-600 font-medium">Saturation (≥ 95)</span>
                      <span className="text-base font-bold font-mono text-emerald-600">96 <span className="text-xs font-normal text-gray-500">%</span></span>
                    </div>
                    <svg className="w-full h-14 mt-3" viewBox="0 0 200 40" preserveAspectRatio="none">
                      <path d="M0,30 Q60,24 120,18 T200,12" fill="none" stroke="#0D9488" strokeWidth="2.5" />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Tableau des relevés */}
              <div className="bg-white rounded-2xl border border-gray-200/90 p-4 sm:p-5 shadow-2xs">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-sm font-bold text-gray-900">Relevés</h3>
                  <button
                    type="button"
                    onClick={() => showToast('Ouverture saisie relevé de constantes')}
                    className="px-3 py-1.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold rounded-xl shadow-2xs transition-colors cursor-pointer"
                  >
                    Saisir un relevé
                  </button>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-xs text-left">
                    <thead className="bg-slate-50 text-gray-500 font-bold uppercase tracking-wider text-[11px] border-b border-gray-100">
                      <tr>
                        <th className="py-2.5 px-3">Date</th>
                        <th className="py-2.5 px-3">TA</th>
                        <th className="py-2.5 px-3">FC</th>
                        <th className="py-2.5 px-3">T°</th>
                        <th className="py-2.5 px-3">SpO2</th>
                        <th className="py-2.5 px-3">Douleur</th>
                        <th className="py-2.5 px-3">Saisi par</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      <tr>
                        <td className="py-2.5 px-3 font-mono text-gray-600">06/08 · 08 h 10</td>
                        <td className="py-2.5 px-3 font-mono font-bold text-amber-600">138/86</td>
                        <td className="py-2.5 px-3 font-mono">82</td>
                        <td className="py-2.5 px-3 font-mono font-bold text-amber-600">37,8</td>
                        <td className="py-2.5 px-3 font-mono">96 %</td>
                        <td className="py-2.5 px-3 font-mono">2</td>
                        <td className="py-2.5 px-3 text-gray-700">M. Charles</td>
                      </tr>
                      <tr>
                        <td className="py-2.5 px-3 font-mono text-gray-600">06/08 · 06 h 00</td>
                        <td className="py-2.5 px-3 font-mono font-bold text-gray-900">134/84</td>
                        <td className="py-2.5 px-3 font-mono">78</td>
                        <td className="py-2.5 px-3 font-mono">37,6</td>
                        <td className="py-2.5 px-3 font-mono">97 %</td>
                        <td className="py-2.5 px-3 font-mono">1</td>
                        <td className="py-2.5 px-3 text-gray-700">M. Charles</td>
                      </tr>
                      <tr>
                        <td className="py-2.5 px-3 font-mono text-gray-600">05/08 · 20 h 00</td>
                        <td className="py-2.5 px-3 font-mono font-bold text-amber-600">142/88</td>
                        <td className="py-2.5 px-3 font-mono">88</td>
                        <td className="py-2.5 px-3 font-mono font-bold text-amber-600">38,1</td>
                        <td className="py-2.5 px-3 font-mono">95 %</td>
                        <td className="py-2.5 px-3 font-mono">3</td>
                        <td className="py-2.5 px-3 text-gray-700">M. Charles</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* 3. ONGLET PRESCRIPTIONS */}
          {activeTab === 'prescriptions' && (
            <div className="space-y-5">
              <div className="bg-white rounded-2xl border border-gray-200/90 p-4 sm:p-5 shadow-2xs">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-sm font-bold text-gray-900">Prescriptions actives</h3>
                  <button
                    type="button"
                    onClick={() => showToast('Ajout d\'une nouvelle prescription')}
                    className="px-3.5 py-1.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold rounded-xl shadow-2xs transition-colors cursor-pointer"
                  >
                    Nouvelle prescription
                  </button>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-xs text-left">
                    <thead className="bg-slate-50 text-gray-500 font-bold uppercase tracking-wider text-[11px] border-b border-gray-100">
                      <tr>
                        <th className="py-2.5 px-3">Produit</th>
                        <th className="py-2.5 px-3">Posologie</th>
                        <th className="py-2.5 px-3">Voie</th>
                        <th className="py-2.5 px-3">Prescripteur</th>
                        <th className="py-2.5 px-3">Statut</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      <tr>
                        <td className="py-3 px-3">
                          <p className="font-bold text-gray-900">Ceftriaxone 1 g</p>
                          <p className="text-gray-500 text-[11px]">Poudre pour solution injectable</p>
                        </td>
                        <td className="py-3 px-3 font-medium">1 g × 1/j</td>
                        <td className="py-3 px-3 font-mono text-gray-700">IV</td>
                        <td className="py-3 px-3 text-gray-700">Dr J. P.-L.</td>
                        <td className="py-3 px-3">
                          <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-50 text-emerald-700">
                            En cours
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td className="py-3 px-3">
                          <p className="font-bold text-gray-900">Paracétamol 1 g</p>
                          <p className="text-gray-500 text-[11px]">Comprimé effervescent</p>
                        </td>
                        <td className="py-3 px-3 font-medium">Si T° &gt; 38,5 · max 3/j</td>
                        <td className="py-3 px-3 font-mono text-gray-700">Per os</td>
                        <td className="py-3 px-3 text-gray-700">Dr J. P.-L.</td>
                        <td className="py-3 px-3">
                          <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-50 text-emerald-700">
                            En cours
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td className="py-3 px-3">
                          <p className="font-bold text-gray-900">Énoxaparine 4000 UI</p>
                          <p className="text-gray-500 text-[11px]">Seringue préremplie</p>
                        </td>
                        <td className="py-3 px-3 font-medium">1 inj./j · 20 h</td>
                        <td className="py-3 px-3 font-mono text-gray-700">SC</td>
                        <td className="py-3 px-3 text-gray-700">Dr J. P.-L.</td>
                        <td className="py-3 px-3">
                          <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-50 text-emerald-700">
                            En cours
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td className="py-3 px-3">
                          <p className="font-bold text-gray-900">Amlodipine 5 mg</p>
                          <p className="text-gray-500 text-[11px]">Comprimé</p>
                        </td>
                        <td className="py-3 px-3 font-medium">1 cp/j · matin</td>
                        <td className="py-3 px-3 font-mono text-gray-700">Per os</td>
                        <td className="py-3 px-3 text-gray-700">Traitement personnel</td>
                        <td className="py-3 px-3">
                          <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-blue-50 text-blue-700">
                            Poursuivi
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td className="py-3 px-3">
                          <p className="font-bold text-gray-900">Metformine 850 mg</p>
                          <p className="text-gray-500 text-[11px]">Comprimé</p>
                        </td>
                        <td className="py-3 px-3 font-medium">2 cp/j</td>
                        <td className="py-3 px-3 font-mono text-gray-700">Per os</td>
                        <td className="py-3 px-3 text-gray-700">Traitement personnel</td>
                        <td className="py-3 px-3">
                          <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-amber-50 text-amber-700">
                            Suspendu
                          </span>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Plan d'administration du jour */}
              <div className="bg-white rounded-2xl border border-gray-200/90 p-4 sm:p-5 shadow-2xs">
                <h3 className="text-sm font-bold text-gray-900 mb-3.5">
                  Plan d'administration du jour
                </h3>
                <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 border border-slate-100 text-xs">
                  <span className="font-bold font-mono text-gray-900">08:00</span>
                  <span className="text-gray-700">Ceftriaxone 1 g IV</span>
                  <span className="ml-auto text-emerald-600 font-medium">Administré</span>
                </div>
              </div>
            </div>
          )}

          {/* 4. ONGLET RÉSULTATS */}
          {activeTab === 'resultats' && (
            <div className="space-y-5">
              {/* Bilan inflammatoire */}
              <div className="bg-white rounded-2xl border border-gray-200/90 p-4 sm:p-5 shadow-2xs">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="text-sm font-bold text-gray-900">Bilan inflammatoire</h3>
                    <p className="text-xs text-gray-500">05/08/2026 · 07 h 20 · Laboratoire central</p>
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-600">
                    Validé
                  </span>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-xs text-left">
                    <thead className="bg-slate-50 text-gray-500 font-bold uppercase tracking-wider text-[11px] border-b border-gray-100">
                      <tr>
                        <th className="py-2.5 px-3">Analyse</th>
                        <th className="py-2.5 px-3">Résultat</th>
                        <th className="py-2.5 px-3">Référence</th>
                        <th className="py-2.5 px-3">Antérieur</th>
                        <th className="py-2.5 px-3">Écart</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 font-mono">
                      <tr>
                        <td className="py-2.5 px-3 font-sans font-medium text-gray-900">CRP</td>
                        <td className="py-2.5 px-3 font-bold text-amber-600">52 mg/L</td>
                        <td className="py-2.5 px-3 text-gray-600">&lt; 5 mg/L</td>
                        <td className="py-2.5 px-3 text-gray-500">84</td>
                        <td className="py-2.5 px-3 text-emerald-600">-32</td>
                      </tr>
                      <tr>
                        <td className="py-2.5 px-3 font-sans font-medium text-gray-900">Leucocytes</td>
                        <td className="py-2.5 px-3 font-bold text-amber-600">11 200 /mm³</td>
                        <td className="py-2.5 px-3 text-gray-600">4 000 – 10 000</td>
                        <td className="py-2.5 px-3 text-gray-500">14 800</td>
                        <td className="py-2.5 px-3 text-emerald-600">-3 600</td>
                      </tr>
                      <tr>
                        <td className="py-2.5 px-3 font-sans font-medium text-gray-900">Polynucléaires neutrophiles</td>
                        <td className="py-2.5 px-3 font-bold text-amber-600">78 %</td>
                        <td className="py-2.5 px-3 text-gray-600">45 – 70 %</td>
                        <td className="py-2.5 px-3 text-gray-500">84 %</td>
                        <td className="py-2.5 px-3 text-emerald-600">-6</td>
                      </tr>
                      <tr>
                        <td className="py-2.5 px-3 font-sans font-medium text-gray-900">Procalcitonine</td>
                        <td className="py-2.5 px-3 font-bold text-gray-900">0,42 ng/mL</td>
                        <td className="py-2.5 px-3 text-gray-600">&lt; 0,5 ng/mL</td>
                        <td className="py-2.5 px-3 text-gray-500">1,10</td>
                        <td className="py-2.5 px-3 text-emerald-600">-0,68</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Fonction rénale et ionogramme */}
              <div className="bg-white rounded-2xl border border-gray-200/90 p-4 sm:p-5 shadow-2xs">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="text-sm font-bold text-gray-900">Fonction rénale et ionogramme</h3>
                    <p className="text-xs text-gray-500">05/08/2026 · 07 h 20 · Laboratoire central</p>
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-600">
                    Validé
                  </span>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-xs text-left">
                    <thead className="bg-slate-50 text-gray-500 font-bold uppercase tracking-wider text-[11px] border-b border-gray-100">
                      <tr>
                        <th className="py-2.5 px-3">Analyse</th>
                        <th className="py-2.5 px-3">Résultat</th>
                        <th className="py-2.5 px-3">Référence</th>
                        <th className="py-2.5 px-3">Antérieur</th>
                        <th className="py-2.5 px-3">Écart</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 font-mono">
                      <tr>
                        <td className="py-2.5 px-3 font-sans font-medium text-gray-900">Créatinine</td>
                        <td className="py-2.5 px-3 font-bold text-amber-600">13,8 mg/L</td>
                        <td className="py-2.5 px-3 text-gray-600">6 – 11 mg/L</td>
                        <td className="py-2.5 px-3 text-gray-500">13,4</td>
                        <td className="py-2.5 px-3 text-amber-600">+0,4</td>
                      </tr>
                      <tr>
                        <td className="py-2.5 px-3 font-sans font-medium text-gray-900">DFG estimé</td>
                        <td className="py-2.5 px-3 font-bold text-amber-600">48 mL/min</td>
                        <td className="py-2.5 px-3 text-gray-600">&gt; 60 mL/min</td>
                        <td className="py-2.5 px-3 text-gray-500">49</td>
                        <td className="py-2.5 px-3 text-amber-600">-1</td>
                      </tr>
                      <tr>
                        <td className="py-2.5 px-3 font-sans font-medium text-gray-900">Sodium</td>
                        <td className="py-2.5 px-3 font-bold text-gray-900">138 mmol/L</td>
                        <td className="py-2.5 px-3 text-gray-600">135 – 145</td>
                        <td className="py-2.5 px-3 text-gray-500">137</td>
                        <td className="py-2.5 px-3 text-emerald-600">+1</td>
                      </tr>
                      <tr>
                        <td className="py-2.5 px-3 font-sans font-medium text-gray-900">Potassium</td>
                        <td className="py-2.5 px-3 font-bold text-gray-900">4,2 mmol/L</td>
                        <td className="py-2.5 px-3 text-gray-600">3,5 – 5,0</td>
                        <td className="py-2.5 px-3 text-gray-500">4,0</td>
                        <td className="py-2.5 px-3 text-emerald-600">+0,2</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* 5. ONGLET IMAGERIE */}
          {activeTab === 'imagerie' && (
            <div className="space-y-5">
              <div className="bg-white rounded-2xl border border-gray-200/90 p-4 sm:p-5 shadow-2xs">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-sm font-bold text-gray-900">Examens d'imagerie</h3>
                  <button
                    type="button"
                    onClick={() => showToast('Demande d\'examen d\'imagerie')}
                    className="px-3.5 py-1.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold rounded-xl shadow-2xs transition-colors cursor-pointer"
                  >
                    Demander un examen
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <div className="h-32 rounded-xl bg-slate-900 text-slate-400 border border-slate-800 flex items-center justify-center font-mono text-xs shadow-inner">
                      série DICOM
                    </div>
                    <p className="font-bold text-xs text-gray-900">Radiographie thoracique</p>
                    <p className="text-[11px] text-gray-500">03/08/2026 · RX · 2 clichés</p>
                    <span className="inline-block text-[10px] font-semibold text-emerald-600">Compte rendu validé</span>
                  </div>

                  <div className="space-y-2">
                    <div className="h-32 rounded-xl bg-slate-900 text-slate-400 border border-slate-800 flex items-center justify-center font-mono text-xs shadow-inner">
                      série DICOM
                    </div>
                    <p className="font-bold text-xs text-gray-900">Radiographie thoracique</p>
                    <p className="text-[11px] text-gray-500">02/08/2026 · RX · 1 cliché</p>
                    <span className="inline-block text-[10px] font-semibold text-emerald-600">Compte rendu validé</span>
                  </div>

                  <div className="space-y-2">
                    <div className="h-32 rounded-xl bg-slate-900 text-slate-400 border border-slate-800 flex items-center justify-center font-mono text-xs shadow-inner">
                      série DICOM
                    </div>
                    <p className="font-bold text-xs text-gray-900">Échographie abdominale</p>
                    <p className="text-[11px] text-gray-500">02/08/2026 · US · 14 images</p>
                    <span className="inline-block text-[10px] font-semibold text-emerald-600">Compte rendu validé</span>
                  </div>
                </div>
              </div>

              {/* Compte rendu détaillé */}
              <div className="bg-white rounded-2xl border border-gray-200/90 p-4 sm:p-5 shadow-2xs space-y-3">
                <div>
                  <h3 className="text-sm font-bold text-gray-900">Compte rendu — radiographie thoracique du 03/08</h3>
                  <p className="text-xs text-gray-500">Dr A. Fontaine · radiologue · validé le 03/08/2026 à 16 h 40</p>
                </div>
                <p className="text-xs text-gray-700 leading-relaxed">
                  Opacité alvéolaire de la base droite, sans épanchement pleural associé. Silhouette cardiaque de taille normale. Pas de pneumothorax. Comparaison avec le cliché du 02/08 : extension stable. Conclusion : foyer de pneumopathie basale droite, contrôle recommandé à 7 jours si évolution clinique défavorable.
                </p>
                <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-gray-100 text-xs">
                  <span className="text-gray-500 text-[11px]">Dose délivrée 0,08 mSv · cumul séjour 0,14 mSv</span>
                  <button
                    type="button"
                    onClick={() => showToast('Ouverture de la visionneuse PACS')}
                    className="text-xs font-semibold text-clinical-secondary hover:underline cursor-pointer"
                  >
                    Ouvrir dans la visionneuse PACS
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* 6. ONGLET SOINS INFIRMIERS */}
          {activeTab === 'soins-infirmiers' && (
            <div className="space-y-5">
              {/* Plan de soins */}
              <div className="bg-white rounded-2xl border border-gray-200/90 p-4 sm:p-5 shadow-2xs">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-sm font-bold text-gray-900">Plan de soins personnalisé</h3>
                  <span className="text-xs text-gray-500">Mis à jour le 05/08 par M. Charles, IDE</span>
                </div>

                <div className="space-y-3 text-xs">
                  <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-100">
                    <div className="flex items-center gap-3">
                      <span className="w-4 h-4 rounded bg-emerald-600 flex items-center justify-center text-white text-[10px]">✓</span>
                      <div>
                        <p className="font-bold text-gray-900">Surveillance des constantes toutes les 6 heures</p>
                        <p className="text-[11px] text-gray-500">TA, FC, T°, SpO2 · relevé infirmier</p>
                      </div>
                    </div>
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-50 text-emerald-700">Actif</span>
                  </div>

                  <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-100">
                    <div className="flex items-center gap-3">
                      <span className="w-4 h-4 rounded bg-emerald-600 flex items-center justify-center text-white text-[10px]">✓</span>
                      <div>
                        <p className="font-bold text-gray-900">Kinésithérapie respiratoire</p>
                        <p className="text-[11px] text-gray-500">Biquotidienne · matin et après-midi</p>
                      </div>
                    </div>
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-50 text-emerald-700">Actif</span>
                  </div>

                  <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-100">
                    <div className="flex items-center gap-3">
                      <span className="w-4 h-4 rounded bg-emerald-600 flex items-center justify-center text-white text-[10px]">✓</span>
                      <div>
                        <p className="font-bold text-gray-900">Lever et marche accompagnée</p>
                        <p className="text-[11px] text-gray-500">Deux fois par jour, selon tolérance</p>
                      </div>
                    </div>
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-50 text-emerald-700">Actif</span>
                  </div>

                  <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-100">
                    <div className="flex items-center gap-3">
                      <span className="w-4 h-4 rounded bg-emerald-600 flex items-center justify-center text-white text-[10px]">✓</span>
                      <div>
                        <p className="font-bold text-gray-900">Surveillance du point de perfusion</p>
                        <p className="text-[11px] text-gray-500">À chaque administration IV</p>
                      </div>
                    </div>
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-50 text-emerald-700">Actif</span>
                  </div>

                  <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-100">
                    <div className="flex items-center gap-3">
                      <span className="w-4 h-4 rounded border border-gray-300" />
                      <div>
                        <p className="font-bold text-gray-900">Éducation à la sortie</p>
                        <p className="text-[11px] text-gray-500">À initier à J+5</p>
                      </div>
                    </div>
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-blue-50 text-blue-700">Planifié</span>
                  </div>
                </div>
              </div>

              {/* Transmissions ciblées */}
              <div className="bg-white rounded-2xl border border-gray-200/90 p-4 sm:p-5 shadow-2xs space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold text-gray-900">Transmissions ciblées</h3>
                  <button
                    type="button"
                    onClick={() => showToast('Nouvelle transmission ciblée')}
                    className="text-xs font-semibold text-clinical-secondary hover:underline cursor-pointer"
                  >
                    + Transmettre
                  </button>
                </div>
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-100 text-xs space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-gray-900">Hyperthermie</span>
                    <span className="text-[11px] text-gray-500">M. Charles, IDE · 06/08 · 06 h 40</span>
                  </div>
                  <p className="text-gray-700">
                    <strong>Données :</strong> T° 37,8 °C au relevé de 06 h, patiente sans frisson. — <strong>Actions :</strong> antipyrétique non administré. — <strong>Résultats :</strong> Température en baisse.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* 7. ONGLET DOCUMENTS */}
          {activeTab === 'documents' && (
            <div className="bg-white rounded-2xl border border-gray-200/90 p-4 sm:p-5 shadow-2xs">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-sm font-bold text-gray-900">Gestion électronique des documents</h3>
                  <p className="text-xs text-gray-500">9 documents · 1 en file de synchronisation</p>
                </div>
                <button
                  type="button"
                  onClick={() => showToast('Dépôt d\'un nouveau document (GED)')}
                  className="px-3.5 py-1.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold rounded-xl shadow-2xs transition-colors cursor-pointer"
                >
                  Déposer un document
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-xs text-left">
                  <thead className="bg-slate-50 text-gray-500 font-bold uppercase tracking-wider text-[11px] border-b border-gray-100">
                    <tr>
                      <th className="py-2.5 px-3">Document</th>
                      <th className="py-2.5 px-3">Type</th>
                      <th className="py-2.5 px-3">Auteur</th>
                      <th className="py-2.5 px-3">Date</th>
                      <th className="py-2.5 px-3">Synchro</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    <tr>
                      <td className="py-2.5 px-3 font-bold text-gray-900">Compte rendu d'hospitalisation</td>
                      <td className="py-2.5 px-3 text-gray-600">Compte rendu</td>
                      <td className="py-2.5 px-3 text-gray-700">Dr J. Pierre-Louis</td>
                      <td className="py-2.5 px-3 font-mono text-gray-500">05/08/2026</td>
                      <td className="py-2.5 px-3 font-medium text-emerald-600">Synchronisé</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-3 font-bold text-gray-900">Compte rendu radiologique</td>
                      <td className="py-2.5 px-3 text-gray-600">Compte rendu</td>
                      <td className="py-2.5 px-3 text-gray-700">Dr A. Fontaine</td>
                      <td className="py-2.5 px-3 font-mono text-gray-500">03/08/2026</td>
                      <td className="py-2.5 px-3 font-medium text-emerald-600">Synchronisé</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-3 font-bold text-gray-900">Radiographie thoracique</td>
                      <td className="py-2.5 px-3 text-gray-600">Imagerie</td>
                      <td className="py-2.5 px-3 text-gray-700">Service imagerie</td>
                      <td className="py-2.5 px-3 font-mono text-gray-500">03/08/2026</td>
                      <td className="py-2.5 px-3 font-medium text-emerald-600">Synchronisé</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-3 font-bold text-gray-900">Bilan biologique complet</td>
                      <td className="py-2.5 px-3 text-gray-600">Résultat</td>
                      <td className="py-2.5 px-3 text-gray-700">Laboratoire central</td>
                      <td className="py-2.5 px-3 font-mono text-gray-500">02/08/2026</td>
                      <td className="py-2.5 px-3 font-medium text-emerald-600">Synchronisé</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-3 font-bold text-gray-900">Échographie abdominale</td>
                      <td className="py-2.5 px-3 text-gray-600">Imagerie</td>
                      <td className="py-2.5 px-3 text-gray-700">Service imagerie</td>
                      <td className="py-2.5 px-3 font-mono text-gray-500">02/08/2026</td>
                      <td className="py-2.5 px-3 font-medium text-emerald-600">Synchronisé</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-3 font-bold text-gray-900">Consentement soins</td>
                      <td className="py-2.5 px-3 text-gray-600">Administratif</td>
                      <td className="py-2.5 px-3 text-gray-700">Accueil — S. Delva</td>
                      <td className="py-2.5 px-3 font-mono text-gray-500">02/08/2026</td>
                      <td className="py-2.5 px-3 font-medium text-amber-600">En file</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-3 font-bold text-gray-900">Attestation d'assurance</td>
                      <td className="py-2.5 px-3 text-gray-600">Administratif</td>
                      <td className="py-2.5 px-3 text-gray-700">Accueil — S. Delva</td>
                      <td className="py-2.5 px-3 font-mono text-gray-500">02/08/2026</td>
                      <td className="py-2.5 px-3 font-medium text-emerald-600">Synchronisé</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* 8. ONGLET FACTURATION */}
          {activeTab === 'facturation' && (
            <div className="space-y-5">
              {/* 3 Cartes KPIs Value-First (TailAdmin Logistics standard) */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="p-4 sm:p-5 rounded-2xl bg-white border border-gray-200/90 shadow-2xs">
                  <p className="text-xs font-bold text-gray-500 uppercase tracking-wider">Total du séjour</p>
                  <p className="text-2xl font-bold font-mono text-gray-900 mt-1">68 400 HTG</p>
                  <p className="text-xs text-gray-500 mt-1">4 jours facturés sur 4</p>
                </div>

                <div className="p-4 sm:p-5 rounded-2xl bg-white border border-gray-200/90 shadow-2xs">
                  <p className="text-xs font-bold text-gray-500 uppercase tracking-wider">Part assurance</p>
                  <p className="text-2xl font-bold font-mono text-emerald-600 mt-1">54 720 HTG</p>
                  <p className="text-xs text-gray-500 mt-1">AIC · 80 % · accord obtenu</p>
                </div>

                <div className="p-4 sm:p-5 rounded-2xl bg-white border border-gray-200/90 shadow-2xs">
                  <p className="text-xs font-bold text-gray-500 uppercase tracking-wider">Reste à charge</p>
                  <p className="text-2xl font-bold font-mono text-amber-600 mt-1">13 680 HTG</p>
                  <p className="text-xs text-gray-500 mt-1">À régler à la sortie</p>
                </div>
              </div>

              {/* Actes et prestations du séjour */}
              <div className="bg-white rounded-2xl border border-gray-200/90 p-4 sm:p-5 shadow-2xs">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-sm font-bold text-gray-900">Actes et prestations du séjour</h3>
                  <span className="text-xs text-gray-500 font-mono">Séjour HOSP-2026-1184</span>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-xs text-left">
                    <thead className="bg-slate-50 text-gray-500 font-bold uppercase tracking-wider text-[11px] border-b border-gray-100">
                      <tr>
                        <th className="py-2.5 px-3">Date</th>
                        <th className="py-2.5 px-3">Prestation</th>
                        <th className="py-2.5 px-3">Quantité</th>
                        <th className="py-2.5 px-3">Montant</th>
                        <th className="py-2.5 px-3">Statut</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      <tr>
                        <td className="py-2.5 px-3 font-mono text-gray-500">02/08</td>
                        <td className="py-2.5 px-3 font-bold text-gray-900">Admission et frais de dossier</td>
                        <td className="py-2.5 px-3 font-mono">1</td>
                        <td className="py-2.5 px-3 font-mono font-bold text-gray-900">2 500</td>
                        <td className="py-2.5 px-3 font-semibold text-emerald-600">Facturé</td>
                      </tr>
                      <tr>
                        <td className="py-2.5 px-3 font-mono text-gray-500">02/08</td>
                        <td className="py-2.5 px-3 font-bold text-gray-900">Journée d'hospitalisation — médecine</td>
                        <td className="py-2.5 px-3 font-mono">4</td>
                        <td className="py-2.5 px-3 font-mono font-bold text-gray-900">32 000</td>
                        <td className="py-2.5 px-3 font-semibold text-emerald-600">Facturé</td>
                      </tr>
                      <tr>
                        <td className="py-2.5 px-3 font-mono text-gray-500">02/08</td>
                        <td className="py-2.5 px-3 font-bold text-gray-900">Bilan biologique complet</td>
                        <td className="py-2.5 px-3 font-mono">1</td>
                        <td className="py-2.5 px-3 font-mono font-bold text-gray-900">8 200</td>
                        <td className="py-2.5 px-3 font-semibold text-emerald-600">Facturé</td>
                      </tr>
                      <tr>
                        <td className="py-2.5 px-3 font-mono text-gray-500">03/08</td>
                        <td className="py-2.5 px-3 font-bold text-gray-900">Radiographie thoracique</td>
                        <td className="py-2.5 px-3 font-mono">2</td>
                        <td className="py-2.5 px-3 font-mono font-bold text-gray-900">6 400</td>
                        <td className="py-2.5 px-3 font-semibold text-emerald-600">Facturé</td>
                      </tr>
                      <tr>
                        <td className="py-2.5 px-3 font-mono text-gray-500">02/08</td>
                        <td className="py-2.5 px-3 font-bold text-gray-900">Échographie abdominale</td>
                        <td className="py-2.5 px-3 font-mono">1</td>
                        <td className="py-2.5 px-3 font-mono font-bold text-gray-900">9 800</td>
                        <td className="py-2.5 px-3 font-semibold text-emerald-600">Facturé</td>
                      </tr>
                      <tr>
                        <td className="py-2.5 px-3 font-mono text-gray-500">06/08</td>
                        <td className="py-2.5 px-3 font-bold text-gray-900">Traitements administrés</td>
                        <td className="py-2.5 px-3 font-mono">12</td>
                        <td className="py-2.5 px-3 font-mono font-bold text-gray-900">9 500</td>
                        <td className="py-2.5 px-3 font-semibold text-amber-600">En cours</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Couverture et règlements */}
              <div className="bg-white rounded-2xl border border-gray-200/90 p-4 sm:p-5 shadow-2xs space-y-3">
                <h3 className="text-sm font-bold text-gray-900">Couverture et règlements</h3>
                <div className="space-y-2 text-xs">
                  <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-100">
                    <div>
                      <p className="font-bold text-gray-900">AIC — assurance santé</p>
                      <p className="text-[11px] text-gray-500">Police 88-2211 · tiers-payant · accord du 02/08</p>
                    </div>
                    <div className="text-right">
                      <p className="font-mono font-bold text-gray-900">54 720 HTG</p>
                      <span className="text-[10px] font-semibold text-emerald-600">Accordé</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-100">
                    <div>
                      <p className="font-bold text-gray-900">Patient — acompte</p>
                      <p className="text-[11px] text-gray-500">Réglé en espèces le 02/08</p>
                    </div>
                    <div className="text-right">
                      <p className="font-mono font-bold text-gray-900">5 000 HTG</p>
                      <span className="text-[10px] font-semibold text-emerald-600">Encaissé</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-100">
                    <div>
                      <p className="font-bold text-gray-900">Patient — solde</p>
                      <p className="text-[11px] text-gray-500">À régler à la sortie</p>
                    </div>
                    <div className="text-right">
                      <p className="font-mono font-bold text-amber-600">8 680 HTG</p>
                      <span className="text-[10px] font-semibold text-amber-600">En attente</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>



      {/* TOAST NOTIFICATION */}
      {toastMessage && (
        <div className="fixed bottom-20 right-5 z-50 px-4 py-2.5 bg-slate-900 text-white text-xs font-medium rounded-xl shadow-xl border border-slate-800 animate-in fade-in slide-in-from-bottom-2">
          {toastMessage}
        </div>
      )}
    </div>
  );
}
