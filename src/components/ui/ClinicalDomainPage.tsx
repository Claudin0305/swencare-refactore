'use client';

import React from 'react';
import {
  Building2,
  Calendar,
  Clock,
  CheckCircle2,
  AlertCircle,
  FileText,
  Users,
  Layers,
  ArrowRight
} from 'lucide-react';
import clsx from 'clsx';

interface ClinicalDomainPageProps {
  code: string;
  title: string;
  category: string;
  description: string;
  primaryKpis?: {
    value: string;
    label: string;
    badge?: string;
    badgeVariant?: 'success' | 'warning' | 'info' | 'danger';
  }[];
  sections?: {
    title: string;
    description: string;
    items: {
      id: string;
      title: string;
      subtitle: string;
      tag: string;
      status: string;
      statusVariant?: 'success' | 'warning' | 'info' | 'danger';
    }[];
  }[];
}

export function ClinicalDomainPage({
  code,
  title,
  category,
  description,
  primaryKpis = [
    { value: '24', label: 'Dossiers actifs', badge: 'En cours', badgeVariant: 'info' },
    { value: '18', label: 'Capacité lits / postes', badge: '82% occupation', badgeVariant: 'warning' },
    { value: '6', label: 'Actes programmés', badge: 'Aujourd\'hui', badgeVariant: 'success' },
    { value: '99.4%', label: 'Conformité traçabilité', badge: 'Norme HAS', badgeVariant: 'success' }
  ],
  sections = [
    {
      title: 'Activité clinique & Files actives',
      description: 'Supervision en temps réel des séjours, actes et transmissions du domaine',
      items: [
        { id: '1', title: 'File de prise en charge prioritaire', subtitle: '3 patients en attente d\'évaluation médicale', tag: `${code}-ACT-01`, status: 'En attente', statusVariant: 'warning' },
        { id: '2', title: 'Visites et transmissions médicales', subtitle: 'Poste de garde du matin validé', tag: `${code}-ACT-02`, status: 'Validé', statusVariant: 'success' },
        { id: '3', title: 'Prescriptions & Examens complémentaires', subtitle: '4 demandes de biologie / imagerie adressées', tag: `${code}-ACT-03`, status: 'En cours', statusVariant: 'info' }
      ]
    }
  ]
}: ClinicalDomainPageProps) {
  return (
    <div className="space-y-6">
      {/* 1. En-tête du domaine */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-clinical-primary text-white border border-clinical-primary">
              {code}
            </span>
            <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
              {category}
            </span>
          </div>
          <h1 className="text-xl md:text-2xl font-bold text-gray-900 tracking-tight">
            {title}
          </h1>
          <p className="text-xs text-gray-600 font-medium mt-1">
            {description}
          </p>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto">
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-surface-card border border-gray-200/90 text-xs font-semibold text-gray-700 shadow-2xs">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            Service opérationnel H24
          </span>
        </div>
      </div>

      {/* 2. Cartes KPI Value-First TailAdmin Logistics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {primaryKpis.map((kpi, idx) => (
          <div
            key={idx}
            className="bg-white p-4 sm:p-5 rounded-2xl border border-gray-200/90 shadow-2xs flex items-center justify-between gap-3 overflow-hidden"
          >
            <div className="min-w-0 flex-1">
              <span className="text-2xl font-bold text-gray-900 tracking-tight font-mono block">
                {kpi.value}
              </span>
              <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 mt-1">
                <span className="text-xs text-gray-500 font-medium truncate">
                  {kpi.label}
                </span>
                {kpi.badge && (
                  <span
                    className={clsx(
                      'inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold shrink-0 whitespace-nowrap',
                      kpi.badgeVariant === 'success' && 'bg-emerald-50 text-emerald-600',
                      kpi.badgeVariant === 'warning' && 'bg-amber-50 text-amber-700',
                      kpi.badgeVariant === 'danger' && 'bg-rose-50 text-rose-700',
                      (!kpi.badgeVariant || kpi.badgeVariant === 'info') && 'bg-blue-50 text-blue-600'
                    )}
                  >
                    {kpi.badge}
                  </span>
                )}
              </div>
            </div>
            <div className="w-11 h-11 rounded-2xl bg-gray-50 border border-gray-100 flex items-center justify-center shrink-0">
              <Building2 className="w-5 h-5 text-gray-600" />
            </div>
          </div>
        ))}
      </div>

      {/* 3. Sections & Contenu clinique */}
      <div className="space-y-6">
        {sections.map((section, sIdx) => (
          <div key={sIdx} className="bg-white rounded-2xl border border-gray-200/90 shadow-2xs overflow-hidden">
            <div className="p-5 border-b border-gray-100 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h3 className="text-sm font-bold text-gray-900">{section.title}</h3>
                <p className="text-xs text-gray-500 mt-0.5">{section.description}</p>
              </div>
              <span className="text-[11px] font-mono text-gray-400 font-medium self-start sm:self-auto">
                {section.items.length} flux synchronisés
              </span>
            </div>

            <div className="divide-y divide-gray-100">
              {section.items.map((item) => (
                <div
                  key={item.id}
                  className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-gray-50/50 transition-colors"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-bold text-clinical-primary bg-blue-50 px-2 py-0.5 rounded">
                        {item.tag}
                      </span>
                      <h4 className="text-xs sm:text-sm font-bold text-gray-900 truncate">
                        {item.title}
                      </h4>
                    </div>
                    <p className="text-xs text-gray-500 mt-1">{item.subtitle}</p>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <span
                      className={clsx(
                        'inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold',
                        item.statusVariant === 'success' && 'bg-emerald-50 text-emerald-600',
                        item.statusVariant === 'warning' && 'bg-amber-50 text-amber-700',
                        item.statusVariant === 'danger' && 'bg-rose-50 text-rose-700',
                        (!item.statusVariant || item.statusVariant === 'info') && 'bg-blue-50 text-blue-600'
                      )}
                    >
                      {item.status}
                    </span>
                    <button
                      type="button"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-clinical-primary bg-surface-subtle hover:bg-gray-200/70 rounded-xl transition-colors cursor-pointer"
                    >
                      <span>Ouvrir</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
