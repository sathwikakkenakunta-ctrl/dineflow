import { lazy, Suspense } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { AppLayout } from './components/layout/AppLayout';
import { ProtectedRoute, RoleRoute } from './components/auth/ProtectedRoute';
import { ForgotPassword, Login, ResetPassword } from './pages/Auth';

const Dashboard=lazy(()=>import('./pages/Dashboard'));const Orders=lazy(()=>import('./pages/Orders'));const MenuPage=lazy(()=>import('./pages/MenuPage'));const Analytics=lazy(()=>import('./pages/Analytics'));const Settings=lazy(()=>import('./pages/Settings'));const Profile=lazy(()=>import('./pages/Profile'));const Resource=lazy(()=>import('./pages/Resources'));
function Loader(){return <div className="grid min-h-[60vh] place-items-center"><div className="size-9 animate-spin rounded-full border-2 border-[var(--border)] border-t-brand"/><span className="sr-only">Loading</span></div>}

export default function App(){return <Suspense fallback={<Loader/>}><Routes>
  <Route path="/login" element={<Login/>}/><Route path="/forgot-password" element={<ForgotPassword/>}/><Route path="/reset-password" element={<ResetPassword/>}/>
  <Route element={<ProtectedRoute/>}><Route element={<AppLayout/>}>
    <Route index element={<Dashboard/>}/><Route path="orders" element={<Orders/>}/><Route path="menu" element={<MenuPage/>}/><Route path="inventory" element={<Resource/>}/><Route path="customers" element={<Resource/>}/><Route path="reservations" element={<Resource/>}/>
    <Route path="employees" element={<RoleRoute allowed={['Admin','Manager']}><Resource/></RoleRoute>}/><Route path="analytics" element={<Analytics/>}/><Route path="reports" element={<RoleRoute allowed={['Admin','Manager']}><Resource/></RoleRoute>}/><Route path="settings" element={<RoleRoute allowed={['Admin']}><Settings/></RoleRoute>}/><Route path="profile" element={<Profile/>}/>
  </Route></Route><Route path="*" element={<Navigate to="/" replace/>}/>
</Routes></Suspense>}
