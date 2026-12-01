import { test, expect, type Page } from '@playwright/test';

const sections = [
  { id: 'about', label: 'About' },
  { id: 'food', label: 'The food' },
  { id: 'meal-prep', label: 'Meal prep' },
  { id: 'catering', label: 'Catering' },
  { id: 'contact', label: 'Contact' },
];

/** The nav bar that is visible at this screen size. */
const navBar = (page: Page, isMobile: boolean) =>
  page.getByRole('navigation', { name: isMobile ? 'Sections' : 'Main' });

/** Scroll the whole page slowly so lazy images load and reveals fire. */
async function scrollThrough(page: Page) {
  const height = await page.evaluate(() => document.body.scrollHeight);
  for (let y = 0; y <= height; y += 400) {
    await page.mouse.wheel(0, 400);
    await page.waitForTimeout(60);
  }
  await page.waitForTimeout(1200);
}

test.describe('page basics', () => {
  test('loads with no errors, 2027 notice first, no splash screen', async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (e) => errors.push(e.message));
    page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));

    await page.goto('/');
    await expect(page).toHaveTitle(/Eats by Michelle/);
    const first = page.locator('#top > *').first();
    await expect(first).toContainText('Weekly meal prep returns in 2027');
    await expect(first).toBeInViewport();
    await expect(page.getByText('Experience the taste')).toHaveCount(0);
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Comfort food, elevated.');

    await scrollThrough(page);
    expect(errors, errors.join('\n')).toEqual([]);
  });

  test('full text is in the HTML even without JavaScript', async ({ browser }) => {
    const ctx = await browser.newContext({ javaScriptEnabled: false });
    const page = await ctx.newPage();
    await page.goto('/');
    await expect(page.getByRole('heading', { name: 'How weekly meal prep works' })).toBeVisible();
    await expect(page.getByText('$20', { exact: true })).toBeVisible();
    await expect(page.getByText('Oxtail and jollof rice')).toBeVisible();
    await ctx.close();
  });

  test('no sideways scrolling', async ({ page }) => {
    await page.goto('/');
    await scrollThrough(page);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect(overflow).toBeLessThanOrEqual(0);
  });

  test('every image loads', async ({ page }) => {
    await page.goto('/');
    await scrollThrough(page);
    const broken = await page.$$eval('img', (imgs) =>
      imgs.filter((i) => !i.complete || i.naturalWidth === 0).map((i) => i.currentSrc || i.src),
    );
    expect(broken).toEqual([]);
  });
});

test.describe('navigation', () => {
  for (const s of sections) {
    test(`clicking "${s.label}" scrolls there and highlights it`, async ({ page, isMobile }) => {
      await page.goto('/');
      const link = navBar(page, isMobile).getByRole('link', { name: s.label, exact: true });
      await link.click();
      await expect(page.locator(`#${s.id}`)).toBeInViewport();
      await expect(link).toHaveAttribute('aria-current', 'location');
      await expect(link).toHaveClass(/is-active/);
      // Only one link is highlighted at a time.
      await expect(navBar(page, isMobile).locator('[aria-current]')).toHaveCount(1);
      // The gold underline is actually drawn.
      await expect
        .poll(() => link.evaluate((el) => getComputedStyle(el, '::after').transform))
        .toBe('matrix(1, 0, 0, 1, 0, 0)');
    });
  }

  test('highlight follows you while scrolling, and clears at the top', async ({ page, isMobile }) => {
    await page.goto('/');
    const bar = navBar(page, isMobile);
    await expect(bar.locator('[aria-current]')).toHaveCount(0);

    await page.locator('#catering').evaluate((el) => el.scrollIntoView({ block: 'center', behavior: 'instant' }));
    await expect(bar.getByRole('link', { name: 'Catering' })).toHaveAttribute('aria-current', 'location');

    await page.locator('#about').evaluate((el) => el.scrollIntoView({ block: 'start', behavior: 'instant' }));
    await expect(bar.getByRole('link', { name: 'About' })).toHaveAttribute('aria-current', 'location');

    await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
    await expect(bar.locator('[aria-current]')).toHaveCount(0);
  });

  test('"See the food" button goes to the menu', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('link', { name: 'See the food' }).click();
    await expect(page.getByRole('heading', { name: 'Favourites people ask for' })).toBeInViewport();
  });

  test('old page URLs land on the right section', async ({ page }) => {
    await page.goto('/meal-prep/');
    await expect(page).toHaveURL(/\/#meal-prep$/);
    await expect(page.locator('#meal-prep')).toBeInViewport();
  });
});

