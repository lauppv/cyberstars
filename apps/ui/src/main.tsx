import { StrictMode, type ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import { startI18n } from './i18n';
import { loadInPlace, startOver, startOverOnMissingCode } from './services/pageCode';
import { StartFailedScreen } from './components/layout/StartFailedScreen';
import App from './App';

startOverOnMissingCode();

const draw = (page: ReactNode) =>
  createRoot(document.getElementById('root')!).render(<StrictMode>{page}</StrictMode>);

// Without its texts the app can't be drawn. The page starts over, and if that has
// just been tried it says what happened
loadInPlace(startI18n).then(
  () => draw(<App />),
  () => {
    if (!startOver()) draw(<StartFailedScreen />);
  },
);
