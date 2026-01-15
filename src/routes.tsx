import Home from './pages/Home';
import Login from './pages/Login';
import AdminDashboard from './pages/admin/Dashboard';
import AdminProducts from './pages/admin/Products';
import AdminMessages from './pages/admin/Messages';
import type { ReactNode } from 'react';

interface RouteConfig {
  name: string;
  path: string;
  element: ReactNode;
  visible?: boolean;
}

const routes: RouteConfig[] = [
  {
    name: '首页',
    path: '/',
    element: <Home />
  },
  {
    name: '登录',
    path: '/login',
    element: <Login />
  },
  {
    name: '管理后台',
    path: '/admin',
    element: <AdminDashboard />
  },
  {
    name: '产品管理',
    path: '/admin/products',
    element: <AdminProducts />
  },
  {
    name: '联系信息',
    path: '/admin/messages',
    element: <AdminMessages />
  }
];

export default routes;
