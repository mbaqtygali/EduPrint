import React, { useState, useEffect } from 'react';
import { onAuthStateChanged, User } from 'firebase/auth';
import { 
  collection, 
  doc, 
  onSnapshot, 
  setDoc, 
  updateDoc, 
  deleteDoc, 
  query, 
  orderBy,
  writeBatch
} from 'firebase/firestore';
import { auth, db, APP_ID } from './lib/firebase';
import Auth from './Auth';
import Dashboard from './Dashboard';
import StudentTable from './StudentTable';
import StudentModal from './StudentModal';
import Editor from './Editor';
import Settings from './Settings';
import { parseCSV } from './utils';

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('database');
  
  // Data State
  const [students, setStudents] = useState<any[]>([]);
  const [globalData, setGlobalData] = useState<any>({});
  const [layouts, setLayouts] = useState<any>({});
  const [fieldStyles, setFieldStyles] = useState<any>({});
  
  // UI State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingStudent, setEditingStudent] = useState<any>(null);
  const [activeStudent, setActiveStudent] = useState<any>(null);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => {
      setUser(u);
      setLoading(false);
    });
    return unsub;
  }, []);

  useEffect(() => {
    if (!user) return;

    // Students Stream
    const qStudents = query(
      collection(db, "artifacts", APP_ID, "users", user.uid, "students"),
      orderBy("lastName")
    );
    const unsubStudents = onSnapshot(qStudents, (snap) => {
      setStudents(snap.docs.map(d => ({ id: d.id, ...d.data() })));
    });

    // Global Settings Stream
    const docRef = doc(db, "artifacts", APP_ID, "users", user.uid, "data", "settings_global");
    const unsubSettings = onSnapshot(docRef, (docSnap) => {
      if (docSnap.exists()) {
        const data = docSnap.data();
        if (data.global) setGlobalData(data.global);
        if (data.layouts) setLayouts(data.layouts);
        if (data.fieldStyles) setFieldStyles(data.fieldStyles);
      }
    });

    return () => {
      unsubStudents();
      unsubSettings();
    };
  }, [user]);

  const handleAddStudent = () => {
    setEditingStudent({ grades: {}, extras: {}, useCustomName: false });
    setIsModalOpen(true);
  };

  const handleEditStudent = (s: any) => {
    setEditingStudent({ ...s });
    setIsModalOpen(true);
  };

  const handleSaveStudent = async (data: any) => {
    if (!user) return;
    try {
      const studentId = data.id || doc(collection(db, "temp")).id;
      const ref = doc(db, "artifacts", APP_ID, "users", user.uid, "students", studentId);
      
      // Basic auto-derivation for dative name if missing
      if (!data.dativeName && data.firstName && !data.useCustomName) {
         data.dativeName = data.firstName + "ға/ге";
      }

      await setDoc(ref, data, { merge: true });
      setIsModalOpen(false);
    } catch (err) {
      console.error(err);
      alert("Сақтау қатесі: " + (err as Error).message);
    }
  };

  const handleDeleteStudent = async (id: string) => {
    if (!user || !confirm("Өшіруге сенімдісіз бе?")) return;
    await deleteDoc(doc(db, "artifacts", APP_ID, "users", user.uid, "students", id));
  };

  const handleUpdateField = async (id: string, field: string, value: string) => {
    if (!user) return;
    await updateDoc(doc(db, "artifacts", APP_ID, "users", user.uid, "students", id), {
      [field]: value
    });
  };

  const handleImportCSV = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!user || !e.target.files?.[0]) return;
    const file = e.target.files[0];
    const reader = new FileReader();
    reader.onload = async (event) => {
      const content = event.target?.result as string;
      const newStudents = parseCSV(content);
      if (newStudents.length > 0 && confirm(`${newStudents.length} оқушы табылды. Жүктеу керек пе?`)) {
        const batch = writeBatch(db);
        newStudents.forEach(item => {
          const ref = doc(collection(db, "artifacts", APP_ID, "users", user.uid, "students"));
          batch.set(ref, item);
        });
        await batch.commit();
        alert("Сәтті жүктелді!");
      }
    };
    reader.readAsText(file);
  };

  const saveGlobalSettings = async (newData?: any) => {
    if (!user) return;
    const ref = doc(db, "artifacts", APP_ID, "users", user.uid, "data", "settings_global");
    await setDoc(ref, { 
      global: newData || globalData,
      layouts: layouts,
      fieldStyles: fieldStyles
    }, { merge: true });
    if (!newData) alert("Баптаулар сақталды!");
  };

  const handlePrint = () => {
    window.print();
  };

  if (loading) {
    return (
      <div className="h-screen flex flex-col items-center justify-center gap-4 bg-slate-50">
         <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
         <p className="text-slate-400 font-medium text-sm animate-pulse">Жүктелуде...</p>
      </div>
    );
  }

  if (!user) return <Auth />;

  return (
    <>
      <Dashboard activeTab={activeTab} setActiveTab={setActiveTab} onPrint={handlePrint}>
        {activeTab === 'database' && (
          <StudentTable 
            students={students}
            onAdd={handleAddStudent}
            onEdit={handleEditStudent}
            onDelete={handleDeleteStudent}
            onOpen={(s) => { setActiveStudent(s); setActiveTab('editor'); }}
            onUpdateField={handleUpdateField}
            onImportCSV={handleImportCSV}
          />
        )}
        {activeTab === 'editor' && (
          <Editor 
            currentStudent={activeStudent}
            layouts={layouts}
            fieldStyles={fieldStyles}
            globalSettings={globalData}
            onSetLayouts={setLayouts}
            onSetFieldStyles={setFieldStyles}
            onSaveLayouts={() => saveGlobalSettings()}
            onBackToDatabase={() => setActiveTab('database')}
          />
        )}
        {activeTab === 'settings' && (
          <Settings 
            globalSettings={globalData}
            setGlobalSettings={setGlobalData}
            onSave={() => saveGlobalSettings()}
          />
        )}
      </Dashboard>

      <StudentModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        student={editingStudent}
        setStudent={setEditingStudent}
        onSave={handleSaveStudent}
      />
    </>
  );
}
