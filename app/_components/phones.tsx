import type { CSSProperties, ReactNode } from "react";
import { Mark } from "./brand";

/*
 * App screens redrawn in markup, from the app's own colours, labels and
 * layout. Every name and number in them is sample data, which the page says.
 */

function Phone({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="phone" role="img" aria-label={label}>
      <div className="phone-screen" aria-hidden="true">
        <div className="phone-status">
          <span>6:42</span>
          <span className="phone-battery" />
        </div>
        {children}
      </div>
    </div>
  );
}

function Person({ initial, tone }: { initial: string; tone: number }) {
  return (
    <span className="ui-avatar" data-tone={tone}>
      {initial}
    </span>
  );
}

const pct = (n: number) => ({ "--fill": `${n}%` }) as CSSProperties;

export function CliquePhone() {
  const people = [
    { name: "Asha", km: "4.21", done: 84 },
    { name: "You", km: "3.88", done: 78 },
    { name: "Marcus", km: "3.80", done: 76 },
    { name: "Lena", km: "3.49", done: 70 },
  ];
  return (
    <Phone label="The live Clique screen: your distance and time at the top, and everyone in the session ranked by distance below.">
      <div className="ui-head">
        <div>
          <strong>Tuesday 5K</strong>
          <span>4 people running</span>
        </div>
        <span className="ui-live">Live</span>
      </div>
      <div className="ui-card">
        <div className="ui-between">
          <span className="ui-label">Your progress</span>
          <span className="ui-chip">Target: 5 km</span>
        </div>
        <div className="ui-between ui-base">
          <span className="ui-big">
            3.88 <small>km</small>
          </span>
          <span className="ui-big">21:36</span>
        </div>
        <div className="ui-bar" style={pct(78)} />
      </div>
      <div className="ui-title">Clique Leaderboard</div>
      <div className="ui-tabs">
        <span className="on">Distance</span>
        <span>Calories</span>
      </div>
      <div className="ui-list">
        {people.map((p, i) => (
          <div className={p.name === "You" ? "ui-row you" : "ui-row"} key={p.name}>
            <span className="ui-rank">{i + 1}</span>
            <Person initial={p.name[0]} tone={i} />
            <span className="ui-name">
              {p.name}
              <i className="ui-bar thin" style={pct(p.done)} />
            </span>
            <span className="ui-value">{p.km} km</span>
          </div>
        ))}
      </div>
    </Phone>
  );
}

export function TrybePhone() {
  const members = [
    { name: "Priya", km: "24.1" },
    { name: "You", km: "18.6" },
    { name: "Marcus", km: "12.3" },
    { name: "Dani", km: "7.0" },
  ];
  return (
    <Phone label="A Trybe’s page: its weekly goal at 62 of 100 kilometres, and members ranked by distance this week.">
      <div className="ui-cover">
        <Mark size={54} />
      </div>
      <div className="ui-head">
        <div>
          <strong>Sunrise Runners</strong>
          <span>Public, 4 members</span>
        </div>
        <span className="ui-chip solid">Joined</span>
      </div>
      <div className="ui-tabs">
        <span>Feed</span>
        <span className="on">Leaderboard</span>
        <span>Events</span>
      </div>
      <div className="ui-card">
        <div className="ui-between">
          <span className="ui-label">Weekly Trybe goal</span>
          <span className="ui-value">62 / 100 km</span>
        </div>
        <div className="ui-bar" style={pct(62)} />
      </div>
      <div className="ui-list">
        {members.map((m, i) => (
          <div className={m.name === "You" ? "ui-row you" : "ui-row"} key={m.name}>
            <span className="ui-rank">{i + 1}</span>
            <Person initial={m.name[0]} tone={i} />
            <span className="ui-name">{m.name}</span>
            <span className="ui-value">{m.km} km</span>
          </div>
        ))}
      </div>
    </Phone>
  );
}

export function RecordPhone() {
  return (
    <Phone label="Recording a run: distance 5.42 kilometres, duration 32 minutes 17 seconds, with pace, calories and heart rate.">
      <div className="ui-head">
        <div>
          <strong>Running</strong>
          <span>Recording</span>
        </div>
        <span className="ui-live">GPS</span>
      </div>
      <div className="ui-distance">
        <span>5.42</span>
        <small>km</small>
      </div>
      <div className="ui-duration">32:17</div>
      <div className="ui-cells">
        <div>
          <span className="ui-label">Avg pace</span>
          <b>5:57</b>
          <small>/km</small>
        </div>
        <div>
          <span className="ui-label">Calories</span>
          <b>381</b>
          <small>kcal</small>
        </div>
        <div>
          <span className="ui-label">Avg bpm</span>
          <b>148</b>
          <small>bpm</small>
        </div>
      </div>
      <div className="ui-pause">
        <i />
        Pause
      </div>
    </Phone>
  );
}
