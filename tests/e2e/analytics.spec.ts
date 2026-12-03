import { siteConfig, siteUrl } from '../../src/site.config';
import { expect, test } from './test';

const local = `http://localhost:${process.env.E2E_PORT ?? 8788}`;
const beaconUrl = 'https://static.cloudflareinsights.com/beacon.min.js';
const beacon = `script[src="${beaconUrl}"]`;

for (const [origin, shouldCollect] of [
  [local, false],
  [local.replace('localhost', '127.0.0.1'), false],
  [`https://preview.${siteConfig.domain}`, false],
  [siteUrl, true],
  [`https://www.${siteConfig.domain}`, true],
] as const) {
  test.describe(origin, () => {
    test.use({ baseURL: origin });

    test(`방문 통계 비콘을 ${shouldCollect ? '바깥 페이지에서만 받는다' : '요청하지 않는다'}`, async ({
      page,
    }) => {
      if (origin !== local) {
        // 주소창과 CSP는 실제 주소 그대로 두고, 페이지와 정적 파일은 같은 로컬 빌드에서 받는다.
        await page.route(`${origin}/**`, async (route) => {
          const url = new URL(route.request().url());
          const response = await route.fetch({ url: local + url.pathname + url.search });
          await route.fulfill({ response });
        });
      }
      const requests: string[] = [];
      page.on('request', (request) => {
        if (request.url() === beaconUrl) requests.push(request.url());
      });
      await page.goto('/en/pdf/view/');

      expect(requests).toEqual(shouldCollect ? [beaconUrl] : []);
      await expect(page.locator(beacon)).toHaveCount(shouldCollect ? 1 : 0);
      if (shouldCollect) {
        await expect(page.locator(beacon)).toHaveAttribute(
          'data-cf-beacon',
          JSON.stringify({ token: siteConfig.analytics.cloudflareToken }),
        );
      }
      await expect(page.frameLocator('iframe[data-tool-frame]').locator(beacon)).toHaveCount(0);
    });
  });
}
