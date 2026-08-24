import React, { useState } from 'react';
import { 
  AlertTriangle, 
  Phone, 
  MessageCircle, 
  UserX, 
  FileSpreadsheet, 
  ChevronLeft, 
  HeartHandshake, 
  AlertCircle,
  HelpCircle,
  Clock
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ExportService } from '../services/exportService';
import { GoogleAdSenseBanner } from '../components/GoogleAdSenseBanner';

export const NeedsSupportScreen: React.FC = () => {
  const { 
    classes, 
    getStudentsNeedingSupport, 
    setSelectedStudentId, 
    setActiveScreen
  } = useApp();

  const [classFilter, setClassFilter] = useState<string>('all');
  const supportStudents = getStudentsNeedingSupport();

  const filtered = supportStudents.filter((item) => {
    if (classFilter !== 'all' && item.student.classId !== classFilter) return false;
    return true;
  });

  const handleWhatsApp = (phone?: string) => {
    if (phone) {
      const clean = phone.replace(/[^0-9]/g, '');
      window.open(`https://wa.me/${clean}`, '_blank');
    }
  };

  const handleExportExcel = () => {
    const rawStudents = filtered.map((f) => f.student);
    ExportService.exportStudentsToExcel('قائمة التلاميذ المحتاجين لمتابعة ودعم', rawStudents, filtered);
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-rose-700 via-rose-600 to-slate-900 text-white rounded-3xl p-6 sm:p-8 shadow-xl relative overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="relative z-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 text-white text-xs font-bold mb-3 backdrop-blur-xs">
            <HeartHandshake className="w-4 h-4 text-rose-200" />
            <span>خطة الدعم البيداغوجي والمتابعة الفردية</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-white">
            سجل التلاميذ الذين يحتاجون لمتابعة خاصة
          </h1>
          <p className="text-xs sm:text-sm text-rose-100 max-w-xl mt-1">
            رصد استباقي للتلاميذ المعرضين للتعثر الدراسي أو تكرار الغيابات لتقديم حصص الاستدراك والتواصل مع الأولياء.
          </p>
        </div>

        <div className="flex items-center gap-3 relative z-10">
          <div className="p-4 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 text-center">
            <span className="text-2xl font-black text-white">{filtered.length}</span>
            <span className="block text-[11px] text-rose-100 font-bold">تلميذ في خطة الدعم</span>
          </div>
        </div>
      </div>

      {/* Google AdSense Placement */}
      <GoogleAdSenseBanner locationLabel="متابعة المتعثرين" />

      {/* Filter and Export Bar */}
      <div className="bg-white dark:bg-slate-900 p-4 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <div>
            <label className="block text-[11px] font-bold text-slate-500 mb-1">تصفية حسب القسم:</label>
            <select
              value={classFilter}
              onChange={(e) => setClassFilter(e.target.value)}
              className="px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white font-bold text-xs sm:text-sm"
            >
              <option value="all">جميع الأقسام ({classes.length})</option>
              {classes.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <button
          onClick={handleExportExcel}
          className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold transition-all shadow-xs cursor-pointer"
        >
          <FileSpreadsheet className="w-4 h-4 text-rose-400" />
          <span>تصدير قائمة الاستدراك (Excel)</span>
        </button>
      </div>

      {/* Cards List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((item) => {
          const classObj = classes.find((c) => c.id === item.student.classId);

          return (
            <div
              key={item.student.id}
              className="bg-white dark:bg-slate-900 rounded-3xl p-5 sm:p-6 border border-rose-200/80 dark:border-rose-900/40 shadow-xs hover:shadow-md hover:border-rose-400 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-2 mb-2">
                  <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-rose-100 dark:bg-rose-950/80 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-800 flex items-center gap-1">
                    <AlertTriangle className="w-3 h-3 text-rose-600" />
                    يحتاج متابعة
                  </span>
                  <span className="font-mono text-xs text-slate-400">
                    #{item.student.studentNumber}
                  </span>
                </div>

                <h3 className="text-lg font-black text-slate-900 dark:text-white">
                  {item.student.lastName} {item.student.firstName}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  القسم: <strong>{classObj?.name}</strong> • الولي: {item.student.parentName || 'غير مسجل'}
                </p>

                <div className="grid grid-cols-2 gap-2 my-3.5">
                  <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/40 text-center">
                    <span className="block text-[10px] text-slate-400 font-bold">المعدل العام</span>
                    <span className="text-base font-black text-rose-600 dark:text-rose-400">
                      {item.gpa.toFixed(2)} /20
                    </span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/40 text-center">
                    <span className="block text-[10px] text-slate-400 font-bold">نسبة الحضور</span>
                    <span className={`text-base font-black ${item.attendanceRate < 80 ? 'text-rose-600' : 'text-slate-700 dark:text-slate-300'}`}>
                      {item.attendanceRate}%
                    </span>
                  </div>
                </div>

                {/* Reasons pill badges */}
                <div className="space-y-1">
                  {item.supportReasons.map((reason, idx) => (
                    <div
                      key={idx}
                      className="text-[11px] font-semibold text-rose-800 dark:text-rose-300 bg-rose-50 dark:bg-rose-950/40 p-2 rounded-xl border border-rose-100 dark:border-rose-900/30 flex items-center gap-1.5"
                    >
                      <AlertCircle className="w-3.5 h-3.5 text-rose-500 shrink-0" />
                      <span>{reason}</span>
                    </div>
                  ))}
                </div>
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
                  فتح الملف التربوي ←
                </button>

                {item.student.parentPhone && (
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => handleWhatsApp(item.student.parentPhone)}
                      className="p-2 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 hover:bg-emerald-100 transition-colors"
                      title="WhatsApp"
                    >
                      <MessageCircle className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => window.open(`tel:${item.student.parentPhone}`, '_self')}
                      className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 transition-colors"
                      title="اتصال هاتفي"
                    >
                      <Phone className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
