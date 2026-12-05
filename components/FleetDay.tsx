/**
 * One vehicle's day, taken from the worked example published on
 * flewid-fleet.flewidity.com (stretcher ambulance, 06:50 to 14:14).
 * The page's one light surface, and the only place the accent appears
 * outside a button: the crew's break.
 */

type Kind = "carry" | "empty" | "wait" | "break";

const DAY: [string, string, Kind][] = [
  ["06:50", "07:18", "empty"],
  ["07:18", "07:34", "carry"],
  ["07:34", "07:46", "empty"],
  ["07:46", "08:05", "carry"],
  ["08:05", "08:23", "empty"],
  ["08:23", "08:53", "break"],
  ["08:53", "09:06", "empty"],
  ["09:06", "09:30", "carry"],
  ["09:30", "09:51", "empty"],
  ["09:51", "12:13", "wait"],
  ["12:13", "12:25", "carry"],
  ["12:25", "12:30", "empty"],
  ["12:30", "12:46", "carry"],
  ["12:46", "13:05", "empty"],
  ["13:05", "13:28", "carry"],
  ["13:28", "14:14", "empty"],
];

const START = 6 * 60; // 06:00
const END = 15 * 60; // 15:00
const SPAN = END - START;

const mins = (t: string) => {
  const [h, m] = t.split(":").map(Number);
  return h * 60 + m;
};
const pct = (m: number) => `${(m / SPAN) * 100}%`;

const LEGEND: [Kind, string][] = [
  ["carry", "Carrying a patient"],
  ["empty", "Driving empty"],
  ["wait", "Waiting"],
  ["break", "Crew break"],
];

export default function FleetDay() {
  return (
    <figure className="fleet">
      <div className="fleet-head">
        <div>
          <p className="fleet-title">Stretcher ambulance, one day</p>
          <p className="fleet-meta">
            06:50 to 14:14 · 6 journeys · 65.6 miles · crew of 2
          </p>
        </div>
        <p className="fleet-check">Plan checked: no rules broken</p>
      </div>

      <div
        className="fleet-bar"
        role="img"
        aria-label="Timeline of the vehicle's day from 06:50 to 14:14: six journeys carrying patients, a 30 minute crew break at 08:23, and a wait of 2 hours 22 minutes before the afternoon pick-ups."
      >
        {DAY.map(([from, to, kind]) => (
          <span
            key={from}
            className={`seg seg-${kind}`}
            style={{
              left: pct(mins(from) - START),
              width: pct(mins(to) - mins(from)),
            }}
          />
        ))}
      </div>
      <div className="fleet-axis" aria-hidden="true">
        {["06:00", "08:00", "10:00", "12:00", "14:00"].map((t) => (
          <span key={t} style={{ left: pct(mins(t) - START) }}>
            {t}
          </span>
        ))}
      </div>

      <ul className="fleet-legend" aria-hidden="true">
        {LEGEND.map(([kind, label]) => (
          <li key={kind}>
            <span className={`key seg-${kind}`} />
            {label}
          </li>
        ))}
      </ul>
      <figcaption className="fleet-caption">
        One vehicle’s day from a Flewid Fleet plan.
      </figcaption>
    </figure>
  );
}
