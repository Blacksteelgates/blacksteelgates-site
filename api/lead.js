// Vercel function: receives the website contact form, saves the lead to the
// Supabase logbook, and emails the owner through Resend.
//
// Settings live in Vercel > Project > Settings > Environment Variables:
//   SUPABASE_URL                https://xxxx.supabase.co
//   SUPABASE_SECRET_KEY         Supabase secret key (sb_secret_...) or legacy service_role key. Never put this in the website files.
//   RESEND_API_KEY              re_...
//   LEAD_TO                     where lead emails go, e.g. jorgemanube@hotmail.com (comma-separate for several)
//   LEAD_FROM                   sender, e.g. "Black Steel Gates Website <leads@blacksteelgates.com>"
//   BUSINESS_NAME               e.g. Black Steel Gates
//   LOGBOOK_URL                 e.g. https://blacksteelgates.com/logbook

const clean = (v, max) => String(v ?? '').replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '').trim().slice(0, max);
const esc = v => String(v).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).json({ ok: false, error: 'POST only' });

  let b = req.body;
  if (typeof b === 'string') { try { b = JSON.parse(b); } catch { b = {}; } }
  b = b || {};

  // Spam traps: hidden "company" field filled in, or form sent faster than a person could type.
  if (clean(b.company, 200) || Number(b.elapsed) < 3000) return res.status(200).json({ ok: true });

  const lead = {
    name: clean(b.name, 100),
    phone: clean(b.phone, 30),
    email: clean(b.email, 200),
    service: clean(b.service, 100),
    city: clean(b.city, 100),
    message: clean(b.message, 3000),
    contact_pref: clean(b.contact_pref, 20),
    source_page: clean(b.page, 300)
  };
  if (!lead.name || !lead.message) return res.status(400).json({ ok: false, error: 'Name and project details are required.' });
  if (!lead.phone && !lead.email) return res.status(400).json({ ok: false, error: 'Add a phone number or email.' });
  if (lead.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(lead.email)) return res.status(400).json({ ok: false, error: 'That email address looks incomplete.' });

  const E = process.env;
  let saved = false, emailed = false;

  // 1) Save to the logbook
  try {
    const r = await fetch(`${E.SUPABASE_URL}/rest/v1/leads`, {
      method: 'POST',
      headers: {
        apikey: E.SUPABASE_SECRET_KEY,
        Authorization: `Bearer ${E.SUPABASE_SECRET_KEY}`,
        'Content-Type': 'application/json',
        Prefer: 'return=minimal'
      },
      body: JSON.stringify(lead)
    });
    saved = r.ok;
    if (!r.ok) console.error('Supabase insert failed', r.status, await r.text());
  } catch (err) { console.error('Supabase error', err); }

  // 2) Email the owner
  try {
    const rows = [['Name', lead.name], ['Phone', lead.phone], ['Email', lead.email], ['Needs', lead.service], ['City', lead.city], ['Prefers', lead.contact_pref], ['Details', lead.message]]
      .filter(([, v]) => v);
    const html = `<div style="font-family:Arial,sans-serif;font-size:15px;color:#111">
      <h2 style="margin:0 0 12px">New request from your website</h2>
      <table cellpadding="6" style="border-collapse:collapse">${rows.map(([k, v]) => `<tr><td style="color:#666;vertical-align:top">${k}</td><td style="white-space:pre-wrap">${esc(v)}</td></tr>`).join('')}</table>
      ${lead.phone ? `<p><a href="sms:${esc(lead.phone)}">Text ${esc(lead.name)}</a> · <a href="tel:${esc(lead.phone)}">Call ${esc(lead.name)}</a></p>` : ''}
      ${E.LOGBOOK_URL ? `<p><a href="${esc(E.LOGBOOK_URL)}">Open your lead logbook</a></p>` : ''}
      ${saved ? '' : '<p style="color:#a00">Note: this lead could not be saved to the logbook. Keep this email.</p>'}
    </div>`;
    const text = rows.map(([k, v]) => `${k}: ${v}`).join('\n') + (E.LOGBOOK_URL ? `\n\nLogbook: ${E.LOGBOOK_URL}` : '');
    const r = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${E.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: E.LEAD_FROM,
        to: String(E.LEAD_TO || '').split(',').map(s => s.trim()).filter(Boolean),
        reply_to: lead.email || undefined,
        subject: `New lead: ${lead.name}${lead.service ? ' – ' + lead.service : ''}`,
        html, text
      })
    });
    emailed = r.ok;
    if (!r.ok) console.error('Resend failed', r.status, await r.text());
  } catch (err) { console.error('Resend error', err); }

  if (!saved && !emailed) return res.status(502).json({ ok: false, error: 'Could not send right now.' });
  return res.status(200).json({ ok: true });
};
