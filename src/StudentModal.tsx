import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Save, User as UserIcon, BookOpen, FileText } from 'lucide-react';
import { SUBJECTS } from './constants';

interface StudentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (data: any) => void;
  student: any;
  setStudent: (data: any) => void;
}

export default function StudentModal({ isOpen, onClose, onSave, student, setStudent }: StudentModalProps) {
  if (!isOpen) return null;

  const handleGradeChange = (subjectId: string, value: string) => {
    setStudent({
      ...student,
      grades: {
        ...(student.grades || {}),
        [subjectId]: value
      }
    });
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 bg-[#2D2926]/70 backdrop-blur-md z-[100] flex items-center justify-center p-4 overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="bg-[#F9F8F6] w-full max-w-4xl rounded-[2rem] shadow-2xl overflow-hidden flex flex-col max-h-[95vh] border border-[#E2DFD8]"
        >
          {/* Header */}
          <div className="px-8 py-6 border-b border-[#E2DFD8] flex items-center justify-between bg-white shadow-sm">
            <h3 className="text-xl font-bold text-[#2D2926] flex items-center gap-3">
              <div className="w-10 h-10 bg-[#4A5D4E] rounded-xl flex items-center justify-center text-white">
                <UserIcon size={20} />
              </div>
              {student.id ? 'Оқушыны өңдеу' : 'Жаңа оқушы қосу'}
            </h3>
            <button onClick={onClose} className="p-2 hover:bg-[#F1EFEA] rounded-full transition-colors">
              <X size={24} className="text-[#8C877E]" />
            </button>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto p-8 md:p-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
              {/* Left Column: Basic Info */}
              <div className="lg:col-span-5 space-y-8">
                <section className="space-y-5">
                  <h4 className="text-[10px] font-bold text-[#8C877E] uppercase tracking-[0.2em] flex items-center gap-2">
                    <FileText size={14} className="text-[#4A5D4E]" />
                    Жеке мәліметтер
                  </h4>
                  
                  <label className="flex items-center gap-3 cursor-pointer group">
                    <div className="relative">
                      <input 
                        type="checkbox" 
                        className="peer sr-only"
                        checked={student.useCustomName || false}
                        onChange={(e) => setStudent({...student, useCustomName: e.target.checked})}
                      />
                      <div className="w-10 h-5 bg-[#D6D2CA] rounded-full peer-checked:bg-[#8E9D82] transition-all"></div>
                      <div className="absolute left-1 top-1 w-3 h-3 bg-white rounded-full peer-checked:translate-x-5 transition-all"></div>
                    </div>
                    <span className="text-xs font-bold text-[#6B665E] group-hover:text-[#2D2926]">Түрлі аты-жөнін қолмен енгізу</span>
                  </label>

                  {student.useCustomName ? (
                    <div className="space-y-4 animate-in fade-in slide-in-from-top-2 duration-300">
                       <input 
                        className="w-full bg-[#F1EFEA] border-2 border-[#E2DFD8] rounded-2xl p-4 text-sm font-semibold focus:ring-4 focus:ring-[#8E9D82]/20 focus:border-[#4A5D4E] outline-none transition-all placeholder-[#8C877E]/50"
                        placeholder="Толық аты-жөні (KZ)"
                        value={student.customFullname || ""}
                        onChange={(e) => setStudent({...student, customFullname: e.target.value})}
                      />
                      <p className="text-[10px] text-[#8C877E] font-medium italic">Мыс: Ахметов Айдос Ержанұлы</p>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 gap-4 animate-in fade-in slide-in-from-top-2 duration-300">
                      <input 
                        className="w-full bg-[#F1EFEA] border border-[#E2DFD8] rounded-2xl p-4 text-sm font-medium focus:ring-2 focus:ring-[#4A5D4E] outline-none transition-all"
                        placeholder="Тегі"
                        value={student.lastName || ""}
                        onChange={(e) => setStudent({...student, lastName: e.target.value})}
                      />
                      <input 
                        className="w-full bg-[#F1EFEA] border border-[#E2DFD8] rounded-2xl p-4 text-sm font-medium focus:ring-2 focus:ring-[#4A5D4E] outline-none transition-all"
                        placeholder="Аты"
                        value={student.firstName || ""}
                        onChange={(e) => setStudent({...student, firstName: e.target.value})}
                      />
                      <input 
                        className="w-full bg-[#F1EFEA] border border-[#E2DFD8] rounded-2xl p-4 text-sm font-medium focus:ring-2 focus:ring-[#4A5D4E] outline-none transition-all"
                        placeholder="Әкесінің аты"
                        value={student.patronymic || ""}
                        onChange={(e) => setStudent({...student, patronymic: e.target.value})}
                      />
                    </div>
                  )}

                  <div className="space-y-3 pt-2">
                    <label className="text-[10px] font-bold text-[#8C877E] uppercase tracking-wider block">Барыс септігі (Титул үшін):</label>
                    <input 
                      className="w-full bg-white border border-[#E2DFD8] rounded-2xl p-4 text-sm font-bold text-[#4A5D4E] focus:ring-2 focus:ring-[#8E9D82] outline-none transition-all shadow-sm"
                      placeholder="Мыс: Айдосқа"
                      value={student.useCustomName ? student.customDativeName : student.dativeName || ""}
                      onChange={(e) => setStudent({...student, [student.useCustomName ? 'customDativeName' : 'dativeName']: e.target.value})}
                    />
                  </div>
                  
                  <div className="space-y-3 pt-2">
                    <label className="text-[10px] font-bold text-[#8C877E] uppercase tracking-wider block">Ф.И.О. на русском (для титула):</label>
                    <input 
                      className="w-full bg-white border border-[#E2DFD8] rounded-2xl p-4 text-sm font-bold text-[#4A5D4E] focus:ring-2 focus:ring-[#8E9D82] outline-none transition-all shadow-sm"
                      placeholder="Мыс: Ахметову Айдосу"
                      value={student.useCustomName ? student.customFullnameRu : student.fullnameRu || ""}
                      onChange={(e) => setStudent({...student, [student.useCustomName ? 'customFullnameRu' : 'fullnameRu']: e.target.value})}
                    />
                  </div>
                </section>

                <section className="space-y-5 pt-8 border-t border-[#E2DFD8]">
                  <h4 className="text-[10px] font-bold text-red-700 uppercase tracking-[0.2em] flex items-center gap-2">
                    <FileText size={14} />
                    Құжат деректері
                  </h4>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-[9px] font-bold text-[#8C877E] uppercase mb-2 block px-1">Тіркеу №</label>
                      <input 
                        className="w-full bg-[#F1EFEA] border border-[#E2DFD8] rounded-2xl p-4 text-sm font-mono font-bold text-[#2D2926] focus:ring-2 focus:ring-[#4A5D4E] outline-none transition-all"
                        placeholder="BT12345"
                        value={student.serialNumber || ""}
                        onChange={(e) => setStudent({...student, serialNumber: e.target.value})}
                      />
                    </div>
                    <div>
                      <label className="text-[9px] font-bold text-[#8C877E] uppercase mb-2 block px-1">Аттестат №</label>
                      <input 
                        className="w-full bg-[#F1EFEA] border border-[#E2DFD8] rounded-2xl p-4 text-sm font-mono font-bold text-red-700 focus:ring-2 focus:ring-[#4A5D4E] outline-none transition-all"
                        placeholder="0000001"
                        value={student.attestatNumber || ""}
                        onChange={(e) => setStudent({...student, attestatNumber: e.target.value})}
                      />
                    </div>
                  </div>
                </section>
              </div>

              {/* Right Column: Grades */}
              <div className="lg:col-span-7 space-y-5">
                <h4 className="text-[10px] font-bold text-[#8C877E] uppercase tracking-[0.2em] flex items-center gap-2">
                  <BookOpen size={14} className="text-[#4A5D4E]" />
                  Пән бағалары
                  <span className="ml-auto text-[9px] font-medium text-[#8C877E] lowercase opacity-60">бағалар: 5, 4, 3, ЕСП, ОЖ, Б</span>
                </h4>
                
                <div className="bg-white border border-[#E2DFD8] rounded-[2rem] p-6 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2 shadow-sm">
                  {SUBJECTS.map(subj => (
                    <div key={subj.id} className="flex items-center justify-between group border-b border-[#F1EFEA] pb-2 last:border-0 last:pb-0">
                      <span className="text-[11px] font-bold text-[#6B665E] group-hover:text-[#2D2926] transition-colors truncate pr-2">
                        {subj.label_kz}
                      </span>
                      <input 
                        type="text"
                        maxLength={3}
                        className="w-14 text-center text-xs font-bold bg-[#F1EFEA] border border-transparent rounded-xl py-2 focus:bg-white focus:border-[#8E9D82] focus:ring-4 focus:ring-[#8E9D82]/10 outline-none uppercase transition-all"
                        value={student.grades?.[subj.id] || ""}
                        onChange={(e) => handleGradeChange(subj.id, e.target.value)}
                      />
                    </div>
                  ))}
                </div>
                
                 <div className="mt-4 p-4 bg-[#FFF8EB] border border-[#FFE7B8] rounded-2xl flex items-start gap-3">
                   <div className="p-1 bg-amber-400 rounded-full text-white shrink-0 mt-0.5"><div className="w-1.5 h-1.5 bg-white rounded-full"></div></div>
                   <p className="text-[11px] text-[#B38C4D] leading-relaxed font-medium">
                     Бағаларды таңдау кезінде тек рұқсат етілген форматтағы мәндерді қолданыңыз. 
                     Бұл деректер автоматты түрде реттеліп қосымша бетке шығарылады.
                   </p>
                 </div>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="px-10 py-6 border-t border-[#E2DFD8] bg-white flex items-center justify-end gap-4 shrink-0">
            <button 
              onClick={onClose}
              className="px-8 py-3 text-sm font-bold text-[#8C877E] hover:bg-[#F1EFEA] hover:text-[#2D2926] rounded-2xl transition-all"
            >
              Болдырмау
            </button>
            <button 
              onClick={() => onSave(student)}
              className="px-10 py-3 bg-[#4A5D4E] hover:bg-[#3D4D40] text-white font-bold rounded-2xl shadow-lg shadow-[#4A5D4E]/20 flex items-center gap-3 transition-all active:scale-[0.98]"
            >
              <Save size={20} />
              Деректерді сақтау
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
