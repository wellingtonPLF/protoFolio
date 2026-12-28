import React from 'react';
import portrait from '../../../assets/images/today_me.png';
import { useLanguage } from '../../../language';

// Slide 0. `go(index)` moves to another slide.
const MainScreenView = ({ go }) => {
    const { t } = useLanguage();
    const tx = t.home;

    return (
    <div className="row home">
        <div className="home__text">
            <h1>{t.shared.name}</h1>
            <p>{tx.tagline}</p>
            <div className="home__actions">
                <button type="button" className="btn btn--primary" onClick={() => go(1)}>{tx.seeProjects}</button>
                <button type="button" className="btn" onClick={() => go(4)}>{tx.getInTouch}</button>
            </div>
        </div>
        <img
            className="home__photo"
            src={portrait}
            alt={tx.photoAlt}
        />
    </div>
    );
};

export default MainScreenView;
