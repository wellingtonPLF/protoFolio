import React from 'react';

// Every skill icon in assets/images/skills, keyed by file name (ts, js, ...).
const ICONS = Object.fromEntries(
    Object.entries(import.meta.glob('../../../assets/images/skills/*.png', { eager: true, import: 'default' }))
        .map(([path, url]) => [path.split('/').pop().replace('.png', ''), url])
);

const SERVICES = [
    { title: 'Web development', text: 'Custom apps built around what the client and users need.' },
    { title: 'Responsive design', text: 'Interfaces that work from phone to widescreen.' },
    { title: 'API integration', text: 'Connecting to REST APIs, or building a new one.' },
    { title: 'Data analysis', text: 'Charts and statistics that make data easy to understand.' },
    { title: 'SEO', text: 'Site audits, technical fixes and optimized meta tags.' },
    { title: 'Maintenance', text: 'Updates that keep an app useful over time.' },
];

// Sizes are in px at the reference screen and rendered as rem, so they scale with it.
const rem = (px) => `${px / 16}rem`;

// Bubble size -> [diameter, icon size, font size]
const SIZES = { xl: [128, 61, 16], l: [100, 43, 14], m: [88, 38, 14], s: [82, 35, 14] };

// Position (percent of the cloud), size and bob delay of each bubble.
const SKILLS = [
    { name: 'TypeScript', icon: 'ts', size: 'xl', left: 53.69, top: 51.07, delay: 0 },
    { name: 'JavaScript', icon: 'js', size: 'xl', left: 20.69, top: 36.43, delay: 0.7 },
    { name: 'Python', icon: 'python', size: 'xl', left: 41.29, top: 29.17, delay: 1.4 },
    { name: 'React', icon: 'react', size: 'l', left: 36.73, top: 55.88, delay: 2.1 },
    { name: 'Angular', icon: 'angular', size: 'l', left: 28.86, top: 16.26, delay: 2.8 },
    { name: 'Vue', icon: 'vue', size: 'l', left: 73.89, top: 45.38, delay: 3.5 },
    { name: 'HTML', icon: 'html', size: 'l', left: 30.05, top: 78.1, delay: 4.2 },
    { name: 'CSS', icon: 'css', size: 'l', left: 42.81, top: 3.99, delay: 4.9 },
    { name: 'Node.js', icon: 'node', size: 'm', left: 46.51, top: 73.94, delay: 0.6 },
    { name: 'Java', icon: 'java', size: 'm', left: 13.96, top: 21.02, delay: 1.3 },
    { name: 'C#', icon: 'csharp', size: 'm', left: 62.7, top: 33.27, delay: 2.0 },
    { name: 'SCSS', icon: 'sass', size: 's', left: 61.5, top: 77.3, delay: 2.7 },
    { name: 'SQL', icon: null, size: 's', left: 19.2, top: 4.18, delay: 3.4 },
    { name: 'Shell', icon: 'shell', size: 's', left: 82.17, top: 29.54, delay: 4.1 },
    { name: 'Django', icon: 'django', size: 's', left: 10.51, top: 55.12, delay: 4.8 },
    { name: 'Spring', icon: 'spring', size: 's', left: 56.91, top: 17.18, delay: 0.5 },
    { name: '.NET', icon: 'dotnet', size: 's', left: 72.83, top: 66.51, delay: 1.2 },
    { name: 'JWT', icon: 'jwt', size: 's', left: 6.71, top: 37.29, delay: 1.9 },
    { name: 'Git', icon: 'git', size: 's', left: 71.1, top: 18.34, delay: 2.6 },
    { name: 'Docker', icon: 'docker', size: 's', left: 23.17, top: 63.25, delay: 3.3 },
];

const DOTS = [
    { left: 56.08, top: 1.57, size: 18, color: '#3ddc97' },
    { left: 90.8, top: 61.3, size: 14, color: '#12a870' },
    { left: 7.73, top: 30.96, size: 20, color: '#12a870' },
    { left: 59.59, top: 6.71, size: 14, color: '#3ddc97' },
    { left: 46.71, top: 93.78, size: 16, color: '#3ddc97' },
    { left: 9.75, top: 26.19, size: 18, color: '#12a870' },
];

const DatabaseIcon = ({ size }) => (
    <svg aria-hidden="true" style={{ width: rem(size), height: rem(size) }} viewBox="0 0 24 24" fill="none" stroke="#0b7a50" strokeWidth="1.8">
        <ellipse cx="12" cy="5.5" rx="7.5" ry="3" />
        <path d="M4.5 5.5v13c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3v-13M4.5 12c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3" />
    </svg>
);

const ExpertiseViewComponent = () => (
    <div className="row expertise">
        <div className="expertise__text">
            <h1 className="title">Expertise</h1>
            <div className="services">
                {SERVICES.map(({ title, text }) => (
                    <div key={title}>
                        <h2>{title}</h2>
                        <p>{text}</p>
                    </div>
                ))}
            </div>
        </div>

        <div className="cloud-wrap">
            <ul className="cloud" aria-label="Languages, frameworks and tools">
                {SKILLS.map(({ name, icon, size, left, top, delay }) => {
                    const [diameter, iconSize, fontSize] = SIZES[size];
                    return (
                        <li
                            key={name}
                            className="bub"
                            style={{
                                left: `${left}%`, top: `${top}%`, width: rem(diameter), height: rem(diameter),
                                fontSize: rem(fontSize), animationDelay: `-${delay}s`,
                            }}
                        >
                            {icon
                                ? <img src={ICONS[icon]} alt="" style={{ width: rem(iconSize), height: rem(iconSize) }} />
                                : <DatabaseIcon size={iconSize} />}
                            {name}
                        </li>
                    );
                })}
            </ul>
            {DOTS.map(({ left, top, size, color }) => (
                <span
                    key={`${left}-${top}`}
                    className="cloud__dot"
                    aria-hidden="true"
                    style={{ left: `${left}%`, top: `${top}%`, width: rem(size), height: rem(size), background: color }}
                />
            ))}
        </div>
    </div>
);

export default ExpertiseViewComponent;
