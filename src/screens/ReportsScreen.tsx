import React, { useState } from 'react';
import { 
  FileText, 
  FileSpreadsheet, 
  Printer, 
  Download, 
  Trophy, 
  CalendarCheck, 
  ClipboardList, 
  AlertTriangle,
  School,
  Sparkles,
  CheckCircle2
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ExportService } from '../services/exportService';
import { GoogleAdSenseBanner } from '../components/GoogleAdSenseBanner';

export const ReportsScreen: React.FC = () => {
  const { 
    classes, 
    students, 
    assessments, 
    grades, 
    user, 
    academicYears, 
    activeYearId, 
    getClassStats, 
    getAllStudentsStats, 
    getHonorStudents, 
    getStudentsNeedingSupport
  } = useApp();

  const [selectedClassId, setSelectedClassId] = useState<string>(classes[0]?.id || '');
  const [selectedStudentId, setSelectedStudentId] = useState<string>('');
  const [selectedTrimester, setSelectedTrimester] = useState<string>('الفصل الأول');
  const [isGenerating, setIsGenerating] = useState(false);

  const selectedClass = classes.find((c) => c.id === selectedClassId);
  const classStudents = students.filter((s) => s.classId === selectedClassId);
  const classStats = selectedClassId ? getClassStats(selectedClassId) : null;
  const currentYearName = academicYears.find((y) => y.id === activeYearId)?.name || '2025-2026';

  // 1. Export Class Matrix Excel
  const handleExportClassExcel = () => {
    if (selectedClass && classStats) {
      const classAssessments = assessments.filter((a) => a.classId === selectedClassId);
      ExportService.exportGradesMatrixToExcel(
        selectedClass,
        classStudents,
        classAssessments,
        grades,
        classStats.studentsStats
      );
    }
  };

  // 2. Export Class PDF Bulletin
  const handleExportClassPDF = () => {
    if (selectedClass && classStats) {
      ExportService.exportClassSummaryPDF(user, selectedClass, classStats, currentYearName);
    }
  };

  // 3. Export Single Student PDF
  const handleExportStudentPDF = () => {
    const studentStats = classStats?.studentsStats.find((s) => s.student.id === selectedStudentId);
    if (selectedClass && studentStats) {
      ExportService.exportStudentReportPDF(user, selectedClass, studentStats, currentYearName);
    }
  };

  // 4. Export Honors List Excel
  const handleExportHonorsExcel = () => {
    const honors = getHonorStudents();
    const honorRawStudents = honors.map((h) => h.student);
    ExportService.exportStudentsToExcel('لوحة الشرف والتفوق الأكاديمي', honorRawStudents, honors);
  };

  // 5. Export Remedial Support List Excel
  const handleExportSupportExcel = () => {
    const support = getStudentsNeedingSupport();
    const supportRawStudents = support.map((s) => s.student);
    ExportService.exportStudentsToExcel('قائمة التلاميذ المعنيين بحصص الاستدراك والدعم', supportRawStudents, support);
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
          مركز التقارير والكشوفات الرسمية
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
          توليد وتصدير كشوف النقاط، بطاقات التقويم الفردية، لوحات الشرف، وملفات Excel بنقرة واحدة.
        </p>
      </div>

      {/* Google AdSense Placement */}
      <GoogleAdSenseBanner locationLabel="التقارير والكشوفات" />

      {/* Class Selection & Global Settings */}
      <div className="bg-white dark:bg-slate-900 p-5 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xs grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
            القسم المستهدف:
          </label>
          <select
            value={selectedClassId}
            onChange={(e) => {
              setSelectedClassId(e.target.value);
              setSelectedStudentId('');
            }}
            className="w-full px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white font-bold text-xs sm:text-sm"
          >
            {classes.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name} ({c.level})
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
            الفترة الدراسية:
          </label>
          <select
            value={selectedTrimester}
            onChange={(e) => setSelectedTrimester(e.target.value)}
            className="w-full px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white font-bold text-xs sm:text-sm"
          >
            <option value="الفصل الأول">الفصل الأول</option>
            <option value="الفصل الثاني">الفصل الثاني</option>
            <option value="الفصل الثالث">الفصل الثالث</option>
            <option value="التقرير السنوي الشامل">التقرير السنوي الشامل</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
            السنة الدراسية:
          </label>
          <div className="px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-mono font-bold text-xs sm:text-sm">
            {currentYearName}
          </div>
        </div>
      </div>

      {/* Available Report Types Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        
        {/* 1. Class Summary Sheet (PDF & Excel) */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-5 sm:p-6 border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col justify-between">
          <div>
            <div className="w-10 h-10 rounded-2xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 flex items-center justify-center mb-3">
              <ClipboardList className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-black text-slate-900 dark:text-white mb-1">
              كشف نقاط القسم الشامل (Matrix)
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-4 leading-relaxed">
              جدول إحصائي ورقمي كامل لجميع تلاميذ القسم، يشمل كل علامات الفروض، الاختبارات، المعدلات والترتيب ونسب الحضور.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-slate-100 dark:border-slate-800">
            <button
              onClick={handleExportClassPDF}
              className="flex-1 flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold shadow-xs cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              <span>تصدير PDF</span>
            </button>
            <button
              onClick={handleExportClassExcel}
              className="flex-1 flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold shadow-xs cursor-pointer"
            >
              <FileSpreadsheet className="w-4 h-4 text-emerald-400" />
              <span>تصدير Excel</span>
            </button>
          </div>
        </div>

        {/* 2. Individual Student Report Card */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-5 sm:p-6 border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col justify-between">
          <div>
            <div className="w-10 h-10 rounded-2xl bg-purple-50 dark:bg-purple-950/60 text-purple-600 flex items-center justify-center mb-3">
              <FileText className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-black text-slate-900 dark:text-white mb-1">
              بطاقة تقويم التلميذ الفردية (PDF)
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-3 leading-relaxed">
              كشف فردي رسمي يسلم للولي، يتضمن النتائج، التقييم التربوي، والسلوك والملاحظات.
            </p>

            <select
              value={selectedStudentId}
              onChange={(e) => setSelectedStudentId(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white font-bold text-xs mb-3"
            >
              <option value="">اختر التلميذ لطباعة بطاقته...</option>
              {classStudents.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.lastName} {s.firstName}
                </option>
              ))}
            </select>
          </div>

          <div className="pt-3 border-t border-slate-100 dark:border-slate-800">
            <button
              onClick={handleExportStudentPDF}
              disabled={!selectedStudentId}
              className="w-full flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-purple-600 hover:bg-purple-500 disabled:opacity-50 text-white text-xs font-bold shadow-xs cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              <span>طباعة بطاقة التلميذ المختار</span>
            </button>
          </div>
        </div>

        {/* 3. Honors Roll & Certificates */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-5 sm:p-6 border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col justify-between">
          <div>
            <div className="w-10 h-10 rounded-2xl bg-amber-50 dark:bg-amber-950/60 text-amber-600 flex items-center justify-center mb-3">
              <Trophy className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-black text-slate-900 dark:text-white mb-1">
              لوحة الشرف وشهادات التكريم
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-4 leading-relaxed">
              كشف خاص بالمتفوقين الحاصلين على معدلات امتياز وجيد جداً لتعليقها أو تقديمها لإدارة المؤسسة.
            </p>
          </div>

          <div className="pt-3 border-t border-slate-100 dark:border-slate-800">
            <button
              onClick={handleExportHonorsExcel}
              className="w-full flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-amber-600 hover:bg-amber-500 text-white text-xs font-bold shadow-xs cursor-pointer"
            >
              <FileSpreadsheet className="w-4 h-4 text-white" />
              <span>تصدير قائمة الشرف (Excel)</span>
            </button>
          </div>
        </div>

        {/* 4. Support & Remedial Session Plan */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-5 sm:p-6 border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col justify-between">
          <div>
            <div className="w-10 h-10 rounded-2xl bg-rose-50 dark:bg-rose-950/60 text-rose-600 flex items-center justify-center mb-3">
              <AlertTriangle className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-black text-slate-900 dark:text-white mb-1">
              قائمة الاستدراك والدعم البيداغوجي
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-4 leading-relaxed">
              تقرير رسمي بالتلاميذ المحتاجين لمعالجة بيداغوجية، مع تشخيص أسباب التعثر ونقاط الضعف وأرقام الهواتف.
            </p>
          </div>

          <div className="pt-3 border-t border-slate-100 dark:border-slate-800">
            <button
              onClick={handleExportSupportExcel}
              className="w-full flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold shadow-xs cursor-pointer"
            >
              <FileSpreadsheet className="w-4 h-4 text-white" />
              <span>تصدير كشف الاستدراك (Excel)</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
