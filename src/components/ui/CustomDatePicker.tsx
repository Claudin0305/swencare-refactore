'use client';

import React, { useState, useRef, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon, ChevronDown } from 'lucide-react';
import clsx from 'clsx';

const MONTH_NAMES = [
  'janvier', 'février', 'mars', 'avril', 'mai', 'juin',
  'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'
];

const DAYS_HEADER = ['L', 'M', 'M', 'J', 'V', 'S', 'D'];

interface CustomDatePickerProps {
  value: string; // Format AAAA-MM-JJ ou JJ/MM/AAAA
  onChange: (dateStr: string) => void;
  maxDate?: Date; // Date limite (par défaut : aujourd'hui)
  placeholder?: string;
  required?: boolean;
}

export function CustomDatePicker({
  value,
  onChange,
  maxDate = new Date(),
  placeholder = 'jj/mm/aaaa',
  required = false
}: CustomDatePickerProps) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Parser la date courante ou utiliser maxDate
  const parseInitialDate = (): Date => {
    if (!value) return new Date();
    // Support YYYY-MM-DD ou DD/MM/YYYY
    if (value.includes('-')) {
      const parts = value.split('-');
      if (parts.length === 3) {
        return new Date(parseInt(parts[0]), parseInt(parts[1]) - 1, parseInt(parts[2]));
      }
    } else if (value.includes('/')) {
      const parts = value.split('/');
      if (parts.length === 3) {
        return new Date(parseInt(parts[2]), parseInt(parts[1]) - 1, parseInt(parts[0]));
      }
    }
    return new Date();
  };

  const initialDate = parseInitialDate();
  const [viewYear, setViewYear] = useState<number>(initialDate.getFullYear());
  const [viewMonth, setViewMonth] = useState<number>(initialDate.getMonth());

  // Fermer le popover au clic extérieur
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen]);

  // Synchroniser l'affichage si la valeur change
  useEffect(() => {
    if (value) {
      const d = parseInitialDate();
      if (!isNaN(d.getTime())) {
        setViewYear(d.getFullYear());
        setViewMonth(d.getMonth());
      }
    }
  }, [value]);

  // Génération des années disponibles (ex: 1910 jusqu'à l'année de maxDate)
  const currentMaxYear = maxDate.getFullYear();
  const years = [];
  for (let y = currentMaxYear; y >= 1910; y--) {
    years.push(y);
  }

  // Navigation mois
  const handlePrevMonth = () => {
    if (viewMonth === 0) {
      setViewMonth(11);
      setViewYear(viewYear - 1);
    } else {
      setViewMonth(viewMonth - 1);
    }
  };

  const handleNextMonth = () => {
    const isNextMonthFuture =
      viewYear > maxDate.getFullYear() ||
      (viewYear === maxDate.getFullYear() && viewMonth >= maxDate.getMonth());
    if (isNextMonthFuture) return;

    if (viewMonth === 11) {
      setViewMonth(0);
      setViewYear(viewYear + 1);
    } else {
      setViewMonth(viewMonth + 1);
    }
  };

  // Calculer les jours du mois
  // L = 1, M = 2, M = 3, J = 4, V = 5, S = 6, D = 0 -> adapter au lundi premier jour
  const firstDayOfMonth = new Date(viewYear, viewMonth, 1).getDay();
  // 0 (dimanche) -> 6, 1 (lundi) -> 0, etc.
  const startDayOffset = (firstDayOfMonth + 6) % 7;
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();

  const handleSelectDay = (day: number) => {
    const selected = new Date(viewYear, viewMonth, day);
    // Vérifier si la date est dans le futur par rapport à maxDate
    if (selected > maxDate) return;

    // Formater en AAAA-MM-JJ
    const yyyy = selected.getFullYear();
    const mm = String(selected.getMonth() + 1).padStart(2, '0');
    const dd = String(selected.getDate()).padStart(2, '0');
    onChange(`${yyyy}-${mm}-${dd}`);
    setIsOpen(false);
  };

  // Format d'affichage pour l'input (jj/mm/aaaa)
  const displayFormattedValue = () => {
    if (!value) return '';
    const d = parseInitialDate();
    if (isNaN(d.getTime())) return value;
    const dd = String(d.getDate()).padStart(2, '0');
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    const yyyy = d.getFullYear();
    return `${dd}/${mm}/${yyyy}`;
  };

  // Savoir si un jour précis est sélectionné
  const isDaySelected = (day: number) => {
    if (!value) return false;
    const d = parseInitialDate();
    return (
      d.getFullYear() === viewYear &&
      d.getMonth() === viewMonth &&
      d.getDate() === day
    );
  };

  // Savoir si un jour précis est désactivé (futur)
  const isDayDisabled = (day: number) => {
    const candidate = new Date(viewYear, viewMonth, day);
    // Comparer sans les heures
    candidate.setHours(0, 0, 0, 0);
    const max = new Date(maxDate);
    max.setHours(23, 59, 59, 999);
    return candidate > max;
  };

  const isNextDisabled =
    viewYear > maxDate.getFullYear() ||
    (viewYear === maxDate.getFullYear() && viewMonth >= maxDate.getMonth());

  return (
    <div className="relative w-full" ref={containerRef}>
      {/* Input de date déclencheur avec icône calendrier */}
      <div
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between px-3.5 py-2.5 bg-gray-50/60 border border-gray-200 rounded-xl text-xs text-gray-900 cursor-pointer hover:bg-white hover:border-gray-300 focus-within:ring-2 focus-within:ring-clinical-primary focus-within:bg-white transition-all select-none"
      >
        <span className={clsx('font-mono', !value ? 'text-gray-400' : 'text-gray-900 font-medium')}>
          {displayFormattedValue() || placeholder}
        </span>
        <CalendarIcon className="w-4 h-4 text-gray-400 shrink-0" />
      </div>

      {/* Popover Calendrier Exact conforme à la maquette */}
      {isOpen && (
        <div className="absolute left-0 top-full mt-2 z-50 w-72 bg-white rounded-2xl border border-gray-200/90 shadow-2xl p-4 select-none animate-in fade-in zoom-in-95 duration-150">
          {/* Header Navigation : Précédent, Dropdown Mois, Dropdown Année, Suivant */}
          <div className="flex items-center justify-between gap-1 mb-4">
            <button
              type="button"
              onClick={handlePrevMonth}
              className="w-7 h-7 rounded-lg border border-gray-200 flex items-center justify-center text-gray-600 hover:bg-gray-100 transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
            </button>

            {/* Dropdown Mois */}
            <div className="relative flex-1">
              <select
                value={viewMonth}
                onChange={(e) => setViewMonth(parseInt(e.target.value))}
                style={{ WebkitAppearance: 'none', MozAppearance: 'none' }}
                className="w-full appearance-none px-2.5 py-1 text-xs font-semibold text-gray-800 bg-gray-50/70 hover:bg-gray-100 border border-gray-200 rounded-lg pr-6 cursor-pointer focus:outline-none capitalize"
              >
                {MONTH_NAMES.map((m, idx) => {
                  const isFutureMonth =
                    viewYear === maxDate.getFullYear() && idx > maxDate.getMonth();
                  return (
                    <option key={idx} value={idx} disabled={isFutureMonth}>
                      {m}
                    </option>
                  );
                })}
              </select>
              <ChevronDown className="w-3 h-3 text-gray-400 absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>

            {/* Dropdown Année */}
            <div className="relative w-20">
              <select
                value={viewYear}
                onChange={(e) => setViewYear(parseInt(e.target.value))}
                style={{ WebkitAppearance: 'none', MozAppearance: 'none' }}
                className="w-full appearance-none px-2 py-1 text-xs font-semibold text-gray-800 bg-gray-50/70 hover:bg-gray-100 border border-gray-200 rounded-lg pr-5 cursor-pointer focus:outline-none font-mono"
              >
                {years.map((y) => (
                  <option key={y} value={y}>
                    {y}
                  </option>
                ))}
              </select>
              <ChevronDown className="w-3 h-3 text-gray-400 absolute right-1.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>

            <button
              type="button"
              disabled={isNextDisabled}
              onClick={handleNextMonth}
              className={clsx(
                'w-7 h-7 rounded-lg border flex items-center justify-center transition-colors',
                isNextDisabled
                  ? 'border-gray-100 text-gray-300 cursor-not-allowed opacity-50'
                  : 'border-gray-200 text-gray-600 hover:bg-gray-100 cursor-pointer'
              )}
            >
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* En-tête des jours (L, M, M, J, V, S, D) */}
          <div className="grid grid-cols-7 gap-1 text-center mb-2">
            {DAYS_HEADER.map((d, idx) => (
              <span key={idx} className="text-[11px] font-semibold text-gray-400">
                {d}
              </span>
            ))}
          </div>

          {/* Grille des jours du mois */}
          <div className="grid grid-cols-7 gap-1 text-center">
            {/* Espaces vides avant le 1er jour */}
            {Array.from({ length: startDayOffset }).map((_, idx) => (
              <span key={`empty-${idx}`} className="w-8 h-8" />
            ))}

            {/* Jours du mois */}
            {Array.from({ length: daysInMonth }).map((_, idx) => {
              const day = idx + 1;
              const isSelected = isDaySelected(day);
              const isDisabled = isDayDisabled(day);

              return (
                <button
                  key={day}
                  type="button"
                  disabled={isDisabled}
                  onClick={() => handleSelectDay(day)}
                  className={clsx(
                    'w-8 h-8 rounded-lg text-xs font-medium flex items-center justify-center transition-all',
                    isSelected
                      ? 'border-2 border-clinical-secondary text-clinical-secondary font-bold shadow-2xs'
                      : isDisabled
                      ? 'text-gray-300 cursor-not-allowed opacity-40'
                      : 'text-gray-700 hover:bg-gray-100 cursor-pointer'
                  )}
                >
                  {day}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
