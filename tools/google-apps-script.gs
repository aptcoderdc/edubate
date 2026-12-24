/**
 * Edubate website forms → Google Sheet + emails.
 * Paste this whole file into Extensions > Apps Script of the Google Sheet that should hold the enquiries.
 * Run "setup" once, then Deploy > New deployment > Web app (Execute as: Me, Who has access: Anyone).
 *
 * Who gets the team alerts is set in the "Email settings" tab of the sheet, not here. Changes there work straight away.
 * Emails go out from the Zoho mailbox hello@edubate.in once "zohoConnect" has been run successfully.
 * Until then they go out from the Google account that owns this script.
 *
 * Zoho keys belong in Project Settings > Script Properties, never in this code or in the sheet:
 *   ZOHO_CLIENT_ID, ZOHO_CLIENT_SECRET, ZOHO_GRANT_CODE
 *
 * @OnlyCurrentDoc
 */

// ---------- Settings ----------
var SENDER_NAME = 'Edubate';
var REPLY_TO = 'hello@edubate.in';      // the Zoho mailbox that sends the emails and gets the client's replies
var ZOHO_DC = 'in';                     // Zoho data centre: in = zoho.in
var MAX_PER_EMAIL = 5;                  // submissions per address in 6 hours; stops one address being flooded with emails

var SITE = 'https://www.edubate.in/';
var PHONES = '+91 93197 06153 / +91 93184 97057';
var TABS = {
  demo: { name: 'Demo bookings', cols: ['Date', 'Time', 'Name', 'Email', 'Phone', 'Organization', 'Organization type', 'Would like to see'] },
  contact: { name: 'Enquiries', cols: ['Topic', 'Name', 'Email', 'Phone', 'Organization', 'Organization type', 'Learners', 'Message'] },
  lead: { name: 'Website leads', cols: ['Name', 'Email', 'Phone', 'Organization', 'Organization type'] }
};
var BEFORE = ['Received', 'Status'];                      // Set a demo's Status to "Cancelled" to free its slot
var AFTER = ['Assigned to', 'Notes', 'Emails sent to'];   // The first two are for your team to fill in
var STATUSES = ['New', 'Contacted', 'Confirmed', 'Done', 'Cancelled'];

var SETTINGS_TAB = 'Email settings';
var SETTINGS_COLS = ['Who', 'Email', 'Demo bookings', 'Enquiries', 'Website leads'];
var SETTINGS_COL = { demo: 2, contact: 3, lead: 4 };      // which tick box belongs to which form

// ---------- Run this once ----------
function setup() {
  settingsTab();
  Object.keys(TABS).forEach(function (type) { getTab(type); });
}

// ---------- Run this to try it: adds a sample demo, alerts everyone ticked for demos, and sends the client email to the first of them ----------
function testBooking() {
  var me = recipients('demo')[0];
  if (!me) throw new Error('Add an email address in the "Email settings" tab and tick "Demo bookings" first.');
  var out = doPost({ postData: { contents: JSON.stringify({
    type: 'demo', Date: 'Test booking', Time: Utilities.formatDate(new Date(), 'Asia/Kolkata', 'd MMM, h:mm:ss a'),
    Name: 'Test Client', Email: me, Phone: '+91 90000 00000', Organization: 'Test School', 'Organization type': 'Schools (K-12)', 'Would like to see': 'This is a test. You can delete this row.'
  }) } });
  console.log(out.getContent());
}

