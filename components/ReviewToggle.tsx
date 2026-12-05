"use client";

import { useState } from "react";

/**
 * Local review aid only (rendered in development). Outlines every piece of
 * copy that is a draft, needs sign-off, or was written for this build.
 * Hover an outlined item to read the note.
 */
export default function ReviewToggle() {
  const [on, setOn] = useState(false);

  return (
    <div className="review">
      <button
        type="button"
        className="review-btn"
        aria-pressed={on}
        onClick={() => {
          const next = !on;
          setOn(next);
          document.documentElement.classList.toggle("show-copy", next);
        }}
      >
        Copy status: {on ? "on" : "off"}
      </button>
      {on && (
        <ul className="review-key">
          <li data-k="draft">Draft wording</li>
          <li data-k="confirm">Needs sign-off</li>
          <li data-k="new">From a public source</li>
        </ul>
      )}
    </div>
  );
}
