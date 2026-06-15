import { Link, useLocation } from 'react-router';
import {
  LayoutDashboard,
  Users,
  FileText,
  FileStack,
  BarChart3,
  MessageSquare,
  LogOut,
  Sparkles,
  ShieldCheck
} from 'lucide-react';

interface SidebarProps {
  onLogout: () => void;
}

export default function Sidebar({ onLogout }: SidebarProps) {
  const location = useLocation();

  const menuItems = [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/hr/dashboard' },
    { icon: Users, label: 'Candidates', path: '/hr/candidates' },
    { icon: FileText, label: 'Offer Management', path: '/hr/offer-builder' },
    { icon: FileStack, label: 'Templates', path: '/hr/templates' },
    { icon: BarChart3, label: 'Analytics', path: '/hr/analytics' },
    { icon: MessageSquare, label: 'Q&A Hub', path: '/hr/qa-hub' },
    { icon: ShieldCheck, label: 'Compliance', path: '/hr/audit' },
  ];

  return (
    <div className="w-64 bg-sidebar h-full flex flex-col shadow-xl">
      <div className="p-6 border-b border-sidebar-border">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-white/10 rounded-lg">
            <Sparkles className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="font-bold text-white text-lg">AI OLMS</h1>
            <p className="text-xs text-blue-200">HR Portal</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 p-4 space-y-1">
        {menuItems.map((item) => {
          const isActive = location.pathname === item.path;
          const Icon = item.icon;

          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                isActive
                  ? 'bg-white/10 text-white shadow-md'
                  : 'text-blue-100 hover:bg-white/5 hover:text-white'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="font-medium">{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-sidebar-border">
        <button
          onClick={onLogout}
          className="flex items-center gap-3 px-4 py-3 rounded-lg text-blue-100 hover:bg-white/5 hover:text-white w-full transition-all"
        >
          <LogOut className="w-5 h-5" />
          <span className="font-medium">Logout</span>
        </button>
      </div>
    </div>
  );
}
