import React from 'react';
import { useLanguage } from '../../../language';

const RESUME_URL = 'https://drive.google.com/file/d/1nyRhUYTHKsw6IyxWUqKotTsbomLNaPPj/view?usp=drive_link';

const Icon = ({ d }) => (
    <svg style={{ width: '1.5rem', height: '1.5rem' }} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d={d} />
    </svg>
);

// Timeline icons, in the same order as `day` in aboutPage/lang.
const DAY_ICONS = [
    'M3 18h18M7 18a5 5 0 0 1 10 0M12 4v4M4.5 9.5l2 2M19.5 9.5l-2 2', // sunrise
    'M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16', // code
    'M6 7v10M3 9v6M18 7v10M21 9v6M6 12h12', // dumbbell
    'M9 18V5l11-2v13M9 18a3 3 0 1 1-6 0a3 3 0 1 1 6 0M20 16a3 3 0 1 1-6 0a3 3 0 1 1 6 0', // music
];

const AboutViewComponent = () => {
    const { t } = useLanguage();
    const tx = t.about;

    return (
    <div className="about">
        <div className="row about__intro">
            <div className="about__text">
                <h1 className="title">{tx.title}</h1>
                <p>{tx.intro}</p>
                <a href={RESUME_URL} target="_blank" rel="noreferrer" className="btn btn--primary">{tx.resume}</a>
            </div>
            <img
                className="about__img"
                src="/images/about/desktop.jpg"
                alt={tx.photoAlt}
            />
        </div>

        <ol className="day" aria-label={tx.dayLabel}>
            {tx.day.map(({ title, text }, i) => (
                <li key={DAY_ICONS[i]}>
                    <span className="day__line" aria-hidden="true" />
                    <span className="day__icon" aria-hidden="true"><Icon d={DAY_ICONS[i]} /></span>
                    <h2>{title}</h2>
                    <p>{text}</p>
                </li>
            ))}
        </ol>
    </div>
    );
};

export default AboutViewComponent;
