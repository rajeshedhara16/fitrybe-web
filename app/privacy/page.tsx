import type { Metadata } from "next";
import Link from "next/link";
import { Doc, type DocSection } from "../_components/doc";
import { LEGAL_UPDATED, SUPPORT_EMAIL } from "../site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "What Fitrybe collects, why, who can see it, and how to delete it.",
  alternates: { canonical: "/privacy" },
};

const mail = <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>;

/*
 * Every statement here describes what the app and the backend do today. If one
 * of them changes (a new SDK, a new provider, a new field on the user), this
 * page changes with it.
 */
const sections: DocSection[] = [
  {
    id: "summary",
    title: "The short version",
    body: (
      <ul>
        <li>We collect what Fitrybe needs to record workouts and share them with people you choose.</li>
        <li>We don’t sell your data, show ads, or track you across other apps and websites.</li>
        <li>Your location is used while you record a workout or add a place, not all day.</li>
        <li>Health data is used only for your fitness features, never for advertising.</li>
        <li>You can delete your account, and the data in it, from inside the app.</li>
      </ul>
    ),
  },
  {
    id: "what-we-collect",
    title: "What we collect",
    body: (
      <>
        <h3>Your account</h3>
        <p>
          Your email address and name, and a password if you set one. We store passwords only in
          hashed form. If you sign in with Google or Apple, we receive your name, your email address
          (or Apple’s private relay address) and an identifier for your account with them.
        </p>
        <h3>Your profile</h3>
        <p>
          Anything you choose to add: photo, banner, bio, town or city, date of birth, gender,
          height, weight, target weight, fitness goals and the activities you like.
        </p>
        <h3>Your workouts</h3>
        <p>
          Activity type, start and end time, duration, distance, pace, calories, climb, and the route
          you took if you recorded it with GPS.
        </p>
        <h3>What you post and send</h3>
        <p>
          Posts, photos, comments, kudos, messages, and the Trybes, Cliques and events you create or
          join. Messages are encrypted on their way to and from our servers, but they are not
          end-to-end encrypted.
        </p>
        <h3>Technical information</h3>
        <p>
          If you allow notifications, an identifier that lets us send them to your phone, and whether
          it is an iPhone or Android. Our servers also see your IP address and the requests your app
          makes, which we use to keep the service working and to prevent abuse.
        </p>
      </>
    ),
  },
  {
    id: "location",
    title: "Location",
    body: (
      <>
        <p>
          We ask for your location to measure distance and draw the route of a workout, and to add a
          place when you ask us to. While you are recording, this continues with the screen locked or
          another app open, so the workout isn’t cut short. It stops when you finish.
        </p>
        <p>
          In a live Clique, your position, distance and calories are shared with the other people in
          that session while it runs. Your most recent position is saved with the session, and stays
          there after it ends until the Clique or your account is deleted.
        </p>
        <p>
          You can refuse location access, or withdraw it at any time in your phone’s settings. You
          won’t then be able to record distance with GPS.
        </p>
      </>
    ),
  },
  {
    id: "health-data",
    title: "Apple Health and Health Connect",
    body: (
      <>
        <p>
          Connecting a health app is optional. With your permission, Fitrybe reads steps, distance,
          active calories, heart rate and workouts from Apple Health or Health Connect.
        </p>
        <ul>
          <li>
            Workouts you import are saved to your Fitrybe account: activity, time, duration, distance,
            calories and the app they came from. They then follow the same visibility settings as any
            other workout.
          </li>
          <li>Steps and heart rate are read on your phone to show them to you in the app.</li>
          <li>
            We use this data only to provide fitness features you can see. We don’t use it for
            advertising, sell it, or share it with data brokers.
          </li>
          <li>
            Our use of information received from Health Connect follows the Health Connect Permissions
            policy, including its Limited Use requirements.
          </li>
        </ul>
        <p>You can disconnect at any time in Fitrybe’s settings or in your phone’s own health settings.</p>
      </>
    ),
  },
  {
    id: "why",
    title: "Why we use it",
    body: (
      <>
        <p>We use your information to:</p>
        <ul>
          <li>run your account and record, store and show your workouts;</li>
          <li>work out goals, streaks, badges and leaderboards;</li>
          <li>show your posts and messages to the people you meant them for;</li>
          <li>send notifications and account emails, such as a password reset code;</li>
          <li>review reports, stop abuse and keep the service secure;</li>
          <li>meet our legal obligations.</li>
        </ul>
        <p>
          Where the law asks for a legal basis, it is our contract with you for providing the app, your
          consent for location, health data and notifications, and our legitimate interest in keeping
          Fitrybe safe and working. You can withdraw consent at any time.
        </p>
      </>
    ),
  },
  {
    id: "who-can-see",
    title: "Who can see it",
    body: (
      <>
        <p>
          Your name, photo and profile are visible to other people on Fitrybe. The rest you control in
          the app’s settings:
        </p>
        <ul>
          <li>
            <strong>Workouts</strong> can be hidden from everyone else with one switch, including
            workouts from the past.
          </li>
          <li>
            <strong>Posts</strong> can go to everyone or only to your Trybes. Posts made inside a Trybe
            are visible to its members.
          </li>
          <li>
            <strong>Search</strong> can be turned off, so you don’t appear in results or suggestions.
          </li>
          <li>
            <strong>Blocking</strong> someone stops you seeing and contacting each other.
          </li>
        </ul>
        <p>Photos and posts can reveal where you live or train. Think about that before you share them.</p>
      </>
    ),
  },
  {
    id: "providers",
    title: "Companies that help us run Fitrybe",
    body: (
      <>
        <p>
          We share data with these companies only as far as they need it to provide their service to us
          or to you.
        </p>
        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                <th scope="col">Company</th>
                <th scope="col">What it does</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Railway</td>
                <td>Hosts our servers and database</td>
              </tr>
              <tr>
                <td>Cloudflare</td>
                <td>Stores the photos you upload</td>
              </tr>
              <tr>
                <td>Google</td>
                <td>Google sign-in, delivering notifications, and fonts in the app</td>
              </tr>
              <tr>
                <td>Apple</td>
                <td>Sign in with Apple, and delivering notifications to iPhones</td>
              </tr>
              <tr>
                <td>CARTO</td>
                <td>Map images. It receives your IP address and the area of map being shown</td>
              </tr>
              <tr>
                <td>Resend</td>
                <td>Sends account emails</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          Your phone’s own location service, from Apple or Google, may be used to turn coordinates into
          a place name.
        </p>
        <p>
          We may also disclose information if the law requires it, or to protect someone’s safety. If
          Fitrybe is ever sold or merged, we will tell you before your data is covered by a different
          policy. These companies may process data in countries other than yours.
        </p>
      </>
    ),
  },
  {
    id: "keeping-and-deleting",
    title: "Keeping and deleting your data",
    body: (
      <>
        <p>
          We keep your data while you have an account. You can delete your account at any time from
          Settings in the app. <Link href="/support#delete-account">These are the steps</Link>.
        </p>
        <p>
          Deletion is immediate and can’t be undone. It removes your profile, workouts and routes,
          posts, comments, messages, goals, badges and memberships, along with your profile and post
          photos. Trybes and Cliques you created are deleted too, for everyone in them.
        </p>
        <p>
          Photos you sent in a chat stop being available in the app. To have the stored files removed
          as well, email {mail}. Copies may remain in backups for a limited time before they are
          overwritten, and we may keep a record where the law requires it.
        </p>
      </>
    ),
  },
  {
    id: "your-rights",
    title: "Your rights",
    body: (
      <p>
        Depending on where you live, you may have the right to see the data we hold about you, correct
        it, receive a copy, delete it, or object to how we use it. You can do much of this in the app.
        For anything else, email {mail} from the address on your account and we will reply within 30
        days. You can also complain to your local data protection authority.
      </p>
    ),
  },
  {
    id: "children",
    title: "Children",
    body: (
      <p>
        Fitrybe is not for anyone under 13, or under the age at which people can consent to online
        services where they live, if that is higher. If you believe a child has given us their data,
        email {mail} and we will delete it.
      </p>
    ),
  },
  {
    id: "security",
    title: "Security",
    body: (
      <p>
        Connections to Fitrybe are encrypted, passwords are hashed, and access to our systems is
        limited. No service can promise perfect security. If a breach puts you at risk, we will tell
        you and the authorities as the law requires.
      </p>
    ),
  },
  {
    id: "this-website",
    title: "This website",
    body: (
      <p>
        This site has no advertising, analytics or tracking cookies. The company that hosts it receives
        your IP address in order to send you the pages.
      </p>
    ),
  },
  {
    id: "changes",
    title: "Changes and contact",
    body: (
      <p>
        If we change this policy we will update the date at the top, and tell you in the app or by
        email if the change is significant. Fitrybe is responsible for the data described here. For
        any question about it, email {mail}.
      </p>
    ),
  },
];

export default function Privacy() {
  return (
    <Doc
      title="Privacy Policy"
      lede="What Fitrybe collects, why we need it, who can see it, and how to delete it. It covers the Fitrybe app and this website."
      updated={LEGAL_UPDATED}
      sections={sections}
    />
  );
}
