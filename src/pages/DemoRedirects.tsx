import { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';

export function DemoUserRedirect() {
  const { setActiveRole, showTour } = useApp();
  const navigate = useNavigate();
  const ran = useRef(false);

  useEffect(() => {
    if (ran.current) return;
    ran.current = true;
    setActiveRole('Proposal Manager', 'One-click /demo-user preset activated.');
    showTour();
    navigate('/app', { replace: true });
  }, [navigate, setActiveRole, showTour]);

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-600">
      Switching role to Proposal Manager and opening workspace...
    </div>
  );
}

export function DemoAdminRedirect() {
  const { setActiveRole } = useApp();
  const navigate = useNavigate();
  const ran = useRef(false);

  useEffect(() => {
    if (ran.current) return;
    ran.current = true;
    setActiveRole('Admin', 'One-click /demo-admin preset activated.');
    navigate('/admin', { replace: true });
  }, [navigate, setActiveRole]);

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-600">
      Switching role to Admin and opening governance console...
    </div>
  );
}
