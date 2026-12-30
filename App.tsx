import { Navigate, Route, Routes } from 'react-router-dom';
import { AuthProvider } from './core/auth/AuthProvider';
import { AppShell } from './core/layout/AppShell';
import { getEnabledModules } from './core/modules';
import { RequireAuth } from './core/components/RequireAuth';
import { CommunitiesPage } from './core/pages/CommunitiesPage';
import { CommunityPage } from './core/pages/CommunityPage';
import { LoginPage, RegisterPage } from './core/pages/AuthPages';
import { ProfilePage } from './core/pages/ProfilePage';
import { NotFoundPage } from './core/pages/NotFoundPage';
export default function App() {
  const enabledModules = getEnabledModules();
  return <AuthProvider><Routes><Route element={<AppShell />}>
    <Route index element={<Navigate to="/communities" replace />} />
    <Route path="communities" element={<CommunitiesPage />} />
    <Route path="communities/:id" element={<CommunityPage />} />
    <Route path="login" element={<LoginPage />} />
    <Route path="register" element={<RegisterPage />} />
    <Route element={<RequireAuth />}><Route path="profile" element={<ProfilePage />} /></Route>
    {enabledModules.map((module) => module.component ? <Route key={module.id} path={module.path.replace(/^\//, '')} element={<module.component />} /> : null)}
    <Route path="*" element={<NotFoundPage />} />
  </Route></Routes></AuthProvider>;
}
