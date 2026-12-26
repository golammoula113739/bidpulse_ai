import { HashRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { Layout } from './components/Layout';
import { LandingPage } from './pages/LandingPage';
import { WorkspacePage } from './pages/WorkspacePage';
import { FeaturesPage } from './pages/FeaturesPage';
import { AdminPage } from './pages/AdminPage';
import { AuditPage } from './pages/AuditPage';
import { DataPage } from './pages/DataPage';
import { SecurityPage } from './pages/SecurityPage';
import { ArchitecturePage } from './pages/ArchitecturePage';
import { PresentationPage } from './pages/PresentationPage';
import { PitchDeckPage } from './pages/PitchDeckPage';
import { DemoAdminRedirect, DemoUserRedirect } from './pages/DemoRedirects';

export default function App() {
  return (
    <AppProvider>
      <HashRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/app" element={<WorkspacePage />} />
            <Route path="/features" element={<FeaturesPage />} />
            <Route path="/demo-user" element={<DemoUserRedirect />} />
            <Route path="/demo-admin" element={<DemoAdminRedirect />} />
            <Route path="/admin" element={<AdminPage />} />
            <Route path="/data" element={<DataPage />} />
            <Route path="/security" element={<SecurityPage />} />
            <Route path="/architecture" element={<ArchitecturePage />} />
            <Route path="/presentation" element={<PresentationPage />} />
            <Route path="/pitchdeck" element={<PitchDeckPage />} />
            <Route path="/audit" element={<AuditPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Layout>
      </HashRouter>
    </AppProvider>
  );
}
