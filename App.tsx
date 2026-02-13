import React, { lazy, Suspense } from 'react';
import { HashRouter, Routes, Route, Navigate, Outlet, useNavigate } from 'react-router-dom';
import Layout from './components/Layout';
import { PublicLayout } from './components/public/PublicLayout';
import { TransparencyHome } from './components/public/TransparencyHome';
import { PartnershipPublicDetail } from './components/public/PartnershipPublicDetail';
import { OscSelfRegister } from './components/public/OscSelfRegister';
import { LoginPage } from './components/LoginPage';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { ReportWizardProvider } from './contexts/ReportWizardContext';
import { ErrorBoundary } from './components/common/ErrorBoundary';
import { ToastProvider } from './components/common/Toast';
import { RoleSwitcher } from './components/RoleSwitcher';

// Lazy Loading de componentes pesados
const OscWorkspaceHome = lazy(() => import('./components/workspace/OscWorkspaceHome').then(m => ({ default: m.OscWorkspaceHome })));
const AssetInventory = lazy(() => import('./components/workspace/AssetInventory').then(m => ({ default: m.AssetInventory })));
const OscReportWizard = lazy(() => import('./components/osc/OscReportWizard').then(m => ({ default: m.OscReportWizard })));
const AudespComplianceDashboard = lazy(() => import('./components/audesp/AudespComplianceDashboard').then(m => ({ default: m.AudespComplianceDashboard })));
const AuditLogViewer = lazy(() => import('./components/admin/AuditLogViewer').then(m => ({ default: m.AuditLogViewer })));
const PendingAnalysis = lazy(() => import('./components/analysis/PendingAnalysis').then(m => ({ default: m.PendingAnalysis })));
const OscListAdmin = lazy(() => import('./components/osc/management/OscListAdmin').then(m => ({ default: m.OscListAdmin })));
const AdjustmentList = lazy(() => import('./components/adjustment/AdjustmentList').then(m => ({ default: m.AdjustmentList })));
const AdjustmentFormAdmin = lazy(() => import('./components/adjustment/AdjustmentFormAdmin').then(m => ({ default: m.AdjustmentFormAdmin })));
const AdjustmentDetailAdmin = lazy(() => import('./components/adjustment/AdjustmentDetailAdmin').then(m => ({ default: m.AdjustmentDetailAdmin })));
const DashboardMunicipal = lazy(() => import('./components/dashboard/DashboardMunicipal').then(m => ({ default: m.DashboardMunicipal })));
const SettingsManager = lazy(() => import('./components/settings/SettingsManager').then(m => ({ default: m.SettingsManager })));
const WorkspaceMembersManager = lazy(() => import('./components/workspace/WorkspaceMembersManager').then(m => ({ default: m.WorkspaceMembersManager })));
const ImpugnacaoFlow = lazy(() => import('./components/osc/ImpugnacaoFlow').then(m => ({ default: m.ImpugnacaoFlow })));

const LoadingFallback = () => (
  <div className="h-full w-full flex flex-col items-center justify-center py-20">
    <div className="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-4">Carregando Módulo...</p>
  </div>
);

const RoleGuard: React.FC<{ allowedRoles: 'gestor' | 'osc'; children: React.ReactElement }> = ({ allowedRoles, children }) => {
  const { isGestor, isOSC, isLoading, isAuthenticated } = useAuth();

  if (isLoading) return <LoadingFallback />;
  if (!isAuthenticated) return <Navigate to="/login" replace />;

  const isAuthorized = allowedRoles === 'gestor' ? isGestor() : isOSC();
  if (!isAuthorized) {
    if (allowedRoles === 'gestor' && isOSC()) return <Navigate to="/workspace" replace />;
    if (allowedRoles === 'osc' && isGestor()) return <Navigate to="/" replace />;
    return <Navigate to="/transparencia" replace />;
  }

  return children;
};

const MainApp = () => {
  const { workspace } = useAuth();
  const navigate = useNavigate();

  return (
    <Suspense fallback={<LoadingFallback />}>
      <Routes>
        <Route path="/transparencia" element={<PublicLayout><TransparencyHome onDetail={(id) => navigate(`/transparencia/${id}`)} onStartRegister={() => navigate('/cadastro')} /></PublicLayout>} />
        <Route path="/transparencia/:id" element={<PublicLayout><PartnershipPublicDetail id="" onBack={() => navigate('/transparencia')} /></PublicLayout>} />
        <Route path="/cadastro" element={<OscSelfRegister />} />
        <Route path="/login" element={<LoginPage />} />

        <Route path="/" element={
          <RoleGuard allowedRoles="gestor">
            <Layout onOpenPortal={() => {}}><Outlet /></Layout>
          </RoleGuard>
        }>
          <Route index element={<DashboardMunicipal />} />
          <Route path="ajustes" element={<AdjustmentList onAdd={() => navigate('ajustes/novo')} onEdit={(adj) => navigate(`ajustes/${adj.id}`)} />} />
          <Route path="ajustes/novo" element={<AdjustmentFormAdmin onBack={() => navigate('..')} onSuccess={() => navigate('..')} />} />
          <Route path="ajustes/:id" element={<AdjustmentDetailAdmin />} />
          <Route path="oscs" element={<OscListAdmin onAdd={() => navigate('oscs/novo')} onApprove={(osc) => navigate(`oscs/${osc.id}/aprovar`)} onViewDetails={(osc) => navigate(`oscs/${osc.id}`)} />} />
          <Route path="analise" element={<PendingAnalysis />} />
          <Route path="audesp" element={<AudespComplianceDashboard />} />
          <Route path="auditoria" element={<AuditLogViewer />} />
          <Route path="configuracoes" element={<SettingsManager />} />
        </Route>

        <Route path="/workspace" element={
          <RoleGuard allowedRoles="osc">
            <Layout onOpenPortal={() => {}}><Outlet /></Layout>
          </RoleGuard>
        }>
          <Route index element={<OscWorkspaceHome />} />
          <Route path="ajustes" element={<AdjustmentList onAdd={() => {}} onEdit={() => {}} />} />
          <Route path="prestacao" element={<ReportWizardProvider><OscReportWizard /></ReportWizardProvider>} />
          <Route path="inventario" element={<AssetInventory />} />
          <Route path="glosas" element={<ImpugnacaoFlow />} />
          <Route path="membros" element={<WorkspaceMembersManager />} />
          <Route path="auditoria" element={<AuditLogViewer workspaceId={workspace?.id} />} />
          <Route path="configuracoes" element={<SettingsManager />} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Suspense>
  );
};

const App: React.FC = () => (
  <ErrorBoundary>
    <ToastProvider>
      <HashRouter>
        <AuthProvider>
          <MainApp />
          <RoleSwitcher />
        </AuthProvider>
      </HashRouter>
    </ToastProvider>
  </ErrorBoundary>
);

export default App;
