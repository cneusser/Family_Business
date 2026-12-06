/**
 * Live backend for the lecture website "Foundations of Family Business".
 * Stores anonymous answers of polls, word cloud and quiz in the sheet "votes"
 * of the Google Sheet this script is bound to, and returns aggregated counts.
 *
 * Setup: see README.md. Deploy as web app: Execute as "Me", access "Anyone".
 * DRAFT: test with two phones before the lecture.
 */
const SHEET_NAME = 'votes';
const ADMIN_KEY = 'CHANGE-ME';          // needed for "Reset" in the presenter views
const POLLS = ['hook', 'own', 'vw', 'bakery', 'crit', 'm1', 'm2', 'close', 'cloud', 'quiz'];

function doGet(e) {
  const q = (e && e.parameter) || {};
  let out;
  try {
    if (q.a === 'vote') out = vote_(q);
    else if (q.a === 'res') out = result_(q.p);
    else if (q.a === 'reset') out = reset_(q);
    else out = { ok: true, service: 'family-business-live' };
  } catch (err) {
    out = { ok: false, error: String(err) };
  }
  return ContentService.createTextOutput(JSON.stringify(out)).setMimeType(ContentService.MimeType.JSON);
}

function sheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(SHEET_NAME);
  if (!sh) { sh = ss.insertSheet(SHEET_NAME); sh.appendRow(['time', 'poll', 'device', 'choices']); }
  return sh;
}

function clean_(poll, raw) {
  // tokens separated by commas; only letters, digits, space and a few signs survive
  const tokens = String(raw || '').slice(0, 400).split(',').map(function (t) {
    t = t.toLowerCase().replace(/[^\p{L}\p{N} :%'\-]/gu, ' ').replace(/\s+/g, ' ').trim().slice(0, 32);
    return t.replace(/^[\-'+=@ ]+/, '');          // no formulas in the sheet
  }).filter(String);
  const max = poll === 'cloud' ? 3 : 30;
  return tokens.slice(0, max).join(',');
}

function vote_(q) {
  const poll = String(q.p || ''), device = String(q.d || '');
  if (POLLS.indexOf(poll) < 0) throw new Error('unknown poll');
  if (!/^[a-z0-9]{8,40}$/.test(device)) throw new Error('bad device id');
  const choices = clean_(poll, q.c);
  if (!choices) throw new Error('empty answer');
  const lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    const sh = sheet_();
    const n = sh.getLastRow();
    let row = -1;
    if (n > 1) {
      const keys = sh.getRange(2, 2, n - 1, 2).getValues();
      for (let i = 0; i < keys.length; i++) if (keys[i][0] === poll && keys[i][1] === device) { row = i + 2; break; }
    }
    const values = [[new Date(), poll, device, "'" + choices]];
    if (row > 0) sh.getRange(row, 1, 1, 4).setValues(values); else sh.getRange(n + 1, 1, 1, 4).setValues(values);
  } finally {
    lock.releaseLock();
  }
  CacheService.getScriptCache().remove('res_' + poll);
  return { ok: true };
}

function result_(poll) {
  poll = String(poll || '');
  if (POLLS.indexOf(poll) < 0) throw new Error('unknown poll');
  const cache = CacheService.getScriptCache();
  const hit = cache.get('res_' + poll);
  if (hit) return JSON.parse(hit);
  const sh = sheet_();
  const n = sh.getLastRow();
  const counts = {};
  let participants = 0;
  if (n > 1) {
    const rows = sh.getRange(2, 2, n - 1, 3).getValues();
    rows.forEach(function (r) {
      if (r[0] !== poll) return;
      participants++;
      String(r[2]).replace(/^'/, '').split(',').forEach(function (t) {
        if (!t) return;
        const k = 't_' + t;                        // prefix keeps odd words harmless
        counts[k] = (counts[k] || 0) + 1;
      });
    });
  }
  const clean = {};
  Object.keys(counts).forEach(function (k) { clean[k.slice(2)] = counts[k]; });
  const out = { ok: true, n: participants, counts: clean };
  cache.put('res_' + poll, JSON.stringify(out), 2);   // two seconds
  return out;
}

function reset_(q) {
  const poll = String(q.p || '');
  if (POLLS.indexOf(poll) < 0) throw new Error('unknown poll');
  if (String(q.k || '') !== ADMIN_KEY || ADMIN_KEY === 'CHANGE-ME') return { ok: false, error: 'wrong admin key' };
  const lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    const sh = sheet_();
    const n = sh.getLastRow();
    if (n > 1) {
      const all = sh.getRange(2, 1, n - 1, 4).getValues().filter(function (r) { return r[1] !== poll; });
      sh.getRange(2, 1, n - 1, 4).clearContent();
      if (all.length) sh.getRange(2, 1, all.length, 4).setValues(all.map(function (r) { return [r[0], r[1], r[2], "'" + String(r[3]).replace(/^'/, '')]; }));
    }
  } finally {
    lock.releaseLock();
  }
  CacheService.getScriptCache().remove('res_' + poll);
  return { ok: true };
}
