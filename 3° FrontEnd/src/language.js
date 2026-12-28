// Central language file.
// Every page/component keeps its own texts in a `lang/` folder (en.js and pt.js);
// they are all imported here and grouped by language. Texts used in more than
// one place live in `shared` below.
//
// In a component:   const { t, lang, setLang } = useLanguage();
//                   t.home.tagline, t.shared.name, ...
import { createContext, createElement, useContext, useEffect, useMemo, useState } from 'react';

import navEn from './app/views/slideShow/lang/en';
import navPt from './app/views/slideShow/lang/pt';
import homeEn from './app/views/mainPage/lang/en';
import homePt from './app/views/mainPage/lang/pt';
import projectsEn from './app/views/projectsPage/lang/en';
import projectsPt from './app/views/projectsPage/lang/pt';
import aboutEn from './app/views/aboutPage/lang/en';
import aboutPt from './app/views/aboutPage/lang/pt';
import expertiseEn from './app/views/expertisePage/lang/en';
import expertisePt from './app/views/expertisePage/lang/pt';
import contactEn from './app/views/contactPage/lang/en';
import contactPt from './app/views/contactPage/lang/pt';

// Shared translations.
const sharedEn = {
    name: 'Wellington Pessoa',
    pageTitle: 'Wellington Pessoa, developer',
    language: 'Language',
    switchLanguage: 'Switch language to',
};
const sharedPt = {
    name: 'Wellington Pessoa',
    pageTitle: 'Wellington Pessoa, desenvolvedor',
    language: 'Idioma',
    switchLanguage: 'Mudar idioma para',
};

export const translations = {
    en: { shared: sharedEn, nav: navEn, home: homeEn, projects: projectsEn, about: aboutEn, expertise: expertiseEn, contact: contactEn },
    pt: { shared: sharedPt, nav: navPt, home: homePt, projects: projectsPt, about: aboutPt, expertise: expertisePt, contact: contactPt },
};

// Options shown in the navbar switcher. `html` is the value for <html lang>.
export const LANGUAGES = [
    { code: 'en', label: 'EN', name: 'English', html: 'en' },
    { code: 'pt', label: 'PT', name: 'Português', html: 'pt-BR' },
];

const STORAGE_KEY = 'lang';

// Saved choice first, then the browser language, then English.
const initialLanguage = () => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved && translations[saved]) return saved;
    return navigator.language?.toLowerCase().startsWith('pt') ? 'pt' : 'en';
};

const LanguageContext = createContext(null);

export const LanguageProvider = ({ children }) => {
    const [lang, setLang] = useState(initialLanguage);

    useEffect(() => {
        localStorage.setItem(STORAGE_KEY, lang);
        document.documentElement.lang = LANGUAGES.find((l) => l.code === lang).html;
        document.title = translations[lang].shared.pageTitle;
    }, [lang]);

    const value = useMemo(() => ({ lang, setLang, t: translations[lang] }), [lang]);
    return createElement(LanguageContext.Provider, { value }, children);
};

export const useLanguage = () => {
    const ctx = useContext(LanguageContext);
    if (!ctx) throw new Error('useLanguage must be used inside <LanguageProvider>');
    return ctx;
};
