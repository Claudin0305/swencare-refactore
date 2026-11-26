'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  User,
  Users,
  Building2,
  Activity,
  Check,
  ChevronRight,
  ChevronLeft
} from 'lucide-react';
import clsx from 'clsx';
import { CustomDatePicker } from './CustomDatePicker';

export interface NewPatientData {
  // Étape 1 : Informations personnelles
  prenom: string;
  nom: string;
  dateNaissance: string;
  sexe: 'Masculin' | 'Féminin' | 'Autre';
  telephone: string;
  email: string;
  adresse: string;

  // Étape 2 : Informations démographiques
  nationalite: string;
  lieuNaissance: string;
  etatCivil: string;
  langue: string;
  profession: string;
  niveauEtudes: string;
  personneContact: string;
  telephoneContact: string;

  // Étape 3 : Service demandé
  serviceDemande: string;
  motifVisite: string;
  priorite: 'Normale' | 'Prioritaire' | 'Urgence';

  // Étape 4 : Signes vitaux
  temperature: string;
  frequenceCardiaque: string;
  tensionSystolique: string;
  tensionDiastolique: string;
  frequenceRespiratoire: string;
  spo2: string;
  poids: string;
  taille: string;
}

const initialPatientData: NewPatientData = {
  prenom: '',
  nom: '',
  dateNaissance: '',
  sexe: 'Masculin',
  telephone: '',
  email: '',
  adresse: '',

  nationalite: 'Haïtienne',
  lieuNaissance: 'Port-au-Prince',
  etatCivil: 'Célibataire',
  langue: 'Créole & Français',
  profession: '',
  niveauEtudes: 'Secondaire',
  personneContact: '',
  telephoneContact: '',

  serviceDemande: 'Consultation externe',
  motifVisite: '',
  priorite: 'Normale',

  temperature: '36.8',
  frequenceCardiaque: '72',
  tensionSystolique: '120',
  tensionDiastolique: '80',
  frequenceRespiratoire: '16',
  spo2: '98',
  poids: '70',
  taille: '170'
};

const STEPS = [
  { id: 1, label: 'Informations personnelles', shortLabel: 'Identité', desc: 'Identité et coordonnées du patient', icon: User },
  { id: 2, label: 'Informations démographiques', shortLabel: 'Démographie', desc: 'Origine, situation familiale et personne à contacter', icon: Users },
  { id: 3, label: 'Service demandé', shortLabel: 'Service', desc: 'Choix du service pour lequel le patient se présente', icon: Building2 },
  { id: 4, label: 'Signes vitaux', shortLabel: 'Constantes', desc: 'Mesures prises à l\'arrivée', icon: Activity }
];

const CLINICAL_SERVICES = [
  'Consultation externe',
  'Urgences',
  'Médecine interne',
  'Chirurgie',
  'Maternité',
  'Pédiatrie',
  'Soins intensifs',
  'Laboratoire',
  'Imagerie',
  'Pharmacie'
];

interface NewPatientWizardModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (patient: NewPatientData) => void;
}

