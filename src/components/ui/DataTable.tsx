'use client';

import React, { useState, useMemo, useRef, useEffect } from 'react';
import {
  MoreVertical,
  SlidersHorizontal,
  ChevronDown,
  ChevronsUpDown,
  Calendar,
  Check,
  X
} from 'lucide-react';
import clsx from 'clsx';
import { DataTablePagination } from './DataTablePagination';

export interface ColumnDef<T> {
  key: string;
  header: string;
  width?: string;
  align?: 'left' | 'center' | 'right';
  sortable?: boolean;
  canHide?: boolean;
  defaultVisible?: boolean;
  render: (item: T, index: number) => React.ReactNode;
}

export interface StatusTabItem {
  id: string;
  label: string;
  count?: number;
}

export interface DataTableProps<T> {
  title?: string;
  subtitle?: string;
  statusTabs?: StatusTabItem[];
  activeStatusTab?: string;
  onStatusTabChange?: (tabId: string) => void;
  dateFilterLabel?: string;
  onDateFilterClick?: () => void;
  columns: ColumnDef<T>[];
  data: T[];
  keyField: keyof T | ((item: T) => string);
  selectable?: boolean;
  selectedIds?: string[];
  onSelectionChange?: (selectedIds: string[]) => void;
  pageSize?: number;
  renderRowActions?: (item: T, closeMenu: () => void) => React.ReactNode;
  emptyMessage?: string;
  className?: string;
  showColumnVisibility?: boolean;
  actionsColumnHeader?: string;
  toolbarActions?: React.ReactNode;
}

