import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import KansoKitchen from './KansoKitchen';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <KansoKitchen />
  </StrictMode>
);