// ---------- Receives every form ----------
function doPost(e) {
  try {
    var d = JSON.parse(e.postData.contents);
    if (d.website) return reply({ ok: true }); // hidden field that only bots fill in
    var tab = TABS[d.type];
    if (!tab) return reply({ ok: false, error: 'invalid' });

    var row = {};
    tab.cols.forEach(function (c) { row[c] = String(d[c] || '').trim().slice(0, c === 'Message' || c === 'Would like to see' ? 3000 : 200); });
    if (!row.Name || !row.Organization || !EMAIL.test(row.Email)) return reply({ ok: false, error: 'invalid' });
    if (d.type === 'demo' && (!row.Date || !row.Time)) return reply({ ok: false, error: 'invalid' });
    if (tooMany(row.Email)) return reply({ ok: false, error: 'too_many' });

    // One at a time, so two people can't take the same slot
    var lock = LockService.getScriptLock();
    lock.waitLock(20000);
    try {
      var sheet = getTab(d.type);
      if (d.type === 'demo' && slotTaken(sheet, row.Date, row.Time)) return reply({ ok: false, error: 'slot_taken' });
      var received = Utilities.formatDate(new Date(), 'Asia/Kolkata', 'dd MMM yyyy, h:mm a');
      sheet.appendRow([received, 'New'].concat(tab.cols.map(function (c) { return asText(row[c]); })));
      var line = sheet.getLastRow();
      sheet.getRange(line, 2).setDataValidation(SpreadsheetApp.newDataValidation().requireValueInList(STATUSES, true).build());
      SpreadsheetApp.flush();
    } finally {
      lock.releaseLock();
    }

    countOne(row.Email);
    // The enquiry is already saved, so an email problem must not show the client an error
    var sent = [];
    var clientFailed = false;
    if (d.type !== 'lead') {
      try { sent.push('Client: ' + row.Email + ' (' + emailClient(d.type, row) + ')'); }
      catch (err) { console.error(err); clientFailed = true; sent.push('Client: FAILED'); }
    }
    var team = recipients(d.type);
    if (!team.length) sent.push('Team: no address set');
    team.forEach(function (to) { // one email each, so one bad address can't stop the others
      try { sent.push('Team: ' + to + ' (' + emailTeam(d.type, tab.cols, row, to, clientFailed) + ')'); }
      catch (err) { console.error(err); sent.push('Team: ' + to + ' FAILED'); }
    });
    try { sheet.getRange(line, BEFORE.length + tab.cols.length + AFTER.length).setValue(sent.join('\n')); } catch (err) { console.error(err); }
    return reply({ ok: true });
  } catch (err) {
    console.error(err);
    return reply({ ok: false, error: 'server' });
  }
}

function doGet() { return reply({ ok: true, service: 'Edubate forms' }); }

function reply(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }

// ---------- Sheet ----------
function getTab(type) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var name = TABS[type].name;
  var head = BEFORE.concat(TABS[type].cols, AFTER);
  var sheet = ss.getSheetByName(name);
  if (sheet) {
    var now = sheet.getRange(1, 1, 1, head.length).getDisplayValues()[0];
    if (now.join('|') === head.join('|')) return sheet;
    // Columns from an older version of this script: keep that tab under another name and start a fresh one
    sheet.setName(name + ' (old ' + Utilities.formatDate(new Date(), 'Asia/Kolkata', 'd MMM HHmmss') + ')');
  }
  sheet = ss.insertSheet(name);
  header(sheet, head);
  return sheet;
}

function header(sheet, head) {
  sheet.getRange(1, 1, 1, head.length).setValues([head]).setFontWeight('bold').setBackground('#0B1A3A').setFontColor('#FFFFFF');
  sheet.setFrozenRows(1);
}

function settingsTab() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(SETTINGS_TAB);
  if (sheet) return sheet;
  sheet = ss.insertSheet(SETTINGS_TAB);
  header(sheet, SETTINGS_COLS);
  sheet.getRange(2, 1, 5, 5).setValues([
    ['Team', 'hello@edubate.in', true, true, true],
    ['Sales', '', true, true, true],
    ['Other 1', '', false, false, false],
    ['Other 2', '', false, false, false],
    ['Other 3', '', false, false, false]
  ]);
  sheet.getRange(2, 3, 5, 3).insertCheckboxes();
  sheet.getRange(8, 1).setValue('Type an email next to a name and tick what they should get. Leave the email empty to skip that person.');
  sheet.getRange(9, 1).setValue('The client always gets their own confirmation email. They are not listed here.');
  sheet.setColumnWidth(2, 260);
  return sheet;
}

var EMAIL = /^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]{2,}$/;

