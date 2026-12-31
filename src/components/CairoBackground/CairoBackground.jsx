import React, { useEffect, useRef, useState } from "react";
import "./CairoBackground.scss";

let instanceCount = 0;

// Decorative Cairo skyline pinned to the screen.
// The parent needs: position: relative; isolation: isolate;
const CairoBackground = ({ className = "" }) => {

    // A unique pattern id keeps several instances from clashing
    const [latticeId] = useState(() => `tower-lattice-${++instanceCount}`);

    const stageRef = useRef(null);

    // Phones: keep the same height while the address bar slides; recalculate only on rotation
    useEffect(() => {
        if (!window.matchMedia("(pointer: coarse)").matches) return;
        let width;
        const lock = () => {
            if (window.innerWidth === width) return;
            width = window.innerWidth;
            stageRef.current.style.height = `${window.innerHeight}px`;
        };
        lock();
        window.addEventListener("resize", lock);
        return () => window.removeEventListener("resize", lock);
    }, []);

    return (
        <div className={`cairo-bg ${className}`.trim()} aria-hidden="true">
            <div className="cairo-bg-stage" ref={stageRef}>
                <svg className="cairo-bg-sun" viewBox="0 0 100 100" focusable="false">
                    <circle className="face edge" cx="50" cy="50" r="49" />
                </svg>

                <svg className="cairo-bg-pyramids" viewBox="0 0 600 300" focusable="false">
                    {/* Each pyramid: a lit face, a shaded face and an outline */}
                    <path className="face" d="M250 300 L390 120 L440 300 Z" />
                    <path className="shade" d="M390 120 L530 300 L440 300 Z" />
                    <path className="edge" d="M250 300 L390 120 L530 300 M390 120 L440 300" />

                    <path className="face" d="M20 300 L210 50 L280 300 Z" />
                    <path className="shade" d="M210 50 L390 300 L280 300 Z" />
                    <path className="edge" d="M20 300 L210 50 L390 300 M210 50 L280 300" />

                    <path className="face" d="M430 300 L510 205 L538 300 Z" />
                    <path className="shade" d="M510 205 L590 300 L538 300 Z" />
                    <path className="edge" d="M430 300 L510 205 L590 300 M510 205 L538 300" />

                    <path className="edge" d="M0 299 H600" />
                </svg>

                <svg className="cairo-bg-tower" viewBox="0 0 200 600" focusable="false">
                    <defs>
                        <pattern id={latticeId} width="12" height="18" patternUnits="userSpaceOnUse">
                            <path className="edge" d="M0 0 L12 18 M12 0 L0 18" />
                        </pattern>
                    </defs>
                    {/* Antenna and top decks */}
                    <path className="edge" d="M100 4 V62 M92 34 H108" />
                    <path className="shade edge" d="M88 62 H112 V80 H88 Z M70 80 H130 V94 H70 Z" />
                    {/* Lotus-shaped crown */}
                    <path className="face edge" d="M70 94 Q72 134 84 160 H116 Q128 134 130 94 Z" />
                    <path className="edge" d="M85 94 Q84 132 92 160 M100 94 V160 M115 94 Q116 132 108 160" />
                    {/* Latticed shaft */}
                    <path className="edge" fill={`url(#${latticeId})`} d="M84 160 H116 L122 540 H78 Z" />
                    {/* Base */}
                    <path className="shade edge" d="M78 540 H122 L148 580 H52 Z M34 580 H166 V600 H34 Z" />
                </svg>
            </div>
        </div>
    );
};

export default CairoBackground;
