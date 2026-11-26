---
name: hospital-ux
description: Directives d'ergonomie hospitalière, règles UX cliniques, bandeau persistant, densité des tableaux et calibrage du mode sombre.
---

# Ergonomie Hospitalière & Directives UX Cliniques (SWENCARE)

Ce skill formalise les exigences ergonomiques médicales pour toutes les interfaces cliniques du SIH SWENCARE.

## 1. Bandeau Patient Persistant (Sticky Header)
Lorsqu'un soignant ou médecin consulte un dossier patient (`PatientRecordModule`), les éléments d'identification et de sécurité transfusionnelle / médicamenteuse doivent **rester visibles et épinglés en permanence** en haut de l'écran lors du défilement des prescriptions, constantes ou résultats :
- **Identité** : Nom, Prénom, Sexe, Âge / Date de naissance.
- **Identifiants uniques** : IPP (Identifiant Permanent du Patient), NDA (Numéro de Dossier d'Admission).
- **Sécurité** : Groupe sanguin (ex: `O+`), Allergies critiques (en badge rouge `status.critical`).
- **Style** : `sticky top-0 z-30 bg-surface-card border-b border-surface-border shadow-sticky-header`.

## 2. Densité Maîtrisée (Tableaux et Tactile)
Les soignants utilisent fréquemment le logiciel sur tablettes tactiles au chevet du patient tout en ayant besoin d'une vue synthétique :
- **Marges internes des cellules** : `px-4 py-3.5` (14px padding vertical, 16px horizontal).
- **Hauteur des cibles tactiles** : Boutons, cases à cocher et menus doivent faire au moins `40px` de hauteur (`min-h-[40px]`).
- **Curseur** : `cursor: pointer !important` sur tous les éléments interactifs.
- **Scrollbars** : Masquées par défaut, visibles uniquement au survol (`hover-only`), 5px, sans flèches Windows.
- **Colonnes configurables** : Le composant `DataTable` doit toujours intégrer le sélecteur `Colonnes` pour que les utilisateurs puissent ajuster la densité selon leur spécialité.

## 3. Mode Sombre Hospitalier Calibré (Gardes de Nuit)
Pour éviter l'éblouissement et le phénomène de halo lumineux des lettres blanches sur noir absolu lors des gardes de nuit :
- **Fond d'écran global** : `#0B1120` (`surface.night`) — bleu nuit très sombre.
- **Surfaces des cartes et tableaux** : `#1E293B` (`surface.nightCard`).
- **Typographie** : `#F1F5F9` (`surface.subtle`) avec contrastes WCAG AAA.
- **Interdiction formelle** : Ne jamais utiliser de noir pur `#000000`.
