import { isLanguage } from './language';

describe('isLanguage', () => {
  it('accepts supported languages', () => {
    expect(isLanguage('pt')).toBe(true);
    expect(isLanguage('en')).toBe(true);
  });

  it('rejects anything else', () => {
    expect(isLanguage('es')).toBe(false);
    expect(isLanguage('PT')).toBe(false);
    expect(isLanguage('')).toBe(false);
    expect(isLanguage(undefined)).toBe(false);
  });
});
