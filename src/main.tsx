import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import '@fontsource-variable/inter';
import './styles.css';
import { App } from './App';
import { ErrorBoundary } from './components/ErrorBoundary';
import { tokens } from './theme/tokens';

const rootStyle = document.documentElement.style;
const setToken = (name: string, value: string) => rootStyle.setProperty(name, value);
setToken('--sb-primary', tokens.color.primary);
setToken('--sb-on-primary', tokens.color.onPrimary);
setToken('--sb-error', tokens.color.error);
setToken('--sb-success', tokens.color.success);
setToken('--sb-warning', tokens.color.warning);
setToken('--sb-primary-hover', tokens.color.primaryHover);
setToken('--sb-accent', tokens.color.accent);
setToken('--sb-background', tokens.color.background);
setToken('--sb-card', tokens.color.card);
setToken('--sb-text', tokens.color.text);
setToken('--sb-text-secondary', tokens.color.textSecondary);
setToken('--sb-border', tokens.color.border);
setToken('--sb-input-border', tokens.color.inputBorder);
setToken('--sb-secondary-hover', tokens.color.secondaryHover);
setToken('--sb-focus-ring', tokens.color.focusRing);
setToken('--sb-focus-ring-offset', tokens.color.focusRingOffset);
setToken('--sb-disabled-bg', tokens.color.disabledBg);
setToken('--sb-disabled-text', tokens.color.disabledText);
setToken('--sb-toast-bg', tokens.color.toastBg);
setToken('--sb-toast-text', tokens.color.toastText);
setToken('--sb-offline-bg', tokens.color.offlineBg);
setToken('--sb-offline-text', tokens.color.offlineText);
setToken('--sb-badge-needs-practice-text', tokens.color.badge.needsPractice.text);
setToken('--sb-badge-needs-practice-background', tokens.color.badge.needsPractice.background);
setToken('--sb-badge-developing-text', tokens.color.badge.developing.text);
setToken('--sb-badge-developing-background', tokens.color.badge.developing.background);
setToken('--sb-badge-strong-text', tokens.color.badge.strong.text);
setToken('--sb-badge-strong-background', tokens.color.badge.strong.background);
setToken('--sb-font-family', tokens.font.family);
setToken('--sb-page-heading', tokens.font.size.pageHeading);
setToken('--sb-section-heading', tokens.font.size.sectionHeading);
setToken('--sb-body-size', tokens.font.size.body);
setToken('--sb-supporting-size', tokens.font.size.supporting);
setToken('--sb-button-size', tokens.font.size.button);
for (const [key, value] of Object.entries(tokens.space)) setToken(`--sb-space-${key}`, value);
setToken('--sb-radius-card', tokens.radius.card);
setToken('--sb-radius-control', tokens.radius.control);
setToken('--sb-button-height', tokens.size.button);
setToken('--sb-tablet-width', tokens.width.tablet);
setToken('--sb-desktop-width', tokens.width.desktop);
setToken('--sb-tablet-breakpoint', tokens.breakpoint.tablet);
setToken('--sb-desktop-breakpoint', tokens.breakpoint.desktop);
setToken('--sb-shadow', tokens.shadow);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <ErrorBoundary>
        <App />
      </ErrorBoundary>
    </BrowserRouter>
  </StrictMode>,
);
