import React, { useState } from 'react';
import { 
  CalendarRange, 
  Plus, 
  CheckCircle2, 
  Archive, 
  Trash2, 
  Edit3, 
  Calendar, 
  X,
  Sparkles
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export const AcademicYearsScreen: React.FC = () => {
  const { 
    academicYears, 
    activeYearId, 
    setActiveYearId, 
    addAcademicYear, 
    deleteAcademicYear,
    classes,
    students
  } = useApp();

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [yearName, setYearName] = useState('');
  const [startDate, setStartDate] = useState('2025-09-01');
  const [endDate, setEndDate] = useState('2026-06-30');
  const [currentTerm, setCurrentTerm] = useState('الفصل الأول');

  const handleAddYear = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!yearName.trim()) return;

    await addAcademicYear({
      name: yearName,
      startDate,
      endDate,
      isCurrent: false,
      currentTerm,
    });

    setIsAddModalOpen(false);
    setYearName('');
  };

  const handleDelete = async (id: string) => {
    if (academicYears.length <= 1) {
      alert('يجب الإبقاء على سنة دراسية واحدة على الأقل.');
      return;
    }
    if (window.confirm('هل أنت متأكد من حذف هذه السنة الدراسية؟')) {
      await deleteAcademicYear(id);
    }
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
            السنوات والمواسم الدراسية
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            إدارة المواسم الدراسية، أرشفة بيانات السنوات السابقة، وتحديد السنة النشطة.
          </p>
        </div>

        <button
          onClick={() => setIsAddModalOpen(true)}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs sm:text-sm font-bold shadow-lg shadow-indigo-500/25 transition-all cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>إضافة سنة دراسية</span>
        </button>
      </div>

      {/* Academic Years List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {academicYears.map((year) => {
          const isActive = year.id === activeYearId;

          return (
            <div
              key={year.id}
              className={`bg-white dark:bg-slate-900 rounded-3xl p-5 sm:p-6 border transition-all flex flex-col justify-between ${
                isActive
                  ? 'border-indigo-500 shadow-md ring-2 ring-indigo-500/20'
                  : 'border-slate-200 dark:border-slate-800 shadow-xs'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span
                    className={`text-xs px-2.5 py-0.5 rounded-full font-bold flex items-center gap-1 ${
                      isActive
                        ? 'bg-emerald-100 dark:bg-emerald-950/80 text-emerald-800 dark:text-emerald-300'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-500'
                    }`}
                  >
                    {isActive ? (
                      <>
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        السنة النشطة الحالية
                      </>
                    ) : (
                      'مؤرشفة'
                    )}
                  </span>

                  {!isActive && (
                    <button
                      onClick={() => handleDelete(year.id)}
                      className="p-1 text-slate-400 hover:text-rose-600 rounded-lg transition-colors"
                      title="حذف"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>

                <h3 className="text-xl font-black text-slate-900 dark:text-white font-mono">
                  {year.name}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>من {year.startDate} إلى {year.endDate}</span>
                </p>

                <div className="my-4 p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/40 text-xs space-y-1">
                  <div className="flex justify-between">
                    <span className="text-slate-400">الفترة الحالية:</span>
                    <span className="font-bold text-slate-800 dark:text-slate-200">{year.currentTerm}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">الأقسام المسجلة:</span>
                    <span className="font-bold">{classes.length} أقسام</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">إجمالي التلاميذ:</span>
                    <span className="font-bold">{students.length} تلميذ</span>
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 dark:border-slate-800">
                {!isActive ? (
                  <button
                    onClick={() => setActiveYearId(year.id)}
                    className="w-full py-2.5 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 hover:bg-indigo-100 text-indigo-600 dark:text-indigo-400 text-xs font-bold transition-colors cursor-pointer"
                  >
                    تعيين كسنة نشطة
                  </button>
                ) : (
                  <div className="text-center py-2 text-xs font-bold text-emerald-600 dark:text-emerald-400">
                    ✓ يتم تسجيل البيانات حالياً في هذه السنة
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Add Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4 animate-in fade-in">
          <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-md w-full p-6 border border-slate-200 dark:border-slate-800 shadow-2xl">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800 mb-4">
              <h3 className="font-black text-lg text-slate-900 dark:text-white">
                إضافة سنة دراسية جديدة
              </h3>
              <button
                onClick={() => setIsAddModalOpen(false)}
                className="p-1 rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddYear} className="space-y-4 text-xs sm:text-sm">
              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                  اسم السنة الدراسية <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  value={yearName}
                  onChange={(e) => setYearName(e.target.value)}
                  placeholder="مثال: 2026-2027"
                  required
                  className="w-full px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white font-mono focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">تاريخ البداية</label>
                  <input
                    type="date"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    className="w-full px-3 py-1.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">تاريخ النهاية</label>
                  <input
                    type="date"
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    className="w-full px-3 py-1.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">الفصل الحالي</label>
                <select
                  value={currentTerm}
                  onChange={(e) => setCurrentTerm(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white font-bold"
                >
                  <option value="الفصل الأول">الفصل الأول</option>
                  <option value="الفصل الثاني">الفصل الثاني</option>
                  <option value="الفصل الثالث">الفصل الثالث</option>
                </select>
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold"
                >
                  إلغاء
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold shadow-md"
                >
                  حفظ السنة الدراسية
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
