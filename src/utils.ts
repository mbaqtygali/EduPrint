import { SUBJECTS } from './constants';

export const parseCSV = (csvContent: string) => {
  let separator = ",";
  if (csvContent.indexOf(";") > csvContent.indexOf(",")) separator = ";";

  const lines = csvContent.split('\n').filter(l => l.trim() !== "");
  if (lines.length < 2) return [];
  
  const headers = lines[0].split(separator).map(h => h.trim());
  const students: any[] = [];

  for (let i = 1; i < lines.length; i++) {
    const cols = lines[i].split(separator);
    if (cols.length < 2) continue;

    const student: any = { grades: {}, extras: {} };
    headers.forEach((header, index) => {
      const val = cols[index]?.trim() || "";
      if (header === "ТӘА") {
        const parts = val.split(" ").filter(p => p.trim() !== "");
        student.lastName = parts[0] || "";
        student.firstName = parts[1] || "";
        student.patronymic = parts.slice(2).join(" ") || "";
      } else if (header === "Кімге") {
        student.dativeName = val;
      } else if (header === "Кому") {
        student.fullnameRu = val;
      } else if (header === "Тіркеу_номері") {
        student.serialNumber = val;
      } else if (header === "Аттестат_номері") {
        student.attestatNumber = val;
      } else {
        const subject = SUBJECTS.find(s => s.csv === header);
        if (subject) student.grades[subject.id] = val;
      }
    });

    if (student.lastName) students.push(student);
  }
  return students;
};

export const downloadCSVSample = () => {
  const headers = ["№", "ТӘА", ...SUBJECTS.map(s => s.csv), "Кімге", "Кому", "Тіркеу_номері", "Аттестат_номері"];
  const sample = ["1", "Ахметов Айдос Ержанұлы", ...SUBJECTS.map(() => "5"), "Ахметов Айдосқа", "Ахметова Айдоса", "BS1234567", "0000001"];

  const csvContent = "\uFEFF" + headers.join(",") + "\n" + sample.join(",");
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.setAttribute("href", url);
  link.setAttribute("download", "student_template.csv");
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};
