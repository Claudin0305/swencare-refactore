'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { useApp } from '@/context/AppContext';
import { getNavigationCategoriesForRole } from '@/data/navigationMatrix';
import { DynamicIcon } from '@/components/ui/DynamicIcon';
import { Building2 } from 'lucide-react';
import clsx from 'clsx';

export function DesktopSidebar() {
  const { user } = useApp();
  const pathname = usePathname();
  const categories = getNavigationCategoriesForRole(user.role);

  return (
    <aside className="hidden lg:flex flex-col w-64 h-screen sticky top-0 bg-surface-card border-r border-surface-border z-20 select-none shrink-0">
      {/* Brand Header */}
      <div className="flex items-center gap-3 px-4 h-16 border-b border-surface-border shrink-0">
        <Link href="/" className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-clinical-primary flex items-center justify-center text-white font-bold text-xs shadow-xs tracking-tight shrink-0">
            <Building2 className="w-4 h-4 text-white" />
          </div>
          <div className="min-w-0 flex-1">
            <span className="font-semibold text-sm text-ink-primary tracking-tight block truncate">SWENCARE</span>
            <span className="text-[10px] text-ink-muted block truncate font-normal">
              Hôpital Univ. de Mirebalais
            </span>
          </div>
        </Link>
      </div>

      {/* Navigation avec les 8 subdivisions / catégories */}
      <div className="flex-1 overflow-y-auto px-3 py-3 space-y-4">
        {categories.map((category) => (
          <div key={category.id} className="space-y-0.5">
            {/* En-tête de catégorie / Subdivision */}
            <div className="flex items-center gap-1.5 px-2 py-1 mb-0.5">
              <span className="w-1.5 h-1.5 rounded-full bg-clinical-primary/60 shrink-0" />
              <span className="text-[10px] font-bold text-ink-muted uppercase tracking-wider truncate">
                {category.label}
              </span>
            </div>

            {/* Éléments de la subdivision sous forme de vrais liens Next.js */}
            <div className="space-y-0.5">
              {category.items.map((item) => {
                const href = `/${item.id}`;
                const isActive = pathname === href || (pathname === '/' && item.id === 'dossier-patient');
                
                return (
                  <Link
                    key={item.id}
                    href={href}
                    className={clsx(
                      'relative w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs font-medium transition-all duration-150 cursor-pointer group',
                      isActive
                        ? 'bg-surface-subtle text-ink-primary font-semibold shadow-2xs'
                        : 'text-ink-secondary hover:text-ink-primary hover:bg-surface-subtle'
                    )}
                  >
                    {/* Indicateur actif vertical gauche discret */}
                    {isActive && (
                      <motion.div
                        layoutId="activeSidebarIndicator"
                        className="absolute left-0 top-1 bottom-1 w-1 bg-clinical-primary rounded-r-full z-10"
                        transition={{ type: 'spring', stiffness: 450, damping: 35 }}
                      />
                    )}

                    <div className="relative z-10 flex items-center gap-2.5 min-w-0 flex-1 mr-1">
                      <DynamicIcon
                        name={item.iconName}
                        className={clsx(
                          'w-4 h-4 transition-colors shrink-0',
                          isActive ? 'text-clinical-primary' : 'text-ink-muted group-hover:text-ink-secondary'
                        )}
                      />
                      <span className="truncate text-left">{item.label}</span>
                    </div>

                    {typeof item.badgeCount === 'number' && item.badgeCount > 0 && (
                      <span
                        className={clsx(
                          'relative z-10 text-[9px] font-mono font-medium px-1.5 py-0.2 rounded border shrink-0',
                          isActive
                            ? 'bg-surface-card text-clinical-primary border-surface-border shadow-2xs'
                            : 'bg-surface-subtle text-ink-muted border-surface-border'
                        )}
                      >
                        {item.badgeCount}
                      </span>
                    )}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </aside>
  );
}
