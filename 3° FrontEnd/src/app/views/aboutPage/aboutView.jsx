import React from 'react';

const RESUME_URL = 'https://drive.google.com/file/d/1nyRhUYTHKsw6IyxWUqKotTsbomLNaPPj/view?usp=drive_link';

const Icon = ({ d }) => (
    <svg style={{ width: '1.5rem', height: '1.5rem' }} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d={d} />
    </svg>
);

const DAY = [
    { title: 'Morning', text: 'Up before the city, coffee in hand, ready to make the day count.', icon: 'M3 18h18M7 18a5 5 0 0 1 10 0M12 4v4M4.5 9.5l2 2M19.5 9.5l-2 2' },
    { title: 'Daytime', text: 'Heads down in code, turning ideas into interfaces people enjoy using.', icon: 'M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16' },
    { title: 'Evening', text: 'Gym time: where I shake off the screen and recharge.', icon: 'M6 7v10M3 9v6M18 7v10M21 9v6M6 12h12' },
    { title: 'Any spare moment', text: 'Picking up a new language, playing some music or catching up on what is new in tech.', icon: 'M9 18V5l11-2v13M9 18a3 3 0 1 1-6 0a3 3 0 1 1 6 0M20 16a3 3 0 1 1-6 0a3 3 0 1 1 6 0' },
];

const AboutViewComponent = () => (
    <div className="about">
        <div className="row about__intro">
            <div className="about__text">
                <h1 className="title">About</h1>
                <p>
                    I&apos;m a front-end developer trained at the Federal Institute of Paraíba (IFPB). I pick projects
                    that fascinate me, and I learn best alongside other people.
                </p>
                <a href={RESUME_URL} target="_blank" rel="noreferrer" className="btn btn--primary">Download my résumé</a>
            </div>
            <img
                className="about__img"
                src="/desktop.jpg"
                alt="Wellington's laptop with programming language stickers, next to a manga volume"
            />
        </div>

        <ol className="day" aria-label="A day in my life">
            {DAY.map(({ title, text, icon }) => (
                <li key={title}>
                    <span className="day__line" aria-hidden="true" />
                    <span className="day__icon" aria-hidden="true"><Icon d={icon} /></span>
                    <h2>{title}</h2>
                    <p>{text}</p>
                </li>
            ))}
        </ol>
    </div>
);

export default AboutViewComponent;
