import { HashRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Archive2026Page } from './pages/Archive2026Page';
import { ContactPage } from './pages/ContactPage';
import { ExperiencePage } from './pages/ExperiencePage';
import { HomePage } from './pages/HomePage';
import { NckuIimPage } from './pages/NckuIimPage';
import { NckuTcmPage } from './pages/NckuTcmPage';
import { ProgramPage } from './pages/ProgramPage';
import { RegistrationPage } from './pages/RegistrationPage';
import { SpeakersPage } from './pages/SpeakersPage';

export function App() {
  return (
    <HashRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/registration" element={<RegistrationPage />} />
          <Route path="/experience" element={<ExperiencePage />} />
          <Route path="/speakers" element={<SpeakersPage />} />
          <Route path="/program" element={<ProgramPage />} />
          <Route path="/ncku-iim" element={<NckuIimPage />} />
          <Route path="/ncku-tcm" element={<NckuTcmPage />} />
          <Route path="/archive-2026" element={<Archive2026Page />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </HashRouter>
  );
}

export default App;
