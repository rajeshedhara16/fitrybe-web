import type { Metadata } from "next";
import Link from "next/link";
import { Doc, type DocSection } from "../_components/doc";
import { SUPPORT_EMAIL } from "../site";

export const metadata: Metadata = {
  title: "Support",
  description: "Get help with Fitrybe, report a problem, or delete your account.",
  alternates: { canonical: "/support" },
};

const mail = <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>;

const sections: DocSection[] = [
  {
    id: "contact",
    title: "Contact us",
    body: (
      <>
        <p>
          Email {mail}. It helps to include your phone model, what you were doing, and a screenshot if you
          have one. Never send us your password.
        </p>
      </>
    ),
  },
  {
    id: "notifications",
    title: "Notifications aren’t arriving",
    body: (
      <ol>
        <li>In Fitrybe, open Settings, then Notifications.</li>
        <li>If you see “Turn on notifications”, tap it and allow them.</li>
        <li>If your phone doesn’t ask, allow notifications for Fitrybe in your phone’s own settings.</li>
      </ol>
    ),
  },
  {
    id: "gps",
    title: "Distance looks wrong, or recording stops",
    body: (
      <ul>
        <li>Start outside with a clear view of the sky, and wait a few seconds for GPS.</li>
        <li>Allow precise location for Fitrybe in your phone’s settings.</li>
        <li>On Android, turn off battery saving for Fitrybe, which can stop it in the background.</li>
      </ul>
    ),
  },
  {
    id: "watch",
    title: "Watch workouts don’t show up",
    body: (
      <ol>
        <li>Check that the workout appears in Apple Health or Health Connect. If not, turn on sharing in your watch’s app.</li>
        <li>In Fitrybe, open Settings, then Apps &amp; Devices, and connect.</li>
        <li>Allow access to workouts when your phone asks.</li>
      </ol>
    ),
  },
  {
    id: "report",
    title: "Report a person or a post",
    body: (
      <p>
        Use the menu on a post to report it, or block someone from their profile. You can also email {mail}{" "}
        with their name and what happened. If someone is in immediate danger, call your local emergency
        number first.
      </p>
    ),
  },
  {
    id: "delete-account",
    title: "Delete your account",
    body: (
      <>
        <p>You can do this yourself, and it takes effect immediately.</p>
        <ol>
          <li>In Fitrybe, open Settings.</li>
          <li>Scroll down and tap Delete account.</li>
          <li>Type DELETE, and enter your password if you have one.</li>
          <li>Tap Delete my account permanently.</li>
        </ol>
        <p>
          If you can’t get into the app, email {mail} from the address on your account with the subject
          “Delete my account”. We will confirm it’s you and delete it within 30 days.
        </p>
        <h3>What is deleted</h3>
        <p>
          Your profile, workouts and routes, posts, comments, kudos, messages, goals, badges, followers and
          memberships, and your profile and post photos. Trybes and Cliques you created are deleted for
          everyone in them.
        </p>
        <h3>What may remain</h3>
        <p>
          Photos you sent in a chat, as stored files that no longer appear in the app. Ask us and we will
          remove them. Backups keep copies for a limited time. The{" "}
          <Link href="/privacy#keeping-and-deleting">Privacy Policy</Link> has the details.
        </p>
        <p>If you pay for a subscription, cancel it in the App Store or Google Play first.</p>
      </>
    ),
  },
];

export default function Support() {
  return (
    <Doc
      title="Support"
      lede={<>Quick fixes for common problems, and how to reach us.</>}
      sections={sections}
    />
  );
}
