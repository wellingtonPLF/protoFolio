import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faGithub, faLinkedin, faUnity, faDiscord } from '@fortawesome/free-brands-svg-icons';
import developer from '../../../assets/images/developer.webp';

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
    const [form, setForm] = useState(EMPTY);
    const [status, setStatus] = useState('');

    const update = (field) => (e) => setForm({ ...form, [field]: e.target.value });

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!CONTACT_EMAIL) {
            setStatus('Sending messages is not available yet. Please reach me through the links on this page.');
            return;
        }
        const subject = encodeURIComponent(`Portfolio contact from ${form.name}`);
        const body = encodeURIComponent(`${form.message}\n\n${form.name} <${form.email}>`);
        window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
        setStatus('Your email app should open with the message ready to send.');
        setForm(EMPTY);
    };

    return (
        <div className="row contact">
            <div className="contact__text">
                <h1 className="title">Contact</h1>
                <p>
                    Have a project or a job in mind? Tell me about it
                    {CONTACT_EMAIL ? <>, or write to <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.</> : '.'}
                </p>
                <div className="contact__extras">
                    <div className="contact__visual">
                        <nav className="social" aria-label="Social links">
                            {SOCIAL_LINKS.map(({ label, href, icon }) => (
                                <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label} title={label}>
                                    <FontAwesomeIcon icon={icon} aria-hidden="true" />
                                </a>
                            ))}
                        </nav>
                        <div className="contact__art">
                            <img
                                src={developer}
                                alt="Illustration of a developer in a hooded sweatshirt and glasses, sitting on the floor and coding on a laptop, with a cup of coffee"
                            />
                        </div>
                    </div>
                    <figure className="speech" lang="pt-BR">
                        <span className="speech__tail" aria-hidden="true" />
                        <blockquote>Você nunca vai entender como o mundo funciona, se não aprender as regras do jogo.</blockquote>
                        <figcaption style={{ fontSize: '0.8125rem' }}>wellington pessoa<br />março de 2020</figcaption>
                    </figure>
                </div>
            </div>

            <form className="form" onSubmit={handleSubmit}>
                <div className="form__field">
                    <label htmlFor="name">Full name</label>
                    <input id="name" type="text" autoComplete="name" required value={form.name} onChange={update('name')} />
                </div>
                <div className="form__field">
                    <label htmlFor="email">Email address</label>
                    <input id="email" type="email" autoComplete="email" required value={form.email} onChange={update('email')} />
                </div>
                <div className="form__field">
                    <label htmlFor="message">Message</label>
                    <textarea id="message" rows="4" required value={form.message} onChange={update('message')} />
                </div>
                <button type="submit" className="btn btn--primary">Send message</button>
                <p className="form__status" role="status">{status}</p>
            </form>
        </div>
    );
};

export default ContactViewComponent;
