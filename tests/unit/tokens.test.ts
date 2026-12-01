import { describe, expect, it } from 'vitest';
import { tokens } from '../../src/theme/tokens';

describe('design tokens', () => {
  it('T-SETUP-1 matches the foundation colours and accessible sizing from Section 7.1', () => {
    expect(tokens.color.primary).toBe('#526849');
    expect(tokens.color.accent).toBe('#B8805F');
    expect(tokens.color.background).toBe('#FAF8F2');
    expect(tokens.color.text).toBe('#20251F');
    expect(tokens.size.button).toBe('44px');
    expect(tokens.size.touchMin).toBe('44px');
  });

  it('T-SETUP-1 defines the full Phase 1 theme from the Section 7.1 tokens', () => {
    expect(tokens.color).toEqual({
      primary: '#526849',
      primaryHover: '#435639',
      onPrimary: '#FFFFFF',
      accent: '#B8805F',
      background: '#FAF8F2',
      card: '#FFFFFF',
      text: '#20251F',
      textSecondary: '#5F665D',
      error: '#B42318',
      success: '#246B45',
      warning: '#8A5A00',
      border: '#DADFD5',
      inputBorder: '#6F7A6B',
      focusRing: '2px solid #526849',
      focusRingOffset: '2px',
      disabledBg: '#DADFD5',
      disabledText: '#5F665D',
      secondaryHover: '#EEF1EA',
      toastBg: '#20251F',
      toastText: '#FFFFFF',
      offlineBg: '#DADFD5',
      offlineText: '#20251F',
      badge: {
        needsPractice: { text: '#8A5A00', background: '#F6EAD5', icon: 'circle-alert' },
        developing: { text: '#7A4A2E', background: '#F3E4DA', icon: 'trending-up' },
        strong: { text: '#246B45', background: '#E3F0E8', icon: 'badge-check' },
      },
    });
    expect(tokens.font).toEqual({
      family: 'Inter, sans-serif',
      size: {
        pageHeading: '24px',
        sectionHeading: '20px',
        body: '16px',
        supporting: '14px',
        button: '16px',
      },
    });
    expect(tokens.space).toEqual({
      '1': '4px',
      '2': '8px',
      '3': '12px',
      '4': '16px',
      '6': '24px',
      screen: '16px',
    });
    expect(tokens.radius).toEqual({ card: '12px', control: '10px' });
    expect(tokens.shadow).toBe('none');
    expect(tokens.size).toEqual({ button: '44px', touchMin: '44px' });
    expect(tokens.breakpoint).toEqual({ tablet: '640px', desktop: '1024px' });
    expect(tokens.width).toEqual({ tablet: '720px', desktop: '960px' });
    expect(tokens.icon).toEqual({ set: 'Lucide', account: 'circle-user' });
  });
});
