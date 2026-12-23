/** Fragen und Antworten aus src/content/hilfe.md (gemeinsame Quelle für Webseite und App, P-269). */
import roh from '../content/hilfe.md?raw';

export interface Frage {
  frage: string;
  id?: string;
  html: string;
}

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** Nur das, was in hilfe.md vorkommt: **fett** und [Link](ziel). */
function inline(text: string, base: string) {
  return esc(text)
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\[(.+?)\]\((.+?)\)/g, (_m, t: string, u: string) => {
      const ziel = u.startsWith('../') ? base + u.slice(3) : u;
      return `<a href="${ziel}">${t}</a>`;
    });
}

function bloecke(text: string, base: string) {
  return text
    .trim()
    .split(/\n\s*\n/)
    .map((b) => {
      const zeilen = b.split('\n');
      if (zeilen.every((z) => z.startsWith('- '))) return `<ul>${zeilen.map((z) => `<li>${inline(z.slice(2), base)}</li>`).join('')}</ul>`;
      return `<p>${inline(zeilen.join(' '), base)}</p>`;
    })
    .join('');
}

export function fragen(base: string): Frage[] {
  return gruppen(base).flatMap((g) => g.fragen);
}

export interface Gruppe {
  titel: string;
  fragen: Frage[];
}

function liste(text: string, base: string): Frage[] {
  return text
    .replace(/<!--[\s\S]*?-->/g, '')
    .split(/^## /m)
    .slice(1)
    .map((teil) => {
      const [kopf, ...rest] = teil.split('\n');
      if (/\{nur-app\}/.test(kopf)) return null;
      const id = kopf.match(/\{#([a-z0-9-]+)\}/)?.[1];
      const frage = kopf.replace(/\{[^}]*\}/g, '').trim();
      return { frage, id, html: bloecke(rest.join('\n'), base) };
    })
    .filter((f): f is Frage => f !== null);
}

/** Fragen nach Gruppen (Kommentar „gruppe: Name“ in hilfe.md, 23.12.). */
export function gruppen(base: string): Gruppe[] {
  return roh
    .split(/<!--\s*gruppe:\s*/)
    .slice(1)
    .map((teil) => {
      const ende = teil.indexOf('-->');
      return { titel: teil.slice(0, ende).trim(), fragen: liste(teil.slice(ende + 3), base) };
    })
    .filter((g) => g.fragen.length > 0);
}
