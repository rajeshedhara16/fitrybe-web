import type { Metadata } from "next";
import Link from "next/link";
import { Doc, type DocSection } from "../_components/doc";
import { LEGAL_UPDATED, SUPPORT_EMAIL } from "../site";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "The rules for using Fitrybe.",
  alternates: { canonical: "/terms" },
};

const mail = <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>;

const sections: DocSection[] = [
  {
    id: "agreement",
    title: "Agreeing to these terms",
    body: (
      <p>
        By creating an account or using Fitrybe, you agree to these terms. If you don’t agree, please
        don’t use it. Our <Link href="/privacy">Privacy Policy</Link> explains how we handle your data.
      </p>
    ),
  },
  {
    id: "account",
    title: "Your account",
    body: (
      <ul>
        <li>
          You must be at least 13, or older if your country requires it to use a service like this on
          your own. If you are under 18, ask a parent or guardian to read these terms with you.
        </li>
        <li>Give accurate information, and don’t pretend to be someone else.</li>
        <li>Keep your password to yourself. You are responsible for what happens on your account.</li>
        <li>Tell us straight away if you think someone else has got into it.</li>
      </ul>
    ),
  },
  {
    id: "safety",
    title: "Training safely",
    body: (
      <>
        <p>
          Exercise carries a risk of injury. Fitrybe is not a medical service, and nothing in it is
          medical advice. Talk to a doctor before you start if you have a health condition or any doubt.
          Stop if you feel unwell.
        </p>
        <p>
          Watch the road, the water and the people around you rather than your phone. Obey traffic laws,
          and don’t take a risk for a goal, a badge or a leaderboard. You decide whether an activity, a
          route or meeting someone from the app is safe for you.
        </p>
        <p>
          Distance, pace, calories and heart rate are estimates and can be wrong. Don’t rely on Fitrybe
          in an emergency. Live sharing is not a safety or rescue service.
        </p>
      </>
    ),
  },
  {
    id: "conduct",
    title: "How to treat people here",
    body: (
      <>
        <p>
          There is no tolerance for objectionable content or abusive behaviour. Don’t use Fitrybe to:
        </p>
        <ul>
          <li>harass, threaten, bully or demean anyone;</li>
          <li>post hateful, sexually explicit or gratuitously violent content;</li>
          <li>put a child at risk in any way;</li>
          <li>promote self-harm, eating disorders or dangerous challenges;</li>
          <li>share someone’s private information, location or image without their permission;</li>
          <li>spam, scam or impersonate people;</li>
          <li>fake workouts to mislead others;</li>
          <li>break the law, or post something you have no right to share;</li>
          <li>break into, overload, scrape or copy the service.</li>
        </ul>
      </>
    ),
  },
  {
    id: "reporting",
    title: "Reporting and enforcement",
    body: (
      <p>
        You can report a post and block a person in the app. For anything else, including content or an
        account that breaks these rules, email {mail}. We review reports and aim to act within 24 hours.
        We may remove content, and we may suspend or close an account that breaks these terms. If you
        think we got it wrong, email us and we will look again.
      </p>
    ),
  },
  {
    id: "your-content",
    title: "What you post stays yours",
    body: (
      <p>
        You own your workouts, photos and posts. You give us permission to store, copy, resize and show
        them, only so that we can run Fitrybe and show them to the people you share them with. That
        permission ends when you delete the content or your account, except for backup copies that take a
        little longer to clear.
      </p>
    ),
  },
  {
    id: "paid",
    title: "Paid features",
    body: (
      <>
        <p>
          The main features of Fitrybe are free. If you choose a paid plan, the price, the billing period
          and the length of any free trial are shown before you confirm.
        </p>
        <ul>
          <li>Payment is taken by the App Store or Google Play, under their terms.</li>
          <li>
            A subscription renews automatically unless you cancel at least 24 hours before the current
            period ends.
          </li>
          <li>You can cancel in your App Store or Google Play account settings.</li>
          <li>
            Refunds are handled by the store you bought from. Deleting your Fitrybe account does not
            cancel a store subscription, so cancel it there first.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "our-content",
    title: "What belongs to us",
    body: (
      <p>
        The Fitrybe name, logo, badges, design and software belong to us or the people who license them to
        us. You may use the app for yourself. You may not copy, resell or take it apart, except where the
        law says you can.
      </p>
    ),
  },
  {
    id: "other-services",
    title: "Other services",
    body: (
      <p>
        Fitrybe works with services we don’t control, such as Apple Health, Health Connect, Google and
        Apple sign-in, and maps. Their own terms apply to them, and we are not responsible for what they
        do.
      </p>
    ),
  },
  {
    id: "leaving",
    title: "Leaving",
    body: (
      <p>
        You can stop at any time and <Link href="/support#delete-account">delete your account</Link> in the
        app. We may change or stop parts of Fitrybe. If we close it altogether, we will give you reasonable
        notice where we can.
      </p>
    ),
  },
  {
    id: "liability",
    title: "Our responsibility to you",
    body: (
      <>
        <p>
          We work to keep Fitrybe running well, but we provide it as it is, and can’t promise that it will
          always be available, accurate or free of errors.
        </p>
        <p>
          As far as the law allows, we are not liable for indirect losses, for lost data, or for injury or
          loss that comes from exercising, from relying on the app’s measurements, or from the actions of
          other users.
        </p>
        <p>
          Nothing in these terms limits liability that cannot legally be limited, or takes away rights you
          have as a consumer where you live.
        </p>
      </>
    ),
  },
  {
    id: "app-stores",
    title: "If you got Fitrybe from an app store",
    body: (
      <p>
        These terms are between you and Fitrybe, not Apple or Google. They are not responsible for the app,
        its support or any claim about it. If you use Fitrybe on an Apple device, Apple and its subsidiaries
        are third-party beneficiaries of these terms and may enforce them against you. You also confirm that
        you are not in a country under a US government embargo or on a US list of prohibited parties.
      </p>
    ),
  },
  {
    id: "changes",
    title: "Changes, law and contact",
    body: (
      <>
        <p>
          If we change these terms we will update the date at the top, and tell you in the app or by email if
          the change is significant. If you keep using Fitrybe after that, the new terms apply.
        </p>
        <p>
          These terms are governed by the law of the place where Fitrybe is established. If you are a
          consumer, you keep the protection of the law where you live, and can bring a claim there.
        </p>
        <p>Questions? Email {mail}.</p>
      </>
    ),
  },
];

export default function Terms() {
  return (
    <Doc
      title="Terms of Service"
      lede="The rules for using Fitrybe, written to be read."
      updated={LEGAL_UPDATED}
      sections={sections}
    />
  );
}
