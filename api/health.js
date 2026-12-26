const UPSTREAM = 'https://india-company-master-api.vercel.app';

module.exports = async function health(req, res) {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.setHeader('Allow', 'GET, HEAD');
    return res.status(405).json({ success: false, message: 'Use GET.' });
  }
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 10000);
  try {
    const upstream = await fetch(`${UPSTREAM}/health`, {
      headers: { Accept: 'application/json' },
      signal: controller.signal,
    });
    const raw = await upstream.text();
    res.setHeader('Cache-Control', 'no-store');
    res.setHeader('Content-Type', upstream.headers.get('content-type') || 'application/json; charset=utf-8');
    res.status(upstream.ok ? 200 : 502);
    if (req.method === 'HEAD') return res.end();
    let parsed;
    try { parsed = JSON.parse(raw); } catch (_) { parsed = raw.slice(0, 500); }
    return res.json({ success: upstream.ok, proxy: 'ok', upstreamStatus: upstream.status, upstream: parsed });
  } catch (error) {
    res.setHeader('Cache-Control', 'no-store');
    return res.status(502).json({ success: false, proxy: 'ok', upstream: 'unreachable', error: error?.name || 'NetworkError' });
  } finally {
    clearTimeout(timer);
  }
};
