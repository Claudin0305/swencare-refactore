'use client';

import React, { useState, useRef, useEffect } from 'react';
import { useApp } from '@/context/AppContext';
import { Role, RoleLabels } from '@/types/navigation';
import {
  Search,
  Bell,
  Wifi,
  WifiOff,
  Menu,
  ChevronDown,
  Building,
  UserCheck,
  CheckCircle2,
  Sparkles
} from 'lucide-react';
import clsx from 'clsx';

export function TopBar() {
  const {
    user,
    switchRole,
    toggleOnlineStatus,
    isMobileDrawerOpen,
    setIsMobileDrawerOpen
  } = useApp();

  const [isRoleDropdownOpen, setIsRoleDropdownOpen] = useState(false);
  const roleDropdownRef = useRef<HTMLDivElement>(null);

  // Fermer le dropdown lors d'un clic extérieur
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (roleDropdownRef.current && !roleDropdownRef.current.contains(event.target as Node)) {
        setIsRoleDropdownOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="sticky top-0 z-30 flex items-center justify-between h-16 px-4 md:px-6 bg-surface-card border-b border-surface-border shadow-xs">
      {/* Côté Gauche : Bouton Hamburger Mobile + Sélecteur de Site */}
      <div className="flex items-center gap-3">
        {/* Bouton Mobile Drawer */}
        <button
          onClick={() => setIsMobileDrawerOpen(!isMobileDrawerOpen)}
          className="p-2 -ml-1 text-ink-secondary rounded-lg lg:hidden hover:bg-surface-subtle focus:outline-none focus:ring-2 focus:ring-clinical-primary/30"
          aria-label="Ouvrir le menu de navigation"
        >
          <Menu className="w-5 h-5 text-ink-primary" />
        </button>

        {/* Sélecteur de site / établissement (Multisite SWENCARE) */}
        <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 bg-surface-subtle border border-surface-border rounded-lg text-xs font-semibold text-ink-primary">
          <Building className="w-3.5 h-3.5 text-clinical-primary" />
          <span className="truncate max-w-[200px] md:max-w-[260px]">{user.siteName}</span>
        </div>
      </div>

      {/* Centre : Barre de Recherche Universelle (IPP, NDA, Facture) */}
      <div className="flex-1 max-w-md mx-3 hidden md:block">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-ink-muted" />
          <input
            type="text"
            placeholder="Rechercher patient (IPP), séjour (NDA), facture..."
            className="w-full pl-9 pr-4 py-1.5 text-xs bg-surface-subtle border border-surface-border rounded-lg focus:outline-none focus:ring-2 focus:ring-clinical-primary focus:bg-surface-card text-ink-primary placeholder-ink-muted font-medium transition-all"
          />
        </div>
      </div>

      {/* Côté Droit : Statut En Ligne + Sélecteur de Rôle + Alertes + Profil */}
      <div className="flex items-center gap-2 sm:gap-3">
        {/* Toggle État de Connexion (Résilience réseau / Offline-first) */}
        <button
          onClick={toggleOnlineStatus}
          title="Cliquer pour simuler le mode dégradé hors ligne"
          className={clsx(
            'flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium transition-all select-none cursor-pointer border',
            user.isOnline
              ? 'bg-status-stable-bg text-status-stable-text border-status-stable-border hover:bg-status-stable-bg/80'
              : 'bg-status-warning-bg text-status-warning-text border-status-warning-border animate-pulse'
          )}
        >
          {user.isOnline ? (
            <>
              <span className="w-1.5 h-1.5 rounded-full bg-status-stable-text" />
              <span className="hidden sm:inline">En ligne</span>
            </>
          ) : (
            <>
              <WifiOff className="w-3.5 h-3.5 text-status-warning-text" />
              <span>Hors ligne ({user.pendingSyncCount})</span>
            </>
          )}
        </button>

        {/* Sélecteur Interactif de Rôle (Démonstrateur RBAC) */}
        <div className="relative" ref={roleDropdownRef}>
          <button
            onClick={() => setIsRoleDropdownOpen(!isRoleDropdownOpen)}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-surface-subtle hover:bg-surface-border/50 border border-surface-border rounded-lg text-xs font-semibold text-ink-primary transition-colors cursor-pointer"
          >
            <UserCheck className="w-3.5 h-3.5 text-clinical-primary" />
            <span className="hidden sm:inline">Rôle :</span>
            <span className="text-clinical-primary">{RoleLabels[user.role].label.split(' ')[0]}</span>
            <ChevronDown className="w-3 h-3 text-ink-muted" />
          </button>

          {isRoleDropdownOpen && (
            <div className="absolute right-0 mt-2 w-72 bg-surface-card rounded-xl shadow-xl border border-surface-border py-1.5 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
              <div className="px-3 py-1.5 border-b border-surface-border">
                <p className="text-[11px] font-semibold text-ink-muted uppercase tracking-wider">
                  Changer de rôle (Démonstrateur RBAC)
                </p>
              </div>
              <div className="py-1">
                {(Object.keys(RoleLabels) as Role[]).map((r) => {
                  const info = RoleLabels[r];
                  const isCurrent = user.role === r;
                  return (
                    <button
                      key={r}
                      onClick={() => {
                        switchRole(r);
                        setIsRoleDropdownOpen(false);
                      }}
                      className={clsx(
                        'w-full text-left px-3 py-2 flex items-start gap-2.5 transition-colors cursor-pointer rounded-lg text-xs',
                        isCurrent ? 'bg-surface-subtle text-ink-primary font-medium' : 'hover:bg-surface-subtle/60 text-ink-secondary'
                      )}
                    >
                      <div className="mt-0.5">
                        {isCurrent ? (
                          <CheckCircle2 className="w-4 h-4 text-clinical-primary" />
                        ) : (
                          <div className="w-4 h-4 rounded-full border border-surface-border" />
                        )}
                      </div>
                      <div>
                        <p className={clsx('text-xs font-semibold', isCurrent ? 'text-clinical-primary' : 'text-ink-primary')}>
                          {info.label}
                        </p>
                        <p className="text-[10px] text-ink-muted leading-tight">{info.desc}</p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Cloche de notifications avec compteur */}
        <button
          className="relative p-2 text-ink-secondary hover:text-ink-primary rounded-lg hover:bg-surface-subtle transition-colors cursor-pointer"
          aria-label="Notifications"
        >
          <Bell className="w-4 h-4" />
          {user.unreadNotifications > 0 && (
            <span className="absolute top-1.5 right-1.5 flex items-center justify-center min-w-[15px] h-[15px] px-1 text-[9px] font-bold text-white bg-status-critical-text rounded-full">
              {user.unreadNotifications}
            </span>
          )}
        </button>

        {/* Profil utilisateur & Matricule RH */}
        <div className="flex items-center gap-2 pl-2 border-l border-surface-border">
          <div className="w-8 h-8 rounded-full bg-clinical-primary text-white flex items-center justify-center font-bold text-xs shadow-xs">
            {user.name.split(' ').map((n) => n[0]).slice(0, 2).join('')}
          </div>
          <div className="hidden xl:block text-left leading-tight">
            <p className="text-xs font-bold text-ink-primary">{user.name}</p>
            <p className="text-[10px] text-ink-muted font-mono font-semibold">Matr. {user.matricule}</p>
          </div>
        </div>
      </div>
    </header>
  );
}
