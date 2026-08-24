import React, { useState, useEffect } from 'react';
import { 
  Award, 
  Star, 
  Save, 
  Check, 
  User, 
  Sparkles, 
  ThumbsUp, 
  AlertCircle, 
  MessageSquareQuote, 
  Lightbulb,
  Search
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { GoogleAdSenseBanner } from '../components/GoogleAdSenseBanner';

export const EvaluationsScreen: React.FC = () => {
  const { 
    classes, 
    students, 
    evaluations, 
    saveEvaluation, 
    selectedClassId, 
    setSelectedClassId,
    activeYearId
  } = useApp();

  const [currentClassId, setCurrentClassId] = useState<string>(
    selectedClassId || classes[0]?.id || ''
  );
  const classStudents = students.filter((s) => s.classId === currentClassId);
  const [selectedStudentId, setSelectedStudentId] = useState<string>(
    classStudents[0]?.id || ''
  );

  // Form Fields
  const [participation, setParticipation] = useState(4);
  const [behavior, setBehavior] = useState(5);
  const [homework, setHomework] = useState(4);
  const [activity, setActivity] = useState(4);
  const [comprehension, setComprehension] = useState(4);
  const [strengths, setStrengths] = useState('');
  const [weaknesses, setWeaknesses] = useState('');
  const [teacherNotes, setTeacherNotes] = useState('');
  const [recommendations, setRecommendations] = useState('');
  const [isSaved, setIsSaved] = useState(false);

  // Update selected student when class changes
  useEffect(() => {
    if (classStudents.length > 0 && (!selectedStudentId || !classStudents.some((s) => s.id === selectedStudentId))) {
      setSelectedStudentId(classStudents[0].id);
    }
  }, [currentClassId, classStudents]);

  // Load existing evaluation for selected student
  useEffect(() => {
    if (selectedStudentId) {
      const existing = evaluations.find((e) => e.studentId === selectedStudentId);
      if (existing) {
        setParticipation(existing.participation);
        setBehavior(existing.behavior);
        setHomework(existing.homework);
        setActivity(existing.activity);
        setComprehension(existing.comprehension);
        setStrengths(existing.strengths || '');
        setWeaknesses(existing.weaknesses || '');
        setTeacherNotes(existing.teacherNotes || '');
        setRecommendations(existing.recommendations || '');
      } else {
        setParticipation(4);
        setBehavior(4);
        setHomework(4);
        setActivity(4);
        setComprehension(4);
        setStrengths('');
        setWeaknesses('');
        setTeacherNotes('');
        setRecommendations('');
      }
      setIsSaved(false);
    }
  }, [selectedStudentId, evaluations]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedStudentId) return;

    await saveEvaluation({
      studentId: selectedStudentId,
      academicYearId: activeYearId,
      term: 'الفصل الأول',
      participation,
      behavior,
      homework,
      activity,
      comprehension,
      strengths,
      weaknesses,
      teacherNotes,
      recommendations,
    });

    setIsSaved(true);
  };

  const renderStarPicker = (val: number, setVal: (n: number) => void, label: string) => (
    <div className="flex items-center justify-between p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-800">
      <span className="font-bold text-xs sm:text-sm text-slate-800 dark:text-slate-200">{label}</span>
      <div className="flex items-center gap-1.5 direction-ltr">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            type="button"
            key={star}
            onClick={() => {
              setVal(star);
              setIsSaved(false);
            }}
            className="p-1 hover:scale-125 transition-transform cursor-pointer"
          >
            <Star
              className={`w-5 h-5 ${
                star <= val ? 'text-amber-400 fill-amber-400' : 'text-slate-300 dark:text-slate-600'
              }`}
            />
          </button>
        ))}
        <span className="font-mono font-bold text-xs text-indigo-600 mr-2">({val}/5)</span>
      </div>
    </div>
  );

  return (
    <div className="space-y-6 pb-12">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
            التقييم التربوي والسلوكي الشامل
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            تقييم المهارات الصفية، الانضباط، الواجبات، وتدوين الملاحظات التوجيهية لأولياء الأمور.
          </p>
        </div>

        <button
          onClick={handleSave}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-2xl text-xs sm:text-sm font-bold shadow-lg transition-all cursor-pointer ${
            isSaved
              ? 'bg-emerald-600 text-white'
              : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-indigo-500/25'
          }`}
        >
          {isSaved ? <Check className="w-4 h-4" /> : <Save className="w-4 h-4" />}
          <span>{isSaved ? 'تم حفظ التقييم بنجاح' : 'حفظ التقييم الشامل'}</span>
        </button>
      </div>

      {/* Google AdSense Placement */}
      <GoogleAdSenseBanner locationLabel="التقييم الشامل" />

      {/* Class & Student Selector */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-white dark:bg-slate-900 p-5 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xs">
        <div>
          <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
            اختر القسم:
          </label>
          <select
            value={currentClassId}
            onChange={(e) => {
              setCurrentClassId(e.target.value);
              setSelectedClassId(e.target.value);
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
            اختر التلميذ المراد تقييمه:
          </label>
          <select
            value={selectedStudentId}
            onChange={(e) => setSelectedStudentId(e.target.value)}
            className="w-full px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white font-bold text-xs sm:text-sm"
          >
            {classStudents.map((s) => (
              <option key={s.id} value={s.id}>
                {s.lastName} {s.firstName} ({s.studentNumber})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Main Form */}
      <form onSubmit={handleSave} className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Left Col: 5-Star Metrics */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-5 sm:p-6 border border-slate-200 dark:border-slate-800 shadow-xs space-y-3">
          <h3 className="font-extrabold text-base text-slate-900 dark:text-white mb-3 flex items-center gap-2">
            <Award className="w-5 h-5 text-amber-500" />
            <span>معايير التقييم التربوي (1 - 5 نجوم)</span>
          </h3>

          {renderStarPicker(participation, setParticipation, 'المشاركة والتفاعل الصفي')}
          {renderStarPicker(behavior, setBehavior, 'السلوك العام والانضباط الأخلاقي')}
          {renderStarPicker(homework, setHomework, 'الاهتمام بالواجبات والأنشطة المنزلية')}
          {renderStarPicker(activity, setActivity, 'العمل الجماعي والنشاط في القسم')}
          {renderStarPicker(comprehension, setComprehension, 'سرعة الاستيعاب والفهم العلمي')}
        </div>

        {/* Right Col: Descriptive Qualitative Notes */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-5 sm:p-6 border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
          <h3 className="font-extrabold text-base text-slate-900 dark:text-white mb-2 flex items-center gap-2">
            <MessageSquareQuote className="w-5 h-5 text-indigo-500" />
            <span>الملاحظات التوجيهية والكتابية</span>
          </h3>

          <div>
            <label className="block text-xs font-bold text-emerald-600 dark:text-emerald-400 mb-1 flex items-center gap-1">
              <ThumbsUp className="w-3.5 h-3.5" />
              <span>نقاط القوة والميزات:</span>
            </label>
            <input
              type="text"
              value={strengths}
              onChange={(e) => {
                setStrengths(e.target.value);
                setIsSaved(false);
              }}
              placeholder="مثال: ذكاء رياضي، مشاركة فعالة، خط جميل..."
              className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-rose-600 dark:text-rose-400 mb-1 flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5" />
              <span>نقاط تحتاج إلى تحسين وتطوير:</span>
            </label>
            <input
              type="text"
              value={weaknesses}
              onChange={(e) => {
                setWeaknesses(e.target.value);
                setIsSaved(false);
              }}
              placeholder="مثال: التسرع في الحساب، قلة التركيز أثناء الشرح..."
              className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
              ملاحظة الأستاذ العامة في كشف النقاط:
            </label>
            <textarea
              rows={2}
              value={teacherNotes}
              onChange={(e) => {
                setTeacherNotes(e.target.value);
                setIsSaved(false);
              }}
              placeholder="مثال: تلميذ ممتاز ومجتهد، واصل على هذا المنوال المشرف..."
              className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-indigo-600 dark:text-indigo-400 mb-1 flex items-center gap-1">
              <Lightbulb className="w-3.5 h-3.5" />
              <span>توجيهات ونصائح لولي الأمر:</span>
            </label>
            <textarea
              rows={2}
              value={recommendations}
              onChange={(e) => {
                setRecommendations(e.target.value);
                setIsSaved(false);
              }}
              placeholder="مثال: يرجى حث التلميذ على مراجعة دروس الهندسة وحل التمارين المنزلية..."
              className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
        </div>

      </form>
    </div>
  );
};
