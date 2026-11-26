'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { useApp } from '@/context/AppContext';
import { getNavigationCategoriesForRole, ALL_NAVIGATION_ITEMS } from '@/data/navigationMatrix';
import { DynamicIcon } from '@/components/ui/DynamicIcon';
import {
  X,
  UserCheck
} from 'lucide-react';
import clsx from 'clsx';

export function MobileNavigation() {
  const {
    user,
    isMobileDrawerOpen,
    setIsMobileDrawerOpen
  } = useApp();

  const pathname = usePathname();
  const categories = getNavigationCategoriesForRole(user.role);
  const allItems = ALL_NAVIGATION_ITEMS.filter((item) => item.roles.includes(user.role));
  const bottomNavItems = allItems.slice(0, 4);

  return (
    <>
      {/* 1. BOTTOM NAVIGATION BAR MOBILE */}
      <nav className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 lg:hidden">
        <div className="grid grid-cols-4 h-16 items-center px-1">
          {bottomNavItems.map((item) => {
            const href = `/${item.id}`;
            const isActive = pathname === href || (pathname === '/' && item.id === 'dossier-patient');
            return (
              <Link
                key={item.id}
                href={href}
                className={clsx(
                  'flex flex-col items-center justify-center py-1 px-1 rounded-xl transition-all cursor-pointer select-none',
                  isActive
                    ? 'text-[#0F52BA]'
                    : 'text-slate-500 hover:text-slate-800'
                )}
              >
                <div className="relative">
                  <DynamicIcon
                    name={item.iconName}
                    className={clsx('w-5 h-5 transition-transform', isActive && 'scale-110')}
                  />
                  {typeof item.badgeCount === 'number' && item.badgeCount > 0 && (
                    <span className="absolute -top-1 -right-2 w-4 h-4 rounded-full bg-red-600 text-white text-[9px] font-bold flex items-center justify-center shadow-xs">
                      {item.badgeCount}
                    </span>
                  )}
                </div>
                <span className={clsx('text-[10px] mt-1 font-medium truncate max-w-[68px]', isActive && 'font-bold')}>
                  {item.label}
                </span>
              </Link>
            );
          })}
        </div>
      </nav>

      {/* 2. MOBILE DRAWER FLUIDE (Framer Motion) */}
      <AnimatePresence>
        {isMobileDrawerOpen && (
          <>
            {/* Backdrop sombre transparent */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileDrawerOpen(false)}
              className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs z-50 lg:hidden"
            />

            {/* Panneau latéral coulissant proportionné */}
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 300 }}
              className="fixed top-0 bottom-0 left-0 w-[78%] max-w-[280px] bg-white z-50 lg:hidden shadow-2xl flex flex-col"
            >
              {/* En-tête Drawer */}
              <div className="flex items-center justify-between px-4 h-14 border-b border-slate-100 shrink-0">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg bg-[#0F52BA] flex items-center justify-center text-white font-bold text-xs">
                    SW
                  </div>
                  <div>
                    <span className="font-bold text-xs text-slate-900 block">SWENCARE</span>
                    <span className="text-[8px] text-slate-400 font-medium uppercase tracking-wider block">
                      Groupe DevOraHT
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => setIsMobileDrawerOpen(false)}
                  className="p-1.5 text-slate-400 hover:text-slate-700 rounded-lg hover:bg-slate-100 cursor-pointer"
                  aria-label="Fermer le menu"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Contexte Rôle & Établissement actif */}
              <div className="p-3 bg-slate-50 border-b border-slate-100 shrink-0">
                <p className="text-[9px] uppercase font-bold text-slate-400 tracking-wider mb-0.5">
                  Session active
                </p>
                <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-800">
                  <UserCheck className="w-3.5 h-3.5 text-[#0F52BA]" />
                  <span className="truncate">{user.name}</span>
                </div>
                <p className="text-[10px] text-[#0F52BA] font-medium mt-0.5 truncate">{user.siteName}</p>
              </div>

              {/* Liste avec les 8 subdivisions / catégories */}
              <div className="flex-1 overflow-y-auto px-2.5 py-3 space-y-3.5">
                {categories.map((category) => (
                  <div key={category.id} className="space-y-1">
                    <div className="flex items-center gap-1.5 px-2 py-0.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#0F52BA]/60 shrink-0" />
                      <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider truncate">
                        {category.label}
                      </span>
                    </div>

                    <div className="space-y-0.5">
                      {category.items.map((item) => {
                        const href = `/${item.id}`;
                        const isActive = pathname === href || (pathname === '/' && item.id === 'dossier-patient');
                        return (
                          <Link
                            key={item.id}
                            href={href}
                            onClick={() => setIsMobileDrawerOpen(false)}
                            className={clsx(
                              'w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer',
                              isActive
                                ? 'bg-slate-100 text-slate-900 font-semibold'
                                : 'text-slate-600 hover:bg-slate-50'
                            )}
                          >
                            <div className="flex items-center gap-2.5 min-w-0 flex-1 mr-1">
                              <DynamicIcon
                                name={item.iconName}
                                className={clsx('w-4 h-4 shrink-0', isActive ? 'text-[#0F52BA]' : 'text-slate-400')}
                              />
                              <span className="truncate text-left text-xs">{item.label}</span>
                            </div>
                            {typeof item.badgeCount === 'number' && item.badgeCount > 0 && (
                              <span className="text-[9px] font-mono px-1.5 py-0.2 rounded-full bg-slate-200/80 text-slate-800 font-semibold shrink-0">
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

              {/* Pied de drawer */}
              <div className="p-3 border-t border-slate-100 bg-slate-50 text-[10px] text-slate-500 flex justify-between items-center shrink-0">
                <span>SIH-IA v1.3</span>
                <span className="text-[#0F52BA] font-semibold">DevOraHT</span>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
