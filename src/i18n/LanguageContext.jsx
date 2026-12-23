import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { portfolio } from '../data/portfolio';
import { content } from './content';
import { ui } from './ui';

export const LANGUAGES = [
  { code: 'en', short: 'EN', label: 'English' },
  { code: 'fr', short: 'FR', label: 'Français' },
  { code: 'mg', short: 'MG', label: 'Malagasy' },
];

const STORAGE_KEY = 'portfolio-lang';
const LanguageContext = createContext(null);

// Fusionne le contenu français (portfolio.js) avec les traductions :
// les tableaux sont fusionnés élément par élément, ce qui n'est pas traduit reste en français.
function merge(base, over) {
  if (over === undefined) return base;
  if (Array.isArray(base)) return base.map((item, index) => merge(item, over[index]));
  if (base && typeof base === 'object') {
    const result = { ...base };
    Object.keys(over).forEach((key) => {
      result[key] = merge(base[key], over[key]);
    });
    return result;
  }
  return over;
}

function detectLanguage() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (LANGUAGES.some((l) => l.code === stored)) return stored;
  } catch {
    /* localStorage indisponible */
  }
  const browser = (navigator.language || 'fr').slice(0, 2).toLowerCase();
  return LANGUAGES.some((l) => l.code === browser) ? browser : 'fr';
}

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(detectLanguage);

  const c = useMemo(() => (lang === 'fr' ? portfolio : merge(portfolio, content[lang])), [lang]);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = c.seo.title;
    const description = document.querySelector('meta[name="description"]');
    if (description) description.setAttribute('content', c.seo.description);
  }, [lang, c]);

  const setLang = (code) => {
    try {
      localStorage.setItem(STORAGE_KEY, code);
    } catch {
      /* ignoré */
    }
    setLangState(code);
  };

  const t = (key, vars) => {
    let text = ui[lang]?.[key] ?? ui.fr[key] ?? key;
    if (vars) Object.keys(vars).forEach((name) => (text = text.replace(`{${name}}`, vars[name])));
    return text;
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, t, c }}>{children}</LanguageContext.Provider>
  );
}

export function useI18n() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useI18n must be used within a LanguageProvider');
  return context;
}