// Addresses ticked for this form. Empty or mistyped ones are skipped; one cell may hold several, separated by commas
function recipients(type) {
  var sheet = settingsTab();
  var out = [];
  var last = sheet.getLastRow();
  if (last < 2) return out;
  sheet.getRange(2, 1, last - 1, 5).getValues().forEach(function (r) {
    if (r[SETTINGS_COL[type]] !== true) return;
    String(r[1]).split(/[,;\s]+/).forEach(function (e) { if (EMAIL.test(e) && out.indexOf(e) < 0) out.push(e); });
  });
  return out;
}

// A leading apostrophe keeps "+91 ..." and dates as plain text, and stops a visitor's text running as a formula
function asText(v) { return v ? "'" + v : ''; }

function slotTaken(sheet, date, time) {
  var last = sheet.getLastRow();
  if (last < 2) return false;
  return sheet.getRange(2, 2, last - 1, 3).getDisplayValues().some(function (r) { // Status, Date, Time
    return r[1] === date && r[2] === time && r[0].trim().toLowerCase() !== 'cancelled';
  });
}

function tooMany(email) {
  return Number(CacheService.getScriptCache().get('n:' + email.toLowerCase()) || 0) >= MAX_PER_EMAIL;
}

function countOne(email) {
  var cache = CacheService.getScriptCache();
  var key = 'n:' + email.toLowerCase();
  cache.put(key, String(Number(cache.get(key) || 0) + 1), 21600); // 6 hours is the longest Google keeps it
}

// ---------- Emails ----------
function emailTeam(type, cols, row, to, clientFailed) {
  var what = type === 'demo' ? 'Demo request: ' + row.Date + ', ' + row.Time
    : type === 'contact' ? 'Website enquiry: ' + row.Topic : 'New website lead';
  var rows = cols.filter(function (c) { return row[c]; }).map(function (c) { return [c, row[c]]; });
  // Zoho can't set a separate reply address, so the alert has its own button for writing to the client
  var intro = [(type === 'demo' ? 'Confirm the slot with ' + row.Name + ' and share the meeting link' : 'Answer ' + row.Name) + ' by writing to ' + row.Email + '. Use the button below, as Reply may not reach them.'];
  if (clientFailed) intro.push('Their automatic confirmation email could not be sent, so please write to them soon.');
  var subject = type === 'demo' ? 'Your Edubate demo: ' + row.Date + ', ' + row.Time : type === 'contact' ? 'Your message to Edubate' : 'Your interest in Edubate';
  return send({
    to: to, replyTo: row.Email, backup: true,
    subject: oneLine(what + ' (' + row.Organization + ')'),
    title: what, intro: intro, rows: rows,
    button: ['Write to the client', 'mailto:' + encodeURIComponent(row.Email).replace('%40', '@') + '?subject=' + encodeURIComponent(subject)],
    link: ['Open the sheet', SpreadsheetApp.getActiveSpreadsheet().getUrl()]
  });
}

function emailClient(type, row) {
  var name = safeName(row.Name);
  if (type === 'demo') {
    return send({
      to: row.Email, replyTo: REPLY_TO,
      subject: 'We’ve received your Edubate demo request: ' + row.Date + ', ' + row.Time,
      title: 'We’ve received your demo request',
      intro: ['Hi ' + name + ',', 'Thank you for your interest in Edubate. This is the slot you asked for. We’ll email you to confirm it and share the meeting link.'],
      rows: [['Date', row.Date], ['Time', row.Time], ['Organization type', row['Organization type']]],
      outro: 'Need a different time? Reply to this email and tell us what suits you.',
      button: ['See the features', SITE + 'features/']
    });
  }
  return send({
    to: row.Email, replyTo: REPLY_TO,
    subject: 'We’ve received your message to Edubate',
    title: 'We’ve received your message',
    intro: ['Hi ' + name + ',', 'Thank you for contacting Edubate. Our team will reply to you at this email address.'],
    rows: [['Topic', row.Topic], ['Organization type', row['Organization type']]],
    outro: 'Want to add something? Reply to this email.',
    button: ['Visit Edubate', SITE]
  });
}

