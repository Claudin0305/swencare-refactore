# Règles d'Architecture et d'Ergonomie Hospitalière (UX) — SWENCARE

Ce document consigne les directives cliniques, ergonomiques et techniques indispensables pour le développement du Système d'Information Hospitalier (SIH) SWENCARE.

---

## Trois Règles d'Ergonomie Hospitalière (UX)

### 1. Bandeau Patient Persistant (Sticky Header)
> Lorsqu'un médecin consulte un dossier, le nom, l'âge, le sexe, le groupe sanguin, le numéro de dossier (IPP / NDA) et les allergies critiques doivent rester épinglés en haut de l'écran en permanence pour éviter toute erreur d'attribution de soin entre deux onglets ou lors du défilement des prescriptions et examens.

- **Tokens associés** :
  - `box-shadow`: `0 4px 12px -2px rgba(15, 23, 42, 0.06)` (`shadow-sticky-header`)
  - `z-index`: `z-30` / `sticky top-0`
  - Badges d'allergie : `bg-[#FEF2F2] text-[#DC2626] border-[#FECACA]` (`status.critical`)

### 2. Densité Maîtrisée (Tableaux & Écrans Tactiles)
> Privilégiez des marges internes (padding) de 12px à 16px dans les tableaux (`px-4 py-3.5`) pour afficher suffisamment d'informations sans défilement excessif, tout en gardant des zones cliquables d'au moins 40px de hauteur pour une utilisation fluide sur tablette tactile au chevet du patient.

- **Directives tableaux (`DataTable`)** :
  - Hauteur de ligne cible : ~44px à 48px (densité médicale optimale pour la surveillance de 15 à 25 lits/patients)
  - Boutons d'action : `min-h-[36px]` à `min-h-[40px]`, `cursor: pointer !important`
  - Sélecteur de colonnes : Dropdown `Colonnes` pour masquer/afficher selon le métier
  - Scrollbars : Visibles uniquement au survol (`hover-only`), 5px, zéro bouton fléché

### 3. Mode Sombre Optionnel mais Calibré
> Si vous proposez un mode nuit pour les gardes hospitalières, n'utilisez jamais du noir pur (`#000000`), qui crée un effet de halo sur les lettres blanches. Utilisez un fond bleu nuit très sombre (`#0B1120`) avec des cartes en `#1E293B` et du texte en `#F1F5F9`.

- **Palette Mode Nuit** :
  - `surface.night`: `#0B1120` (Fond global de garde)
  - `surface.nightCard`: `#1E293B` (Surfaces de cartes, dossiers, tableaux)
  - `surface.subtle`: `#F1F5F9` (Texte principal contrasté / bordures fines)

---

## Enseignements d'Architecture UI (Inspiration TailAdmin Logistics)

L'audit de la structure `https://demo.tailadmin.com/logistics` a mis en lumière 4 principes majeurs intégrés à SWENCARE :

1. **Hiérarchie de bordures à 3 niveaux** :
   - Niveau 1 (`#F1F5F9` / `divide-gray-100`) : Séparateurs internes fins de lignes pour des tableaux calmes et aérés.
   - Niveau 2 (`#E2E8F0` / `border-gray-200`) : Contours structurels des cartes, conteneurs et bandeaux.
   - Niveau 3 (`#CBD5E1` / `border-gray-300`) : Bordures des contrôles interactifs (inputs, checkboxes, selects) pour une affordance immédiate.

2. **Cartes d'indicateurs (KPIs) "Value-First"** :
   - Valeur numérique au premier plan (`text-2xl font-semibold text-ink-primary`), libellé et badge d'évolution/tendance en dessous.
   - Cône visuel équilibré avec un conteneur d'icône neutre doux (`size-12` à `size-14` avec fond `surface.subtle`).

3. **Filtres compacts & Onglets segmentés** :
   - Éviter d'encombrer le bandeau des tableaux avec 5 dropdowns côte à côte.
   - Utiliser des onglets segmentés en pilule (`bg-surface-subtle p-0.5 rounded-lg`) pour le statut principal, et un bouton popover compact `Filtres` pour les options avancées.

4. **Badges sémantiques doux à faible saturation** :
   - Filiation fond `-50` + texte `-600` / `-700` pour éviter la fatigue visuelle et l'effet "sapin de Noël".
   - Réserver les fonds pleins et saturés exclusivement aux alertes critiques vitales.

---

## Design System Tailwind v4 & Tokens de Référence

```ts
// Identité & Actions Principales
clinical: {
  primary: {
    DEFAULT: '#0F52BA', // Bleu clinique de référence
    hover: '#0A3882',
    light: '#EFF6FF',
  },
  secondary: {
    DEFAULT: '#0D9488', // Émeraude / Sagesse clinique
    hover: '#0F766E',
    light: '#F0FDFA',
  },
},
// Surfaces & Neutres
surface: {
  app: '#F8FAFC',       // Arrière-plan global
  card: '#FFFFFF',      // Cartes, modales, tableaux
  subtle: '#F1F5F9',    // En-têtes de tableaux, zones secondaires
  border: '#E2E8F0',    // Séparateurs fins
  night: '#0B1120',     // Fond mode nuit (garde)
  nightCard: '#1E293B', // Cartes mode nuit
},
// Hiérarchie Typographique (Inter & JetBrains Mono)
ink: {
  primary: '#0F172A',   // Contraste 17.9:1 sur blanc
  secondary: '#475569', // Contraste 7.5:1 sur blanc
  muted: '#64748B',     // Horodatages, placeholders
},
// Sémantique Médicale Stricte
status: {
  critical: { text: '#DC2626', bg: '#FEF2F2', border: '#FECACA' },
  warning:  { text: '#D97706', bg: '#FFFBEB', border: '#FDE68A' },
  stable:   { text: '#15803D', bg: '#F0FDF4', border: '#BBF7D0' },
  info:     { text: '#0284C7', bg: '#F0F9FF', border: '#BAE6FD' },
}
```
