import React, { useState } from 'react';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from './lib/firebase';
import { motion } from 'motion/react';
import { GraduationCap, Lock, Mail, AlertCircle } from 'lucide-react';

export default function Auth() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    
    let emailToUse = email.trim();
    if (!emailToUse.includes('@')) {
      emailToUse += '@edu.kz';
    }

    try {
      await signInWithEmailAndPassword(auth, emailToUse, password);
    } catch (err: any) {
      setError('Логин немесе пароль қате');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F9F8F6] p-4">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md bg-white rounded-3xl shadow-xl border border-[#E2DFD8] overflow-hidden"
      >
        <div className="p-10">
          <div className="flex flex-col items-center mb-8">
            <div className="w-16 h-16 bg-[#4A5D4E] rounded-2xl flex items-center justify-center shadow-lg shadow-[#4A5D4E]/20 mb-6">
              <GraduationCap className="text-white w-10 h-10" />
            </div>
            <h1 className="text-2xl font-bold text-[#2D2926]">EduPrint Pro 2.0</h1>
            <p className="text-[#8C877E] text-sm text-center mt-2 font-medium">
              Аттестат және дипломдарды басып шығару жүйесі
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-xs font-bold text-[#8C877E] uppercase tracking-wider mb-2 px-1">ID немесе Электрондық пошта</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8C877E]" />
                <input
                  type="text"
                  required
                  placeholder="ID (мысалы: school_123)"
                  className="w-full pl-11 pr-4 py-3.5 bg-[#F1EFEA] border border-[#E2DFD8] rounded-2xl focus:ring-2 focus:ring-[#4A5D4E] focus:border-[#4A5D4E] transition-all outline-none text-sm text-[#2D2926] placeholder-[#8C877E]/50"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#8C877E] uppercase tracking-wider mb-2 px-1">Құпия сөз</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8C877E]" />
                <input
                  type="password"
                  required
                  placeholder="••••••••"
                  className="w-full pl-11 pr-4 py-3.5 bg-[#F1EFEA] border border-[#E2DFD8] rounded-2xl focus:ring-2 focus:ring-[#4A5D4E] focus:border-[#4A5D4E] transition-all outline-none text-sm text-[#2D2926] placeholder-[#8C877E]/50"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
            </div>

            {error && (
              <motion.div 
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className="flex items-center gap-2 text-red-600 bg-red-50 p-4 rounded-2xl text-xs border border-red-100"
              >
                <AlertCircle className="w-4 h-4" />
                <span>{error}</span>
              </motion.div>
            )}

            <button
              disabled={loading}
              className="w-full py-4 bg-[#4A5D4E] hover:bg-[#3D4D40] text-white font-bold rounded-2xl shadow-lg shadow-[#4A5D4E]/20 transition-all disabled:opacity-50 disabled:cursor-not-allowed active:scale-[0.98]"
            >
              {loading ? 'Кіру...' : 'Жүйеге кіру'}
            </button>
          </form>
        </div>
        
        <div className="p-6 bg-[#F1EFEA] border-t border-[#E2DFD8] text-center">
          <p className="text-xs text-[#6B665E] font-medium">
            Логин пароль жоқ па?{' '}
            <a href="https://t.me/eduprintpro_bot" target="_blank" rel="noreferrer" className="text-[#4A5D4E] font-bold hover:underline">
              Тіркелу
            </a>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
