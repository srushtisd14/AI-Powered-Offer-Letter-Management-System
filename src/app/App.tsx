import { BrowserRouter, Routes, Route, Navigate } from 'react-router';
import { useState } from 'react';
import LoginPage from './components/LoginPage';
import HRDashboard from './components/HRDashboard';
import CandidateManagement from './components/CandidateManagement';
import OfferLetterBuilder from './components/OfferLetterBuilder';
import CandidateDashboard from './components/CandidateDashboard';
import Analytics from './components/Analytics';
import Templates from './components/Templates';
import AuditCompliance from './components/AuditCompliance';
import QAHub from './components/QAHub';

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userRole, setUserRole] = useState<'hr-recruiter' | 'hr-manager' | 'candidate' | null>(null);

  const handleLogin = (role: 'hr-recruiter' | 'hr-manager' | 'candidate') => {
    setIsAuthenticated(true);
    setUserRole(role);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setUserRole(null);
  };

  return (
    <div className="size-full">
      <BrowserRouter>
        <Routes>
          <Route
            path="/login"
            element={
              isAuthenticated ?
                <Navigate to={userRole === 'candidate' ? '/candidate/dashboard' : '/hr/dashboard'} /> :
                <LoginPage onLogin={handleLogin} />
            }
          />

          <Route
            path="/hr/dashboard"
            element={
              isAuthenticated && (userRole === 'hr-recruiter' || userRole === 'hr-manager') ?
                <HRDashboard onLogout={handleLogout} userRole={userRole} /> :
                <Navigate to="/login" />
            }
          />

          <Route
            path="/hr/candidates"
            element={
              isAuthenticated && (userRole === 'hr-recruiter' || userRole === 'hr-manager') ?
                <CandidateManagement onLogout={handleLogout} userRole={userRole} /> :
                <Navigate to="/login" />
            }
          />

          <Route
            path="/hr/offer-builder/:candidateId?"
            element={
              isAuthenticated && (userRole === 'hr-recruiter' || userRole === 'hr-manager') ?
                <OfferLetterBuilder onLogout={handleLogout} userRole={userRole} /> :
                <Navigate to="/login" />
            }
          />

          <Route
            path="/hr/analytics"
            element={
              isAuthenticated && (userRole === 'hr-recruiter' || userRole === 'hr-manager') ?
                <Analytics onLogout={handleLogout} userRole={userRole} /> :
                <Navigate to="/login" />
            }
          />

          <Route
            path="/hr/templates"
            element={
              isAuthenticated && (userRole === 'hr-recruiter' || userRole === 'hr-manager') ?
                <Templates onLogout={handleLogout} userRole={userRole} /> :
                <Navigate to="/login" />
            }
          />

          <Route
            path="/hr/audit"
            element={
              isAuthenticated && (userRole === 'hr-recruiter' || userRole === 'hr-manager') ?
                <AuditCompliance onLogout={handleLogout} userRole={userRole} /> :
                <Navigate to="/login" />
            }
          />

          <Route
            path="/hr/qa-hub"
            element={
              isAuthenticated && (userRole === 'hr-recruiter' || userRole === 'hr-manager') ?
                <QAHub onLogout={handleLogout} userRole={userRole} /> :
                <Navigate to="/login" />
            }
          />

          <Route
            path="/candidate/dashboard"
            element={
              isAuthenticated && userRole === 'candidate' ?
                <CandidateDashboard onLogout={handleLogout} /> :
                <Navigate to="/login" />
            }
          />

          <Route path="/" element={<Navigate to="/login" />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}
