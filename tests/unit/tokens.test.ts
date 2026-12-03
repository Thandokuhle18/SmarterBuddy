import { describe, expect, it } from 'vitest';
import { tokens } from '../../src/theme/tokens';

describe('design tokens', () => {
  it('defines the approved v3 visual palette and accessible sizing', () => {
    expect(tokens.color).toEqual({
      forest900: '#1C3326',
      forest800: '#234132',
      forest700: '#2E5240',
      forest600: '#3C6B55',
      authField: '#2A4D3C',
      authInput: '#142A1E',
      sage600: '#526849',
      sageMist: '#DCE7DF',
      mintButton: '#9CC9BB',
      mist: '#E9EFF2',
      mistWarm: '#F4F6F3',
      cream: '#FAF8F2',
      white: '#FFFFFF',
      bronze700: '#8A5A33',
      bronze600: '#9C6B3F',
      gold: '#C49A48',
      ink: '#1C3326',
      inkMuted: '#4E5F55',
      error: '#B42318',
      success: '#246B45',
      warning: '#8A5A00',
      glass: 'rgba(255,255,255,0.62)',
      glassFallback: 'rgba(255,255,255,0.92)',
      glassBorder: 'rgba(255,255,255,0.7)',
      glassShadow: '0 10px 30px rgba(28,51,38,0.08)',
      darkFocus: '#C49A48',
      authBubble: 'rgba(255,255,255,0.08)',
      authFieldBorder: 'rgba(255,255,255,0.12)',
      authPlaceholder: 'rgba(255,255,255,0.76)',
      authFocus: '#C49A48',
      focusLight: '#526849',
      modalBackdrop: 'rgba(20,42,30,0.5)',
      hillBack: '#DCE7DF',
      hillMiddle: '#C7D9CE',
      hillFront: '#B4CBBB',
      sageOnDark: '#CFDFD4',
      rowBorder: 'rgba(28,51,38,0.12)',
      progressTrack: 'rgba(28,51,38,0.12)',
      badgeNeedsPracticeText: '#8A5A00',
      badgeNeedsPracticeBg: '#F6EAD5',
      badgeDevelopingText: '#7A4A2E',
      badgeDevelopingBg: '#F3E4DA',
      badgeStrongText: '#246B45',
      badgeStrongBg: '#E3F0E8',
    });
    expect(tokens.font).toEqual({
      family: 'Inter, sans-serif',
      weight: 300,
      size: {
        hero: '60px',
        heroMobile: '40px',
        heroCompact: '48px',
        pageHeading: '24px',
        sectionHeading: '20px',
        body: '16px',
        supporting: '14px',
        navigation: '13px',
        button: '16px',
      },
    });
    expect(tokens.space).toEqual({
      '1': '4px',
      '2': '8px',
      '3': '12px',
      '4': '16px',
      '5': '20px',
      '6': '24px',
      '8': '32px',
      '10': '40px',
      '12': '48px',
      '14': '56px',
      screen: '16px',
      desktop: '48px',
    });
    expect(tokens.radius).toEqual({
      card: '22px',
      authCard: '28px',
      input: '14px',
      modal: '24px',
      pill: '999px',
    });
    expect(tokens.size).toEqual({
      button: '44px',
      touchMin: '44px',
      authCard: '1100px',
      navigation: '76px',
    });
    expect(tokens.breakpoint).toEqual({ mobile: '767px', desktop: '1024px' });
    expect(tokens.icon).toEqual({ size: '20px', stroke: 1.75 });
    expect(tokens.motion).toEqual({ quick: '180ms' });
  });
});
