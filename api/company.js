const UPSTREAM = 'https://india-company-master-api.vercel.app';
const CIN_RE = /^[LU][0-9]{5}[A-Z]{2}[0-9]{4}[A-Z]{3}[0-9]{6}$/;
const LLPIN_RE = /^[A-Z]{3}-[0-9]{4}$/;

module.exports = async function companyLookup(req, res) {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.setHeader('Allow', 'GET, HEAD');
    return res.status(405).json({ success: false, error: { code: 'METHOD_NOT_ALLOWED', message: 'Use GET.' } });
  }

  const rawId = Array.isArray(req.query?.id) ? req.query.id[0] : req.query?.id;
  const id = String(rawId || '').trim().toUpperCase();
  if (!CIN_RE.test(id) && !LLPIN_RE.test(id)) {
    res.setHeader('Cache-Control', 'no-store');
    return res.status(400).json({
      success: false,
      error: { code: 'INVALID_IDENTIFIER', message: 'Enter a valid 21-character CIN or AAA-1234 LLPIN.' },
    });
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 15000);
  try {
    const upstream = await fetch(`${UPSTREAM}/v1/company/${encodeURIComponent(id)}`, {
      method: 'GET',
      headers: { Accept: 'application/json' },
      signal: controller.signal,
    });
    const body = await upstream.text();
    res.setHeader('Content-Type', upstream.headers.get('content-type') || 'application/json; charset=utf-8');
    res.setHeader('X-Company-Lookup-Proxy', 'vercel-function');
    res.setHeader('X-Company-Lookup-Cache', 'MISS');
    for (const name of ['retry-after', 'ratelimit-limit', 'ratelimit-remaining', 'ratelimit-reset']) {
      const value = upstream.headers.get(name);
      if (value) res.setHeader(name, value);
    }

    if (upstream.status === 200) {
      // Cache successful public master-data responses at Vercel's shared edge.
      res.setHeader('Cache-Control', 'public, max-age=0, s-maxage=21600, stale-while-revalidate=86400');
    } else if (upstream.status === 404) {
      res.setHeader('Cache-Control', 'public, max-age=0, s-maxage=1800, stale-while-revalidate=3600');
    } else {
      res.setHeader('Cache-Control', 'no-store');
    }
    res.status(upstream.status);
    if (req.method === 'HEAD') return res.end();
    return res.send(body);
  } catch (error) {
    res.setHeader('Cache-Control', 'no-store');
    const timedOut = error && error.name === 'AbortError';
    return res.status(502).json({
      success: false,
      error: {
        code: timedOut ? 'UPSTREAM_TIMEOUT' : 'UPSTREAM_UNREACHABLE',
        message: timedOut
          ? 'The company-data provider did not respond within 15 seconds.'
          : 'The Vercel lookup route could not reach the company-data provider. The checker will try the direct provider connection next.',
      },
    });
  } finally {
    clearTimeout(timeout);
  }
};
