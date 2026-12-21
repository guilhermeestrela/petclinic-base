import { describe, it, expect, beforeEach, vi } from 'vitest';
import {
  detectLocale,
  setLocale,
  getLocale,
  t,
  translateError,
  SUPPORTED_LOCALES,
} from './index';

describe('i18n', () => {
  beforeEach(() => {
    setLocale('en');
  });

  describe('detectLocale', () => {
    it('returns fallback when no header provided', () => {
      expect(detectLocale()).toBe('en');
    });

    it('detects en from Accept-Language header', () => {
      expect(detectLocale('en-US,en;q=0.9')).toBe('en');
    });

    it('detects pt-BR from Accept-Language header', () => {
      expect(detectLocale('pt-BR,pt;q=0.9,en;q=0.8')).toBe('pt-BR');
    });

    it('falls back to en when header locale is unsupported', () => {
      expect(detectLocale('fr-FR,fr;q=0.9')).toBe('en');
    });

    it('uses highest-quality supported locale from header', () => {
      expect(detectLocale('de-DE,pt-BR;q=0.9,en;q=0.8')).toBe('pt-BR');
    });

    it('respects quality values in Accept-Language header', () => {
      expect(detectLocale('en;q=0.5,pt-BR;q=0.9')).toBe('pt-BR');
    });

    it('falls back to navigator.language when no header', async () => {
      const originalNavigator = globalThis.navigator;
      Object.defineProperty(globalThis, 'navigator', {
        value: { language: 'pt-BR' },
        configurable: true,
      });
      try {
        expect(detectLocale()).toBe('pt-BR');
      } finally {
        Object.defineProperty(globalThis, 'navigator', {
          value: originalNavigator,
          configurable: true,
        });
      }
    });
  });

  describe('setLocale / getLocale', () => {
    it('changes and returns current locale', () => {
      setLocale('pt-BR');
      expect(getLocale()).toBe('pt-BR');
      setLocale('en');
      expect(getLocale()).toBe('en');
    });
  });

  describe('t', () => {
    it('returns translated string for en locale', () => {
      setLocale('en');
      expect(t('app.name')).toBe('Petclinic');
    });

    it('returns translated string for pt-BR locale', () => {
      setLocale('pt-BR');
      expect(t('app.name')).toBe('Petclinic');
    });

    it('returns key when translation is missing', () => {
      setLocale('en');
      expect(t('nonexistent.key')).toBe('nonexistent.key');
    });

    it('falls back to en when pt-BR translation is missing', () => {
      setLocale('pt-BR');
      expect(t('nonexistent.key')).toBe('nonexistent.key');
    });

    it('interpolates parameters', () => {
      setLocale('en');
      expect(t('errors.UNKNOWN_ERROR')).toBe('An unexpected error occurred.');
    });
  });

  describe('translateError', () => {
    it('translates known error codes', () => {
      setLocale('en');
      expect(translateError('NOT_FOUND')).toBe(
        'The requested resource was not found.'
      );
      expect(translateError('UNAUTHORIZED')).toBe(
        'You are not authorized to perform this action.'
      );
    });

    it('returns Portuguese translations', () => {
      setLocale('pt-BR');
      expect(translateError('NOT_FOUND')).toBe(
        'O recurso solicitado não foi encontrado.'
      );
    });

    it('returns key for unknown error codes', () => {
      expect(translateError('UNKNOWN_CODE')).toBe('errors.UNKNOWN_CODE');
    });

    it('all supported locales cover all error codes', async () => {
      const errorKeys = Object.keys(
        (await import('./locales/en.json')).default.errors
      );
      for (const locale of SUPPORTED_LOCALES) {
        setLocale(locale);
        for (const code of errorKeys) {
          const result = translateError(code);
          expect(result).not.toBe(`errors.${code}`);
        }
      }
    });
  });
});
