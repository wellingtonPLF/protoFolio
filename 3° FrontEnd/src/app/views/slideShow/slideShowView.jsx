import React, { useCallback, useEffect, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import MatrixRain from '../../components/layout/MatrixRain';
import HomeSlide from '../mainPage/mainView';
import ProjectsSlide from '../projectsPage/projectsView';
import AboutSlide from '../aboutPage/aboutView';
import ExpertiseSlide from '../expertisePage/expertiseView';
import ContactSlide from '../contactPage/contactView';
import { LANGUAGES, useLanguage } from '../../../language';

// 'horizontal' slides sideways, 'vertical' slides up and down.
const DIRECTION = 'horizontal';

// Each slide has its own URL, so links and the browser's back button work.
// `key` points to the slide name in slideShow/lang.
const SLIDES = [
    { key: 'home', path: '/', Component: HomeSlide, className: 'slide--home' },
    { key: 'projects', path: '/projects', Component: ProjectsSlide },
    { key: 'about', path: '/about', Component: AboutSlide },
    { key: 'expertise', path: '/expertises', Component: ExpertiseSlide },
    { key: 'contact', path: '/contact', Component: ContactSlide },
];

const indexOfPath = (pathname) => {
    const path = pathname.replace(/\/+$/, '') || '/';
    const i = SLIDES.findIndex((s) => s.path === path);
    return i === -1 ? 0 : i;
};

const SlideShowView = () => {
    const { pathname } = useLocation();
    const navigate = useNavigate();
    const { t, lang, setLang } = useLanguage();
    const names = t.nav.slides;
    const current = indexOfPath(pathname);
    const appRef = useRef(null);
    const slideRefs = useRef([]);
    const currentRef = useRef(current);
    currentRef.current = current;

    const go = useCallback((index) => {
        const target = Math.max(0, Math.min(SLIDES.length - 1, index));
        if (target !== currentRef.current) navigate(SLIDES[target].path);
    }, [navigate]);

    // Arrow keys (ignored while typing in the form), wheel and swipe.
    useEffect(() => {
        const app = appRef.current;
        const next = () => go(currentRef.current + 1);
        const prev = () => go(currentRef.current - 1);

        const onKey = (e) => {
            if (e.target.closest('input, textarea')) return;
            if (e.key === 'ArrowRight') next();
            if (e.key === 'ArrowLeft') prev();
        };

        // One slide per gesture; a slide taller than the screen scrolls instead.
        let lastWheel = 0;
        const onWheel = (e) => {
            const now = Date.now();
            const newGesture = now - lastWheel > 200;
            lastWheel = now;
            const slide = slideRefs.current[currentRef.current];
            if (e.target.closest('textarea') || (slide && slide.scrollHeight > slide.clientHeight + 2)) return;
            const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
            if (newGesture && Math.abs(delta) > 3) (delta > 0 ? next : prev)();
        };

        let touch = null;
        const onTouchStart = (e) => { touch = [e.touches[0].clientX, e.touches[0].clientY]; };
        const onTouchEnd = (e) => {
            if (!touch) return;
            const dx = e.changedTouches[0].clientX - touch[0];
            const dy = e.changedTouches[0].clientY - touch[1];
            touch = null;
            if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) (dx < 0 ? next : prev)();
        };

        document.addEventListener('keydown', onKey);
        app.addEventListener('wheel', onWheel, { passive: true });
        app.addEventListener('touchstart', onTouchStart, { passive: true });
        app.addEventListener('touchend', onTouchEnd);
        return () => {
            document.removeEventListener('keydown', onKey);
            app.removeEventListener('wheel', onWheel);
            app.removeEventListener('touchstart', onTouchStart);
            app.removeEventListener('touchend', onTouchEnd);
        };
    }, [go]);

    const axis = DIRECTION === 'vertical' ? 'Y' : 'X';
    const prevSlide = SLIDES[current - 1];
    const nextSlide = SLIDES[current + 1];

    return (
        <div className="app" ref={appRef}>
            <MatrixRain />

            <header className="bar bar--top">
                <div className="bar__inner">
                    <button type="button" className="logo-btn" onClick={() => go(0)} aria-label={t.nav.goHome}>
                        <img src="/logos/phone.png" alt="" 
                        style={{ width: '2.625rem', height: '1.4375rem' }} />
                    </button>
                    <nav className="nav" aria-label={t.nav.mainNav}>
                        {SLIDES.map((s, i) => (
                            <button
                                key={s.path}
                                type="button"
                                className="nav__btn"
                                aria-current={i === current ? 'page' : undefined}
                                onClick={() => go(i)}
                            >
                                {names[s.key]}
                            </button>
                        ))}
                    </nav>
                    <div className="lang-switch" role="group" aria-label={t.shared.language}>
                        {LANGUAGES.map((l) => (
                            <button
                                key={l.code}
                                type="button"
                                className="lang-switch__btn"
                                lang={l.html}
                                title={l.name}
                                aria-pressed={lang === l.code}
                                onClick={() => setLang(l.code)}
                            >
                                {l.label}
                            </button>
                        ))}
                    </div>
                </div>
            </header>

            <main className="stage">
                {SLIDES.map(({ key, path, Component, className }, i) => (
                    <section
                        key={path}
                        ref={(el) => { slideRefs.current[i] = el; }}
                        className={`slide${className ? ` ${className}` : ''}${i === current ? ' is-current' : ''}`}
                        aria-label={names[key]}
                        aria-hidden={i !== current}
                        style={{ transform: `translate${axis}(${(i - current) * 100}%)` }}
                    >
                        <div className="slide__inner">
                            <Component go={go} />
                        </div>
                    </section>
                ))}
            </main>

            <footer className="bar bar--bottom">
                <div className="bar__inner">
                    <button type="button" className="pager-btn" hidden={!prevSlide} onClick={() => go(current - 1)}>
                        ← {prevSlide && names[prevSlide.key]}
                    </button>
                    <button type="button" className="pager-btn" hidden={!nextSlide} onClick={() => go(current + 1)}>
                        {nextSlide && names[nextSlide.key]} →
                    </button>
                </div>
            </footer>
        </div>
    );
};

export default SlideShowView;
