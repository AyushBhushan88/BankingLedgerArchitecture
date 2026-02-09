import { useAccounts } from '../hooks/api/useAccounts';
import { GlassCard } from '../components/ui/GlassCard';
import { Button } from '../components/ui/Button';
import { Plus, TrendingUp, TrendingDown, Wallet, Activity } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export const Dashboard = () => {
  const { data: accounts } = useAccounts();
  const balance = accounts?.[0]?.balance || "12,450.00";

  return (
    <div className="space-y-8 pb-10">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between md:items-center gap-4">
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
          <h2 className="text-3xl font-bold text-white">Command Center</h2>
          <p className="text-gray-400">System Status: <span className="text-neon-blue">Online</span></p>
        </motion.div>
        <Link to="/transfers">
          <Button className="w-full md:w-auto glow-effect">
            <Plus className="mr-2 h-4 w-4" /> New Transaction
          </Button>
        </Link>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Balance Card (Hero) */}
        <GlassCard className="md:col-span-2 relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-32 bg-neon-blue/10 rounded-full blur-3xl group-hover:bg-neon-blue/20 transition-all duration-700" />
          
          <div className="relative z-10 flex flex-col h-full justify-between min-h-[200px]">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 rounded-lg bg-white/5 border border-white/10">
                <Wallet className="text-neon-blue" />
              </div>
              <span className="text-gray-400 font-medium">Total Assets</span>
            </div>
            
            <div>
              <h3 className="text-5xl font-bold text-white tracking-tight">${balance}</h3>
              <p className="text-neon-blue mt-1 font-mono">USD / SAVINGS</p>
            </div>
          </div>
        </GlassCard>

        {/* Quick Stats */}
        <div className="space-y-6">
          <GlassCard className="flex items-center justify-between">
            <div>
              <p className="text-xs text-gray-500 uppercase tracking-wider">Inflow</p>
              <p className="text-xl font-bold text-green-400">+$8,240.00</p>
            </div>
            <div className="p-3 rounded-full bg-green-500/10 text-green-400 border border-green-500/20">
              <TrendingUp size={20} />
            </div>
          </GlassCard>
          
          <GlassCard className="flex items-center justify-between">
            <div>
              <p className="text-xs text-gray-500 uppercase tracking-wider">Outflow</p>
              <p className="text-xl font-bold text-white">-$1,120.00</p>
            </div>
            <div className="p-3 rounded-full bg-red-500/10 text-red-400 border border-red-500/20">
              <TrendingDown size={20} />
            </div>
          </GlassCard>
        </div>
      </div>

      {/* Activity Feed */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <div className="flex items-center gap-2 mb-4">
          <Activity size={18} className="text-neon-purple" />
          <h3 className="text-lg font-semibold">Ledger Activity</h3>
        </div>
        
        <div className="space-y-3">
          {[1,2,3].map((_, i) => (
            <GlassCard key={i} className="py-4 px-6 flex items-center justify-between hover:bg-white/5 transition-colors cursor-default">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gray-800 to-black border border-white/10 flex items-center justify-center">
                  <div className={`w-2 h-2 rounded-full ${i === 1 ? 'bg-green-500' : 'bg-neon-blue'}`} />
                </div>
                <div>
                  <p className="text-white font-medium">AWS Infrastructure</p>
                  <p className="text-xs text-gray-500">Today, 10:24 AM</p>
                </div>
              </div>
              <span className="text-white font-mono">-$240.00</span>
            </GlassCard>
          ))}
        </div>
      </motion.div>
    </div>
  );
};