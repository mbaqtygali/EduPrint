import React from 'react';
import { 
  Plus, 
  Download, 
  Upload, 
  Trash2, 
  Edit3, 
  Eye,
  FileSpreadsheet,
  Search,
  Users
} from 'lucide-react';
import { downloadCSVSample } from './utils';

interface StudentTableProps {
  students: any[];
  onAdd: () => void;
  onEdit: (student: any) => void;
  onDelete: (id: string) => void;
  onOpen: (student: any) => void;
  onUpdateField: (id: string, field: string, value: string) => void;
  onImportCSV: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export default function StudentTable({ 
  students, 
  onAdd, 
  onEdit, 
  onDelete, 
  onOpen, 
  onUpdateField,
  onImportCSV
}: StudentTableProps) {
  const [searchTerm, setSearchTerm] = React.useState('');

  const filteredStudents = students.filter(s => 
    `${s.lastName} ${s.firstName}`.toLowerCase().includes(searchTerm.toLowerCase()) ||
    s.serialNumber?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    s.attestatNumber?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-10 h-full overflow-hidden flex flex-col">
      <div className="bg-white rounded-3xl shadow-sm border border-[#E2DFD8] flex flex-col flex-1 overflow-hidden">
        {/* Toolbar */}
        <div className="p-5 border-b border-[#E2DFD8] flex flex-wrap items-center justify-between gap-4 bg-[#F1EFEA]/30">
          <div className="relative w-full max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8C877E]" />
            <input 
              type="text"
              placeholder="Оқушыны іздеу..."
              className="w-full pl-11 pr-4 py-2.5 bg-white border border-[#E2DFD8] rounded-2xl text-sm focus:ring-2 focus:ring-[#4A5D4E] outline-none transition-all placeholder-[#8C877E]/50"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="flex items-center gap-3">
            <button 
              onClick={downloadCSVSample}
              className="flex items-center gap-2 px-4 py-2.5 text-xs font-bold text-[#4A5D4E] bg-[#F1F5EB] border border-[#E2DFD8] rounded-2xl hover:bg-[#E8E5DE] transition-all"
            >
              <FileSpreadsheet size={14} />
              <span className="hidden sm:inline">Excel үлгі</span>
            </button>
            
            <label className="flex items-center gap-2 px-4 py-2.5 text-xs font-bold text-[#6B665E] bg-[#E8E5DE] border border-[#E2DFD8] rounded-2xl hover:bg-[#DAD6CD] transition-all cursor-pointer">
              <Upload size={14} />
              <span className="hidden sm:inline">CSV Жүктеу</span>
              <input type="file" accept=".csv" className="hidden" onChange={onImportCSV} />
            </label>

            <button 
              onClick={onAdd}
              className="flex items-center gap-2 px-6 py-2.5 text-sm font-bold text-white bg-[#4A5D4E] rounded-2xl hover:bg-[#3D4D40] shadow-sm transition-all active:scale-[0.98]"
            >
              <Plus size={18} />
              <span>Оқушы қосу</span>
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="flex-1 overflow-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#F1EFEA] text-[#8C877E] text-[10px] font-bold uppercase tracking-widest sticky top-0 z-10 border-b border-[#E2DFD8]">
                <th className="px-8 py-5 w-16 text-center">№</th>
                <th className="px-8 py-5">Оқушының аты-жөні</th>
                <th className="px-8 py-5">Тіркеу №</th>
                <th className="px-8 py-5">Аттестат №</th>
                <th className="px-8 py-5 text-right">Әрекеттер</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2DFD8]/50">
              {filteredStudents.map((student, index) => (
                <tr key={student.id} className="hover:bg-[#F9F8F6] transition-colors group">
                  <td className="px-8 py-5 text-center text-xs text-[#8C877E] font-mono italic">
                    {index + 1}
                  </td>
                  <td className="px-8 py-5">
                    <div className="flex flex-col">
                      <span className="text-sm font-bold text-[#2D2926]">
                        {student.lastName} {student.firstName}
                      </span>
                      <span className="text-[10px] text-[#8C877E] font-medium uppercase tracking-tight">
                        {student.patronymic || '—'}
                      </span>
                    </div>
                  </td>
                  <td className="px-8 py-5">
                    <input 
                      className="text-xs font-mono text-[#4A5D4E] bg-transparent border-none p-0 focus:ring-0 w-full hover:bg-white focus:bg-white rounded px-2 py-1 transition-all"
                      defaultValue={student.serialNumber || ''}
                      onBlur={(e) => onUpdateField(student.id, 'serialNumber', e.target.value)}
                    />
                  </td>
                  <td className="px-8 py-5">
                    <input 
                      className="text-xs font-mono text-red-600 bg-transparent border-none p-0 focus:ring-0 w-full hover:bg-white focus:bg-white rounded px-2 py-1 transition-all"
                      defaultValue={student.attestatNumber || ''}
                      onBlur={(e) => onUpdateField(student.id, 'attestatNumber', e.target.value)}
                    />
                  </td>
                  <td className="px-8 py-5 text-right">
                    <div className="flex items-center justify-end gap-2 opacity-100 sm:opacity-0 group-hover:opacity-100 transition-all">
                      <button 
                        onClick={() => onOpen(student)}
                        className="p-2.5 text-[#4A5D4E] hover:bg-[#F1F5EB] rounded-2xl transition-all border border-transparent hover:border-[#E2DFD8]"
                        title="Редакторда ашу"
                      >
                        <Eye size={18} />
                      </button>
                      <button 
                        onClick={() => onEdit(student)}
                        className="p-2.5 text-[#6B665E] hover:bg-[#E8E5DE] rounded-2xl transition-all border border-transparent hover:border-[#E2DFD8]"
                        title="Өңдеу"
                      >
                        <Edit3 size={18} />
                      </button>
                      <button 
                        onClick={() => onDelete(student.id)}
                        className="p-2.5 text-red-500 hover:bg-red-50 rounded-2xl transition-all border border-transparent hover:border-red-100"
                        title="Өшіру"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filteredStudents.length === 0 && (
                <tr>
                  <td colSpan={5} className="py-24 text-center">
                    <div className="flex flex-col items-center gap-3 text-[#8C877E]">
                      <div className="w-16 h-16 bg-[#F1EFEA] rounded-3xl flex items-center justify-center mb-2">
                        <Users size={32} className="opacity-40" />
                      </div>
                      <p className="text-sm font-semibold italic">Тізім бос немесе ешкім табылмады</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        
        {/* Footer info */}
        <div className="px-8 py-5 border-t border-[#E2DFD8] bg-[#F1EFEA]/30 text-[10px] text-[#8C877E] font-bold uppercase tracking-widest flex justify-between items-center sm:px-10">
           <span>Барлығы: {students.length} оқушы</span>
           <span className="hidden sm:inline">Nomad Digital Education Cloud System</span>
        </div>
      </div>
    </div>
  );
}
