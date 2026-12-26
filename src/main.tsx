import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './UnifiedApp.tsx';
import './index.css';
import './experience.css';
import './presentation.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