export function DataTable<T extends Record<string, any>>({
  title,
  subtitle,
  statusTabs,
  activeStatusTab,
  onStatusTabChange,
  dateFilterLabel,
  onDateFilterClick,
  columns,
  data,
  keyField,
  selectable = false,
  selectedIds: controlledSelectedIds,
  onSelectionChange,
  pageSize = 8,
  renderRowActions,
  emptyMessage = 'Aucune donnée disponible.',
  className,
  showColumnVisibility = true,
  actionsColumnHeader = 'Action',
  toolbarActions
}: DataTableProps<T>) {
  const [internalSelectedIds, setInternalSelectedIds] = useState<string[]>([]);
  const [activeMenuId, setActiveMenuId] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [isColumnPickerOpen, setIsColumnPickerOpen] = useState(false);
  const columnPickerRef = useRef<HTMLDivElement>(null);

  // Configuration de visibilité des colonnes
  const [columnVisibility, setColumnVisibility] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    columns.forEach((col) => {
      initial[col.key] = col.defaultVisible !== false;
    });
    return initial;
  });

  // Fermer le sélecteur de colonnes au clic extérieur
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (columnPickerRef.current && !columnPickerRef.current.contains(event.target as Node)) {
        setIsColumnPickerOpen(false);
      }
    }
    if (isColumnPickerOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }
  }, [isColumnPickerOpen]);

  const selectedIds = controlledSelectedIds ?? internalSelectedIds;

  const getItemKey = (item: T): string => {
    if (typeof keyField === 'function') {
      return keyField(item);
    }
    return String(item[keyField]);
  };

  const handleSelectAll = () => {
    if (selectedIds.length === data.length) {
      const next: string[] = [];
      if (onSelectionChange) onSelectionChange(next);
      else setInternalSelectedIds(next);
    } else {
      const next = data.map(getItemKey);
      if (onSelectionChange) onSelectionChange(next);
      else setInternalSelectedIds(next);
    }
  };

  const handleToggleRow = (id: string) => {
    const next = selectedIds.includes(id)
      ? selectedIds.filter((item) => item !== id)
      : [...selectedIds, id];

    if (onSelectionChange) onSelectionChange(next);
    else setInternalSelectedIds(next);
  };

  // Colonnes visibles filtrées
  const visibleColumns = useMemo(() => {
    return columns.filter((col) => columnVisibility[col.key] !== false);
  }, [columns, columnVisibility]);

  // Pagination slice
  const startIndex = (currentPage - 1) * pageSize;
  const paginatedData = data.slice(startIndex, startIndex + pageSize);

  const hasHeaderContent = Boolean(
    title ||
    subtitle ||
    (statusTabs && statusTabs.length > 0) ||
    dateFilterLabel ||
    showColumnVisibility ||
    toolbarActions
  );

  return (
    <div
      className={clsx(
        'bg-white rounded-2xl border border-gray-200/90 shadow-2xs overflow-hidden transition-all',
        className
      )}
    >
      {/* 1. En-tête structuré haut de gamme (Style TailAdmin Logistics / Gmail) */}
      {hasHeaderContent && (
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-5 py-3.5 sm:py-4 border-b border-gray-100">
          {/* Titre optionnel (uniquement si explicitement demandé) */}
          {title && (
            <h3 className="text-base sm:text-lg font-bold text-gray-900 tracking-tight whitespace-nowrap">
              {title}
            </h3>
          )}

          {/* Onglets segmentés en pilule (Tous, Hospitalisation...) - S'alignent à gauche si pas de titre */}
          {statusTabs && statusTabs.length > 0 && onStatusTabChange && (
            <div className={clsx(
              "inline-flex items-center gap-0.5 p-1 bg-gray-100/90 rounded-xl shrink-0",
              !title && "mr-auto"
            )}>
              {statusTabs.map((tab) => {
                const isActive = tab.id === activeStatusTab;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => onStatusTabChange(tab.id)}
                    className={clsx(
                      'px-3 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer whitespace-nowrap',
                      isActive
                        ? 'bg-white text-gray-900 font-semibold shadow-2xs'
                        : 'text-gray-500 hover:text-gray-900'
                    )}
                  >
                    {tab.label}
                    {typeof tab.count === 'number' && (
                      <span className="ml-1 opacity-70">({tab.count})</span>
                    )}
                  </button>
                );
              })}
            </div>
          )}

          {/* Contrôles droits : Pill de sélection discrète + Plage de dates + Actions/Recherche + Filtres */}
          <div className="flex items-center gap-2 sm:gap-2.5 ml-auto flex-wrap sm:flex-nowrap">
            {/* Pill de sélection élégant et discret intégré dans la barre d'outils */}
            {selectable && selectedIds.length > 0 && (
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-blue-50 border border-blue-200/80 rounded-xl text-xs font-semibold text-clinical-primary animate-in fade-in shrink-0">
                <span>{selectedIds.length} sélectionné{selectedIds.length > 1 ? 's' : ''}</span>
                <button
                  type="button"
                  onClick={() => onSelectionChange ? onSelectionChange([]) : setInternalSelectedIds([])}
                  className="text-blue-400 hover:text-rose-600 transition-colors p-0.5 rounded cursor-pointer"
                  title="Désélectionner tout"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            )}

            {/* Bouton Plage de Dates optionnel */}
            {dateFilterLabel && (
              <button
                type="button"
                onClick={onDateFilterClick}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white hover:bg-gray-50 border border-gray-200 rounded-xl text-xs font-medium text-gray-700 shadow-2xs transition-colors cursor-pointer shrink-0 whitespace-nowrap"
              >
                <Calendar className="w-3.5 h-3.5 text-gray-400" />
                <span>{dateFilterLabel}</span>
              </button>
            )}

            {/* Actions personnalisées / recherche / selects de département */}
            {toolbarActions}

            {/* Sélecteur de Colonnes & Filtres avancés */}
            {showColumnVisibility && (
              <div className="relative shrink-0" ref={columnPickerRef}>
                <button
                  type="button"
                  onClick={() => setIsColumnPickerOpen(!isColumnPickerOpen)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-gray-700 bg-white hover:bg-gray-50 border border-gray-200 rounded-xl shadow-2xs transition-colors cursor-pointer shrink-0 whitespace-nowrap"
                  title="Sélectionner les colonnes à afficher"
                >
                  <SlidersHorizontal className="w-3.5 h-3.5 text-gray-500" />
                  <span>Filtres</span>
                  <ChevronDown className="w-3.5 h-3.5 text-gray-400" />
                </button>

                {isColumnPickerOpen && (
                  <div className="absolute right-0 top-full mt-2 w-60 bg-white border border-gray-200 rounded-2xl shadow-xl p-3 z-50 animate-in fade-in zoom-in-95 duration-100">
                    <div className="px-2 py-1.5 border-b border-gray-100 mb-2">
                      <p className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider">
                        Colonnes visibles
                      </p>
                    </div>
                    <div className="max-h-64 overflow-y-auto space-y-1">
                      {columns.map((col) => {
                        const isVisible = columnVisibility[col.key] !== false;
                        const canHide = col.canHide !== false;
                        return (
                          <label
                            key={col.key}
                            className={clsx(
                              'flex items-center gap-2.5 px-2.5 py-1.5 rounded-lg text-xs cursor-pointer select-none transition-colors',
                              canHide ? 'hover:bg-gray-50 text-gray-700' : 'opacity-60 cursor-not-allowed text-gray-400'
                            )}
                          >
                            <input
                              type="checkbox"
                              checked={isVisible}
                              disabled={!canHide}
                              onChange={(e) => {
                                if (!canHide) return;
                                setColumnVisibility((prev) => ({
                                  ...prev,
                                  [col.key]: e.target.checked
                                }));
                              }}
                              className="w-4 h-4 rounded border-gray-300 text-clinical-primary focus:ring-0 cursor-pointer"
                            />
                            <span className="truncate font-medium">{col.header}</span>
                          </label>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* 2. Tableau de données aéré sans séparateurs verticaux durs */}
      <div className="overflow-x-auto min-h-[300px]">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-gray-200/80 text-gray-500 font-medium text-xs select-none">
              {selectable && (
                <th className="py-4 pl-6 pr-3 w-12 text-center">
                  <input
                    type="checkbox"
                    checked={data.length > 0 && selectedIds.length === data.length}
                    onChange={handleSelectAll}
                    className="w-4 h-4 rounded border-gray-300 text-clinical-primary focus:ring-0 cursor-pointer"
                  />
                </th>
              )}

              {visibleColumns.map((col, idx) => (
                <th
                  key={col.key}
                  className={clsx(
                    'py-4 px-4 font-medium text-gray-500 text-xs tracking-normal capitalize',
                    idx === 0 && !selectable && 'pl-6',
                    idx === visibleColumns.length - 1 && !renderRowActions && 'pr-6',
                    col.width,
                    col.align === 'center' && 'text-center',
                    col.align === 'right' && 'text-right'
                  )}
                >
                  <div className={clsx(
                    'inline-flex items-center gap-1.5',
                    col.align === 'center' && 'justify-center',
                    col.align === 'right' && 'justify-end'
                  )}>
                    <span className="capitalize">{col.header}</span>
                    {col.sortable !== false && (
                      <ChevronsUpDown className="w-3 h-3 text-gray-400" />
                    )}
                  </div>
                </th>
              ))}

              {renderRowActions && (
                <th className="py-4 pr-6 pl-3 text-right text-xs font-semibold text-gray-500 capitalize tracking-normal">
                  {actionsColumnHeader || 'Action'}
                </th>
              )}
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-100">
            {paginatedData.length === 0 ? (
              <tr>
                <td
                  colSpan={visibleColumns.length + (selectable ? 1 : 0) + (renderRowActions ? 1 : 0)}
                  className="py-16 text-center text-gray-400 font-medium text-sm"
                >
                  {emptyMessage}
                </td>
              </tr>
            ) : (
              paginatedData.map((item, index) => {
                const id = getItemKey(item);
                const isSelected = selectedIds.includes(id);
                const isMenuOpen = activeMenuId === id;
                const isNearBottom = index >= paginatedData.length - 2 && paginatedData.length > 2;

                return (
                  <tr
                    key={id}
                    className={clsx(
                      'transition-colors duration-100',
                      isSelected
                        ? 'bg-blue-50/40'
                        : isMenuOpen
                        ? 'bg-gray-50 relative z-40'
                        : 'hover:bg-gray-50/70'
                    )}
                  >
                    {selectable && (
                      <td className="py-4 pl-6 pr-3 text-center align-middle">
                        <input
                          type="checkbox"
                          checked={isSelected}
                          onChange={() => handleToggleRow(id)}
                          className="w-4 h-4 rounded border-gray-300 text-clinical-primary focus:ring-0 cursor-pointer"
                        />
                      </td>
                    )}

                    {visibleColumns.map((col, idx) => (
                      <td
                        key={col.key}
                        className={clsx(
                          'py-4 px-4 text-sm text-gray-700 font-normal align-middle',
                          idx === 0 && !selectable && 'pl-6 font-semibold text-gray-900',
                          idx === visibleColumns.length - 1 && !renderRowActions && 'pr-6',
                          col.width,
                          col.align === 'center' && 'text-center',
                          col.align === 'right' && 'text-right'
                        )}
                      >
                        {col.render(item, index)}
                      </td>
                    ))}

                    {renderRowActions && (
                      <td className={clsx('py-4 pr-6 pl-3 text-right relative align-middle', isMenuOpen ? 'z-50' : '')}>
                        <div className="relative inline-block text-left" data-dropdown-container="true">
                          <button
                            type="button"
                            onClick={() => setActiveMenuId(isMenuOpen ? null : id)}
                            className={clsx(
                              'p-1.5 rounded-lg text-gray-400 hover:text-gray-800 hover:bg-gray-100 transition-colors cursor-pointer',
                              isMenuOpen && 'text-gray-900 bg-gray-100'
                            )}
                            aria-label="Options"
                          >
                            <MoreVertical className="w-4 h-4" />
                          </button>

                          {isMenuOpen && (
                            <div
                              className={clsx(
                                'absolute right-0 w-52 bg-white border border-gray-200 rounded-xl shadow-xl py-1.5 z-50 text-left animate-in fade-in zoom-in-95 duration-100',
                                isNearBottom ? 'bottom-full mb-1.5' : 'top-full mt-1.5'
                              )}
                            >
                              {renderRowActions(item, () => setActiveMenuId(null))}
                            </div>
                          )}
                        </div>
                      </td>
                    )}
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* 3. Pagination moderne épurée */}
      <DataTablePagination
        totalItems={data.length}
        pageSize={pageSize}
        currentPage={currentPage}
        onPageChange={setCurrentPage}
        selectedCount={selectedIds.length}
      />
    </div>
  );
}

/* ============================================================
   SOUS-COMPOSANTS POUR CELLULES HARMONISÉES
   ============================================================ */

export function DataTableEntityCell({
  avatarText,
  title,
  subtitle
}: {
  avatarText?: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="flex items-center gap-3">
      {avatarText && (
        <div className="w-8 h-8 rounded-full bg-gray-100 text-gray-700 font-semibold text-xs flex items-center justify-center shrink-0 border border-gray-200/80">
          {avatarText}
        </div>
      )}
      <div className="min-w-0">
        <p className="text-sm font-semibold text-gray-900 leading-snug tracking-tight truncate">{title}</p>
        {subtitle && <p className="text-xs text-gray-500 font-normal mt-0.5 truncate">{subtitle}</p>}
      </div>
    </div>
  );
}

/**
 * Badge de statut moderne en pilule douce (Exactement comme TailAdmin : Delivered, In Transit, Pending, Processing)
 */
export function DataTableBadge({
  children,
  variant = 'neutral'
}: {
  children: React.ReactNode;
  variant?: 'success' | 'info' | 'warning' | 'danger' | 'purple' | 'neutral';
}) {
  return (
    <span
      className={clsx(
        'inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold capitalize select-none whitespace-nowrap shrink-0 transition-colors',
        variant === 'success' && 'bg-emerald-50 text-emerald-600',
        variant === 'info' && 'bg-sky-50 text-sky-600',
        variant === 'warning' && 'bg-amber-50 text-amber-600',
        variant === 'danger' && 'bg-rose-50 text-rose-600',
        variant === 'purple' && 'bg-blue-50 text-blue-600',
        variant === 'neutral' && 'bg-gray-100 text-gray-600'
      )}
    >
      {children}
    </span>
  );
}
