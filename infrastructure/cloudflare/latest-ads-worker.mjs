const publicUrl = 'https://www.sooqjordan.com/api/v1/ads/latest?limit=24';
const snapshotKey = 'latest-active-ads-v1';
const snapshotLifetimeSeconds = 360;

async function saveSnapshot(response, env) {
  const cacheControl = response.headers.get('Cache-Control') ?? '';
  if (response.status !== 200 || /\b(private|no-store)\b/i.test(cacheControl)
      || response.headers.has('Set-Cookie')
      || !response.headers.get('Content-Type')?.includes('application/json')) return;

  const body = await response.json();
  if (!Array.isArray(body)) return;
  const value = JSON.stringify(body);
  if (value.length > 512_000) return;
  await env.SOOQ_LATEST_ADS.put(snapshotKey, value, {
    expirationTtl: snapshotLifetimeSeconds,
  });
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const origin = request.headers.get('Origin');
    if (url.pathname !== '/api/v1/ads/latest') {
      return new Response('Not found', { status: 404 });
    }
    if (request.method !== 'GET' || url.search !== '?limit=24' || request.headers.has('Authorization')
        || (origin && origin !== url.origin)) {
      return env.SOOQ_API.fetch(request);
    }

    let snapshot;
    try {
      snapshot = await env.SOOQ_LATEST_ADS.get(snapshotKey);
    } catch (error) {
      console.warn('Latest ads snapshot read failed', error);
    }
    if (snapshot !== null && snapshot !== undefined) {
      return new Response(snapshot, {
        headers: {
          'Content-Type': 'application/json; charset=utf-8',
          'Cache-Control': 'no-store',
          'X-Sooq-Ads-Source': 'snapshot',
        },
      });
    }

    const response = await env.SOOQ_API.fetch(publicUrl);
    ctx.waitUntil(saveSnapshot(response.clone(), env).catch(error => {
      console.warn('Latest ads snapshot write failed', error);
    }));
    return response;
  },

  async scheduled(_event, env) {
    const response = await env.SOOQ_API.fetch(publicUrl);
    if (!response.ok) throw new Error(`Latest ads API returned ${response.status}`);
    await saveSnapshot(response, env);
  },
};
