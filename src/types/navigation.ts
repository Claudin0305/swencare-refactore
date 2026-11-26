import { z } from 'zod';

export const RoleEnum = z.enum([
  'ACCUEIL_ARCHIVES',
  'CADRE_SANTE',
  'MEDECIN',
  'INFIRMIER',
  'CAISSIER',
  'ADMIN_TENANT'
]);
export type Role = z.infer<typeof RoleEnum>;

export const RoleLabels: Record<Role, { label: string; desc: string; defaultModule: string }> = {
  ACCUEIL_ARCHIVES: {
    label: 'Bureau des Entrées & Accueil',
    desc: 'Identification patient, pré-admissions, venues',
    defaultModule: 'admissions'
  },
  CADRE_SANTE: {
    label: 'Cadre de Santé (Lits)',
    desc: 'Pilotage capacitaire, gestion des lits, unités',
    defaultModule: 'lits'
  },
  MEDECIN: {
    label: 'Médecin Praticien',
    desc: 'Consultations, CPOE prescriptions, dossier médical',
    defaultModule: 'dossier-patient'
  },
  INFIRMIER: {
    label: 'Soins & Tournée Infirmière',
    desc: 'Plan d\'administration MAR, constantes, soins',
    defaultModule: 'dossier-patient'
  },
  CAISSIER: {
    label: 'Facturation & Caisse',
    desc: 'Encaissements MonCash/NatCash/Espèces, reçus',
    defaultModule: 'caisse'
  },
  ADMIN_TENANT: {
    label: 'Administration Système',
    desc: 'Paramétrage, RBAC, structure de l\'établissement',
    defaultModule: 'admissions'
  }
};

export const TabItemSchema = z.object({
  id: z.string(),
  label: z.string(),
  count: z.number().optional(),
  badgeColor: z.enum(['brand', 'warning', 'critical', 'neutral']).optional(),
  icon: z.string().optional()
});
export type TabItem = z.infer<typeof TabItemSchema>;

export const NavigationItemSchema = z.object({
  id: z.string(),
  code: z.string().optional(),
  label: z.string(),
  iconName: z.string(),
  badge: z.string().optional(),
  badgeCount: z.number().optional(),
  roles: z.array(RoleEnum),
  tabs: z.array(TabItemSchema).default([])
});
export type NavigationItem = z.infer<typeof NavigationItemSchema>;

export interface NavigationCategory {
  id: string;
  label: string;
  items: NavigationItem[];
}

export const UserContextSchema = z.object({
  userId: z.string(),
  name: z.string(),
  matricule: z.string(),
  role: RoleEnum,
  siteName: z.string(),
  isOnline: z.boolean(),
  pendingSyncCount: z.number().default(0),
  unreadNotifications: z.number().default(4)
});
export type UserContext = z.infer<typeof UserContextSchema>;
