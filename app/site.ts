/**
 * The facts the whole site shares. Change the domain or the contact address
 * here and every page, the sitemap and the link previews follow.
 *
 * The app holds the same three values in lib/screens/about_screen.dart
 * (privacyPolicyUrl, termsUrl, supportEmail). Change them together.
 */
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") || "https://fitrybe.app";

export const SUPPORT_EMAIL = "support@fitrybe.app";

/** Shown at the top of both legal pages. Update it whenever either changes. */
export const LEGAL_UPDATED = "17 December 2026";
