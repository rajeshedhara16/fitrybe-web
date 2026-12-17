import Image from "next/image";
import Link from "next/link";
import LiveRing from "./_components/live-ring";
import { CliquePhone, RecordPhone, TrybePhone } from "./_components/phones";

// The app's own list, lib/models/trybe_activity_options.dart.
const ACTIVITIES = [
  "Running", "Cycling", "Walking", "Hiking", "Open Water Swimming", "Wheelchair Activity",
  "Dog Walking", "Kayaking", "Canoeing", "Paddleboarding", "Skateboarding", "Roller Skating",
  "Scooter Riding", "Skiing", "Snowboarding", "Nature Walk", "Commute Walk", "Commute Ride",
  "Gym Workout", "Football", "Basketball", "Volleyball", "Tennis", "Badminton", "Cricket",
  "Rugby", "Boxing", "Martial Arts", "Yoga", "Calisthenics", "Rock Climbing", "Golf",
  "Disc Golf", "Frisbee",
];

const BADGES = [
  ["first_5k", "First 5K"],
  ["streak_7", "7-day streak"],
  ["early_bird", "Early bird"],
  ["dynamic_duo", "Dynamic duo"],
  ["trailblazer", "Trailblazer"],
  ["marathoner", "Marathoner"],
  ["speed_demon", "Speed demon"],
  ["rally_leader", "Rally leader"],
  ["night_owl", "Night owl"],
  ["new_territory", "New territory"],
  ["streak_100", "100-day streak"],
  ["thousand_km", "1,000 km"],
];

const CONTROLS = [
  {
    name: "Hide your workouts",
    text: "One switch takes your whole history off your profile and out of leaderboards. Switch it back and everything returns as it was.",
  },
  {
    name: "Choose who sees a post",
    text: "Everyone, or only your Trybes. A post made inside a Trybe stays with its members.",
  },
  {
    name: "Stay out of search",
    text: "Turn off discovery and you won’t appear in search results or suggestions.",
  },
  {
    name: "Block and report",
    text: "Blocking works both ways, across posts, profiles, messages and invites. Reporting a post hides it from you straight away.",
  },
  {
    name: "Delete your account",
    text: "Do it yourself in Settings. Your workouts, posts and messages are deleted with it, and there is no waiting period.",
  },
];

