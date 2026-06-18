import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import App from './App';
import HomePage from './pages/HomePage';
import MobilographyPage from './pages/MobilographyPage';
import SMMPage from './pages/SMMPage';
import EditingPage from './pages/EditingPage';
import AppsPage from './pages/AppsPage';
import PracticePage from './pages/PracticePage';
import './styles.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />}>
          <Route index element={<HomePage />} />
          <Route path="mobilografiya" element={<MobilographyPage />} />
          <Route path="smm" element={<SMMPage />} />
          <Route path="montaj" element={<EditingPage />} />
          <Route path="ilovalar" element={<AppsPage />} />
          <Route path="mashqlar" element={<PracticePage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </React.StrictMode>,
);
