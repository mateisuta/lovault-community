// scrub.js - takes personal data out of text before it is public (17 Dec 2026).
// "Automate people contributing to lovault w bug fixes and issues ... And to not take any personal data from it" (Matei).
// The same rules as lovault.app's rpScrub (site/_worker.js), so a report is scrubbed twice: there and here.
const RULES = [
  [/[A-Za-z0-9._%+-]+@(?!users\.noreply\.github\.com)[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g, '[email]'],
  [/\b(?:sk|pk|rk)-[A-Za-z0-9_-]{12,}|\bgh[pousr]_[A-Za-z0-9]{20,}|\bgithub_pat_[A-Za-z0-9_]{20,}|\bAKIA[0-9A-Z]{16}\b|\bxox[abposr]-[A-Za-z0-9-]{10,}|\beyJ[A-Za-z0-9_-]{10,}\.[A-Za-z0-9._-]{10,}/g, '[key]'],
  [/([\/\\](?:Users|home)[\/\\])(?!\[user\])[^\/\\\s]+/gi, '$1[user]'],
  [/(?<![\w.:/-])\+?\(?\d[\d ().-]{8,}\d(?![\w.])/g, m => (/^\d{4}-\d{2}-\d{2}/.test(m) || m.replace(/\D/g, '').length < 9) ? m : '[number]'],
];
function scrub(text) {
  let s = String(text || '');
  for (const [re, to] of RULES) s = s.replace(re, to);
  return s;
}
// for code: does an added line hold something that must not be committed? (reported, never repeated back)
const SECRET = /\b(?:sk|pk|rk)-[A-Za-z0-9_-]{20,}|\bgh[pousr]_[A-Za-z0-9]{20,}|\bgithub_pat_[A-Za-z0-9_]{20,}|\bAKIA[0-9A-Z]{16}\b|\bxox[abposr]-[A-Za-z0-9-]{10,}|-----BEGIN [A-Z ]*PRIVATE KEY-----|[A-Za-z0-9._%+-]+@(?!users\.noreply\.github\.com|example\.(?:com|org))[A-Za-z0-9.-]+\.[A-Za-z]{2,}|[\/\\](?:Users|home)[\/\\][A-Za-z][^\/\\\s'"]*/;
module.exports = { scrub, SECRET };
