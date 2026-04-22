import { useState } from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router';
import {
  Shield,
  LayoutDashboard,
  Settings,
  Users,
  Trophy,
  Layers,
  Code,
  LogOut,
  Menu,
  X,
  ChevronRight,
  Home,
} from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';

const navItems = [
  { label: '概览', path: '/admin', icon: LayoutDashboard },
  { label: '网站设置', path: '/admin/settings', icon: Settings },
  { label: '核心成员', path: '/admin/members', icon: Users },
  { label: '培训方向', path: '/admin/training', icon: Layers },
  { label: '技术栈', path: '/admin/techstack', icon: Code },
  { label: '赛事活动', path: '/admin/events', icon: Trophy },
];

export default function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout, isLoading } = useAuth({ redirectOnUnauthenticated: true });

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: '#050A14' }}>
        <div className="w-8 h-8 border-2 border-[#00E5FF] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex" style={{ backgroundColor: '#050A14' }}>
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/60 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed lg:static inset-y-0 left-0 z-50 w-64 transform transition-transform duration-300 flex flex-col border-r border-[rgba(0,229,255,0.1)] ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
        style={{ backgroundColor: '#0a111f' }}
      >
        {/* Sidebar Header */}
        <div className="h-16 flex items-center justify-between px-5 border-b border-[rgba(0,229,255,0.08)]">
          <Link to="/admin" className="flex items-center gap-3 group">
            <Shield className="w-6 h-6 text-[#00E5FF]" />
            <div className="flex items-baseline gap-2">
              <span className="font-display text-base font-bold tracking-wider text-white">
                SYUCT
              </span>
              <span className="font-mono-code text-[10px] text-[#00E5FF] tracking-widest opacity-70">
                ADMIN
              </span>
            </div>
          </Link>
          <button
            className="lg:hidden text-white/60 hover:text-white"
            onClick={() => setSidebarOpen(false)}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 py-4 px-3 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium transition-all duration-200 group ${
                  isActive
                    ? 'bg-[rgba(0,229,255,0.1)] text-[#00E5FF] border border-[rgba(0,229,255,0.2)]'
                    : 'text-[rgba(255,255,255,0.6)] hover:text-white hover:bg-[rgba(255,255,255,0.05)]'
                }`}
              >
                <Icon className="w-[18px] h-[18px] flex-shrink-0" />
                <span>{item.label}</span>
                {isActive && <ChevronRight className="w-4 h-4 ml-auto opacity-60" />}
              </Link>
            );
          })}
        </nav>

        {/* Sidebar Footer */}
        <div className="p-3 border-t border-[rgba(0,229,255,0.08)]">
          <div className="flex items-center gap-3 px-3 py-2 mb-2">
            <div className="w-8 h-8 rounded-full bg-[rgba(0,229,255,0.1)] flex items-center justify-center flex-shrink-0">
              <span className="font-display text-xs text-[#00E5FF]">
                {(user?.name ?? 'A')[0].toUpperCase()}
              </span>
            </div>
            <div className="min-w-0">
              <p className="text-sm text-white truncate">{user?.name ?? 'Admin'}</p>
              <p className="text-[10px] font-mono-code text-[#00E5FF]/60 truncate">
                {user?.role ?? 'admin'}
              </p>
            </div>
          </div>
          <div className="space-y-1">
            <button
              onClick={() => navigate('/')}
              className="flex items-center gap-3 px-3 py-2 rounded-md text-sm text-[rgba(255,255,255,0.5)] hover:text-white hover:bg-[rgba(255,255,255,0.05)] transition-colors w-full"
            >
              <Home className="w-[18px] h-[18px]" />
              <span>返回前台</span>
            </button>
            <button
              onClick={logout}
              className="flex items-center gap-3 px-3 py-2 rounded-md text-sm text-[rgba(255,255,255,0.5)] hover:text-red-400 hover:bg-[rgba(255,0,0,0.05)] transition-colors w-full"
            >
              <LogOut className="w-[18px] h-[18px]" />
              <span>退出登录</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Bar */}
        <header className="h-16 flex items-center justify-between px-4 lg:px-8 border-b border-[rgba(0,229,255,0.08)]" style={{ backgroundColor: '#050A14' }}>
          <button
            className="lg:hidden text-white/60 hover:text-white p-1"
            onClick={() => setSidebarOpen(true)}
          >
            <Menu className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-2 text-sm text-[rgba(255,255,255,0.4)]">
            <span className="font-mono-code text-xs">SYUCT_CSA</span>
            <span>/</span>
            <span className="text-[#00E5FF]">
              {navItems.find((n) => n.path === location.pathname)?.label ?? '管理后台'}
            </span>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-xs font-mono-code text-[rgba(255,255,255,0.4)] hidden sm:inline">
              SYSTEM_ONLINE
            </span>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-4 lg:p-8 overflow-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