function send(m) {
  var rows = m.rows.filter(function (r) { return r[1]; });
  var foot = 'Edubate, an initiative of SNN Eduworld Pvt. Ltd.\nC-26, C Block, Sector 59, Noida, Uttar Pradesh 201309\nhello@edubate.in | ' + PHONES;
  var text = m.intro.join('\n\n') + '\n\n' + rows.map(function (r) { return r[0] + ': ' + r[1]; }).join('\n')
    + (m.outro ? '\n\n' + m.outro : '') + '\n\n' + m.button[0] + ': ' + m.button[1] + (m.link ? '\n' + m.link[0] + ': ' + m.link[1] : '') + '\n\n' + foot;
  var p = function (t) { return '<p style="margin:0 0 14px;font-size:15px;line-height:1.6;color:#334155">' + esc(t) + '</p>'; };
  var html = '<div style="background:#F1F5F9;padding:24px 12px;font-family:Arial,Helvetica,sans-serif">'
    + '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;margin:0 auto;background:#FFFFFF;border:1px solid #E2E8F0;border-radius:12px;border-collapse:separate">'
    + '<tr><td style="padding:18px 28px;background:#0B1A3A;border-radius:12px 12px 0 0;color:#FFFFFF;font-size:20px;font-weight:bold">Edubate</td></tr>'
    + '<tr><td style="padding:28px">'
    + '<h1 style="margin:0 0 16px;font-size:21px;line-height:1.35;color:#0B1A3A">' + esc(m.title) + '</h1>'
    + m.intro.map(p).join('')
    + '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:6px 0 20px;border-top:1px solid #E2E8F0">'
    + rows.map(function (r) {
      return '<tr><td style="padding:10px 12px 10px 0;border-bottom:1px solid #E2E8F0;font-size:14px;color:#64748B;width:36%;vertical-align:top">' + esc(r[0])
        + '</td><td style="padding:10px 0;border-bottom:1px solid #E2E8F0;font-size:14px;font-weight:bold;color:#0B1A3A;vertical-align:top;word-break:break-word">' + esc(r[1]).replace(/\n/g, '<br>') + '</td></tr>';
    }).join('') + '</table>'
    + (m.outro ? p(m.outro) : '')
    + '<a href="' + esc(m.button[1]) + '" style="display:inline-block;margin-top:4px;padding:12px 20px;background:#FACC15;color:#0B1A3A;font-size:15px;font-weight:bold;text-decoration:none;border-radius:8px">' + esc(m.button[0]) + '</a>'
    + (m.link ? '<p style="margin:16px 0 0;font-size:14px"><a href="' + esc(m.link[1]) + '" style="color:#1D4ED8">' + esc(m.link[0]) + '</a></p>' : '')
    + '</td></tr><tr><td style="padding:16px 28px;border-top:1px solid #E2E8F0;font-size:12px;line-height:1.6;color:#64748B">' + esc(foot).replace(/\n/g, '<br>') + '</td></tr></table></div>';
  if (prop('ZOHO_READY')) {
    try { sendViaZoho(m.to, m.subject, html); return 'Zoho'; }
    catch (err) {
      if (!m.backup) throw err; // a client should only ever hear from hello@edubate.in
      console.error(err);
    }
  }
  MailApp.sendEmail({ to: m.to, replyTo: m.replyTo, name: SENDER_NAME, subject: m.subject, body: text, htmlBody: html });
  return 'Google';
}

