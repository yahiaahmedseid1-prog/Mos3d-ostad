import React from 'react';
import { 
  ChevronLeft, 
  User, 
  Calendar, 
  Phone, 
  FileText, 
  Award, 
  CheckCircle2, 
  XCircle, 
  Clock, 
  TrendingUp, 
  Printer, 
  FileSpreadsheet, 
  Edit3, 
  AlertTriangle,
  School,
  Sparkles,
  MessageCircle
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  Tooltip, 
  CartesianGrid 
} from 'recharts';
import { useApp } from '../context/AppContext';
import { ExportService } from '../services/exportService';
import { GoogleAdSenseBanner } from '../components/GoogleAdSenseBanner';

export const StudentDetailScreen: React.FC = () => {
  const { 
    selectedStudentId, 
    setSelectedStudentId, 
    setActiveScreen, 
    getStudentStats, 
    classes, 
    user,
    academicYears,
    activeYearId
  } = useApp();

  if (!selectedStudentId) {
    return (
      <div className="text-center py-12">
        <p className="text-slate-500">لم يتم اختيار أي تلميذ.</p>
        <button
          onClick={() => setActiveScreen('students')}
          className="mt-3 px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold"
        >
          الرجوع إلى قائمة التلاميذ
        </button>
      </div>
    );
  }

  const stats = getStudentStats(selectedStudentId);
  if (!stats) {
    return (
      <div className="text-center py-12">
        <p className="text-slate-500">بيانات التلميذ غير متوفرة.</p>
        <button
          onClick={() => setActiveScreen('students')}
          className="mt-3 px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold"
        >
          الرجوع إلى قائمة التلاميذ
        </button>
      </div>
    );
  }

  const { student, gpa, rank, totalStudentsInClass, statusLabel, statusBadgeColor, isPassing, assessmentGrades, attendanceRate, totalPresent, totalAbsent, totalLate, totalExcused, totalSessions, latestEvaluation, supportReasons } = stats;
  const classObj = classes.find((c) => c.id === student.classId);
  const currentYearName = academicYears.find((y) => y.id === activeYearId)?.name || '2025-2026';

  // GPA Progression Chart Data
  const chartData = assessmentGrades
    .filter((ag) => ag.grade !== undefined)
    .map((ag) => ({
      name: ag.assessment.name.length > 14 ? ag.assessment.name.slice(0, 14) + '...' : ag.assessment.name,
      score: ag.scoreNormalized,
      coefficient: ag.assessment.coefficient,
    }));

  const handleExportPDF = () => {
    if (classObj) {
      ExportService.exportStudentReportPDF(user, classObj, stats, currentYearName);
    }
  };

  const handleWhatsAppParent = () => {
    if (student.parentPhone) {
      const cleanPhone = student.parentPhone.replace(/[^0-9]/g, '');
      window.open(`https://wa.me/${cleanPhone}`, '_blank');
    }
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Top Header Card */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl p-5 sm:p-6 border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <button
            onClick={() => setActiveScreen('students')}
            className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-200 transition-colors cursor-pointer"
            title="رجوع"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-3">
            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-xl font-black shadow-xs ${
              student.gender === 'female'
                ? 'bg-pink-100 text-pink-700 dark:bg-pink-950/60 dark:text-pink-300'
                : 'bg-indigo-100 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300'
            }`}>
              {student.gender === 'female' ? '♀' : '♂'}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">
                  {student.lastName} {student.firstName}
                </h1>
                <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold border ${statusBadgeColor}`}>
                  {statusLabel}
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 flex items-center gap-2">
                <span>رقم التلميذ: <strong className="font-mono">{student.studentNumber}</strong></span>
                <span>•</span>
                <span>القسم: <strong>{classObj?.name || 'غير محدد'}</strong></span>
              </p>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-wrap items-center gap-2">
          {student.parentPhone && (
            <button
              onClick={handleWhatsAppParent}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow-xs transition-all cursor-pointer"
            >
              <MessageCircle className="w-4 h-4" />
              <span>مراسلة الولي (WhatsApp)</span>
            </button>
          )}

          <button
            onClick={handleExportPDF}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold shadow-md shadow-indigo-500/20 transition-all cursor-pointer"
          >
            <Printer className="w-4 h-4" />
            <span>طباعة كشف التلميذ (PDF)</span>
          </button>
        </div>
      </div>

      {/* Google AdSense Placement */}
      <GoogleAdSenseBanner locationLabel="بطاقة التلميذ" />

      {/* Support Warning Banner if any */}
      {supportReasons.length > 0 && (
        <div className="p-4 rounded-2xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900 text-rose-900 dark:text-rose-200 text-xs sm:text-sm flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
          <div>
            <h4 className="font-black text-rose-700 dark:text-rose-300">
              تنبيه تربوي: هذا التلميذ مسجل ضمن قائمة المتابعة والدعم للأسباب التالية:
            </h4>
            <ul className="mt-1 space-y-0.5 list-disc list-inside text-xs text-rose-800 dark:text-rose-300">
              {supportReasons.map((r, idx) => (
                <li key={idx}>{r}</li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {/* 4 Core Summary Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800">
          <span className="text-xs text-slate-500 font-bold block mb-1">المعدل العام</span>
          <div className="text-3xl font-black text-indigo-600 dark:text-indigo-400">
            {gpa.toFixed(2)} <span className="text-xs text-slate-400 font-normal">/20</span>
          </div>
          <span className="text-[11px] text-slate-500 mt-1 block">
            {isPassing ? '✅ ناجح' : '⚠️ دون المعدل'}
          </span>
        </div>

        <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800">
          <span className="text-xs text-slate-500 font-bold block mb-1">الترتيب في القسم</span>
          <div className="text-3xl font-black text-amber-600 dark:text-amber-400">
            #{rank}
          </div>
          <span className="text-[11px] text-slate-500 mt-1 block">
            من إجمالي {totalStudentsInClass} تلميذ
          </span>
        </div>

        <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800">
          <span className="text-xs text-slate-500 font-bold block mb-1">نسبة الحضور</span>
          <div className="text-3xl font-black text-emerald-600 dark:text-emerald-400">
            {attendanceRate}%
          </div>
          <span className="text-[11px] text-slate-500 mt-1 block">
            حضر {totalPresent} من {totalSessions} حصة
          </span>
        </div>

        <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800">
          <span className="text-xs text-slate-500 font-bold block mb-1">إجمالي الغيابات</span>
          <div className="text-3xl font-black text-rose-600 dark:text-rose-400">
            {totalAbsent}
          </div>
          <span className="text-[11px] text-slate-500 mt-1 block">
            {totalLate} تأخرات • {totalExcused} مبرر
          </span>
        </div>
      </div>

      {/* Evolution Chart & Grades Matrix */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left 2 Cols: Progression Chart & Detailed Grades */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Progression Line Chart */}
          <div className="bg-white dark:bg-slate-900 p-5 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xs">
            <h3 className="font-bold text-sm text-slate-900 dark:text-white mb-4 flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-indigo-500" />
              <span>تطور علامات التلميذ عبر التقييمات</span>
            </h3>

            {chartData.length > 0 ? (
              <div className="h-56">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" opacity={0.5} />
                    <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                    <YAxis domain={[0, 20]} tick={{ fontSize: 11 }} />
                    <Tooltip
                      formatter={(val: any) => [`${val} / 20`, 'العلامة']}
                      contentStyle={{ backgroundColor: '#1e293b', color: '#fff', borderRadius: '8px' }}
                    />
                    <Line type="monotone" dataKey="score" stroke="#6366f1" strokeWidth={3} dot={{ r: 5 }} activeDot={{ r: 8 }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            ) : (
              <p className="text-xs text-slate-400 text-center py-12">
                لم يتم إدخال علامات لهذا التلميذ بعد.
              </p>
            )}
          </div>

          {/* Grades Breakdown Table */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-xs">
            <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
              <h3 className="font-bold text-sm text-slate-900 dark:text-white">
                تفاصيل العلامات والمعاملات
              </h3>
              <button
                onClick={() => setActiveScreen('grades')}
                className="text-xs text-indigo-600 font-bold hover:underline"
              >
                تعديل في دفتر العلامات
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-right text-xs">
                <thead className="bg-slate-50 dark:bg-slate-800/50 text-slate-500 font-bold border-b border-slate-200 dark:border-slate-800">
                  <tr>
                    <th className="p-3">اسم التقييم</th>
                    <th className="p-3">النوع</th>
                    <th className="p-3">التاريخ</th>
                    <th className="p-3">المعامل</th>
                    <th className="p-3">العلامة المحصلة</th>
                    <th className="p-3">النتيجة</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {assessmentGrades.map((ag) => {
                    const score = ag.grade?.score;
                    const isPass = score !== undefined && score >= 10;
                    return (
                      <tr key={ag.assessment.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                        <td className="p-3 font-bold text-slate-800 dark:text-slate-200">
                          {ag.assessment.name}
                        </td>
                        <td className="p-3 text-slate-500">
                          {ag.assessment.type}
                        </td>
                        <td className="p-3 text-slate-500 font-mono">
                          {ag.assessment.date}
                        </td>
                        <td className="p-3 font-bold text-indigo-600">
                          {ag.assessment.coefficient}
                        </td>
                        <td className="p-3 font-black text-sm">
                          {score !== undefined ? (
                            <span className={score >= 10 ? 'text-emerald-600' : 'text-rose-600'}>
                              {score} / {ag.assessment.maxScore}
                            </span>
                          ) : (
                            <span className="text-slate-400">غير مرصودة</span>
                          )}
                        </td>
                        <td className="p-3">
                          {score !== undefined ? (
                            <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                              isPass ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
                            }`}>
                              {isPass ? 'ناجح' : 'دون المعدل'}
                            </span>
                          ) : (
                            '-'
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

        </div>

        {/* Right 1 Col: Student Info & Behavioral Evaluation */}
        <div className="space-y-6">
          
          {/* Info Card */}
          <div className="bg-white dark:bg-slate-900 p-5 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-3 text-xs">
            <h3 className="font-bold text-sm text-slate-900 dark:text-white pb-2 border-b border-slate-100 dark:border-slate-800">
              البيانات الشخصية والاتصال
            </h3>

            <div className="space-y-2 text-slate-600 dark:text-slate-300">
              <div className="flex justify-between py-1 border-b border-slate-50 dark:border-slate-800/50">
                <span className="text-slate-400">تاريخ الميلاد:</span>
                <span className="font-bold font-mono">{student.dateOfBirth || 'غير محدد'}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-50 dark:border-slate-800/50">
                <span className="text-slate-400">هاتف ولي الأمر:</span>
                <span className="font-bold font-mono text-indigo-600">{student.parentPhone || 'غير متوفر'}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-50 dark:border-slate-800/50">
                <span className="text-slate-400">اسم الولي:</span>
                <span className="font-bold">{student.parentName || '-'}</span>
              </div>
              {student.notes && (
                <div className="pt-2">
                  <span className="text-slate-400 block mb-1">ملاحظات الأستاذ:</span>
                  <p className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                    {student.notes}
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Evaluation Card */}
          <div className="bg-white dark:bg-slate-900 p-5 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-4 text-xs">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100 dark:border-slate-800">
              <h3 className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-1.5">
                <Award className="w-4 h-4 text-amber-500" />
                <span>التقييم السلوكي والتربوي</span>
              </h3>
              <button
                onClick={() => setActiveScreen('evaluations')}
                className="text-[11px] text-indigo-600 font-bold hover:underline"
              >
                تحديث التقييم
              </button>
            </div>

            {latestEvaluation ? (
              <div className="space-y-3">
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span>المشاركة الصفية:</span>
                    <span className="font-black text-indigo-600">{'★'.repeat(latestEvaluation.participation)}{'☆'.repeat(5 - latestEvaluation.participation)}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>السلوك والانضباط:</span>
                    <span className="font-black text-indigo-600">{'★'.repeat(latestEvaluation.behavior)}{'☆'.repeat(5 - latestEvaluation.behavior)}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>إنجاز الواجبات:</span>
                    <span className="font-black text-indigo-600">{'★'.repeat(latestEvaluation.homework)}{'☆'.repeat(5 - latestEvaluation.homework)}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>مستوى الاستيعاب:</span>
                    <span className="font-black text-indigo-600">{'★'.repeat(latestEvaluation.comprehension)}{'☆'.repeat(5 - latestEvaluation.comprehension)}</span>
                  </div>
                </div>

                {latestEvaluation.strengths && (
                  <div className="p-2.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-100 dark:border-emerald-900/30 text-emerald-800 dark:text-emerald-300">
                    <span className="font-bold block mb-0.5">نقاط القوة:</span>
                    <p>{latestEvaluation.strengths}</p>
                  </div>
                )}

                {latestEvaluation.weaknesses && (
                  <div className="p-2.5 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-100 dark:border-rose-900/30 text-rose-800 dark:text-rose-300">
                    <span className="font-bold block mb-0.5">نقاط تحتاج لتحسين:</span>
                    <p>{latestEvaluation.weaknesses}</p>
                  </div>
                )}
              </div>
            ) : (
              <p className="text-slate-400 text-center py-6">
                لم يتم إدخال تقييم سلوكي مفصل لهذا التلميذ بعد.
              </p>
            )}
          </div>

        </div>

      </div>

    </div>
  );
};
