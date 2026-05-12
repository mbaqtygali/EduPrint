import React from 'react';
import { Save, UserCog, School, Calendar, MapPin, ClipboardList } from 'lucide-react';
import { motion } from 'motion/react';

interface SettingsProps {
  globalSettings: any;
  setGlobalSettings: (s: any) => void;
  onSave: () => void;
}

export default function Settings({ globalSettings, setGlobalSettings, onSave }: SettingsProps) {
  const s = globalSettings || {};

  return (
    <div className="p-10 pb-40 h-full overflow-y-auto bg-[#F9F8F6]">
      <div className="max-w-5xl mx-auto space-y-10">
        
        {/* Basic Administration */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-[2rem] shadow-sm border border-[#E2DFD8] overflow-hidden"
        >
          <div className="p-8 border-b border-[#E2DFD8] flex items-center gap-3 bg-[#F1EFEA]/50">
            <div className="w-10 h-10 bg-[#4A5D4E] rounded-xl flex items-center justify-center text-white">
              <UserCog size={20} />
            </div>
            <div>
              <h3 className="font-bold text-[#2D2926] tracking-tight">Әкімшілік және Жалпы мәліметтер</h3>
              <p className="text-[10px] uppercase tracking-wider text-[#8C877E] font-bold mt-0.5">Басқару құрамы</p>
            </div>
          </div>
          
          <div className="p-8 grid grid-cols-1 md:grid-cols-3 gap-6">
             <div className="space-y-2">
               <label className="text-[10px] font-bold text-[#8C877E] uppercase tracking-widest px-1">Мектеп директоры</label>
               <input 
                className="w-full bg-[#F1EFEA] border border-[#E2DFD8] rounded-2xl p-4 text-sm font-bold text-[#4A5D4E] focus:ring-2 focus:ring-[#8E9D82] outline-none transition-all"
                value={s.director || ""} onChange={e => setGlobalSettings({...s, director: e.target.value})} 
                placeholder="Т.А.Ә. (Директор)"
               />
             </div>
             <div className="space-y-2">
               <label className="text-[10px] font-bold text-[#8C877E] uppercase tracking-widest px-1">Оқу ісінің меңгерушісі</label>
               <input 
                className="w-full bg-[#F1EFEA] border border-[#E2DFD8] rounded-2xl p-4 text-sm font-bold text-[#4A5D4E] focus:ring-2 focus:ring-[#8E9D82] outline-none transition-all"
                value={s.deputy || ""} onChange={e => setGlobalSettings({...s, deputy: e.target.value})} 
                placeholder="Т.А.Ә. (Орынбасар)"
               />
             </div>
             <div className="space-y-2">
               <label className="text-[10px] font-bold text-[#8C877E] uppercase tracking-widest px-1">Сынып жетекшісі</label>
               <input 
                className="w-full bg-[#F1EFEA] border border-[#E2DFD8] rounded-2xl p-4 text-sm font-bold text-[#4A5D4E] focus:ring-2 focus:ring-[#8E9D82] outline-none transition-all"
                value={s.classTeacher || ""} onChange={e => setGlobalSettings({...s, classTeacher: e.target.value})} 
                placeholder="Т.А.Ә. (Жетекші)"
               />
             </div>
          </div>
        </motion.div>

        {/* School Names */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
           <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="bg-white rounded-[2rem] shadow-sm border border-[#E2DFD8] overflow-hidden">
              <div className="p-6 border-b border-[#E2DFD8] flex items-center gap-3 bg-[#F1EFEA]/30">
                <School className="text-[#4A5D4E]" size={18} />
                <h3 className="font-bold text-[#2D2926] text-sm uppercase tracking-tight">Мектеп атауы (Қазақша)</h3>
              </div>
              <div className="p-6">
                 <textarea 
                  className="w-full bg-[#F1EFEA] border border-[#E2DFD8] rounded-2xl p-5 text-sm font-medium text-[#2D2926] focus:ring-2 focus:ring-[#4A5D4E] outline-none min-h-[140px] leading-relaxed"
                  value={s.titul_school_kz || ""} onChange={e => setGlobalSettings({...s, titul_school_kz: e.target.value})}
                  placeholder="Білім беру ұйымының толық атауы..."
                 />
                 <div className="mt-3 flex items-center gap-2">
                   <div className="w-1.5 h-1.5 rounded-full bg-blue-400"></div>
                   <p className="text-[10px] text-[#8C877E] font-medium">* Титул бетіндегі орталық блок үшін қолданылады</p>
                 </div>
              </div>
           </motion.div>

           <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="bg-white rounded-[2rem] shadow-sm border border-[#E2DFD8] overflow-hidden">
              <div className="p-6 border-b border-[#E2DFD8] flex items-center gap-3 bg-[#F1EFEA]/30">
                <School className="text-[#8C877E]" size={18} />
                <h3 className="font-bold text-[#2D2926] text-sm uppercase tracking-tight">Название школы (Русский)</h3>
              </div>
              <div className="p-6">
                 <textarea 
                  className="w-full bg-[#F1EFEA] border border-[#E2DFD8] rounded-2xl p-5 text-sm font-medium text-[#2D2926] focus:ring-2 focus:ring-[#4A5D4E] outline-none min-h-[140px] leading-relaxed"
                  value={s.titul_school_ru || ""} onChange={e => setGlobalSettings({...s, titul_school_ru: e.target.value})}
                  placeholder="Полное название организации образования..."
                 />
                 <div className="mt-3 flex items-center gap-2">
                   <div className="w-1.5 h-1.5 rounded-full bg-red-400"></div>
                   <p className="text-[10px] text-[#8C877E] font-medium">* Используется для центрального блока на титуле</p>
                 </div>
              </div>
           </motion.div>
        </div>

        {/* Temporal and Location */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
           <div className="bg-white rounded-[2rem] shadow-sm border border-[#E2DFD8] p-8 space-y-6">
              <div className="flex items-center gap-3 mb-2 border-b border-[#F1EFEA] pb-3">
                <Calendar className="text-orange-500" size={18} />
                <h4 className="font-bold text-sm uppercase tracking-wider">Уақыт және Күні</h4>
              </div>
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                   <label className="text-[10px] font-bold text-[#8C877E] uppercase px-1">Мектеп бітіру жылы</label>
                   <input className="w-full bg-[#F1EFEA] border border-[#E2DFD8] rounded-2xl p-4 text-sm font-bold" value={s.year || ""} onChange={e => setGlobalSettings({...s, year: e.target.value})} placeholder="2026" />
                </div>
                <div className="space-y-2">
                   <label className="text-[10px] font-bold text-[#8C877E] uppercase px-1">Күні (Санмен)</label>
                   <input className="w-full bg-[#F1EFEA] border border-[#E2DFD8] rounded-2xl p-4 text-sm font-bold" value={s.date || ""} onChange={e => setGlobalSettings({...s, date: e.target.value})} placeholder="17" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-6 pt-2">
                <div className="space-y-2">
                   <label className="text-[10px] font-bold text-[#8C877E] uppercase px-1">Айы (KZ)</label>
                   <input className="w-full bg-white border border-[#E2DFD8] rounded-2xl p-4 text-sm font-bold text-[#4A5D4E]" value={s.month_kz || ""} onChange={e => setGlobalSettings({...s, month_kz: e.target.value})} placeholder="маусымда" />
                </div>
                <div className="space-y-2">
                   <label className="text-[10px] font-bold text-[#8C877E] uppercase px-1">Месяц (RU)</label>
                   <input className="w-full bg-white border border-[#E2DFD8] rounded-2xl p-4 text-sm font-bold text-[#4A5D4E]" value={s.month_ru || ""} onChange={e => setGlobalSettings({...s, month_ru: e.target.value})} placeholder="июня" />
                </div>
              </div>
           </div>

           <div className="bg-white rounded-[2rem] shadow-sm border border-[#E2DFD8] p-8 space-y-6">
              <div className="flex items-center gap-3 mb-2 border-b border-[#F1EFEA] pb-3">
                <MapPin className="text-red-500" size={18} />
                <h4 className="font-bold text-sm uppercase tracking-wider">Елді мекен</h4>
              </div>
              <div className="space-y-6">
                <div className="space-y-2">
                   <label className="text-[10px] font-bold text-[#8C877E] uppercase px-1">Қазақша (Қала/Ауыл)</label>
                   <input className="w-full bg-[#F1EFEA] border border-[#E2DFD8] rounded-2xl p-4 text-sm font-bold" value={s.city_kz || ""} onChange={e => setGlobalSettings({...s, city_kz: e.target.value})} placeholder="Астана қ." />
                </div>
                <div className="space-y-2">
                   <label className="text-[10px] font-bold text-[#8C877E] uppercase px-1">На русском (Город/Село)</label>
                   <input className="w-full bg-[#F1EFEA] border border-[#E2DFD8] rounded-2xl p-4 text-sm font-bold" value={s.city_ru || ""} onChange={e => setGlobalSettings({...s, city_ru: e.target.value})} placeholder="г. Астана" />
                </div>
              </div>
           </div>
        </div>

        {/* Appendix Settings */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white rounded-[2rem] shadow-sm border border-[#E2DFD8] overflow-hidden">
           <div className="p-8 border-b border-[#E2DFD8] flex items-center justify-between bg-[#F1EFEA]/50">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-[#8E9D82] rounded-xl flex items-center justify-center text-white">
                  <ClipboardList size={20} />
                </div>
                <div>
                  <h3 className="font-bold text-[#2D2926] tracking-tight">Қосымша (Приложение) баптаулары</h3>
                  <p className="text-[10px] uppercase tracking-wider text-[#8C877E] font-bold mt-0.5">Автоматты толтырылатын элементтер</p>
                </div>
              </div>
           </div>
           
           <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-10">
              <div className="space-y-5">
                <h5 className="text-[10px] font-bold text-[#4A5D4E] uppercase tracking-[0.2em] border-b border-[#F1EFEA] pb-2">Қазақша бөлім</h5>
                <textarea 
                  className="w-full bg-[#F1EFEA] border border-[#E2DFD8] rounded-2xl p-4 text-xs font-medium focus:ring-2 focus:ring-[#4A5D4E] outline-none min-h-[100px]"
                  value={s.location_kz_school || ""} onChange={e => setGlobalSettings({...s, location_kz_school: e.target.value})}
                  placeholder="Орналасқан жері және ұйым атауы..."
                />
                <input className="w-full bg-white border border-[#E2DFD8] rounded-2xl p-4 text-sm font-bold" placeholder="Оқыту тілі: Қазақ" value={s.language_kz || ""} onChange={e => setGlobalSettings({...s, language_kz: e.target.value})} />
                <input className="w-full bg-white border border-[#E2DFD8] rounded-2xl p-4 text-sm font-bold" placeholder="Курс: Жаһандық құзыреттілік" value={s.kurs_kz || ""} onChange={e => setGlobalSettings({...s, kurs_kz: e.target.value})} />
              </div>

              <div className="space-y-5 opacity-80">
                <h5 className="text-[10px] font-bold text-[#6B665E] uppercase tracking-[0.2em] border-b border-[#F1EFEA] pb-2">Русский раздел</h5>
                <textarea 
                  className="w-full bg-[#F1EFEA] border border-[#E2DFD8] rounded-2xl p-4 text-xs font-medium focus:ring-2 focus:ring-[#4A5D4E] outline-none min-h-[100px]"
                  value={s.location_ru_school || ""} onChange={e => setGlobalSettings({...s, location_ru_school: e.target.value})}
                  placeholder="Местоположение и название..."
                />
                <input className="w-full bg-white border border-[#E2DFD8] rounded-2xl p-4 text-sm font-bold" placeholder="Язык: русский" value={s.language_ru || ""} onChange={e => setGlobalSettings({...s, language_ru: e.target.value})} />
                <input className="w-full bg-white border border-[#E2DFD8] rounded-2xl p-4 text-sm font-bold" placeholder="Курс: Глобальные компетенции" value={s.kurs_ru || ""} onChange={e => setGlobalSettings({...s, kurs_ru: e.target.value})} />
              </div>
           </div>

           <div className="p-6 bg-[#F1EFEA] border-t border-[#E2DFD8] italic text-[11px] text-[#6B665E] text-center font-medium">
             * Бұл деректер барлық оқушылар үшін ортақ түрде қосымша бетіне шығады.
           </div>
        </motion.div>

        <div className="fixed bottom-10 right-10 z-40">
           <button 
             onClick={onSave}
             className="flex items-center gap-4 px-10 py-5 bg-[#4A5D4E] text-white font-bold rounded-2xl shadow-2xl shadow-[#4A5D4E]/30 hover:bg-[#3D4D40] transition-all hover:scale-105 active:scale-95 group"
           >
              <Save size={24} className="group-hover:rotate-12 transition-transform" />
              <span className="text-lg">Жүйені сақтау</span>
           </button>
        </div>
      </div>
    </div>
  );
}
