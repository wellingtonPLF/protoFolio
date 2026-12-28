import React, { useEffect, useRef } from 'react';

const CHARS = 'アイウエオカキクケコサシスセソタチツテトナニヌネノ0123456789';
// Cell and glyph size in rem (22px / 18px at 16px), so the rain scales with the page.
const CELL_REM = 1.375;
const FONT_REM = 1.125;
const remPx = () => parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;

// Matrix-style background: paints katakana columns on a canvas.
// Stops animating when the user prefers reduced motion.
const MatrixRain = () => {
    const canvasRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return undefined;
        const ctx = canvas.getContext('2d');
        let drops = [];
        let cell = CELL_REM * 16;
        let font = FONT_REM * 16;
        let timer;

        const step = () => {
            ctx.fillStyle = 'rgba(5,9,8,0.09)';
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            ctx.fillStyle = '#12a870';
            ctx.font = `${font}px monospace`;
            drops = drops.map((y, i) => {
                ctx.fillText(CHARS[Math.floor(Math.random() * CHARS.length)], i * cell, y * cell);
                return y * cell > canvas.height && Math.random() > 0.95 ? 0 : y + 1;
            });
        };

        const reset = () => {
            canvas.width = canvas.offsetWidth || 1360;
            canvas.height = canvas.offsetHeight || 560;
            cell = CELL_REM * remPx();
            font = FONT_REM * remPx();
            const rows = Math.ceil(canvas.height / cell);
            drops = Array.from({ length: Math.ceil(canvas.width / cell) }, () => Math.floor(Math.random() * rows));
            for (let i = 0; i < 60; i++) step();
        };

        const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
        const sync = () => {
            clearInterval(timer);
            if (!mq.matches) timer = setInterval(step, 80);
        };

        reset();
        sync();
        mq.addEventListener('change', sync);
        window.addEventListener('resize', reset);

        return () => {
            clearInterval(timer);
            mq.removeEventListener('change', sync);
            window.removeEventListener('resize', reset);
        };
    }, []);

    return <canvas ref={canvasRef} className="app__rain" aria-hidden="true" />;
};

export default MatrixRain;
