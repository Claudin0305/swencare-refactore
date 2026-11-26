'use client';

import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import clsx from 'clsx';

interface DataTablePaginationProps {
  totalItems: number;
  pageSize?: number;
  currentPage?: number;
  onPageChange?: (page: number) => void;
  selectedCount?: number;
  className?: string;
}

export function DataTablePagination({
  totalItems,
  pageSize = 8,
  currentPage = 1,
  onPageChange,
  selectedCount = 0,
  className
}: DataTablePaginationProps) {
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
  const startItem = totalItems === 0 ? 0 : (currentPage - 1) * pageSize + 1;
  const endItem = Math.min(currentPage * pageSize, totalItems);

  // Générer les numéros de page visibles (ex: [1, 2, 3])
  const getVisiblePages = () => {
    const pages: number[] = [];
    const maxVisible = 5;
    let start = Math.max(1, currentPage - 2);
    let end = Math.min(totalPages, start + maxVisible - 1);
    if (end - start + 1 < maxVisible) {
      start = Math.max(1, end - maxVisible + 1);
    }
    for (let i = start; i <= end; i++) {
      pages.push(i);
    }
    return pages;
  };

  return (
    <div
      className={clsx(
        'flex flex-col sm:flex-row items-center justify-between gap-4 px-6 py-4 bg-white border-t border-gray-100 text-sm text-gray-500 select-none',
        className
      )}
    >
      {/* Texte de résumé : Showing X to Y of Z ou éléments sélectionnés */}
      <div className="flex items-center gap-3">
        {selectedCount > 0 ? (
          <span className="font-medium text-clinical-primary text-xs sm:text-sm">
            <strong className="font-bold">{selectedCount}</strong> élément{selectedCount > 1 ? 's' : ''} sélectionné{selectedCount > 1 ? 's' : ''} sur {totalItems}
          </span>
        ) : (
          <span className="font-normal text-gray-500 text-xs sm:text-sm">
            Affichage de <span className="font-semibold text-gray-800">{startItem}</span> à{' '}
            <span className="font-semibold text-gray-800">{endItem}</span> sur{' '}
            <span className="font-semibold text-gray-800">{totalItems}</span> résultats
          </span>
        )}
      </div>

      {/* Pagination numérique avec boutons Previous / Next (Style TailAdmin) */}
      <div className="flex items-center gap-1.5 ml-auto">
        {/* Bouton Précédent */}
        <button
          type="button"
          disabled={currentPage <= 1}
          onClick={() => onPageChange?.(currentPage - 1)}
          className="h-9 px-3 rounded-lg border border-gray-200 bg-white text-gray-700 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer transition-colors inline-flex items-center gap-1 text-sm font-medium shadow-2xs"
          aria-label="Page précédente"
        >
          <ChevronLeft className="w-4 h-4" />
          <span className="hidden sm:inline">Précédent</span>
        </button>

        {/* Numéros de page */}
        <div className="hidden sm:flex items-center gap-1">
          {getVisiblePages().map((page) => {
            const isActive = page === currentPage;
            return (
              <button
                key={page}
                type="button"
                onClick={() => onPageChange?.(page)}
                className={clsx(
                  'h-9 min-w-[36px] px-2 rounded-lg text-sm font-medium transition-all cursor-pointer',
                  isActive
                    ? 'bg-clinical-primary text-white font-semibold shadow-2xs'
                    : 'bg-white border border-gray-200 text-gray-700 hover:bg-gray-50 shadow-2xs'
                )}
              >
                {page}
              </button>
            );
          })}
        </div>

        {/* Bouton Suivant */}
        <button
          type="button"
          disabled={currentPage >= totalPages}
          onClick={() => onPageChange?.(currentPage + 1)}
          className="h-9 px-3 rounded-lg border border-gray-200 bg-white text-gray-700 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer transition-colors inline-flex items-center gap-1 text-sm font-medium shadow-2xs"
          aria-label="Page suivante"
        >
          <span className="hidden sm:inline">Suivant</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