test.describe('motion', () => {
  test('hero photos crossfade and the ribbon glides', async ({ page }) => {
    await page.goto('/');
    const running = (sel: string) =>
      page.$$eval(sel, (els) => els.flatMap((e) => e.getAnimations()).filter((a) => a.playState === 'running').length);
    expect(await running('.hero-slide')).toBe(4);
    expect(await running('.ribbon-track')).toBe(1);

    // The ribbon really moves.
    const x1 = await page.locator('.ribbon-track').evaluate((el) => new DOMMatrix(getComputedStyle(el).transform).m41);
    await page.waitForTimeout(800);
    const x2 = await page.locator('.ribbon-track').evaluate((el) => new DOMMatrix(getComputedStyle(el).transform).m41);
    expect(x2).toBeLessThan(x1);
  });

  test('text and cards rise into view as you scroll', async ({ page }) => {
    await page.goto('/');
    const heading = page.getByRole('heading', { name: 'Cooking for a crowd' });
    const wrapper = heading.locator('xpath=ancestor::div[contains(@class,"reveal")][1]');
    await expect(wrapper).not.toHaveClass(/\bin\b/);
    expect(Number(await wrapper.evaluate((el) => getComputedStyle(el).opacity))).toBeLessThan(0.1);

    await heading.scrollIntoViewIfNeeded();
    await expect(wrapper).toHaveClass(/\bin\b/);
    await expect.poll(() => wrapper.evaluate((el) => Number(getComputedStyle(el).opacity))).toBe(1);
  });

  test('reduced-motion visitors see everything, nothing animates', async ({ browser }) => {
    const ctx = await browser.newContext({ reducedMotion: 'reduce' });
    const page = await ctx.newPage();
    await page.goto('/');
    const hidden = await page.$$eval('.reveal', (els) => els.filter((e) => getComputedStyle(e).opacity !== '1').length);
    expect(hidden).toBe(0);
    const anims = await page.evaluate(() => document.getAnimations().filter((a) => a.playState === 'running').length);
    expect(anims).toBe(0);
    await ctx.close();
  });
});

test.describe('photo viewer', () => {
  test('opens, steps through photos, and closes', async ({ page, isMobile }) => {
    await page.goto('/');
    const first = page.getByRole('button', { name: /^View photo:/ }).first();
    await first.scrollIntoViewIfNeeded();
    await first.click();

    const dialog = page.getByRole('dialog', { name: 'Photo viewer' });
    await expect(dialog).toBeVisible();
    await expect(dialog).toContainText('1 / 12');

    await dialog.getByRole('button', { name: 'Next photo' }).click();
    await expect(dialog).toContainText('2 / 12');
    await dialog.getByRole('button', { name: 'Previous photo' }).click();
    await dialog.getByRole('button', { name: 'Previous photo' }).click();
    await expect(dialog).toContainText('12 / 12'); // wraps around

    if (!isMobile) {
      await page.keyboard.press('ArrowRight');
      await expect(dialog).toContainText('1 / 12');
    }
    const img = dialog.locator('img');
    await expect.poll(() => img.evaluate((i: HTMLImageElement) => i.naturalWidth)).toBeGreaterThan(0);

    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();

    await first.click();
    await dialog.getByRole('button', { name: 'Close' }).click();
    await expect(dialog).toBeHidden();
  });
});

test.describe('contact links', () => {
  test('Instagram and phone links all point to the right place', async ({ page }) => {
    await page.goto('/');
    const insta = await page.$$eval('a[href*="instagram.com"]', (as) => as.map((a) => a.getAttribute('href')));
    expect(insta.length).toBeGreaterThan(3);
    expect(new Set(insta)).toEqual(new Set(['https://www.instagram.com/eats.bymichelle/']));

    const tel = await page.$$eval('a[href^="tel:"]', (as) => as.map((a) => a.getAttribute('href')));
    expect(tel).toEqual(['tel:+19023188172']);

    await expect(page.locator('a[href^="mailto:"]')).toHaveCount(0);
    await expect(page.locator('body')).not.toContainText(/gmail/i);
  });

  test('every in-page link has a target', async ({ page }) => {
    await page.goto('/');
    const missing = await page.$$eval('a[href^="#"]', (as) =>
      as.map((a) => a.getAttribute('href')!.slice(1)).filter((id) => !document.getElementById(id)),
    );
    expect(missing).toEqual([]);
  });
});
