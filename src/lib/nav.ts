/** Links immer über diese Hilfe bauen, damit die Vorschau im Unterordner funktioniert. */
export const href = (path: string) => `${import.meta.env.BASE_URL.replace(/\/$/, '')}${path}`;

export const modules = [
  { path: '/app/', label: 'Die App' },
  { path: '/vereine/', label: 'Vereine und Firmen' },
  { path: '/sicherheit/', label: 'Sicherheit' },
  { path: '/plus/', label: 'Level und Founder' },
];

export const service = [
  { path: '/hilfe/', label: 'Hilfe' },
  { path: '/kontakt/', label: 'Kontaktformular' },
  { path: '/impressum/', label: 'Impressum' },
  { path: '/datenschutz/', label: 'Datenschutz' },
  { path: '/nutzungsbedingungen/', label: 'Nutzungsbedingungen' },
];

export const footerLinks = [
  { path: '/impressum/', label: 'Impressum' },
  { path: '/datenschutz/', label: 'Datenschutz' },
  { path: '/nutzungsbedingungen/', label: 'Nutzungsbedingungen' },
  { path: '/konto-loeschen/', label: 'Konto löschen' },
  { path: '/eintrag-entfernen/', label: 'Eintrag entfernen' },
  { path: '/kontakt/', label: 'Kontakt' },
];
