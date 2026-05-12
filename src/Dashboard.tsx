import React, { useState } from 'react';
import { auth } from './lib/firebase';
import { signOut } from 'firebase/auth';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Users, 
  Layout, 
  Settings as SettingsIcon, 
  LogOut, 
  GraduationCap,
  Printer,
  ChevronRight
} from 'lucide-react';

interface DashboardProps {
  children: React.ReactNode;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onPrint?: () => void;
}

export default function Dashboard({ children, activeTab, setActiveTab, onPrint }: DashboardProps) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const navItems = [
    { id: 'database', label: 'Сынып', icon: Users, color: 'text-blue-500' },
    { id: 'editor', label: 'Редактор', icon: Layout, color: 'text-purple-500' },
    { id: 'settings', label: 'Баптау', icon: SettingsIcon, color: 'text-slate-500' },
  ];

  return (
    <div className="flex h-screen bg-[#F9F8F6] overflow-hidden font-sans text-[#2D2926]">
      {/* Sidebar */}
      <motion.aside 
        initial={false}
        animate={{ width: isSidebarOpen ? 260 : 80 }}
        className="bg-[#F1EFEA] border-r border-[#E2DFD8] flex flex-col z-50 no-print"
      >
        <div className="h-20 flex items-center px-6 border-b border-[#E2DFD8] shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#4A5D4E] rounded-xl flex items-center justify-center shrink-0 shadow-sm text-white font-bold text-xl">
              E
            </div>
            {isSidebarOpen && (
              <span className="font-bold text-xl text-[#2D2926] tracking-tight truncate">
                EduPrint <span className="text-[#4A5D4E]">Pro</span>
              </span>
            )}
          </div>
        </div>

        <nav className="flex-1 p-5 space-y-2 overflow-y-auto">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all group ${
                activeTab === item.id 
                  ? 'bg-[#4A5D4E] text-white shadow-md shadow-[#4A5D4E]/10' 
                  : 'text-[#6B665E] hover:bg-[#E8E5DE]'
              }`}
            >
              <item.icon className={`w-5 h-5 shrink-0 ${activeTab === item.id ? 'text-white' : 'group-hover:text-[#2D2926]'}`} />
              {isSidebarOpen && <span className="text-sm font-semibold">{item.label}</span>}
              {isSidebarOpen && activeTab === item.id && (
                <ChevronRight className="ml-auto w-4 h-4 opacity-50 text-white" />
              )}
            </button>
          ))}
        </nav>

        <div className="p-5 border-t border-[#E2DFD8] space-y-3">
          {activeTab === 'editor' && isSidebarOpen && (
            <button 
              onClick={onPrint}
              className="w-full bg-[#8E9D82] hover:bg-[#7D8C71] text-white font-bold py-3 rounded-xl flex items-center justify-center gap-2 shadow-sm transition-all mb-2"
            >
              <Printer size={18} />
              <span>Басып шығару</span>
            </button>
          )}
          
          <button 
            onClick={() => confirm('Шығу?') && signOut(auth)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-600 hover:bg-red-50 transition-all ${!isSidebarOpen && 'justify-center'}`}
          >
            <LogOut className="w-5 h-5 shrink-0" />
            {isSidebarOpen && <span className="text-sm font-semibold">Шығу</span>}
          </button>
        </div>
      </motion.aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col relative overflow-hidden h-full">
        <header className="h-20 border-b border-[#E2DFD8] bg-white flex items-center justify-between px-10 shrink-0 no-print">
          <div className="flex items-center gap-6">
            <div>
              <h2 className="text-xl font-bold text-[#2D2926]">
                {navItems.find(i => i.id === activeTab)?.label}
              </h2>
              <div className="text-[10px] font-bold text-[#8C877E] uppercase tracking-wider mt-1">
                🖋️ Қазақстандағы №1 аттестат қызметі
              </div>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
             <div className="text-right hidden sm:block">
               <div className="text-sm font-bold text-[#2D2926]">{auth.currentUser?.email?.split('@')[0]}</div>
               <div className="text-[10px] text-[#8C877E] uppercase font-bold tracking-tight">Admin</div>
             </div>
             <div className="w-10 h-10 rounded-full bg-[#D6D2CA] border-2 border-[#E2DFD8] flex items-center justify-center text-[#8C877E] overflow-hidden">
                <Users size={20} />
             </div>
          </div>
        </header>

        <section className="flex-1 overflow-hidden bg-[#F9F8F6]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="h-full"
            >
              {children}
            </motion.div>
          </AnimatePresence>
        </section>
      </main>
    </div>
  );
}
