import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faGithub, faLinkedin, faUnity, faDiscord } from '@fortawesome/free-brands-svg-icons';
import developer from '../../../assets/images/developer.webp';
import { useLanguage } from '../../../language';

// Set VITE_CONTACT_EMAIL in .env to show the address and send the form by email.
const CONTACT_EMAIL = import.meta.env.VITE_CONTACT_EMAIL;

const SOCIAL_LINKS = [
    { label: 'GitHub', href: 'https://github.com/wellingtonPLF', icon: faGithub },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/wellplf/', icon: faLinkedin },
    { label: 'Unity', href: 'https://play.unity.com', icon: faUnity },
    { label: 'Discord', href: 'https://discord.com', icon: faDiscord },
];

const EMPTY = { name: '', email: '', message: '' };

const ContactViewComponent = () => {
    const { t } = useLanguage();
    const tx = t.contact;
    const [form, setForm] = useState(EMPTY);
    // A key of tx.status, so the message follows the language switch.
    const [status, setStatus] = useState('');

    const update = (field) => (e) => setForm({ ...form, [field]: e.target.value });

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!CONTACT_EMAIL) {
            setStatus('unavailable');
            return;
        }
        const subject = encodeURIComponent(tx.mailSubject(form.name));
        const body = encodeURIComponent(`${form.message}\n\n${form.name} <${form.email}>`);
        window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
        setStatus('opened');
        setForm(EMPTY);
    };

    return (
        <div className="row contact">
            <div className="contact__text">
                <h1 className="title">{tx.title}</h1>
                <p>
                    {tx.lead}
                    {CONTACT_EMAIL ? <>{tx.orWriteTo} <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.</> : '.'}
                </p>
                <div className="contact__extras">
                    <div className="contact__visual">
                        <nav className="social" aria-label={tx.socialLabel}>
                            {SOCIAL_LINKS.map(({ label, href, icon }) => (
                                <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label} title={label}>
                                    <FontAwesomeIcon icon={icon} aria-hidden="true" />
                                </a>
                            ))}
                        </nav>
                        <div className="contact__art">
                            <img
                                src={developer}
                                alt={tx.artAlt}
                            />
                        </div>
                    </div>
                    <figure className="speech" lang={tx.quote.lang}>
                        <span className="speech__tail" aria-hidden="true" />
                        <blockquote>{tx.quote.text}</blockquote>
                        <figcaption style={{ fontSize: '0.8125rem' }}>{t.shared.name.toLowerCase()}<br />{tx.quote.date}</figcaption>
                    </figure>
                </div>
            </div>

            <form className="form" onSubmit={handleSubmit}>
                <div className="form__field">
                    <label htmlFor="name">{tx.form.name}</label>
                    <input id="name" type="text" autoComplete="name" required value={form.name} onChange={update('name')} />
                </div>
                <div className="form__field">
                    <label htmlFor="email">{tx.form.email}</label>
                    <input id="email" type="email" autoComplete="email" required value={form.email} onChange={update('email')} />
                </div>
                <div className="form__field">
                    <label htmlFor="message">{tx.form.message}</label>
                    <textarea id="message" rows="4" required value={form.message} onChange={update('message')} />
                </div>
                <button type="submit" className="btn btn--primary">{tx.form.send}</button>
                <p className="form__status" role="status">{status && tx.status[status]}</p>
            </form>
        </div>
    );
};

export default ContactViewComponent;
