import React, { useState } from 'react';
import { 
  Save, 
  RefreshCw, 
  Trash2, 
  Layers, 
  Move, 
  Type, 
  ArrowRightLeft, 
  Image as ImageIcon,
  AlignCenter,
  AlignLeft,
  AlignRight,
  Maximize2,
  ChevronDown,
  Eye,
  EyeOff,
  CloudUpload,
  ArrowLeft
} from 'lucide-react';
import { LAYOUTS_CONFIG, BACKGROUND_IMAGES, SUBJECTS, formatGrade } from './constants';
import { motion, AnimatePresence } from 'motion/react';

interface EditorProps {
  currentStudent: any;
  layouts: any;
  fieldStyles: any;
  globalSettings: any;
  onSaveLayouts: () => void;
  onSetLayouts: (l: any) => void;
  onSetFieldStyles: (s: any) => void;
  onBackToDatabase: () => void;
}

export default function Editor({ 
  currentStudent, 
  layouts, 
  fieldStyles,
  globalSettings,
  onSaveLayouts,
  onSetLayouts,
  onSetFieldStyles,
  onBackToDatabase
}: EditorProps) {
  const [activeLayoutId, setActiveLayoutId] = useState('attestat_9_cover_combined');
  const [selectedField, setSelectedField] = useState<string | null>(null);
  const [showBackground, setShowBackground] = useState(true);
  const [bgOpacity, setBgOpacity] = useState(0.5);
  const [customBgImages, setCustomBgImages] = useState<any>({});

  const currentLayout = LAYOUTS_CONFIG[activeLayoutId as keyof typeof LAYOUTS_CONFIG];
  
  const getFieldPos = (layoutId: string, fieldKey: string) => {
    return layouts[layoutId]?.[fieldKey] || { 
      x: currentLayout.fields.find(f => f.key === fieldKey)?.x || 0,
      y: currentLayout.fields.find(f => f.key === fieldKey)?.y || 0
    };
  };

  const getFieldStyle = (layoutId: string, fieldKey: string) => {
    return fieldStyles[layoutId]?.[fieldKey] || {};
  };

  const updateFieldStyle = (key: string, value: any) => {
    if (!selectedField) return;
    const newStyles = {
      ...fieldStyles,
      [activeLayoutId]: {
        ...(fieldStyles[activeLayoutId] || {}),
        [selectedField]: {
          ...(fieldStyles[activeLayoutId]?.[selectedField] || {}),
          [key]: value
        }
      }
    };
    onSetFieldStyles(newStyles);
  };

  const moveField = (dx: number, dy: number) => {
    if (!selectedField) return;
    const currentPos = getFieldPos(activeLayoutId, selectedField);
    const newLayouts = {
      ...layouts,
      [activeLayoutId]: {
        ...(layouts[activeLayoutId] || {}),
        [selectedField]: {
          x: currentPos.x + dx,
          y: currentPos.y + dy
        }
      }
    };
    onSetLayouts(newLayouts);
  };

  const handleDragStart = (e: React.MouseEvent, fieldKey: string) => {
    if (e.button !== 0) return;
    e.stopPropagation();
    setSelectedField(fieldKey);
    
    const startX = e.clientX;
    const startY = e.clientY;
    const initialPos = getFieldPos(activeLayoutId, fieldKey);

    const onMouseMove = (moveEvent: MouseEvent) => {
      const dx = (moveEvent.clientX - startX) / 3.78; // Convert px to mm (roughly)
      const dy = (moveEvent.clientY - startY) / 3.78;
      
      const newLayouts = {
        ...layouts,
        [activeLayoutId]: {
          ...(layouts[activeLayoutId] || {}),
          [fieldKey]: {
            x: initialPos.x + dx,
            y: initialPos.y + dy
          }
        }
      };
      onSetLayouts(newLayouts);
    };

    const onMouseUp = () => {
      document.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseup', onMouseUp);
    };

    document.addEventListener('mousemove', onMouseMove);
    document.addEventListener('mouseup', onMouseUp);
  };

  const getFieldValue = (fieldKey: string, student: any) => {
    if (!student) return "";
    const g = globalSettings || {};
    
    switch (fieldKey) {
      case "dative_name": return student.useCustomName ? student.customDativeName : student.dativeName || student.firstName;
      case "fullname_ru": return student.useCustomName ? student.customFullnameRu : student.fullnameRu || `${student.lastName} ${student.firstName}`;
      case "fullname": return student.useCustomName ? student.customFullname : `${student.lastName} ${student.firstName} ${student.patronymic || ""}`;
      case "serial": return student.serialNumber;
      case "serial_ru": return student.serialNumber;
      case "attestat_number": return student.attestatNumber;
      case "director": return g.director;
      case "director_ru": return g.director;
      case "deputy": return g.deputy;
      case "deputy_ru": return g.deputy;
      case "class_teacher": return student.customClassTeacher || g.classTeacher;
      case "class_teacher_ru": return student.customClassTeacher || g.classTeacher;
      case "titul_school_kz": return g.titul_school_kz;
      case "titul_school_ru": return g.titul_school_ru;
      case "year": return g.year;
      case "year_ru": return g.year;
      case "year_bottom_kz": return g.year;
      case "year_bottom_ru": return g.year;
      case "city_kz": return g.city_kz;
      case "city_ru": return g.city_ru;
      case "date": return g.date;
      case "date_ru": return g.date;
      case "month_kz": return g.month_kz;
      case "month_ru": return g.month_ru;
      case "location_kz_school": return g.location_kz_school;
      case "location_ru_school": return g.location_ru_school;
      case "language_kz": return g.language_kz;
      case "language_ru": return g.language_ru;
      case "kurs_kz": return g.kurs_kz;
      case "kurs_ru": return g.kurs_ru;
      case "subj_drawing_kz": return g.subj_drawing_kz;
      case "subj_pe_kz": return g.subj_pe_kz;
      case "subj_nvp_kz": return g.subj_nvp_kz;
      case "subj_business_kz": return g.subj_business_kz;
      case "subj_graphics_kz": return g.subj_graphics_kz;
      case "subj_elective_kz": return g.subj_elective_kz;
      case "subj_drawing_ru": return g.subj_drawing_ru;
      case "subj_pe_ru": return g.subj_pe_ru;
      case "subj_nvp_ru": return g.subj_nvp_ru;
      case "subj_business_ru": return g.subj_business_ru;
      case "subj_graphics_ru": return g.subj_graphics_ru;
      case "subj_elective_ru": return g.subj_elective_ru;
      default: return "";
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (re) => {
      setCustomBgImages({ ...customBgImages, [activeLayoutId]: re.target?.result });
    };
    reader.readAsDataURL(file);
  };

  if (!currentStudent) {
    return (
      <div className="flex flex-col items-center justify-center h-full gap-6 bg-[#F9F8F6] text-[#8C877E] px-10">
        <div className="w-24 h-24 bg-white rounded-[2rem] shadow-sm border border-[#E2DFD8] flex items-center justify-center">
            <ImageIcon size={40} className="opacity-20 animate-pulse" />
        </div>
        <div className="text-center">
            <p className="font-bold text-[#2D2926] text-xl">Оқушы таңдалмады</p>
            <p className="text-sm mt-1 font-medium italic">Тізімнен оқушыны таңдап, "Ашу" батырмасын басыңыз</p>
        </div>
        <button 
          onClick={onBackToDatabase}
          className="mt-4 px-10 py-3.5 bg-[#4A5D4E] text-white font-bold rounded-2xl shadow-lg shadow-[#4A5D4E]/20 flex items-center gap-3 hover:bg-[#3D4D40] transition-all"
        >
          <ArrowLeft size={20} />
          <span>Тізімге оралу</span>
        </button>
      </div>
    );
  }

  return (
    <div className="h-full flex overflow-hidden bg-[#D6D2CA]/30 font-sans">
      {/* Sidebar: Fields List */}
      <div className="w-64 bg-[#F1EFEA] border-r border-[#E2DFD8] flex flex-col no-print">
        <div className="p-6 border-b border-[#E2DFD8] bg-white/50 font-bold text-[#8C877E] text-[10px] uppercase tracking-[0.2em]">
            Элементтер
        </div>
        <div className="flex-1 overflow-y-auto p-4 space-y-1.5">
          {currentLayout.fields.map(f => (
            <button
               key={f.key}
               onClick={() => setSelectedField(f.key)}
               className={`w-full text-left px-4 py-3 rounded-xl text-xs font-bold transition-all ${
                 selectedField === f.key 
                   ? 'bg-[#4A5D4E] text-white shadow-md shadow-[#4A5D4E]/10' 
                   : 'text-[#6B665E] hover:bg-white/60'
               }`}
            >
              {f.label}
            </button>
          ))}
        </div>
        <div className="p-5 border-t border-[#E2DFD8] bg-white/30">
            <button 
              onClick={onSaveLayouts}
              className="w-full py-3.5 bg-[#8E9D82] text-white font-bold rounded-2xl flex items-center justify-center gap-2 shadow-sm transition-all hover:bg-[#7D8C71] active:scale-95"
            >
               <Save size={18} />
               <span>Сақтау</span>
            </button>
        </div>
      </div>

      {/* Main Canvas Area */}
      <div className="flex-1 flex flex-col overflow-hidden relative">
        {/* Editor Toolbar */}
        <div className="h-14 bg-white border-b border-[#E2DFD8] flex items-center justify-between px-8 no-print z-30 shrink-0 shadow-sm">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
                 <select 
                  value={activeLayoutId} 
                  onChange={(e) => setActiveLayoutId(e.target.value)}
                  className="bg-[#F1F5EB] border border-[#E2DFD8] rounded-xl px-4 py-1.5 font-bold text-sm outline-none cursor-pointer text-[#4A5D4E] hover:bg-white transition-colors"
                >
                  {Object.values(LAYOUTS_CONFIG).map(l => (
                    <option key={l.id} value={l.id}>{l.name}</option>
                  ))}
                </select>
            </div>
            
            <div className="h-4 w-px bg-[#E2DFD8]" />
            
            <div className="flex items-center bg-[#F1EFEA] rounded-xl p-1 border border-[#E2DFD8]">
               <button 
                onClick={() => setShowBackground(!showBackground)}
                className={`p-2 rounded-lg transition-all ${showBackground ? 'bg-white shadow-sm text-[#4A5D4E]' : 'text-[#8C877E] hover:text-[#2D2926]'}`}
                title="Фонды көрсету/жасыру"
               >
                 {showBackground ? <Eye size={16} /> : <EyeOff size={16} />}
               </button>
               {showBackground && (
                 <div className="flex items-center px-2 gap-3">
                    <input 
                      type="range" min="0" max="1" step="0.1" 
                      className="w-16 accent-[#4A5D4E] h-1" 
                      value={bgOpacity}
                      onChange={(e) => setBgOpacity(Number(e.target.value))}
                    />
                    <label className="cursor-pointer text-[#6B665E] hover:text-[#4A5D4E] transition-colors" title="Сурет жүктеу">
                        <CloudUpload size={16} />
                        <input type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />
                    </label>
                 </div>
               )}
            </div>
          </div>

          <div className="flex items-center gap-3">
             <div className="bg-[#FFF8EB] px-4 py-1.5 rounded-xl border border-[#FFE7B8] font-bold text-amber-700 text-[11px] uppercase tracking-wider flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-amber-500 animate-pulse"></div>
                {currentStudent.lastName} {currentStudent.firstName}
             </div>
          </div>
        </div>

        {/* The Paper */}
        <div className="flex-1 overflow-auto p-12 flex justify-center scroll-smooth">
           <div 
            id="print-area"
            className="print-area bg-white shadow-2xl relative overflow-hidden shrink-0 print:shadow-none"
            style={{ 
              width: `${currentLayout.width}mm`, 
              height: `${currentLayout.height}mm`,
            }}
           >
              {/* Background Mockup (No Print) */}
              {showBackground && (
                <div className="absolute inset-0 pointer-events-none no-print border border-slate-100" style={{ zIndex: 0 }}>
                    <img 
                      src={customBgImages[activeLayoutId] || BACKGROUND_IMAGES[currentLayout.bgImage as keyof typeof BACKGROUND_IMAGES]} 
                      className="w-full h-full object-cover select-none pointer-events-none"
                      style={{ opacity: bgOpacity }}
                      alt="Background"
                    />
                </div>
              )}

              {/* Dynamic Fields */}
              {currentLayout.fields.map(field => {
                const pos = getFieldPos(activeLayoutId, field.key);
                const style = getFieldStyle(activeLayoutId, field.key);
                const isSelected = selectedField === field.key;
                const isVisible = style.isVisible !== false;

                const commonStyle: React.CSSProperties = {
                   left: `${pos.x}mm`,
                   top: `${pos.y}mm`,
                   fontSize: `${style.fontSize || 12}pt`,
                   fontWeight: style.fontWeight || 'normal',
                   fontStyle: style.fontStyle || 'normal',
                   textAlign: style.textAlign || (field.style?.includes('text-center') ? 'center' : 'left'),
                   lineHeight: style.lineHeight || 1.1,
                   width: style.width ? `${style.width}mm` : (field.style?.match(/w-\[(\d+)mm\]/)?.[1] ? `${field.style?.match(/w-\[(\d+)mm\]/)?.[1]}mm` : 'auto'),
                   letterSpacing: `${style.letterSpacing || 0}px`,
                   wordSpacing: `${style.wordSpacing || 0}px`,
                   color: 'black',
                   fontFamily: '"Times New Roman", Times, serif',
                   position: 'absolute',
                   zIndex: style.zIndex || 10,
                   whiteSpace: style.width ? 'pre-wrap' : 'nowrap',
                   cursor: 'move',
                   opacity: isVisible ? 1 : 0.2
                };

                // Split Logic for Subjects Containers
                if (field.isContainer && field.columns === 2) {
                   const subjects = field.colIndex === 0 ? SUBJECTS.slice(0, 16) : SUBJECTS.slice(16);
                   const lang = (currentLayout as any).lang || 'kz';

                   return (
                     <div 
                      key={field.key}
                      onMouseDown={(e) => handleDragStart(e, field.key)}
                      style={{...commonStyle, width: '82mm'}}
                      className={`print-clean ${isSelected ? 'outline outline-2 outline-blue-500 bg-blue-50/10' : ''} ${!isVisible && 'print:hidden'}`}
                     >
                       {subjects.map(s => {
                         const val = currentStudent.grades?.[s.id];
                         let formatted = formatGrade(val, lang);
                         // Custom format for RU 3 grade
                         if (s.id === 'eng' && String(val) === '3' && lang === 'ru') formatted = "3 (удовл.)";

                         return (
                           <div key={s.id} className="mb-1" style={{ fontSize: `${style.fontSize || 10.5}pt`, marginBottom: `${style.itemMargin || 3.1}px` }}>
                              {formatted}
                           </div>
                         );
                       })}
                     </div>
                   );
                }

                return (
                  <div
                    key={field.key}
                    onMouseDown={(e) => handleDragStart(e, field.key)}
                    style={commonStyle}
                    className={`print-clean flex items-center whitespace-pre-wrap ${isSelected ? 'outline outline-2 outline-blue-500 bg-blue-50/10' : ''} ${!isVisible && 'print:hidden'}`}
                  >
                    {getFieldValue(field.key, currentStudent)}
                  </div>
                );
              })}
           </div>
        </div>

        {/* Floating Style Controls (No Print) */}
        <AnimatePresence>
        {selectedField && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 50 }}
            className="fixed bottom-10 left-1/2 -translate-x-1/2 bg-white border border-[#E2DFD8] shadow-2xl rounded-3xl p-6 flex flex-wrap items-center gap-8 z-50 no-print max-w-[95vw]"
          >
            <div className="flex flex-col">
              <span className="text-[9px] font-bold text-[#8C877E] uppercase tracking-[0.2em] mb-1">Таңдалған өріс:</span>
              <span className="text-xs font-bold text-[#4A5D4E] bg-[#F1F5EB] px-3 py-1.5 rounded-xl border border-[#E2DFD8]">{currentLayout.fields.find(f => f.key === selectedField)?.label}</span>
            </div>

            <div className="h-10 w-px bg-[#E2DFD8]" />
            
            {/* Position */}
            <div className="flex gap-1.5 bg-[#F1EFEA] p-1.5 rounded-2xl border border-[#E2DFD8]">
               <button onClick={() => moveField(0, -0.5)} className="p-2 hover:bg-white rounded-xl hover:shadow-sm text-[#6B665E] hover:text-[#4A5D4E] transition-all" title="Жоғары"><AlignCenter size={16} className="rotate-180" /></button>
               <button onClick={() => moveField(0, 0.5)} className="p-2 hover:bg-white rounded-xl hover:shadow-sm text-[#6B665E] hover:text-[#4A5D4E] transition-all" title="Төмен"><AlignCenter size={16} /></button>
               <button onClick={() => moveField(-0.5, 0)} className="p-2 hover:bg-white rounded-xl hover:shadow-sm text-[#6B665E] hover:text-[#4A5D4E] transition-all" title="Солға"><AlignCenter size={16} className="rotate-90" /></button>
               <button onClick={() => moveField(0.5, 0)} className="p-2 hover:bg-white rounded-xl hover:shadow-sm text-[#6B665E] hover:text-[#4A5D4E] transition-all" title="Оңға"><AlignCenter size={16} className="-rotate-90" /></button>
            </div>

            {/* Typography */}
            <div className="flex gap-4 items-center">
              <Type size={20} className="text-[#8C877E]" />
              <div className="flex items-center gap-1 bg-[#F1EFEA] border border-[#E2DFD8] rounded-2xl overflow-hidden p-1">
                <button 
                  onClick={() => updateFieldStyle('fontSize', (getFieldStyle(activeLayoutId, selectedField).fontSize || 12) - 0.5)} 
                  className="w-8 h-8 flex items-center justify-center hover:bg-white rounded-xl text-[#4A5D4E] transition-all"
                >–</button>
                <div className="text-xs font-bold w-12 text-center text-[#2D2926]">{getFieldStyle(activeLayoutId, selectedField).fontSize || 12}pt</div>
                <button 
                   onClick={() => updateFieldStyle('fontSize', (getFieldStyle(activeLayoutId, selectedField).fontSize || 12) + 0.5)} 
                   className="w-8 h-8 flex items-center justify-center hover:bg-white rounded-xl text-[#4A5D4E] transition-all"
                >+</button>
              </div>
              
              <div className="flex gap-1 bg-[#F1EFEA] border border-[#E2DFD8] rounded-2xl p-1">
                <button 
                   onClick={() => updateFieldStyle('fontWeight', getFieldStyle(activeLayoutId, selectedField).fontWeight === 'bold' ? 'normal' : 'bold')}
                   className={`w-10 h-10 font-bold rounded-xl transition-all ${getFieldStyle(activeLayoutId, selectedField).fontWeight === 'bold' ? 'bg-[#4A5D4E] text-white shadow-sm' : 'text-[#6B665E] hover:bg-white'}`}
                >B</button>
                <button 
                   onClick={() => updateFieldStyle('fontStyle', getFieldStyle(activeLayoutId, selectedField).fontStyle === 'italic' ? 'normal' : 'italic')}
                   className={`w-10 h-10 italic font-bold rounded-xl transition-all ${getFieldStyle(activeLayoutId, selectedField).fontStyle === 'italic' ? 'bg-[#4A5D4E] text-white shadow-sm' : 'text-[#6B665E] hover:bg-white'}`}
                >I</button>
              </div>
            </div>

            {/* Alignments */}
            <div className="flex gap-1.5 bg-[#F1EFEA] border border-[#E2DFD8] rounded-2xl p-1.5">
               {[
                 { id: 'left', icon: AlignLeft },
                 { id: 'center', icon: AlignCenter },
                 { id: 'right', icon: AlignRight }
               ].map(btn => (
                 <button 
                  key={btn.id}
                  onClick={() => updateFieldStyle('textAlign', btn.id)}
                  className={`p-2 rounded-xl transition-all ${getFieldStyle(activeLayoutId, selectedField).textAlign === btn.id ? 'bg-[#4A5D4E] text-white' : 'text-[#6B665E] hover:bg-white'}`}
                 >
                   <btn.icon size={16} />
                 </button>
               ))}
            </div>

            {/* Geometry */}
            <div className="flex items-center gap-4 bg-[#F1EFEA] border border-[#E2DFD8] rounded-2xl px-5 py-2.5">
                <Maximize2 size={16} className="text-[#8C877E]" />
                <div className="flex flex-col gap-1.5">
                  <div className="flex justify-between items-center w-36">
                    <span className="text-[9px] font-bold text-[#8C877E] uppercase">Ені:</span>
                    <span className="text-[10px] font-mono font-bold text-[#4A5D4E]">{getFieldStyle(activeLayoutId, selectedField).width || 'Авто'}</span>
                  </div>
                  <input 
                    type="range" min="10" max="250" 
                    className="w-36 accent-[#4A5D4E] h-1" 
                    value={getFieldStyle(activeLayoutId, selectedField).width || 0}
                    onChange={(e) => updateFieldStyle('width', Number(e.target.value))}
                  />
                </div>
            </div>

             <div className="flex items-center gap-4 bg-[#F1EFEA] border border-[#E2DFD8] rounded-2xl px-5 py-2.5">
                <Layers size={16} className="text-[#8C877E]" />
                <div className="flex flex-col gap-1.5">
                  <div className="flex justify-between items-center w-28">
                    <span className="text-[9px] font-bold text-[#8C877E] uppercase">Аралық:</span>
                    <span className="text-[10px] font-mono font-bold text-[#4A5D4E]">{getFieldStyle(activeLayoutId, selectedField).itemMargin || 3.1}</span>
                  </div>
                  <input 
                    type="range" min="0" max="20" step="0.1" 
                    className="w-28 accent-[#4A5D4E] h-1" 
                    value={getFieldStyle(activeLayoutId, selectedField).itemMargin || 3.1}
                    onChange={(e) => updateFieldStyle('itemMargin', Number(e.target.value))}
                  />
                </div>
            </div>

            <button 
              onClick={() => updateFieldStyle('isVisible', getFieldStyle(activeLayoutId, selectedField).isVisible === false)}
              className={`p-3 rounded-2xl border transition-all ${getFieldStyle(activeLayoutId, selectedField).isVisible === false ? 'bg-red-50 text-red-600 border-red-200' : 'bg-[#E8F1E4] text-[#4A5D4E] border-[#CDE0C5]'}`}
              title="Басып шығаруда көрсету/жасыру"
            >
              {getFieldStyle(activeLayoutId, selectedField).isVisible === false ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>

            <button 
              onClick={() => setSelectedField(null)}
              className="p-3 bg-[#E8E5DE] text-[#6B665E] hover:bg-[#DAD6CD] rounded-2xl transition-all"
            >
              <ChevronDown size={20} />
            </button>
          </motion.div>
        )}
        </AnimatePresence>
      </div>
    </div>
  );
}
