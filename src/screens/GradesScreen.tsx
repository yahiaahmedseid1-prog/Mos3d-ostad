import React, { useState } from 'react';
import { 
  ClipboardList, 
  Plus, 
  Save, 
  FileSpreadsheet, 
  Trash2, 
  Edit3, 
  X, 
  Check, 
  Trophy, 
  TrendingUp, 
  AlertCircle,
  HelpCircle,
  Sparkles
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Assessment, AssessmentType } from '../types';
import { ExportService } from '../services/exportService';
import { GoogleAdSenseBanner } from '../components/GoogleAdSenseBanner';

export const GradesScreen: React.FC = () => {
  const { 
    classes, 
    students, 
    assessments, 
    grades, 
    addAssessment, 
    deleteAssessment, 
    saveGrade,
    bulkSaveGrades,
    selectedClassId, 
    setSelectedClassId,
    getClassStats,
    activeYearId
  } = useApp();

  const [currentClassId, setCurrentClassId] = useState<string>(
    selectedClassId || classes[0]?.id || ''
  );
  const [selectedTrimester, setSelectedTrimester] = useState<string>('الفصل الأول');

  // New assessment modal
  const [isAddAssessmentModalOpen, setIsAddAssessmentModalOpen] = useState(false);
  const [assessmentName, setAssessmentName] = useState('');
  const [assessmentType, setAssessmentType] = useState<AssessmentType>('فرض');
  const [assessmentMaxScore, setAssessmentMaxScore] = useState<number>(20);
  const [assessmentCoefficient, setAssessmentCoefficient] = useState<number>(1);
  const [assessmentDate, setAssessmentDate] = useState<string>(
    new Date().toISOString().split('T')[0]
  );

  // Local grades draft map: `${studentId}_${assessmentId}` -> score
  const [gradesDraft, setGradesDraft] = useState<Record<string, number | ''>>({});
  const [isSaved, setIsSaved] = useState(false);

  const classStudents = students.filter((s) => s.classId === currentClassId);
  const classAssessments = assessments.filter(
    (a) => a.classId === currentClassId && (selectedTrimester === 'all' || a.trimester === selectedTrimester)
  );

  const currentClass = classes.find((c) => c.id === currentClassId);
  const classStats = getClassStats(currentClassId);

  const handleScoreChange = (studentId: string, assessmentId: string, value: string) => {
    const key = `${studentId}_${assessmentId}`;
    if (value === '') {
      setGradesDraft((prev) => ({ ...prev, [key]: '' }));
    } else {
      const num = parseFloat(value);
      if (!isNaN(num) && num >= 0 && num <= 20) {
        setGradesDraft((prev) => ({ ...prev, [key]: num }));
      }
    }
    setIsSaved(false);
  };

  const getScoreValue = (studentId: string, assessmentId: string): string => {
    const key = `${studentId}_${assessmentId}`;
    if (gradesDraft[key] !== undefined) {
      return gradesDraft[key] === '' ? '' : String(gradesDraft[key]);
    }
    const existing = grades.find((g) => g.studentId === studentId && g.assessmentId === assessmentId);
    return existing !== undefined ? String(existing.score) : '';
  };

  const handleSaveAllGrades = async () => {
    // Group draft grades by assessmentId
    const assessmentMap: Record<string, { studentId: string; score: number }[]> = {};
    
    Object.entries(gradesDraft).forEach(([key, val]) => {
      if (val !== '' && typeof val === 'number') {
        const [studentId, assessmentId] = key.split('_');
        if (!assessmentMap[assessmentId]) {
          assessmentMap[assessmentId] = [];
        }
        assessmentMap[assessmentId].push({ studentId, score: val });
      }
    });

    for (const [assessmentId, scores] of Object.entries(assessmentMap)) {
      await bulkSaveGrades(assessmentId, currentClassId, scores);
    }
    setIsSaved(true);
  };

  const handleCreateAssessment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!assessmentName.trim() || !currentClassId) return;

    await addAssessment({
      academicYearId: activeYearId,
      classId: currentClassId,
      name: assessmentName,
      type: assessmentType,
      maxScore: Number(assessmentMaxScore) || 20,
      coefficient: Number(assessmentCoefficient) || 1,
      date: assessmentDate,
      trimester: selectedTrimester !== 'all' ? selectedTrimester : 'الفصل الأول',
    });

    setIsAddAssessmentModalOpen(false);
    setAssessmentName('');
  };

  const handleDeleteAssessment = async (id: string) => {
    if (window.confirm('هل تريد حذف هذا التقييم وجميع علامات التلاميذ المسجلة فيه؟')) {
      await deleteAssessment(id);
    }
  };

  const handleExportMatrixExcel = () => {
    if (currentClass && classStats) {
      ExportService.exportGradesMatrixToExcel(
        currentClass,
        classStudents,
        classAssessments,
        grades,
        classStats.studentsStats
      );
    }
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
            دفتر العلامات ورصد النقاط
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            جدول رصد النقاط الشامل مع حساب المعدلات الموزونة والترتيب الآلي فورياً.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setIsAddAssessmentModalOpen(true)}
            className="flex items-center gap-1.5 px-3.5 py-2.5 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold shadow-lg shadow-indigo-500/25 transition-all cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>إضافة تقييم / اختبار</span>
          </button>

          <button
            onClick={handleExportMatrixExcel}
            className="flex items-center gap-1.5 px-3.5 py-2.5 rounded-2xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold shadow-md transition-all cursor-pointer"
          >
            <FileSpreadsheet className="w-4 h-4 text-emerald-400" />
            <span>تصدير Excel</span>
          </button>

          <button
            onClick={handleSaveAllGrades}
            className={`flex items-center gap-1.5 px-4 py-2.5 rounded-2xl text-xs font-bold shadow-md transition-all cursor-pointer ${
              isSaved ? 'bg-emerald-600 text-white' : 'bg-emerald-600 hover:bg-emerald-500 text-white'
            }`}
          >
            {isSaved ? <Check className="w-4 h-4" /> : <Save className="w-4 h-4" />}
            <span>{isSaved ? 'تم حفظ التغييرات' : 'حفظ التعديلات'}</span>
          </button>
        </div>
      </div>

      {/* Google AdSense Placement */}
      <GoogleAdSenseBanner locationLabel="دفتر العلامات" />

      {/* Control Filter Bar */}
      <div className="bg-white dark:bg-slate-900 p-4 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
          <div>
            <label className="block text-[11px] font-bold text-slate-500 mb-1">القسم:</label>
            <select
              value={currentClassId}
              onChange={(e) => {
                setCurrentClassId(e.target.value);
                setSelectedClassId(e.target.value);
              }}
              className="px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white font-bold text-xs sm:text-sm"
            >
              {classes.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name} ({c.level})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-bold text-slate-500 mb-1">الفترة / الفصل:</label>
            <select
              value={selectedTrimester}
              onChange={(e) => setSelectedTrimester(e.target.value)}
              className="px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white font-bold text-xs sm:text-sm"
            >
              <option value="الفصل الأول">الفصل الأول</option>
              <option value="الفصل الثاني">الفصل الثاني</option>
              <option value="الفصل الثالث">الفصل الثالث</option>
              <option value="all">جميع الفصول</option>
            </select>
          </div>
        </div>

        {/* Live Class KPI Summary */}
        <div className="flex items-center gap-4 text-xs font-bold">
          <div className="text-purple-600 dark:text-purple-400">
            معدل القسم: <span className="text-base font-black">{classStats?.classAverage.toFixed(2) || '0.00'}</span> /20
          </div>
          <div className="text-emerald-600 dark:text-emerald-400">
            نسبة النجاح: <span className="text-base font-black">{classStats?.passRate}%</span>
          </div>
        </div>
      </div>

      {/* Matrix Table */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-right text-xs">
            <thead className="bg-slate-50 dark:bg-slate-800/70 text-slate-600 dark:text-slate-300 font-bold border-b border-slate-200 dark:border-slate-800">
              <tr>
                <th className="py-3 px-3">الترتيب</th>
                <th className="py-3 px-3 min-w-[140px]">اسم ولقب التلميذ</th>
                
                {/* Assessment Columns */}
                {classAssessments.map((a) => (
                  <th key={a.id} className="py-3 px-2 text-center min-w-[90px] border-r border-slate-200 dark:border-slate-800 bg-indigo-50/30 dark:bg-indigo-950/20">
                    <div className="font-extrabold text-indigo-700 dark:text-indigo-300">{a.name}</div>
                    <div className="text-[10px] text-slate-400 flex items-center justify-center gap-1 mt-0.5">
                      <span>معامل {a.coefficient}</span>
                      <button
                        onClick={() => handleDeleteAssessment(a.id)}
                        className="hover:text-rose-500 p-0.5"
                        title="حذف هذا التقييم"
                      >
                        ×
                      </button>
                    </div>
                  </th>
                ))}

                <th className="py-3 px-3 text-center bg-indigo-50/70 dark:bg-indigo-950/50 min-w-[80px]">
                  المعدل العام
                </th>
                <th className="py-3 px-3 text-center min-w-[90px]">
                  التقدير
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {classStudents.map((student) => {
                const sStats = classStats?.studentsStats.find((s) => s.student.id === student.id);
                return (
                  <tr key={student.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors">
                    <td className="py-2.5 px-3 font-mono font-bold text-slate-400">
                      #{sStats?.rank || '-'}
                    </td>
                    <td className="py-2.5 px-3 font-bold text-slate-900 dark:text-white">
                      {student.lastName} {student.firstName}
                    </td>

                    {/* Assessment Inputs */}
                    {classAssessments.map((a) => {
                      const scoreVal = getScoreValue(student.id, a.id);
                      const numScore = parseFloat(scoreVal);
                      return (
                        <td key={a.id} className="py-1.5 px-2 text-center border-r border-slate-100 dark:border-slate-800">
                          <input
                            type="number"
                            step="0.25"
                            min="0"
                            max="20"
                            value={scoreVal}
                            onChange={(e) => handleScoreChange(student.id, a.id, e.target.value)}
                            placeholder="-"
                            className={`w-16 text-center py-1 rounded-lg border font-mono font-bold text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500 ${
                              !isNaN(numScore)
                                ? numScore >= 10
                                  ? 'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-300 text-emerald-800 dark:text-emerald-300'
                                  : 'bg-rose-50 dark:bg-rose-950/30 border-rose-300 text-rose-800 dark:text-rose-300'
                                : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200'
                            }`}
                          />
                        </td>
                      );
                    })}

                    {/* Calculated GPA Column */}
                    <td className="py-2.5 px-3 text-center bg-indigo-50/40 dark:bg-indigo-950/30 font-black text-sm text-indigo-600 dark:text-indigo-400 font-mono">
                      {sStats ? sStats.gpa.toFixed(2) : '0.00'}
                    </td>

                    {/* Status Badge */}
                    <td className="py-2.5 px-3 text-center">
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${sStats?.statusBadgeColor}`}>
                        {sStats?.statusLabel || 'غير محدد'}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Assessment Modal */}
      {isAddAssessmentModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4 animate-in fade-in">
          <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-md w-full p-6 border border-slate-200 dark:border-slate-800 shadow-2xl">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800 mb-4">
              <h3 className="font-black text-lg text-slate-900 dark:text-white">
                إضافة تقييم / اختبار جديد
              </h3>
              <button
                onClick={() => setIsAddAssessmentModalOpen(false)}
                className="p-1 rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateAssessment} className="space-y-4 text-xs sm:text-sm">
              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                  اسم التقييم <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  value={assessmentName}
                  onChange={(e) => setAssessmentName(e.target.value)}
                  placeholder="مثال: الفرض الأول، اختبار الفصل، التقويم المستمر..."
                  required
                  className="w-full px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">نوع التقييم</label>
                  <select
                    value={assessmentType}
                    onChange={(e) => setAssessmentType(e.target.value as any)}
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white font-bold"
                  >
                    <option value="فرض">فرض</option>
                    <option value="اختبار">اختبار</option>
                    <option value="تقويم مستمر">تقويم مستمر</option>
                    <option value="واجب منزلي">واجب منزلي</option>
                    <option value="مشروع">مشروع</option>
                    <option value="استجواب">استجواب سريع</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">المعامل</label>
                  <input
                    type="number"
                    min="1"
                    max="10"
                    value={assessmentCoefficient}
                    onChange={(e) => setAssessmentCoefficient(Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white font-bold"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">العلامة الكاملة</label>
                  <input
                    type="number"
                    min="5"
                    max="100"
                    value={assessmentMaxScore}
                    onChange={(e) => setAssessmentMaxScore(Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white font-bold"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">تاريخ التقييم</label>
                  <input
                    type="date"
                    value={assessmentDate}
                    onChange={(e) => setAssessmentDate(e.target.value)}
                    className="w-full px-3 py-1.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white font-bold"
                  />
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setIsAddAssessmentModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold"
                >
                  إلغاء
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold shadow-md"
                >
                  إضافة التقييم
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
