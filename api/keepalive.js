// Runs daily on a schedule (see "schedules" in vercel.json) so the free Supabase
// database never sits idle long enough to be paused.
module.exports = async (req, res) => {
  const E = process.env;
  if (!E.CRON_SECRET || req.headers.authorization !== `Bearer ${E.CRON_SECRET}`) return res.status(401).end();
  try {
    const r = await fetch(`${E.SUPABASE_URL}/rest/v1/leads?select=id&limit=1`, {
      headers: { apikey: E.SUPABASE_SECRET_KEY, Authorization: `Bearer ${E.SUPABASE_SECRET_KEY}` }
    });
    return res.status(r.ok ? 200 : 502).json({ ok: r.ok, status: r.status });
  } catch (err) {
    return res.status(502).json({ ok: false });
  }
};
