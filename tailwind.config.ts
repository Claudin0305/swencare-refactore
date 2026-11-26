import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: 'class',
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Identité & Actions Principales
        clinical: {
          primary: {
            DEFAULT: '#0F52BA',
            hover: '#0A3882',
            light: '#EFF6FF',
          },
          secondary: {
            DEFAULT: '#0D9488',
            hover: '#0F766E',
            light: '#F0FDFA',
          },
        },
        // Surfaces & Neutres (Mode Clair & Nuit Hospitalier)
        surface: {
          app: '#F8FAFC',       // Arrière-plan global
          card: '#FFFFFF',      // Cartes, modales, tableaux
          subtle: '#F1F5F9',    // En-têtes de tableaux, zones secondaires
          border: '#E2E8F0',    // Séparateurs fins
          night: '#0B1120',     // Fond mode nuit (garde)
          nightCard: '#1E293B', // Cartes mode nuit
        },
        // Hiérarchie Typographique
        ink: {
          primary: '#0F172A',   // Contraste 17.9:1 sur blanc
          secondary: '#475569', // Contraste 7.5:1 sur blanc
          muted: '#64748B',     // Horodatages, placeholders
        },
        // Sémantique Médicale Stricte
        status: {
          critical: {
            text: '#DC2626',
            bg: '#FEF2F2',
            border: '#FECACA',
          },
          warning: {
            text: '#D97706',
            bg: '#FFFBEB',
            border: '#FDE68A',
          },
          stable: {
            text: '#15803D',
            bg: '#F0FDF4',
            border: '#BBF7D0',
          },
          info: {
            text: '#0284C7',
            bg: '#F0F9FF',
            border: '#BAE6FD',
          },
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['var(--font-jetbrains-mono)', 'monospace'],
      },
      fontSize: {
        'page-title': ['1.5rem', { lineHeight: '2rem', fontWeight: '700' }],
        'patient-name': ['1.25rem', { lineHeight: '1.75rem', fontWeight: '600' }],
        'section-title': ['1rem', { lineHeight: '1.5rem', fontWeight: '600' }],
        'clinical-body': ['0.875rem', { lineHeight: '1.25rem', fontWeight: '400' }],
        'clinical-label': ['0.75rem', { lineHeight: '1rem', fontWeight: '500' }],
      },
      boxShadow: {
        'sticky-header': '0 4px 12px -2px rgba(15, 23, 42, 0.06)',
      },
    },
  },
  plugins: [],
};

export default config;
