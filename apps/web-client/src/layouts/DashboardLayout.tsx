import { Outlet, Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, ArrowRightLeft, LogOut, Hexagon, Settings } from 'lucide-react';
import { useAuthStore } from '../store/useAuthStore';
import { cn } from '../lib/utils';
import { Background } from '../components/Background';
import { motion } from 'framer-motion';

export const DashboardLayout = () => {
  const location = useLocation();
  const logout = useAuthStore(s => s.logout);

  const NavItem = ({ to, icon: Icon, label }: any) => {
    const isActive = location.pathname === to;
    return (
      <Link to={to} className="relative group">
        <div className={cn(
          "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300",
          isActive ? "text-white bg-white/10" : "text-gray-400 hover:text-white hover:bg-white/5"
        )}>
          <Icon size={20} className={cn("transition-colors", isActive ? "text-neon-blue" : "group-hover:text-neon-blue")} />
          <span className="font-medium">{label}</span>
        </div>
        {isActive && (
          <motion.div 
            layoutId="activeNav"
            className="absolute left-0 top-0 bottom-0 w-1 bg-neon-blue rounded-full shadow-[0_0_10px_#00f0ff]" 
          />
        )}
      </Link>
    );
  };

  return (
    <div className="flex h-screen text-gray-100 overflow-hidden relative">
      <Background />
      <aside className="w-72 glass-panel border-r-0 border-r-white/5 flex flex-col p-6 m-4 mr-0 rounded-2xl z-20">
        <div className="mb-10 px-2 flex items-center gap-3">
          <div className="p-2 bg-neon-blue/20 rounded-lg">
            <Hexagon className="text-neon-blue fill-neon-blue/20" />
          </div>
          <h1 className="text-2xl font-bold tracking-tight">FinVault</h1>
        </div>
        
        <nav className="space-y-2 flex-1">
          <NavItem to="/dashboard" icon={LayoutDashboard} label="Overview" />
          <NavItem to="/transfers" icon={ArrowRightLeft} label="Transfers" />
          <NavItem to="/settings" icon={Settings} label="Settings" />
        </nav>

        <button 
          onClick={logout} 
          className="flex items-center gap-3 px-4 py-3 text-gray-400 hover:text-red-400 hover:bg-red-500/10 rounded-xl transition-colors mt-auto"
        >
          <LogOut size={20} />
          <span>Disconnect</span>
        </button>
      </aside>

      <main className="flex-1 overflow-auto p-4 z-10">
        <div className="h-full w-full rounded-2xl overflow-y-auto pr-2">
           <div className="max-w-6xl mx-auto pt-4">
             <Outlet />
           </div>
        </div>
      </main>
    </div>
  );
};