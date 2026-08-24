import React, { useState } from 'react';
import { 
  Trophy, 
  Flame, 
  Sparkles, 
  Award, 
  Printer, 
  ChevronLeft, 
  Search,
  School,
  FileSpreadsheet
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ExportService } from '../services/exportService';
import { GoogleAdSenseBanner } from '../components/GoogleAdSenseBanner';

export const HonorsScreen: React.FC = () => {
  const { 
    classes, 
    getHonorStudents, 
    setSelectedStudentId, 
    setActiveScreen, 
    user,
    academicYears,
    activeYearId
  } = useApp();

  const [classFilter, setClassFilter] = useState<string>('all');
  const [minGpa, setMinGpa] = useState<number>(14);

  const honorStudents = getHonorStudents(minGpa);
  const currentYearName = academicYears.find((y) => y.id === activeYearId)?.name || '2025-2026';

  const filtered = honorStudents.filter((item) => {
    if (classFilter !== 'all' && item.student.classId !== classFilter) return false;
    return true;
  });

  const handlePrintStudentPDF = (item: any) => {
    const classObj = classes.find((c) => c.id === item.student.classId);
    if (classObj) {
      ExportService.exportStudentReportPDF(user, classObj, item, currentYearName);
    }
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-amber-600 via-amber-500 to-amber-700 text-white rounded-3xl p-6 sm:p-8 shadow-xl relative overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="relative z-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 text-white text-xs font-bold mb-3 backdrop-blur-xs">
            <Flame className="w-4 h-4 text-amber-200" />
            <span>لوحة الشرف والتكريم الأكاديمي</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-white">
            قائمة التلاميذ النجباء والمتفوقين
          </h1>
          <p className="text-xs sm:text-sm text-amber-100 max-w-xl mt-1">
            تكريم أصحاب أعلى المعدلات الأكاديمية والنتائج المتميزة في المادة وتشجيعهم على الاستمرار.
          </p>
        </div>

        <div className="flex items-center gap-3 relative z-10">
          <div className="p-4 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 text-center">
            <span className="text-2xl font-black text-white">{filtered.length}</span>
            <span className="block text-[11px] text-amber-100 font-bold">تلميذ مكرّم</span>
          </div>
        </div>
      </div>

      {/* Google AdSense Placement */}
      <GoogleAdSenseBanner locationLabel="لوحة الشرف" />

      {/* Filter Bar */}
      <div className="bg-white dark:bg-slate-900 p-4 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
          <div>
            <label className="block text-[11px] font-bold text-slate-500 mb-1">تصفية حسب القسم:</label>
            <select
              value={classFilter}
              onChange={(e) => setClassFilter(e.target.value)}
              className="px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white font-bold text-xs sm:text-sm"
            >
              <option value="all">جميع الأقسام</option>
              {classes.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-bold text-slate-500 mb-1">الحد الأدنى للمعدل:</label>
            <select
              value={minGpa}
              onChange={(e) => setMinGpa(Number(e.target.value))}
              className="px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white font-bold text-xs sm:text-sm"
            >
              <option value={16}>16 / 20 فما فوق (امتياز)</option>
              <option value={14}>14 / 20 فما فوق (جيد جداً وجيد)</option>
              <option value={12}>12 / 20 فما فوق (لوحة تشجيع)</option>
            </select>
          </div>
        </div>
      </div>

      {/* Honor Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((item, idx) => {
          const classObj = classes.find((c) => c.id === item.student.classId);
          const appreciation = item.gpa >= 16 ? 'لوحة شرف وامتياز' : item.gpa >= 14 ? 'تهنئة وتشجيع' : 'لوحة استحسان';
          const badgeBg = item.gpa >= 16 ? 'bg-amber-500 text-white' : item.gpa >= 14 ? 'bg-indigo-600 text-white' : 'bg-emerald-600 text-white';

          return (
            <div
              key={item.student.id}
              className="bg-white dark:bg-slate-900 rounded-3xl p-5 sm:p-6 border border-amber-200/70 dark:border-amber-900/30 shadow-xs hover:shadow-lg hover:border-amber-400 transition-all flex flex-col justify-between relative overflow-hidden group"
            >
              {/* Background badge icon */}
              <Trophy className="w-24 h-24 text-amber-500/5 absolute -left-4 -bottom-4 pointer-events-none group-hover:scale-110 transition-transform" />

              <div>
                <div className="flex items-start justify-between gap-2 mb-3">
                  <span className={`text-[10px] font-black px-2.5 py-1 rounded-full uppercase tracking-wider ${badgeBg}`}>
                    {appreciation}
                  </span>
                  <span className="font-mono font-black text-amber-600 text-sm">
                    #{item.rank} بالقسم
                  </span>
                </div>

                <h3 className="text-lg font-black text-slate-900 dark:text-white">
                  {item.student.lastName} {item.student.firstName}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  القسم: <strong>{classObj?.name}</strong> • رقم: {item.student.studentNumber}
                </p>

                <div className="my-4 p-3 rounded-2xl bg-amber-50/60 dark:bg-amber-950/20 border border-amber-200/50 dark:border-amber-900/20 flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-600 dark:text-slate-300">المعدل العام المحصل:</span>
                  <span className="text-xl font-black text-amber-600 dark:text-amber-400">
                    {item.gpa.toFixed(2)} <span className="text-xs font-normal text-slate-400">/20</span>
                  </span>
                </div>

                {item.latestEvaluation?.strengths && (
                  <p className="text-xs text-slate-600 dark:text-slate-300 p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/40 line-clamp-2">
                    ✨ {item.latestEvaluation.strengths}
                  </p>
                )}
              </div>

              {/* Actions Footer */}
              <div className="mt-5 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2">
                <button
                  onClick={() => {
                    setSelectedStudentId(item.student.id);
                    setActiveScreen('studentDetail');
                  }}
                  className="text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline"
                >
                  الملف الكامل ←
                </button>
                <button
                  onClick={() => handlePrintStudentPDF(item)}
                  className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-bold transition-colors cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>شهادة التكريم</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
