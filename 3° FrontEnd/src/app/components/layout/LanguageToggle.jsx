import React from 'react';
import { LANGUAGES, useLanguage } from '../../../language';

// One button that cycles through LANGUAGES (EN -> PT -> EN ...).
// The icon shows the current language code in the front speech bubble.
const LanguageToggle = () => {
    const { t, lang, setLang } = useLanguage();
    const index = LANGUAGES.findIndex((l) => l.code === lang);
    const current = LANGUAGES[index];
    const next = LANGUAGES[(index + 1) % LANGUAGES.length];
    const label = `${t.shared.switchLanguage} ${next.name}`;

    return (
        <button
            type="button"
            className="lang-toggle"
            onClick={() => setLang(next.code)}
            aria-label={label}
            title={label}
        >
            <svg className="lang-toggle__icon" viewBox="0 0 46 36" aria-hidden="true">
                {/* back bubble with 文 */}
                <path
                    d="M23 2h17a4 4 0 0 1 4 4v12a4 4 0 0 1-4 4h-1v5l-5-5H23a4 4 0 0 1-4-4V6a4 4 0 0 1 4-4z"
                    fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"
                />
                <text x="32" y="16.5" textAnchor="middle" fontSize="12" fontWeight="700" fill="currentColor">文</text>
                {/* front bubble with the current language code */}
                <path
                    d="M6 10h20a4 4 0 0 1 4 4v12a4 4 0 0 1-4 4H13l-6 5v-5H6a4 4 0 0 1-4-4V14a4 4 0 0 1 4-4z"
                    fill="currentColor" stroke="var(--bg)" strokeWidth="2" strokeLinejoin="round"
                />
                {/* code drawn twice: offset shadow (green, yellow on hover) under black text */}
                <text className="lang-toggle__code lang-toggle__shadow" x="17.2" y="25.7" textAnchor="middle">{current.label}</text>
                <text className="lang-toggle__code lang-toggle__text" x="16" y="24.5" textAnchor="middle">{current.label}</text>
            </svg>
        </button>
    );
};

export default LanguageToggle;