// ---------- Zoho Mail ----------
// Run once, after adding ZOHO_CLIENT_ID, ZOHO_CLIENT_SECRET and ZOHO_GRANT_CODE to the Script Properties.
// It sends a test email from hello@edubate.in to itself, and only switches to Zoho if that works.
function zohoConnect() {
  var props = PropertiesService.getScriptProperties();
  if (!prop('ZOHO_CLIENT_ID') || !prop('ZOHO_CLIENT_SECRET')) throw new Error('Add ZOHO_CLIENT_ID and ZOHO_CLIENT_SECRET in Project Settings > Script Properties.');
  if (prop('ZOHO_GRANT_CODE')) {
    var d = zohoToken({ grant_type: 'authorization_code', code: prop('ZOHO_GRANT_CODE') });
    if (!d.refresh_token) throw new Error('Zoho gave no refresh token. Generate a new code and try again.');
    props.setProperty('ZOHO_REFRESH_TOKEN', d.refresh_token);
    props.deleteProperty('ZOHO_GRANT_CODE');
  } else if (!prop('ZOHO_REFRESH_TOKEN')) {
    throw new Error('Add ZOHO_GRANT_CODE in Project Settings > Script Properties.');
  }
  props.deleteProperty('ZOHO_READY');

  var res = zohoCall('get', '');
  var account = (res.data || []).filter(function (a) { return JSON.stringify([a.primaryEmailAddress, a.mailboxAddress, a.emailAddress]).toLowerCase().indexOf('"' + REPLY_TO + '"') > -1; })[0];
  if (!account) throw new Error('This Zoho login does not have ' + REPLY_TO + '. Sign in to Zoho as ' + REPLY_TO + ', generate a new code and try again.');
  props.setProperty('ZOHO_ACCOUNT_ID', String(account.accountId));
  sendViaZoho(REPLY_TO, 'Edubate website emails are connected', '<p>This test email was sent through Zoho. Website emails will now come from ' + REPLY_TO + '.</p>');
  props.setProperty('ZOHO_READY', 'yes');
  console.log('Connected. Website emails will now be sent from ' + REPLY_TO + '. Check that inbox for the test email.');
}

// Run this to go back to sending from the Google account
function zohoTurnOff() { PropertiesService.getScriptProperties().deleteProperty('ZOHO_READY'); }

function sendViaZoho(to, subject, html) {
  zohoCall('post', '/' + prop('ZOHO_ACCOUNT_ID') + '/messages', { fromAddress: REPLY_TO, toAddress: to, subject: subject, content: html, mailFormat: 'html', encoding: 'UTF-8' });
}

function zohoCall(method, path, body) {
  var res, code;
  for (var i = 0; i < 2; i++) {
    var o = { method: method, headers: { Authorization: 'Zoho-oauthtoken ' + zohoAccess(i > 0) }, muteHttpExceptions: true };
    if (body) { o.contentType = 'application/json'; o.payload = JSON.stringify(body); }
    res = UrlFetchApp.fetch('https://mail.zoho.' + ZOHO_DC + '/api/accounts' + path, o);
    code = res.getResponseCode();
    if (code !== 401) break; // 401: the saved access token stopped working, so get a new one and try once more
  }
  if (code >= 300) throw new Error('Zoho refused the request (' + code + '): ' + res.getContentText().slice(0, 500));
  return JSON.parse(res.getContentText() || '{}');
}

function zohoAccess(fresh) {
  var saved = CacheService.getScriptCache().get('zoho_access');
  return !fresh && saved ? saved : zohoToken({ grant_type: 'refresh_token', refresh_token: prop('ZOHO_REFRESH_TOKEN') }).access_token;
}

function zohoToken(o) {
  o.client_id = prop('ZOHO_CLIENT_ID');
  o.client_secret = prop('ZOHO_CLIENT_SECRET');
  var res = UrlFetchApp.fetch('https://accounts.zoho.' + ZOHO_DC + '/oauth/v2/token', { method: 'post', payload: o, muteHttpExceptions: true });
  var d = {};
  try { d = JSON.parse(res.getContentText()); } catch (err) { /* not JSON: reported below */ }
  if (!d.access_token) {
    var why = d.error || 'status ' + res.getResponseCode();
    throw new Error('Zoho sign-in failed: ' + why + (why === 'invalid_code' ? '. The code expired or was already used. Generate a new one and run zohoConnect straight away.'
      : /invalid_client/.test(why) ? '. Check the client ID and secret were copied in full from https://api-console.zoho.' + ZOHO_DC : ''));
  }
  CacheService.getScriptCache().put('zoho_access', d.access_token, 3000); // Zoho's tokens last an hour
  return d;
}

function prop(name) { return String(PropertiesService.getScriptProperties().getProperty(name) || '').trim(); }

function esc(v) { return String(v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
function oneLine(v) { return v.replace(/\s+/g, ' ').slice(0, 200); }
// The form is public, so a "name" that looks like a link or advert is not repeated in the email we send out
function safeName(v) { return v.length > 60 || /[\/:@]|www\.|\.[a-z]{2,}/i.test(v) ? 'there' : oneLine(v); }
