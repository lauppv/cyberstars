import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import { startI18n } from './i18n';
import { startOverOnMissingCode } from './services/pageCode';
import App from './App';

startOverOnMissingCode();

void startI18n().then(() => {
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <App />
    </StrictMode>,
  );
});
