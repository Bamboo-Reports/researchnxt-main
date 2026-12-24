/**
 * The free email providers Jotform refuses when a form is set to disallow
 * them, copied from its form script so the built-in forms apply the same rule.
 * An entry matches from the start of the domain, so "gmail." covers every
 * country version.
 */
const FREE_EMAIL_DOMAINS = [
  "gmail.", "aim.com", "outlook.", "hotmail.", "yahoo.", "inbox.", "gmx.",
  "yandex.", "tutanota.", "ymail.", "mailfence.", "hushmail.", "protonmail.",
  "proton.", "privaterelay.appleid.com", "rediffmail.", "msn.", "live.",
  "aol.", "currently.", "att.", "mailinator.", "getnada.", "abyssmail.",
  "boximail.", "clrmail.", "dropjar.", "getairmail.", "givmail.",
  "inboxbear.", "tafmail.", "vomoto.", "zetmail.", "sharklasers.",
  "guerrillamail.", "grr.", "guerrillamailblock.", "pokemail.", "spam4.",
  "emailcu.", "mybx.", "fsmilitary.", "yopmail.", "cool.", "jetable.",
  "nospam.", "nomail.", "monmail.", "monemail.", "moncourrier.", "courriel.",
  "speed.", "mega.", "icloud.", "googlemail.", "qq.", "mac.", "email.com",
  "comcast.net", "mail.com", "usa.com", "myself.com", "consultant.com",
  "post.com", "europe.com", "asia.com", "iname.com", "writeme.com", "dr.com",
  "engineer.com", "cheerful.com", "mail.vu", "mail.ru", "mail.pt", "mail.pf",
  "mail.org.uk", "mail.nu", "mail.md", "mail.gr", "mail.az", "mail.be",
  "mail.bg", "mail.bulgaria.com", "mail.by", "mail.byte.it", "mail.co.za",
  "mail.com", "mail.com.tr", "mail.ee",
];

export function isFreeEmail(value: string) {
  const email = value.toLowerCase();
  return FREE_EMAIL_DOMAINS.some((domain) => email.includes(`@${domain}`));
}