export function NewPatientWizardModal({
  isOpen,
  onClose,
  onSubmit
}: NewPatientWizardModalProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [data, setData] = useState<NewPatientData>(initialPatientData);

  if (!isOpen) return null;

  const handleNext = () => {
    if (currentStep < 4) {
      setCurrentStep(currentStep + 1);
    } else {
      onSubmit(data);
      onClose();
    }
  };

  const handlePrev = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const updateField = (field: keyof NewPatientData, value: string) => {
    setData((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 md:p-6 overflow-y-auto">
      {/* Backdrop sombre flouté */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs transition-opacity"
        onClick={onClose}
      />

      {/* Modal élargi avec Wizard Responsive */}
      <motion.div
        initial={{ scale: 0.96, opacity: 0, y: 15 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.96, opacity: 0, y: 15 }}
        className="relative w-full max-w-5xl bg-white rounded-2xl md:rounded-3xl shadow-2xl border border-gray-200 overflow-hidden z-10 my-auto flex flex-col md:flex-row h-full max-h-[94vh] md:max-h-[90vh]"
      >
        {/* ========================================================= */}
        {/* COLONNE GAUCHE (DESKTOP) / BANDEAU SUPÉRIEUR (MOBILE)     */}
        {/* ========================================================= */}
        <div className="w-full md:w-68 lg:w-72 bg-surface-subtle/80 border-b md:border-b-0 md:border-r border-surface-border p-3.5 sm:p-5 md:p-6 flex flex-col justify-between shrink-0">
          <div>
            {/* Header du Wizard */}
            <div className="flex items-center justify-between md:justify-start gap-3 mb-3 md:mb-6">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-clinical-primary text-white flex items-center justify-center font-bold text-xs shadow-2xs">
                  +
                </div>
                <div>
                  <span className="text-[9px] md:text-[10px] font-bold text-ink-muted uppercase tracking-wider block">
                    Enregistrement
                  </span>
                  <h3 className="text-xs md:text-sm font-bold text-ink-primary tracking-tight">
                    Nouveau patient
                  </h3>
                </div>
              </div>

              {/* Bouton fermer visible sur mobile dans le header */}
              <button
                type="button"
                onClick={onClose}
                className="md:hidden p-1.5 rounded-lg text-gray-500 hover:text-gray-800 hover:bg-gray-100 transition-colors cursor-pointer"
                aria-label="Fermer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Stepper Horizontal en pilules défilables (Mobile) / Vertical (Desktop) */}
            <div className="flex md:flex-col gap-1.5 sm:gap-2 overflow-x-auto no-scrollbar pb-1 md:pb-0">
              {STEPS.map((step) => {
                const isPassed = step.id < currentStep;
                const isCurrent = step.id === currentStep;

                return (
                  <button
                    key={step.id}
                    onClick={() => setCurrentStep(step.id)}
                    className={clsx(
                      'flex items-center gap-2 md:gap-3 px-2.5 py-1.5 md:p-2.5 rounded-xl text-left transition-all cursor-pointer shrink-0 md:shrink md:w-full',
                      isCurrent
                        ? 'bg-white text-clinical-primary shadow-2xs border border-gray-200/80 font-semibold'
                        : isPassed
                        ? 'text-gray-700 bg-white/40 md:bg-transparent hover:bg-white/60 font-medium'
                        : 'text-gray-400 hover:text-gray-600'
                    )}
                  >
                    <div
                      className={clsx(
                        'w-5 h-5 md:w-7 md:h-7 rounded-md md:rounded-lg flex items-center justify-center text-[10px] md:text-xs font-bold shrink-0 transition-colors',
                        isCurrent
                          ? 'bg-clinical-primary text-white shadow-2xs'
                          : isPassed
                          ? 'bg-emerald-100 text-emerald-700'
                          : 'border border-gray-300 text-gray-400'
                      )}
                    >
                      {isPassed ? <Check className="w-3 h-3 md:w-3.5 md:h-3.5" /> : step.id}
                    </div>

                    <span className="text-xs hidden md:inline truncate">{step.label}</span>
                    <span className="text-xs md:hidden whitespace-nowrap">{step.shortLabel}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Indication basse (Desktop uniquement) */}
          <div className="hidden md:block pt-4 border-t border-gray-200/60 text-[11px] text-gray-500">
            <p className="font-semibold text-gray-700">Norme Identitovigilance</p>
            <p className="mt-0.5">Attribution immédiate d'un IPP unique après validation des 4 étapes.</p>
          </div>
        </div>

        {/* ========================================================= */}
        {/* CONTENU PRINCIPAL DU FORMULAIRE WIZARD                    */}
        {/* ========================================================= */}
        <div className="flex-1 flex flex-col justify-between overflow-y-auto p-4 sm:p-6 md:p-8 bg-white min-w-0">
          <div>
            {/* Topbar interne de la modal (Desktop uniquement) */}
            <div className="hidden md:flex items-center justify-between pb-3 border-b border-gray-100 mb-5">
              <div className="flex items-center gap-2 text-xs text-gray-500">
                <span>Clinique</span>
                <span>›</span>
                <span>Patients</span>
                <span>›</span>
                <span className="text-gray-900 font-semibold">Nouveau</span>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold text-gray-500 hover:text-gray-800 hover:bg-gray-100 transition-colors cursor-pointer border border-transparent hover:border-gray-200"
              >
                <X className="w-4 h-4" />
                <span>Fermer</span>
              </button>
            </div>

            {/* Titre de l'étape courante */}
            <div className="mb-4 sm:mb-6 flex items-start gap-2.5 sm:gap-3">
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-2xl bg-clinical-primary-light flex items-center justify-center shrink-0 text-clinical-primary">
                {React.createElement(STEPS[currentStep - 1].icon, { className: 'w-4 h-4 sm:w-5 sm:h-5 text-clinical-primary' })}
              </div>
              <div>
                <span className="text-[10px] sm:text-[11px] font-bold text-gray-400 uppercase tracking-wider block">
                  Étape {currentStep}/4
                </span>
                <h2 className="text-base sm:text-lg font-bold text-gray-900 leading-tight">
                  {STEPS[currentStep - 1].label}
                </h2>
                <p className="text-xs text-gray-500 mt-0.5 hidden sm:block">
                  {STEPS[currentStep - 1].desc}
                </p>
              </div>
            </div>

            {/* ===================================================== */}
            {/* ÉTAPE 1 : INFORMATIONS PERSONNELLES                   */}
            {/* ===================================================== */}
            {currentStep === 1 && (
              <div className="space-y-3.5 sm:space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                  <div>
                    <label className="text-xs font-semibold text-gray-700 block mb-1 uppercase tracking-wide">
                      Prénom <span className="text-red-500 font-bold ml-0.5">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Ex: Claudin"
                      value={data.prenom}
                      onChange={(e) => updateField('prenom', e.target.value)}
                      className="w-full px-3.5 py-2 sm:py-2.5 bg-gray-50/60 border border-gray-200 rounded-xl text-xs text-gray-900 placeholder-gray-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-clinical-primary focus:border-transparent transition-all"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-gray-700 block mb-1 uppercase tracking-wide">
                      Nom <span className="text-red-500 font-bold ml-0.5">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Ex: Saintil"
                      value={data.nom}
                      onChange={(e) => updateField('nom', e.target.value)}
                      className="w-full px-3.5 py-2 sm:py-2.5 bg-gray-50/60 border border-gray-200 rounded-xl text-xs text-gray-900 placeholder-gray-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-clinical-primary focus:border-transparent transition-all"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                  <div>
                    <label className="text-xs font-semibold text-gray-700 block mb-1 uppercase tracking-wide">
                      Date de naissance <span className="text-red-500 font-bold ml-0.5">*</span>
                    </label>
                    <CustomDatePicker
                      value={data.dateNaissance}
                      onChange={(val) => updateField('dateNaissance', val)}
                      placeholder="jj/mm/aaaa"
                      maxDate={new Date()}
                      required
                    />
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-gray-700 block mb-1 uppercase tracking-wide">
                      Sexe
                    </label>
                    <select
                      value={data.sexe}
                      onChange={(e) => updateField('sexe', e.target.value as any)}
                      className="w-full px-3.5 py-2 sm:py-2.5 bg-gray-50/60 border border-gray-200 rounded-xl text-xs text-gray-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-clinical-primary focus:border-transparent transition-all cursor-pointer"
                    >
                      <option value="Masculin">Masculin</option>
                      <option value="Féminin">Féminin</option>
                      <option value="Autre">Autre</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                  <div>
                    <label className="text-xs font-semibold text-gray-700 block mb-1 uppercase tracking-wide">
                      Téléphone <span className="text-red-500 font-bold ml-0.5">*</span>
                    </label>
                    <input
                      type="text"
                      placeholder="Ex: 509 0000 0000"
                      value={data.telephone}
                      onChange={(e) => updateField('telephone', e.target.value)}
                      className="w-full px-3.5 py-2 sm:py-2.5 bg-gray-50/60 border border-gray-200 rounded-xl text-xs text-gray-900 font-mono placeholder-gray-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-clinical-primary focus:border-transparent transition-all"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-gray-700 block mb-1 uppercase tracking-wide">
                      Email
                    </label>
                    <input
                      type="email"
                      placeholder="patient@exemple.com"
                      value={data.email}
                      onChange={(e) => updateField('email', e.target.value)}
                      className="w-full px-3.5 py-2 sm:py-2.5 bg-gray-50/60 border border-gray-200 rounded-xl text-xs text-gray-900 placeholder-gray-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-clinical-primary focus:border-transparent transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-gray-700 block mb-1 uppercase tracking-wide">
                    Adresse
                  </label>
                  <input
                    type="text"
                    placeholder="Rue, ville, commune"
                    value={data.adresse}
                    onChange={(e) => updateField('adresse', e.target.value)}
                    className="w-full px-3.5 py-2 sm:py-2.5 bg-gray-50/60 border border-gray-200 rounded-xl text-xs text-gray-900 placeholder-gray-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-clinical-primary focus:border-transparent transition-all"
                  />
                </div>
              </div>
            )}

            {/* ===================================================== */}
            {/* ÉTAPE 2 : INFORMATIONS DÉMOGRAPHIQUES                 */}
            {/* ===================================================== */}
            {currentStep === 2 && (
              <div className="space-y-3.5 sm:space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                  <div>
                    <label className="text-xs font-semibold text-gray-700 block mb-1 uppercase tracking-wide">
                      Nationalité
                    </label>
                    <input
                      type="text"
                      placeholder="Ex: Haïtienne"
                      value={data.nationalite}
                      onChange={(e) => updateField('nationalite', e.target.value)}
                      className="w-full px-3.5 py-2 sm:py-2.5 bg-gray-50/60 border border-gray-200 rounded-xl text-xs text-gray-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-clinical-primary"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-gray-700 block mb-1 uppercase tracking-wide">
                      Lieu de naissance
                    </label>
                    <input
                      type="text"
                      placeholder="Ville, pays"
                      value={data.lieuNaissance}
                      onChange={(e) => updateField('lieuNaissance', e.target.value)}
                      className="w-full px-3.5 py-2 sm:py-2.5 bg-gray-50/60 border border-gray-200 rounded-xl text-xs text-gray-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-clinical-primary"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                  <div>
                    <label className="text-xs font-semibold text-gray-700 block mb-1 uppercase tracking-wide">
                      État civil
                    </label>
                    <select
                      value={data.etatCivil}
                      onChange={(e) => updateField('etatCivil', e.target.value)}
                      className="w-full px-3.5 py-2 sm:py-2.5 bg-gray-50/60 border border-gray-200 rounded-xl text-xs text-gray-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-clinical-primary cursor-pointer"
                    >
                      <option value="Célibataire">Célibataire</option>
                      <option value="Marié(e)">Marié(e)</option>
                      <option value="Union libre">Union libre</option>
                      <option value="Divorcé(e)">Divorcé(e)</option>
                      <option value="Veuf/Veuve">Veuf / Veuve</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-gray-700 block mb-1 uppercase tracking-wide">
                      Langue principale
                    </label>
                    <select
                      value={data.langue}
                      onChange={(e) => updateField('langue', e.target.value)}
                      className="w-full px-3.5 py-2 sm:py-2.5 bg-gray-50/60 border border-gray-200 rounded-xl text-xs text-gray-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-clinical-primary cursor-pointer"
                    >
                      <option value="Créole & Français">Créole & Français</option>
                      <option value="Créole uniquement">Créole uniquement</option>
                      <option value="Français uniquement">Français uniquement</option>
                      <option value="Anglais">Anglais</option>
                      <option value="Espagnol">Espagnol</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                  <div>
                    <label className="text-xs font-semibold text-gray-700 block mb-1 uppercase tracking-wide">
                      Profession
                    </label>
                    <input
                      type="text"
                      placeholder="Ex: Enseignant, Commerçant..."
                      value={data.profession}
                      onChange={(e) => updateField('profession', e.target.value)}
                      className="w-full px-3.5 py-2 sm:py-2.5 bg-gray-50/60 border border-gray-200 rounded-xl text-xs text-gray-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-clinical-primary"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-gray-700 block mb-1 uppercase tracking-wide">
                      Niveau d'études
                    </label>
                    <select
                      value={data.niveauEtudes}
                      onChange={(e) => updateField('niveauEtudes', e.target.value)}
                      className="w-full px-3.5 py-2 sm:py-2.5 bg-gray-50/60 border border-gray-200 rounded-xl text-xs text-gray-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-clinical-primary cursor-pointer"
                    >
                      <option value="Primaire">Primaire</option>
                      <option value="Secondaire">Secondaire</option>
                      <option value="Universitaire">Universitaire</option>
                      <option value="Autre">Autre / Non renseigné</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                  <div>
                    <label className="text-xs font-semibold text-gray-700 block mb-1 uppercase tracking-wide">
                      Personne à contacter (Urgence) <span className="text-red-500 font-bold ml-0.5">*</span>
                    </label>
                    <input
                      type="text"
                      placeholder="Nom complet du tuteur / proche"
                      value={data.personneContact}
                      onChange={(e) => updateField('personneContact', e.target.value)}
                      className="w-full px-3.5 py-2 sm:py-2.5 bg-gray-50/60 border border-gray-200 rounded-xl text-xs text-gray-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-clinical-primary"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-gray-700 block mb-1 uppercase tracking-wide">
                      Téléphone du contact <span className="text-red-500 font-bold ml-0.5">*</span>
                    </label>
                    <input
                      type="text"
                      placeholder="509 0000 0000"
                      value={data.telephoneContact}
                      onChange={(e) => updateField('telephoneContact', e.target.value)}
                      className="w-full px-3.5 py-2 sm:py-2.5 bg-gray-50/60 border border-gray-200 rounded-xl text-xs text-gray-900 font-mono focus:bg-white focus:outline-none focus:ring-2 focus:ring-clinical-primary"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* ===================================================== */}
            {/* ÉTAPE 3 : SERVICE DEMANDÉ                             */}
            {/* ===================================================== */}
            {currentStep === 3 && (
              <div className="space-y-4 sm:space-y-5">
                <div>
                  <label className="text-xs font-semibold text-gray-700 block mb-2 uppercase tracking-wide">
                    Sélectionner le service clinique
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2 sm:gap-2.5">
                    {CLINICAL_SERVICES.map((srv) => {
                      const isSelected = data.serviceDemande === srv;
                      return (
                        <button
                          key={srv}
                          type="button"
                          onClick={() => updateField('serviceDemande', srv)}
                          className={clsx(
                            'p-2.5 sm:p-3 rounded-xl border text-left transition-all cursor-pointer',
                            isSelected
                              ? 'bg-clinical-primary-light border-clinical-primary text-clinical-primary font-bold shadow-2xs'
                              : 'bg-white border-gray-200 text-gray-700 hover:border-gray-300 hover:bg-gray-50'
                          )}
                        >
                          <span className="text-xs block leading-snug">{srv}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-gray-700 block mb-1 uppercase tracking-wide">
                    Motif de la visite
                  </label>
                  <input
                    type="text"
                    placeholder="Motif principal de consultation ou d'admission..."
                    value={data.motifVisite}
                    onChange={(e) => updateField('motifVisite', e.target.value)}
                    className="w-full px-3.5 py-2 sm:py-2.5 bg-gray-50/60 border border-gray-200 rounded-xl text-xs text-gray-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-clinical-primary"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-gray-700 block mb-1 uppercase tracking-wide">
                    Priorité de triage
                  </label>
                  <select
                    value={data.priorite}
                    onChange={(e) => updateField('priorite', e.target.value as any)}
                    className="w-full px-3.5 py-2 sm:py-2.5 bg-gray-50/60 border border-gray-200 rounded-xl text-xs text-gray-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-clinical-primary cursor-pointer"
                  >
                    <option value="Normale">Normale (Consultation programmée / standard)</option>
                    <option value="Prioritaire">Prioritaire (Douleur aiguë / Vulnérabilité)</option>
                    <option value="Urgence">Urgence vitale immédiate</option>
                  </select>
                </div>
              </div>
            )}

            {/* ===================================================== */}
            {/* ÉTAPE 4 : SIGNES VITAUX                               */}
            {/* ===================================================== */}
            {currentStep === 4 && (
              <div className="space-y-3.5 sm:space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                  <div>
                    <label className="text-xs font-semibold text-gray-700 block mb-1 uppercase tracking-wide">
                      Température (°C)
                    </label>
                    <input
                      type="text"
                      placeholder="36.8"
                      value={data.temperature}
                      onChange={(e) => updateField('temperature', e.target.value)}
                      className="w-full px-3.5 py-2 sm:py-2.5 bg-gray-50/60 border border-gray-200 rounded-xl text-xs text-gray-900 font-mono focus:bg-white focus:outline-none focus:ring-2 focus:ring-clinical-primary"
                    />
                    <span className="text-[10px] text-gray-400 mt-0.5 block">Normal : 36 – 37.5 °C</span>
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-gray-700 block mb-1 uppercase tracking-wide">
                      Fréquence cardiaque (BPM)
                    </label>
                    <input
                      type="text"
                      placeholder="72"
                      value={data.frequenceCardiaque}
                      onChange={(e) => updateField('frequenceCardiaque', e.target.value)}
                      className="w-full px-3.5 py-2 sm:py-2.5 bg-gray-50/60 border border-gray-200 rounded-xl text-xs text-gray-900 font-mono focus:bg-white focus:outline-none focus:ring-2 focus:ring-clinical-primary"
                    />
                    <span className="text-[10px] text-gray-400 mt-0.5 block">Normal : 60 – 100 bpm</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                  <div>
                    <label className="text-xs font-semibold text-gray-700 block mb-1 uppercase tracking-wide">
                      Tension Systolique (mmHg)
                    </label>
                    <input
                      type="text"
                      placeholder="120"
                      value={data.tensionSystolique}
                      onChange={(e) => updateField('tensionSystolique', e.target.value)}
                      className="w-full px-3.5 py-2 sm:py-2.5 bg-gray-50/60 border border-gray-200 rounded-xl text-xs text-gray-900 font-mono focus:bg-white focus:outline-none focus:ring-2 focus:ring-clinical-primary"
                    />
                    <span className="text-[10px] text-gray-400 mt-0.5 block">Normal : 90 – 140 mmHg</span>
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-gray-700 block mb-1 uppercase tracking-wide">
                      Tension Diastolique (mmHg)
                    </label>
                    <input
                      type="text"
                      placeholder="80"
                      value={data.tensionDiastolique}
                      onChange={(e) => updateField('tensionDiastolique', e.target.value)}
                      className="w-full px-3.5 py-2 sm:py-2.5 bg-gray-50/60 border border-gray-200 rounded-xl text-xs text-gray-900 font-mono focus:bg-white focus:outline-none focus:ring-2 focus:ring-clinical-primary"
                    />
                    <span className="text-[10px] text-gray-400 mt-0.5 block">Normal : 60 – 90 mmHg</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                  <div>
                    <label className="text-xs font-semibold text-gray-700 block mb-1 uppercase tracking-wide">
                      Fréquence respiratoire (/min)
                    </label>
                    <input
                      type="text"
                      placeholder="16"
                      value={data.frequenceRespiratoire}
                      onChange={(e) => updateField('frequenceRespiratoire', e.target.value)}
                      className="w-full px-3.5 py-2 sm:py-2.5 bg-gray-50/60 border border-gray-200 rounded-xl text-xs text-gray-900 font-mono focus:bg-white focus:outline-none focus:ring-2 focus:ring-clinical-primary"
                    />
                    <span className="text-[10px] text-gray-400 mt-0.5 block">Normal : 12 – 20 /min</span>
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-gray-700 block mb-1 uppercase tracking-wide">
                      SpO2 (%)
                    </label>
                    <input
                      type="text"
                      placeholder="98"
                      value={data.spo2}
                      onChange={(e) => updateField('spo2', e.target.value)}
                      className="w-full px-3.5 py-2 sm:py-2.5 bg-gray-50/60 border border-gray-200 rounded-xl text-xs text-gray-900 font-mono focus:bg-white focus:outline-none focus:ring-2 focus:ring-clinical-primary"
                    />
                    <span className="text-[10px] text-gray-400 mt-0.5 block">Normal : 95 – 100 %</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                  <div>
                    <label className="text-xs font-semibold text-gray-700 block mb-1 uppercase tracking-wide">
                      Poids (kg)
                    </label>
                    <input
                      type="text"
                      placeholder="70"
                      value={data.poids}
                      onChange={(e) => updateField('poids', e.target.value)}
                      className="w-full px-3.5 py-2 sm:py-2.5 bg-gray-50/60 border border-gray-200 rounded-xl text-xs text-gray-900 font-mono focus:bg-white focus:outline-none focus:ring-2 focus:ring-clinical-primary"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-gray-700 block mb-1 uppercase tracking-wide">
                      Taille (cm)
                    </label>
                    <input
                      type="text"
                      placeholder="170"
                      value={data.taille}
                      onChange={(e) => updateField('taille', e.target.value)}
                      className="w-full px-3.5 py-2 sm:py-2.5 bg-gray-50/60 border border-gray-200 rounded-xl text-xs text-gray-900 font-mono focus:bg-white focus:outline-none focus:ring-2 focus:ring-clinical-primary"
                    />
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* ========================================================= */}
          {/* BARRE D'ACTIONS INFÉRIEURE : PRÉCÉDENT / SUIVANT          */}
          {/* ========================================================= */}
          <div className="pt-4 sm:pt-6 border-t border-gray-100 flex items-center justify-between gap-3 mt-4 sm:mt-6 shrink-0">
            <button
              type="button"
              disabled={currentStep === 1}
              onClick={handlePrev}
              className={clsx(
                'px-3.5 sm:px-4 py-2 rounded-xl text-xs font-semibold border transition-all cursor-pointer flex items-center gap-1.5',
                currentStep === 1
                  ? 'opacity-40 cursor-not-allowed border-gray-200 text-gray-400'
                  : 'border-gray-200 text-gray-700 hover:bg-gray-50'
              )}
            >
              <ChevronLeft className="w-3.5 h-3.5" />
              <span>Précédent</span>
            </button>

            <button
              type="button"
              onClick={handleNext}
              className="px-4 sm:px-5 py-2 sm:py-2.5 bg-clinical-primary hover:bg-clinical-primary-hover text-white rounded-xl text-xs font-bold transition-all shadow-xs cursor-pointer flex items-center gap-1.5"
            >
              <span>{currentStep === 4 ? 'Enregistrer au MPI' : 'Suivant'}</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
