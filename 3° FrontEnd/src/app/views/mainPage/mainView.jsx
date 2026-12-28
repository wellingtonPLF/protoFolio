import React from 'react';
import portrait from '../../../assets/images/eu.jpg';

// Slide 0. `go(index)` moves to another slide.
const MainScreenView = ({ go }) => (
    <div className="row home">
        <div className="home__text">
            <h1>Wellington Pessoa</h1>
            <p>Full-stack developer building web, Android and iOS apps, from the back end to polished UI, with a touch of AI.</p>
            <div className="home__actions">
                <button type="button" className="btn btn--primary" onClick={() => go(1)}>See my projects</button>
                <button type="button" className="btn" onClick={() => go(4)}>Get in touch</button>
            </div>
        </div>
        <img
            className="home__photo"
            src={portrait}
            alt="Portrait of Wellington, smiling slightly, with short brown hair and a white T-shirt"
        />
    </div>
);

export default MainScreenView;
