import { NavigationItem, NavigationCategory, Role } from '@/types/navigation';

export interface CategoryDefinition {
  id: string;
  label: string;
  items: NavigationItem[];
}

export const NAVIGATION_CATEGORIES: CategoryDefinition[] = [
  // 1. SERVICES
  {
    id: 'services',
    label: 'Services',
    items: [
      {
        id: 'med',
        code: 'MED',
        label: 'Médecine interne',
        iconName: 'Stethoscope',
        roles: ['MEDECIN', 'CADRE_SANTE', 'INFIRMIER', 'ADMIN_TENANT'],
        tabs: [
          { id: 'cartographie', label: 'Lits & Patients' },
          { id: 'prescriptions', label: 'Prescriptions actives' },
          { id: 'transmissions', label: 'Transmissions' }
        ]
      },
      {
        id: 'mat',
        code: 'MAT',
        label: 'Maternité',
        iconName: 'Baby',
        roles: ['MEDECIN', 'CADRE_SANTE', 'INFIRMIER', 'ADMIN_TENANT'],
        tabs: [
          { id: 'lits', label: 'Suites de couches' },
          { id: 'accouchements', label: 'Salles de travail' }
        ]
      },
      {
        id: 'neo',
        code: 'NEO',
        label: 'Néonatologie',
        iconName: 'HeartPulse',
        roles: ['MEDECIN', 'CADRE_SANTE', 'INFIRMIER', 'ADMIN_TENANT'],
        tabs: [
          { id: 'couveuses', label: 'Postes & Incubateurs' },
          { id: 'surveillance', label: 'Monitoring néonatal' }
        ]
      },
      {
        id: 'ped',
        code: 'PED',
        label: 'Pédiatrie',
        iconName: 'Smile',
        roles: ['MEDECIN', 'CADRE_SANTE', 'INFIRMIER', 'ADMIN_TENANT'],
        tabs: [
          { id: 'hospitalisation', label: 'Lits pédiatriques' },
          { id: 'urgences-ped', label: 'Urgences pédiatriques' }
        ]
      },
      {
        id: 'sop',
        code: 'SOP',
        label: 'Salle d’opération',
        iconName: 'Scissors',
        roles: ['MEDECIN', 'CADRE_SANTE', 'INFIRMIER', 'ADMIN_TENANT'],
        tabs: [
          { id: 'salles', label: 'Salles actives' },
          { id: 'sspi', label: 'SSPI / Réveil' }
        ]
      },
      {
        id: 'mor',
        code: 'MOR',
        label: 'Décès et chambre mortuaire',
        iconName: 'FileText',
        roles: ['ACCUEIL_ARCHIVES', 'CADRE_SANTE', 'ADMIN_TENANT'],
        tabs: [
          { id: 'registre-deces', label: 'Registre des décès' },
          { id: 'chambre-funeraire', label: 'Chambre mortuaire' }
        ]
      },
      {
        id: 'cpoe',
        code: 'CPOE',
        label: 'Prescription & Circuit du médicament',
        iconName: 'Pill',
        badgeCount: 4,
        roles: ['MEDECIN', 'INFIRMIER', 'ADMIN_TENANT'],
        tabs: [
          { id: 'cpoe', label: 'Prescriptions en cours', count: 4, badgeColor: 'brand' },
          { id: 'validation-pha', label: 'Validation pharmacie' },
          { id: 'historique', label: 'Historique ordonnances' }
        ]
      },
      {
        id: 'urg',
        code: 'URG',
        label: 'Urgences & Soins critiques',
        iconName: 'Siren',
        badgeCount: 2,
        roles: ['MEDECIN', 'INFIRMIER', 'CADRE_SANTE', 'ACCUEIL_ARCHIVES', 'ADMIN_TENANT'],
        tabs: [
          { id: 'triage', label: 'File de triage (IOA)', count: 2, badgeColor: 'warning' },
          { id: 'dechoc', label: 'Salle de déchocage' },
          { id: 'uhcd', label: 'Lits UHCD' }
        ]
      },
      {
        id: 'spe',
        code: 'SPE',
        label: 'Spécialités cliniques',
        iconName: 'Microscope',
        roles: ['MEDECIN', 'ADMIN_TENANT'],
        tabs: [
          { id: 'cardio', label: 'Cardiologie' },
          { id: 'orl', label: 'ORL & Ophtalmo' },
          { id: 'chir-ortho', label: 'Orthopédie' }
        ]
      }
    ]
  },

  // 2. CLINIQUE
  {
    id: 'clinique',
    label: 'Clinique',
    items: [
      {
        id: 'admissions',
        code: 'ADM',
        label: 'Administration & Parcours patient',
        iconName: 'UserCheck',
        badgeCount: 2,
        roles: ['ACCUEIL_ARCHIVES', 'CADRE_SANTE', 'ADMIN_TENANT', 'CAISSIER'],
        tabs: [
          { id: 'jour', label: 'Admissions du jour', count: 8, badgeColor: 'brand' },
          { id: 'preadmissions', label: 'Pré-admissions', count: 3, badgeColor: 'neutral' },
          { id: 'urgences', label: 'Urgences à régulariser', count: 2, badgeColor: 'warning' },
          { id: 'sorties', label: 'Sorties prévues', count: 5, badgeColor: 'neutral' }
        ]
      },
      {
        id: 'dossier-patient',
        code: 'DPI',
        label: 'Dossier Patient Informatisé',
        iconName: 'FolderHeart',
        badgeCount: 4,
        roles: ['MEDECIN', 'INFIRMIER', 'CADRE_SANTE', 'ADMIN_TENANT'],
        tabs: [
          { id: 'synthese', label: 'Synthèse' },
          { id: 'constantes', label: 'Constantes' },
          { id: 'prescriptions', label: 'Prescriptions' },
          { id: 'resultats', label: 'Résultats' },
          { id: 'imagerie', label: 'Imagerie' },
          { id: 'soins-infirmiers', label: 'Soins infirmiers' },
          { id: 'documents', label: 'Documents' },
          { id: 'facturation', label: 'Facturation' }
        ]
      },
      {
        id: 'agendas',
        code: 'CRC',
        label: 'Relation patient, RDV en ligne & CTI',
        iconName: 'Calendar',
        badgeCount: 3,
        roles: ['ACCUEIL_ARCHIVES', 'MEDECIN', 'ADMIN_TENANT'],
        tabs: [
          { id: 'planning-jour', label: 'Journée' },
          { id: 'disponibilites', label: 'Créneaux médecins' },
          { id: 'reprogrammation', label: 'Reprogrammation CRC', count: 3, badgeColor: 'neutral' }
        ]
      },
      {
        id: 'registre-mpi',
        code: 'PAT',
        label: 'Patient',
        iconName: 'Contact2',
        badgeCount: 2,
        roles: ['ACCUEIL_ARCHIVES', 'MEDECIN', 'INFIRMIER', 'CADRE_SANTE', 'CAISSIER', 'ADMIN_TENANT'],
        tabs: [
          { id: 'recherche', label: 'Recherche & Rapprochement', icon: 'Search' },
          { id: 'identitovigilance', label: 'Identitovigilance', count: 2, badgeColor: 'warning' },
          { id: 'nouveaux-nes', label: 'Nouveau-nés' }
        ]
      }
    ]
  },

  // 3. ADMINISTRATION
  {
    id: 'administration',
    label: 'Administration',
    items: [
      {
        id: 'caisse',
        code: 'FIN',
        label: 'Facturation & Finance',
        iconName: 'CreditCard',
        badgeCount: 4,
        roles: ['CAISSIER', 'ADMIN_TENANT'],
        tabs: [
          { id: 'session', label: 'Session active' },
          { id: 'mobile-money', label: 'MonCash & NatCash', count: 4, badgeColor: 'brand' },
          { id: 'especes', label: 'Espèces HTG / USD' },
          { id: 'recus', label: 'Journal des reçus' },
          { id: 'cloture', label: 'Comptage & Clôture' }
        ]
      },
      {
        id: 'equipe',
        code: 'RH',
        label: 'Ressources humaines',
        iconName: 'CalendarCheck',
        roles: ['CADRE_SANTE', 'ADMIN_TENANT'],
        tabs: [
          { id: 'garde-active', label: 'Garde active' },
          { id: 'annuaire', label: 'Annuaire Personnel' },
          { id: 'planning-mensuel', label: 'Planning UF' },
          { id: 'remplacements', label: 'Remplacements', count: 1, badgeColor: 'neutral' }
        ]
      },
      {
        id: 'logistique',
        code: 'LOG',
        label: 'Logistique',
        iconName: 'Truck',
        roles: ['CADRE_SANTE', 'ADMIN_TENANT'],
        tabs: [
          { id: 'stocks-services', label: 'Stocks de services' },
          { id: 'equipements', label: 'Parc biomédical' },
          { id: 'demandes-reassort', label: 'Réassort hôtelier' }
        ]
      },
      {
        id: 'qse',
        code: 'QSE',
        label: 'Qualité, Sécurité, Environnement',
        iconName: 'ShieldCheck',
        roles: ['CADRE_SANTE', 'ADMIN_TENANT'],
        tabs: [
          { id: 'evenements-indesirables', label: 'Événements indésirables (EI)' },
          { id: 'audits-hygiene', label: 'Audits hygiène' },
          { id: 'vigilances', label: 'Vigilances sanitaires' }
        ]
      }
    ]
  },

  // 4. PROGRAMME
  {
    id: 'programme',
    label: 'Programme',
    items: [
      {
        id: 'bloc-operatoire',
        code: 'BLOC',
        label: 'Bloc opératoire & Anesthésie',
        iconName: 'Activity',
        roles: ['MEDECIN', 'CADRE_SANTE', 'INFIRMIER', 'ADMIN_TENANT'],
        tabs: [
          { id: 'programme-jour', label: 'Programme opératoire' },
          { id: 'check-list', label: 'Check-list sécurité HAS' },
          { id: 'comptes-rendus', label: 'Protocoles opératoires' }
        ]
      }
    ]
  },

  // 5. LABORATOIRE
  {
    id: 'laboratoire',
    label: 'Laboratoire',
    items: [
      {
        id: 'lab',
        code: 'LAB',
        label: 'Laboratoire',
        iconName: 'FlaskConical',
        roles: ['MEDECIN', 'INFIRMIER', 'ADMIN_TENANT'],
        tabs: [
          { id: 'demandes-bio', label: 'Demandes en attente' },
          { id: 'resultats-valides', label: 'Résultats validés' },
          { id: 'prelevements', label: 'Tournée prélèvements' }
        ]
      }
    ]
  },

  // 6. PHARMACIE
  {
    id: 'pharmacie',
    label: 'Pharmacie',
    items: [
      {
        id: 'pha',
        code: 'PHA',
        label: 'Pharmacie & Approvisionnement',
        iconName: 'Package',
        badgeCount: 3,
        roles: ['MEDECIN', 'CADRE_SANTE', 'INFIRMIER', 'ADMIN_TENANT'],
        tabs: [
          { id: 'dispensation', label: 'Dispensation nominative' },
          { id: 'stocks-pha', label: 'Livret thérapeutique' },
          { id: 'reappro', label: 'Commandes fournisseurs' }
        ]
      }
    ]
  },

  // 7. IMAGERIE
  {
    id: 'imagerie',
    label: 'Imagerie',
    items: [
      {
        id: 'img',
        code: 'IMG',
        label: 'Imagerie & Radiologie',
        iconName: 'Scan',
        roles: ['MEDECIN', 'ADMIN_TENANT'],
        tabs: [
          { id: 'planning-pacs', label: 'Vacations RX / Écho / Scanner' },
          { id: 'comptes-rendus-img', label: 'Comptes rendus & PACS' }
        ]
      }
    ]
  },

  // 8. AVANCÉ
  {
    id: 'avance',
    label: 'Avancé',
    items: [
      {
        id: 'parametrage',
        code: 'SYS',
        label: 'Socle technique transverse',
        iconName: 'Sliders',
        roles: ['ADMIN_TENANT'],
        tabs: [
          { id: 'structure', label: 'Structure UF' },
          { id: 'referentiels', label: 'Livret & Tarifs' },
          { id: 'rbac', label: 'Utilisateurs & RBAC' }
        ]
      },
      {
        id: 'interoperabilite',
        code: 'INT',
        label: 'Interopérabilité & Télésanté',
        iconName: 'Network',
        roles: ['ADMIN_TENANT'],
        tabs: [
          { id: 'hl7-fhir', label: 'Passerelle HL7 / FHIR' },
          { id: 'telesante', label: 'Plateforme Télémédecine' }
        ]
      },
      {
        id: 'ia',
        code: 'IA',
        label: 'Intelligence Artificielle',
        iconName: 'Sparkles',
        roles: ['MEDECIN', 'ADMIN_TENANT'],
        tabs: [
          { id: 'aide-diag', label: 'Aide à la décision clinique' },
          { id: 'codage-auto', label: 'Assistance codage CIM-10' }
        ]
      }
    ]
  }
];

export const ALL_NAVIGATION_ITEMS: NavigationItem[] = NAVIGATION_CATEGORIES.flatMap((c) => c.items);

export function getNavigationCategoriesForRole(role: Role): NavigationCategory[] {
  return NAVIGATION_CATEGORIES.map((cat) => ({
    id: cat.id,
    label: cat.label,
    items: cat.items.filter((item) => item.roles.includes(role))
  })).filter((cat) => cat.items.length > 0);
}

export function getNavigationForRole(role: Role): NavigationItem[] {
  return ALL_NAVIGATION_ITEMS.filter((item) => item.roles.includes(role));
}
