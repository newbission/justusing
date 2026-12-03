/**
 * 로고·아이콘·링크 미리보기 이미지 E2E. 주소가 깨져도 화면에는 티가 나지 않아 따로 확인한다.
 */
import { siteUrl } from '../../src/site.config';
import { expect, test } from './test';

const FILES = [
  ['/favicon.svg', 'image/svg+xml'],
  ['/favicon.ico', 'image/'],
  ['/apple-touch-icon.png', 'image/png'],
  ['/og.png', 'image/png'],
  ['/brand/mark.svg', 'image/svg+xml'],
  ['/brand/lockup-light.svg', 'image/svg+xml'],
  ['/brand/lockup-dark.svg', 'image/svg+xml'],
  ['/brand/mark-512.png', 'image/png'],
  ['/brand/lockup-light.png', 'image/png'],
  ['/brand/lockup-dark.png', 'image/png'],
] as const;

for (const [path, type] of FILES) {
  test(`${path}를 이미지로 내려준다`, async ({ request }) => {
    const response = await request.get(path);
    expect(response.status()).toBe(200);
    expect(response.headers()['content-type']).toContain(type);
  });
}

test('페이지 머리말이 아이콘과 링크 미리보기 이미지를 가리킨다', async ({ page }) => {
  await page.goto('/en/pdf/merge/');
  const head = page.locator('head');
  await expect(head.locator('link[rel="icon"][type="image/svg+xml"]')).toHaveAttribute(
    'href',
    '/favicon.svg',
  );
  await expect(head.locator('link[rel="apple-touch-icon"]')).toHaveAttribute(
    'href',
    '/apple-touch-icon.png',
  );
  const og = await head.locator('meta[property="og:image"]').getAttribute('content');
  expect(new URL(og!).origin).toBe(siteUrl);
  expect(new URL(og!).pathname).not.toBe('/og.png');
  await expect(head.locator('meta[name="twitter:card"]')).toHaveAttribute(
    'content',
    'summary_large_image',
  );
});

test('검색과 공유용 대표 그림이 해당 작업을 보여주고 실제 크기와 일치한다', async ({ page }) => {
  const urls = new Map<string, string>();
  for (const path of [
    '/',
    '/pdf/merge/',
    '/text/',
    '/en/guide/video/',
    '/en/pdf/merge/',
    '/guide/remove-background/',
    '/privacy/',
  ]) {
    await page.goto(path);
    const head = page.locator('head');
    const url = new URL((await head.locator('meta[property="og:image"]').getAttribute('content'))!);
    expect(url.origin).toBe(siteUrl);
    if (path === '/privacy/') {
      expect(url.pathname).toBe('/og.png');
      continue;
    }
    urls.set(path, url.href);
    const schema = await page.locator('script[type="application/ld+json"]').allTextContents();
    for (const block of schema.map((text) => JSON.parse(text))) {
      if (['Article', 'WebApplication'].includes(block['@type']))
        expect(block.image).toBe(url.href);
    }
    expect(url.pathname).not.toBe('/og.png');
    const width = Number(
      await head.locator('meta[property="og:image:width"]').getAttribute('content'),
    );
    const height = Number(
      await head.locator('meta[property="og:image:height"]').getAttribute('content'),
    );
    const alt = await head.locator('meta[property="og:image:alt"]').getAttribute('content');
    expect(alt?.trim()).toBeTruthy();
    expect(alt).not.toBe('justusing');
    const actual = await page.evaluate(async (src) => {
      const image = new Image();
      image.src = src;
      await image.decode();
      return [image.naturalWidth, image.naturalHeight];
    }, url.pathname);
    expect([width, height]).toEqual(actual);
    await expect(head.locator('meta[name="robots"]')).toHaveAttribute(
      'content',
      /max-image-preview:large/,
    );
  }
  expect(urls.get('/')).not.toBe(urls.get('/pdf/merge/'));
  expect(urls.get('/pdf/merge/')).not.toBe(urls.get('/en/pdf/merge/'));
  expect(urls.get('/guide/remove-background/')).not.toBe(urls.get('/'));
});

test('머리글 로고가 홈으로 가는 이름 있는 링크다', async ({ page }) => {
  await page.goto('/pdf/');
  const logo = page.getByRole('link', { name: 'justusing' }).first();
  await expect(logo).toHaveAttribute('href', '/');
  await expect(logo.locator('svg')).toBeVisible();
});