const QUESTIONS = [
  {
    q: "Can I download it yet?",
    a: "Not yet. Fitrybe is being tested on iPhone and Android ahead of its release on the App Store and Google Play.",
  },
  {
    q: "What’s the difference between a Clique and a Trybe?",
    a: "A Clique is one workout: it starts, everyone does it at the same time, and it ends. A Trybe is the group you keep, with members, a weekly goal, events and a chat.",
  },
  {
    q: "Does my watch work with it?",
    a: "If your watch saves workouts to Apple Health or Health Connect, yes. Apple Watch, Garmin, Fitbit, Polar, Samsung, Whoop and Oura can all do that through their own apps.",
  },
  {
    q: "What does it cost?",
    a: "Recording, Cliques, Trybes and the feed are free, and there are no ads. A paid Trybe Pro plan is planned, with live route maps and deeper analytics. You’ll see the price before you choose it.",
  },
  {
    q: "Does Fitrybe follow my location all day?",
    a: "No. It uses your location while you are recording a workout, including when your screen is locked, and stops when you finish.",
  },
  {
    q: "Can I join a Trybe and keep my workouts private?",
    a: "Yes. You can still post, chat and join events. Your distance just isn’t counted on the leaderboard.",
  },
];

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <h1>Train together, wherever you are.</h1>
            <p className="lede">
              Pick a time, press start in different cities, and watch each other’s distance move
              while you run. Fitrybe is the workout app for people whose training partners live
              somewhere else.
            </p>
            <div className="actions">
              <Link className="button" href="#cliques">
                See how it works
              </Link>
              <p className="status">In testing on iPhone and Android</p>
            </div>
          </div>
          <LiveRing />
        </div>
      </section>

      <section className="band" id="cliques">
        <div className="wrap band-grid">
          <div>
            <h2>A Clique is one workout, done at the same time</h2>
            <p className="lede">
              Up the road or nine time zones away, everyone starts together and sees the same live
              leaderboard.
            </p>
            <ol className="steps">
              <li>
                <h3>Set it up</h3>
                <p>Choose an activity, a time, and a target: distance, duration or calories.</p>
              </li>
              <li>
                <h3>Invite people</h3>
                <p>They get a notification, accept it, and land in the lobby.</p>
              </li>
              <li>
                <h3>Get ready</h3>
                <p>Everyone taps ready. The host starts the session for the whole group.</p>
              </li>
              <li>
                <h3>Go</h3>
                <p>
                  Distance and calories update live. When you finish, the workout is saved to your
                  own history.
                </p>
              </li>
            </ol>
          </div>
          <CliquePhone />
        </div>
      </section>

      <section id="trybes">
        <div className="wrap split phone-first">
          <TrybePhone />
          <div>
            <h2>A Trybe is the group you keep</h2>
            <p className="lede">
              Set one weekly distance for everybody. Each member’s workouts count towards it, and
              the board starts fresh every Monday.
            </p>
            <dl className="facts">
              <div>
                <dt>Leaderboards</dt>
                <dd>This week, this month and all time.</dd>
              </div>
              <div>
                <dt>Events</dt>
                <dd>Schedule a long run and see who’s going.</dd>
              </div>
              <div>
                <dt>Feed and chat</dt>
                <dd>Posts, photos and conversation, for members only.</dd>
              </div>
              <div>
                <dt>Public or private</dt>
                <dd>Let anyone join, or keep it to people you invite.</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <section className="tint" id="recording">
        <div className="wrap split">
          <div>
            <h2>Record 34 activities, or bring them from your watch</h2>
            <p className="lede">
              Distance, pace and calories as you move, and it keeps going with your screen locked.
            </p>
            <p className="activities">{ACTIVITIES.join(", ")}.</p>
            <div className="sync">
              <h3>Already wear a watch?</h3>
              <p>
                Connect Apple Health or Health Connect once. Workouts from Apple Watch, Garmin,
                Fitbit, Polar, Samsung, Whoop and Oura arrive on their own, on the day you did
                them, and never counted twice.
              </p>
            </div>
          </div>
          <RecordPhone />
        </div>
      </section>

      <section>
        <div className="wrap">
          <div className="head">
            <h2>Earn the metal</h2>
            <p className="lede">
              Thirty-two badges for distance, consistency, speed, exploring somewhere new, and
              turning up for other people.
            </p>
          </div>
          <ul className="badges">
            {BADGES.map(([file, name]) => (
              <li key={file}>
                <Image src={`/badges/${file}.svg`} width={120} height={128} alt="" unoptimized />
                <span>{name}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="ruled" id="privacy">
        <div className="wrap side">
          <div className="side-head">
            <h2>You decide who sees you move</h2>
            <p>
              Read the <Link href="/privacy">Privacy Policy</Link> for what we store and why.
            </p>
          </div>
          <dl className="controls">
            {CONTROLS.map((c) => (
              <div key={c.name}>
                <dt>{c.name}</dt>
                <dd>{c.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="ruled" id="questions">
        <div className="wrap side">
          <div className="side-head">
            <h2>Questions</h2>
            <p>
              Something else? <Link href="/support">Contact support</Link>.
            </p>
          </div>
          <div className="questions">
            {QUESTIONS.map(({ q, a }) => (
              <details key={q}>
                <summary>{q}</summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </div>
        <div className="wrap">
          <p className="sample-note">
            App screens on this page are redrawn for the web and use sample names and numbers.
          </p>
        </div>
      </section>
    </>
  );
}
