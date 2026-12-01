import { DurableObject } from 'cloudflare:workers';

const API_PORT = 4000;
const HEALTH_PATH = '/api/v1/health';
const ACCOUNT_PATHS = new Set([
  '/api/v1/auth/register',
  '/api/v1/auth/register/send-code',
  '/api/v1/auth/register/check-code',
  '/api/v1/auth/login',
  '/api/v1/auth/refresh',
  '/api/v1/uploads/images',
  '/api/v1/ads/vehicle',
  '/api/v1/ads/latest',
  '/api/v1/ads/search',
  '/api/v1/locations/governorates',
  '/api/v1/vehicles/brands',
]);
const IDLE_TIMEOUT_MS = 120_000;

export class SooqJordanApi extends DurableObject {
  starting;
  monitoring;
  ready = false;

  async fetch(request) {
    const container = this.ctx.container;
    if (!container.running || !this.ready) {
      this.starting ??= this.waitForApi(container).then(() => {
        this.ready = true;
      }).finally(() => {
        this.starting = undefined;
      });
      await this.starting;
    }

    const url = new URL(request.url);
    url.protocol = 'http:';
    url.host = 'container';
    const forwarded = new Request(url, request);
    forwarded.headers.delete('host');
    return container.getTcpPort(API_PORT).fetch(forwarded);
  }

  async waitForApi(container) {
    if (!container.running) {
      const { DATABASE_URL, JWT_ACCESS_SECRET, JWT_REFRESH_SECRET } = this.env;
      if (!DATABASE_URL || !JWT_ACCESS_SECRET || !JWT_REFRESH_SECRET) {
        throw new Error('API database or token credentials are missing.');
      }

      container.start({
        image: container.images.advertiserProfile,
        instance: 'basic',
        enableInternet: true,
        env: {
          API_PORT: String(API_PORT),
          DATABASE_URL,
          JWT_ACCESS_SECRET,
          JWT_REFRESH_SECRET,
          MIGRATION_DATABASE_URL: this.env.MIGRATION_DATABASE_URL ?? '',
          REQUIRE_REGISTRATION_EMAIL_CODE: this.env.REQUIRE_REGISTRATION_EMAIL_CODE ?? 'false',
          REGISTRATION_EMAIL_CODE_SECRET: this.env.REGISTRATION_EMAIL_CODE_SECRET ?? '',
          REGISTRATION_EMAIL_FROM: this.env.REGISTRATION_EMAIL_FROM ?? '',
          REGISTRATION_EMAIL_TEST_RECIPIENT: this.env.REGISTRATION_EMAIL_TEST_RECIPIENT ?? '',
          RESEND_API_KEY: this.env.RESEND_API_KEY ?? '',
          S3_ENDPOINT: this.env.S3_ENDPOINT ?? '',
          S3_REGION: this.env.S3_REGION ?? '',
          S3_BUCKET: this.env.S3_BUCKET ?? '',
          S3_ACCESS_KEY_ID: this.env.S3_ACCESS_KEY_ID ?? '',
          S3_SECRET_ACCESS_KEY: this.env.S3_SECRET_ACCESS_KEY ?? '',
          S3_PUBLIC_URL: this.env.S3_PUBLIC_URL ?? '',
          CHAT_OWNER_USER_ID: this.env.CHAT_OWNER_USER_ID ?? '',
          CORS_ORIGINS: 'https://www.sooqjordan.com,https://sooqjordan.com',
        },
      });
    }

    this.monitoring ??= container.monitor().catch(() => {
      console.error('The registration API container exited unexpectedly.');
    }).finally(() => {
      this.ready = false;
      this.monitoring = undefined;
    });
    this.ctx.waitUntil(this.monitoring);
    await container.setInactivityTimeout(IDLE_TIMEOUT_MS);
    const port = container.getTcpPort(API_PORT);
    for (let attempt = 0; attempt < 50 && container.running; attempt++) {
      try {
        const response = await port.fetch(`http://container${HEALTH_PATH}`, {
          signal: AbortSignal.timeout(1000),
        });
        const result = response.ok ? await response.json() : null;
        if (result?.databaseConnected) return;
      } catch {
        // Connection attempts may fail while the container starts.
      }
      await scheduler.wait(500);
    }
    throw new Error('Registration API failed its readiness check.');
  }
}

export default {
  async fetch(request, env) {
    const { pathname } = new URL(request.url);
    const adDetails = /^\/api\/v1\/ads\/[\da-f-]{36}$/i.test(pathname);
    const chat = /^\/api\/v1\/chat\/(?:conversations(?:\/[\da-f-]{36}\/messages)?|ads\/[\da-f-]{36}(?:\/messages)?)$/i.test(pathname);
    if (pathname !== HEALTH_PATH && !ACCOUNT_PATHS.has(pathname) && !adDetails && !chat) {
      return new Response('Not found', { status: 404 });
    }

    try {
      const instanceName = env.S3_BUCKET
        ? 'production-marketplace-advertiser-profile-media'
        : 'production-marketplace-advertiser-profile';
      const registrationMode = env.REQUIRE_REGISTRATION_EMAIL_CODE === 'true' ? '-verified-email' : '';
      return await env.API.getByName(`${instanceName}${registrationMode}`).fetch(request);
    } catch {
      return Response.json({ message: 'الخدمة غير متاحة مؤقتًا' }, {
        status: 503,
        headers: { 'Cache-Control': 'no-store' },
      });
    }
  },
};
