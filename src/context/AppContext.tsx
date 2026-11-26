'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Role, RoleEnum, UserContext } from '@/types/navigation';
import { getNavigationForRole } from '@/data/navigationMatrix';

interface AppContextType {
  user: UserContext;
  setUser: React.Dispatch<React.SetStateAction<UserContext>>;
  activeModuleId: string;
  setActiveModuleId: (id: string) => void;
  activeTabId: string;
  setActiveTabId: (id: string) => void;
  switchRole: (role: Role) => void;
  toggleOnlineStatus: () => void;
  isMobileDrawerOpen: boolean;
  setIsMobileDrawerOpen: (open: boolean) => void;
}

const defaultUser: UserContext = {
  userId: 'USR-7821',
  name: 'Dr. Valérie Beaubrun',
  matricule: 'MED-042',
  role: 'MEDECIN',
  siteName: 'Hôpital Sainte-Claire — Site principal',
  isOnline: true,
  pendingSyncCount: 0,
  unreadNotifications: 4
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<UserContext>(defaultUser);
  const [activeModuleId, setActiveModuleId] = useState<string>('dossier-patient');
  const [activeTabId, setActiveTabId] = useState<string>('synthese');
  const [isMobileDrawerOpen, setIsMobileDrawerOpen] = useState<boolean>(false);

  // Lorsqu'on change de rôle, on adapte automatiquement le module par défaut
  const switchRole = (newRole: Role) => {
    const navItems = getNavigationForRole(newRole);
    const firstModule = navItems[0];
    
    // Déterminer nom d'exemple selon le rôle
    let newName = user.name;
    let newMatricule = user.matricule;
    if (newRole === 'ACCUEIL_ARCHIVES') {
      newName = 'Marc-Arthur Moïse';
      newMatricule = 'ACC-019';
    } else if (newRole === 'CADRE_SANTE') {
      newName = 'Sr. Chantal Toussaint';
      newMatricule = 'CDR-005';
    } else if (newRole === 'MEDECIN') {
      newName = 'Dr. Valérie Beaubrun';
      newMatricule = 'MED-042';
    } else if (newRole === 'INFIRMIER') {
      newName = 'Jean-Philippe Dorval';
      newMatricule = 'INF-118';
    } else if (newRole === 'CAISSIER') {
      newName = 'Nadine Célestin';
      newMatricule = 'CAI-008';
    } else if (newRole === 'ADMIN_TENANT') {
      newName = 'Admin Système';
      newMatricule = 'SYS-001';
    }

    setUser((prev) => ({
      ...prev,
      role: newRole,
      name: newName,
      matricule: newMatricule
    }));

    if (firstModule) {
      setActiveModuleId(firstModule.id);
      setActiveTabId(firstModule.tabs[0]?.id || '');
    }
    setIsMobileDrawerOpen(false);
  };

  const toggleOnlineStatus = () => {
    setUser((prev) => ({
      ...prev,
      isOnline: !prev.isOnline,
      pendingSyncCount: prev.isOnline ? 3 : 0
    }));
  };

  return (
    <AppContext.Provider
      value={{
        user,
        setUser,
        activeModuleId,
        setActiveModuleId,
        activeTabId,
        setActiveTabId,
        switchRole,
        toggleOnlineStatus,
        isMobileDrawerOpen,
        setIsMobileDrawerOpen
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
