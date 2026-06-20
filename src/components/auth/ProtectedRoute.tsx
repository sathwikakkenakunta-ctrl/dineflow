import type { ReactNode } from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAppStore } from '../../store/useAppStore';
import type { Role } from '../../types';

export function ProtectedRoute(){return useAppStore(s=>s.user)?<Outlet/>:<Navigate to="/login" replace/>}
export function RoleRoute({allowed,children}:{allowed:Role[];children:ReactNode}){const user=useAppStore(s=>s.user);return user&&allowed.includes(user.role)?children:<Navigate to="/" replace/>}
