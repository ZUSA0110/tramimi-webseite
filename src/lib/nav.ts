/** Links immer über diese Hilfe bauen, damit die Vorschau im Unterordner funktioniert. */
export const href = (path: string) => `${import.meta.env.BASE_URL.replace(/\/$/, '')}${path}`;

export const modules = [
  { path: '/app/', label: 'Die App' },
  { path: '/vereine/', label: 'Vereine und Firmen' },
  { path: '/sicherheit/', label: 'Sicherheit' },
  { path: '/girls-mode/', label: 'Girls Mode' },
  { path: '/plus/', label: 'Level und Founder' },
];

export const service = [
  { path: '/hilfe/', label: 'Hilfe' },
  { path: '/kontakt/', label: 'Kontakt' },
  { path: '/impressum/', label: 'Impressum' },
  { path: '/datenschutz/', label: 'Datenschutz' },
  { path: '/nutzungsbedingungen/', label: 'Nutzungsbedingungen' },
];

/** Fußzeile in zwei Gruppen (23.12.): alles über Tramimi und alles Rechtliche. */
export const footerGruppen = [
  {
    titel: 'Tramimi',
    links: [
      { path: '/app/', label: 'Die App' },
      { path: '/vereine/', label: 'Vereine und Firmen' },
      { path: '/sicherheit/', label: 'Sicherheit' },
      { path: '/girls-mode/', label: 'Girls Mode' },
      { path: '/kinderschutz/', label: 'Kinderschutz' },
      { path: '/hilfe/', label: 'Hilfe' },
      { path: '/kontakt/', label: 'Kontakt' },
    ],
  },
  {
    titel: 'Rechtliches',
    links: [
      { path: '/impressum/', label: 'Impressum' },
      { path: '/datenschutz/', label: 'Datenschutz' },
      { path: '/nutzungsbedingungen/', label: 'Nutzungsbedingungen' },
      { path: '/konto-loeschen/', label: 'Konto löschen' },
      { path: '/eintrag-entfernen/', label: 'Eintrag entfernen' },
    ],
  },
];
