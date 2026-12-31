import React from "react";
import "./Spinner.scss";

const Spinner = () => (
  <div className="spinner-content" role="status" aria-label="Loading">
    <svg className="spinner" viewBox="0 0 120 120" aria-hidden="true">
      {/* Orbit rings turning in opposite directions */}
      <circle className="spinner-track" cx="60" cy="60" r="52" />
      <circle className="spinner-arc" cx="60" cy="60" r="52" pathLength="100" />
      <circle className="spinner-dashes" cx="60" cy="60" r="44" />

      {/* Sun travelling along the outer orbit */}
      <g className="spinner-orbit">
        <circle className="spinner-glow" cx="60" cy="8" r="8" />
        <circle className="spinner-sun" cx="60" cy="8" r="4" />
      </g>

      {/* Pyramid: shaded face fades in while the edges draw */}
      <path className="spinner-shade" d="M60 36 L88 76 L68 82 Z" />
      <path
        className="spinner-pyramid"
        pathLength="100"
        d="M60 36 L32 76 L68 82 L60 36 L88 76 L68 82"
      />
    </svg>
  </div>
);

export default Spinner;