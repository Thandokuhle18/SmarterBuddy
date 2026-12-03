import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import '@fontsource-variable/inter';
import './styles.css';
import { App } from './App';
import { ErrorBoundary } from './components/ErrorBoundary';
import { tokens } from './theme/tokens';

const rootStyle = document.documentElement.style;
const kebab = (value: string) =>
  value
    .replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`)
    .replace(/([a-z])([0-9])/g, '$1-$2');
const applyTokens = (group: string, values: Record<string, string | number>) => {
  for (const [name, value] of Object.entries(values)) {
    const prefix = group ? `${group}-` : '';
    rootStyle.setProperty(`--sb-${prefix}${kebab(name)}`, String(value));
  }
};
applyTokens('', tokens.color);
applyTokens('font-size', tokens.font.size);
applyTokens('space', tokens.space);
applyTokens('radius', tokens.radius);
applyTokens('size', tokens.size);
applyTokens('breakpoint', tokens.breakpoint);
applyTokens('icon', tokens.icon);
applyTokens('motion', tokens.motion);
rootStyle.setProperty('--sb-font-family', tokens.font.family);
rootStyle.setProperty('--sb-font-weight-light', String(tokens.font.weight));
rootStyle.setProperty('--sb-button-height', tokens.size.button);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <ErrorBoundary>
        <App />
      </ErrorBoundary>
    </BrowserRouter>
  </StrictMode>,
);
