import '@/global.css';

import { Platform } from 'react-native';

export const Colors = {
  light: {
    text: '#000000',
    textSecondary: '#60646C',
    background: '#ffffff',
    backgroundElement: '#F0F0F3',
    backgroundSelected: '#E0E1E6',
    backgroundSecondary: '#f9fafb',
    backgroundTertiary: '#eef2f7',
    primary: '#2563eb',
    primaryForeground: '#ffffff',
    ctaPrimary: '#0274DF',
    ctaSecondary: '#3b82f6',
    destructive: '#dc2626',
    destructiveForeground: '#ffffff',
    success: '#16a34a',
    border: '#e5e7eb',
    muted: '#6b7280',
    accent: '#f3f4f6',
    accentForeground: '#111827',
    popover: '#ffffff',
    popoverForeground: '#111827',
    error: '#dc2626',
  },
  dark: {
    text: '#ffffff',
    textSecondary: '#B0B4BA',
    background: '#000000',
    backgroundElement: '#212225',
    backgroundSelected: '#2E3135',
    backgroundSecondary: '#111827',
    backgroundTertiary: '#1f2937',
    primary: '#3b82f6',
    primaryForeground: '#ffffff',
    ctaPrimary: '#0274DF',
    ctaSecondary: '#3b82f6',
    destructive: '#ef4444',
    destructiveForeground: '#ffffff',
    success: '#22c55e',
    border: '#374151',
    muted: '#9ca3af',
    accent: '#1f2937',
    accentForeground: '#f9fafb',
    popover: '#111827',
    popoverForeground: '#f9fafb',
    error: '#f87171',
  },
} as const;

export type ThemeColor = keyof typeof Colors.light & keyof typeof Colors.dark;

export const Fonts = Platform.select({
  ios: {
    sans: 'system-ui',
    serif: 'ui-serif',
    rounded: 'ui-rounded',
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: 'var(--font-display)',
    serif: 'var(--font-serif)',
    rounded: 'var(--font-rounded)',
    mono: 'var(--font-mono)',
  },
});

export const Spacing = {
  half: 2,
  one: 4,
  two: 8,
  three: 16,
  four: 24,
  five: 32,
  six: 64,
} as const;

export const BottomTabInset = Platform.select({ ios: 50, android: 80 }) ?? 0;
export const MaxContentWidth = 800;
export const MobileBreakpoint = 768;