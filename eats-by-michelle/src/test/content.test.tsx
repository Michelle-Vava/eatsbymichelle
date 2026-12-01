import { readFileSync } from 'fs';
import { render } from '../entry-server';

const html = render();
const shell = readFileSync('index.html', 'utf8');
const text = (html + shell).toLowerCase();

describe('site content matches how the business works today', () => {
  it.each(['$23', '1x or 2x', 'cancel anytime', 'gmail', 'waitlist', 'no seafood', 'ea580c', 'eatsby.michelle'])(
    'does not mention %s',
    (phrase) => {
      expect(text).not.toContain(phrase);
    },
  );

  it('shows the 2027 notice before anything else', () => {
    const firstText = html.replace(/<!--.*?-->/g, '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
    expect(firstText.startsWith('Weekly meal prep returns in 2027')).toBe(true);
  });

  it.each([
    '$20',
    '$25',
    '$30',
    '$10 per order',
    'Saturday 12pm',
    'Sunday by 5pm',
    'May contain allergens: dairy, gluten.',
    'No Boring Chicken Breast',
    'Customized to You',
    'Oxtail and jollof rice',
    'Caribbean',
    'Mediterranean',
  ])('mentions %s', (phrase) => {
    expect(html).toContain(phrase.replace('&', '&amp;'));
  });

  it('links to the right Instagram and phone number', () => {
    expect(html).toContain('href="https://www.instagram.com/eats.bymichelle/"');
    expect(html).toContain('href="tel:+19023188172"');
  });
});
