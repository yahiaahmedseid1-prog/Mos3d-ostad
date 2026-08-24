import React from 'react';
import { 
  School, 
  Users, 
  UserCheck, 
  UserX, 
  Clock, 
  Percent, 
  TrendingUp, 
  CheckCircle2, 
  XCircle, 
  Trophy, 
  AlertTriangle,
  UserPlus,
  PlusCircle,
  CalendarCheck,
  ClipboardEdit,
  FileSpreadsheet,
  ArrowUpRight,
  ChevronLeft
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  CartesianGrid 
} from 'recharts';
import { useApp } from '../context/AppContext';
import { GoogleAdSenseBanner } from '../components/GoogleAdSenseBanner';

export const DashboardScreen: React.FC = () => {
  const { 
    classes, 
    students, 
    attendanceRecords, 
    getAllStudentsStats, 
    getHonorStudents, 
    getStudentsNeedingSupport,
    setActiveScreen,
    setSelectedClassId,
    setSelectedStudentId
  } = useApp();

  const allStats = getAllStudentsStats();
  const honorStudents = getHonorStudents();
  const supportStudents = getStudentsNeedingSupport();

  // Compute Today's Attendance if recorded, or aggregate from latest records
  const latestAttendance = attendanceRecords.slice(-1)[0];
  let presentToday = 0;
  let absentToday = 0;
  let lateToday = 0;
  let excusedToday = 0;

  if (latestAttendance && latestAttendance.records) {
    Object.values(latestAttendance.records).forEach((status) => {
      if (status === 'present') presentToday++;
      else if (status === 'absent') absentToday++;
      else if (status === 'late') lateToday++;
      else if (status === 'excused') excusedToday++;
    });
  } else {
    // Estimate from student stats
    presentToday = allStats.reduce((acc, s) => acc + s.totalPresent, 0);
    absentToday = allStats.reduce((acc, s) => acc + s.totalAbsent, 0);
    lateToday = allStats.reduce((acc, s) => acc + s.totalLate, 0);
  }

  // GPA summary
  const gradedStudents = allStats.filter((s) => s.assessmentGrades.some((a) => a.grade !== undefined));
  const totalGpa = gradedStudents.reduce((acc, s) => acc + s.gpa, 0);
  const overallAverage = gradedStudents.length > 0 ? (totalGpa / gradedStudents.length).toFixed(2) : '0.00';

  const passingCount = gradedStudents.filter((s) => s.isPassing).length;
  const passRate = gradedStudents.length > 0 ? ((passingCount / gradedStudents.length) * 100).toFixed(1) : '0.0';
  const failRate = gradedStudents.length > 0 ? (100 - Number(passRate)).toFixed(1) : '0.0';

  const avgAttendance = allStats.length > 0 
    ? (allStats.reduce((acc, s) => acc + s.attendanceRate, 0) / allStats.length).toFixed(1)
    : '100.0';

  // Chart data
  const passFailData = [
    { name: 'ناجح (معدل >= 10)', value: passingCount || 1, color: '#10b981' },
    { name: 'يحتاج دعم (معدل < 10)', value: gradedStudents.length - passingCount || 0, color: '#f43f5e' },
  ];

  const classGpaComparison = classes.map((c) => {
    const classStudents = allStats.filter((s) => s.student.classId === c.id);
    const avg = classStudents.length > 0 
      ? (classStudents.reduce((acc, s) => acc + s.gpa, 0) / classStudents.length).toFixed(2)
      : 0;
    return {
      name: c.name.length > 15 ? c.name.slice(0, 15) + '...' : c.name,
      average: Number(avg),
      studentsCount: classStudents.length,
    };
  });

  return (
    <div className="space-y-6 pb-12">
      {/* Welcome Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-gradient-to-l from-indigo-900 via-indigo-800 to-slate-900 text-white rounded-3xl p-6 sm:p-8 shadow-xl relative overflow-hidden">
        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-indigo-200 text-xs font-bold mb-3 backdrop-blur-xs border border-white/10">
            <span>✨ مساعد الأستاذ الذكي</span>
            <span>•</span>
            <span>إصدار المؤسسات التعليمية</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-white mb-2">
            مرحباً بك في لوحة تحكم الأستاذ
          </h1>
          <p className="text-sm text-indigo-100/90 max-w-xl leading-relaxed">
            متابعة شاملة للأقسام، حضور وغياب التلاميذ، رصد العلامات الدقيقة، وحساب المعدلات تلقائياً مع تقارير وإحصائيات متقدمة.
          </p>
        </div>

        {/* Quick Actions Buttons */}
        <div className="flex flex-wrap items-center gap-2 relative z-10">
          <button
            onClick={() => setActiveScreen('students')}
            className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-white text-indigo-900 font-bold text-xs hover:bg-indigo-50 shadow-md transition-all cursor-pointer"
          >
            <UserPlus className="w-4 h-4 text-indigo-600" />
            <span>إضافة تلميذ</span>
          </button>
          <button
            onClick={() => setActiveScreen('classes')}
            className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-indigo-700/80 hover:bg-indigo-700 text-white font-bold text-xs border border-indigo-500/30 transition-all cursor-pointer"
          >
            <PlusCircle className="w-4 h-4" />
            <span>إضافة قسم</span>
          </button>
          <button
            onClick={() => setActiveScreen('attendance')}
            className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-indigo-700/80 hover:bg-indigo-700 text-white font-bold text-xs border border-indigo-500/30 transition-all cursor-pointer"
          >
            <CalendarCheck className="w-4 h-4" />
            <span>تسجيل الحضور</span>
          </button>
          <button
            onClick={() => setActiveScreen('grades')}
            className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-indigo-700/80 hover:bg-indigo-700 text-white font-bold text-xs border border-indigo-500/30 transition-all cursor-pointer"
          >
            <ClipboardEdit className="w-4 h-4" />
            <span>إدخال العلامات</span>
          </button>
          <button
            onClick={() => setActiveScreen('reports')}
            className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-indigo-700/80 hover:bg-indigo-700 text-white font-bold text-xs border border-indigo-500/30 transition-all cursor-pointer"
          >
            <FileSpreadsheet className="w-4 h-4" />
            <span>إنشاء تقرير</span>
          </button>
        </div>
      </div>

      {/* Google AdSense Placement */}
      <GoogleAdSenseBanner locationLabel="لوحة التحكم" />

      {/* Main KPI Stats Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
        
        {/* Classes Count */}
        <div 
          onClick={() => setActiveScreen('classes')}
          className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs hover:border-indigo-400 transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 mb-2">
            <span className="text-xs font-bold">الأقسام</span>
            <div className="w-8 h-8 rounded-xl bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-400 flex items-center justify-center group-hover:scale-110 transition-transform">
              <School className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-slate-900 dark:text-white">
            {classes.length}
          </div>
          <div className="text-[11px] text-indigo-600 dark:text-indigo-400 font-semibold mt-1 flex items-center gap-1">
            <span>عرض كل الأقسام</span>
            <ChevronLeft className="w-3 h-3" />
          </div>
        </div>

        {/* Total Students */}
        <div 
          onClick={() => setActiveScreen('students')}
          className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs hover:border-indigo-400 transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 mb-2">
            <span className="text-xs font-bold">التلاميذ</span>
            <div className="w-8 h-8 rounded-xl bg-blue-50 dark:bg-blue-950/50 text-blue-600 dark:text-blue-400 flex items-center justify-center group-hover:scale-110 transition-transform">
              <Users className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-slate-900 dark:text-white">
            {students.length}
          </div>
          <div className="text-[11px] text-blue-600 dark:text-blue-400 font-semibold mt-1 flex items-center gap-1">
            <span>قائمة التلاميذ</span>
            <ChevronLeft className="w-3 h-3" />
          </div>
        </div>

        {/* Attendance Rate */}
        <div 
          onClick={() => setActiveScreen('attendance')}
          className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs hover:border-emerald-400 transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 mb-2">
            <span className="text-xs font-bold">نسبة الحضور</span>
            <div className="w-8 h-8 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400 flex items-center justify-center group-hover:scale-110 transition-transform">
              <Percent className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-emerald-600 dark:text-emerald-400">
            {avgAttendance}%
          </div>
          <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
            متوسط كل الأفواج
          </div>
        </div>

        {/* Overall GPA */}
        <div 
          onClick={() => setActiveScreen('grades')}
          className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs hover:border-purple-400 transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 mb-2">
            <span className="text-xs font-bold">متوسط المعدلات</span>
            <div className="w-8 h-8 rounded-xl bg-purple-50 dark:bg-purple-950/50 text-purple-600 dark:text-purple-400 flex items-center justify-center group-hover:scale-110 transition-transform">
              <TrendingUp className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-purple-600 dark:text-purple-400">
            {overallAverage} <span className="text-xs text-slate-400">/20</span>
          </div>
          <div className="text-[11px] text-purple-600 dark:text-purple-400 font-semibold mt-1">
            نسبة النجاح: {passRate}%
          </div>
        </div>

        {/* Top Honors Students */}
        <div 
          onClick={() => setActiveScreen('honors')}
          className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs hover:border-amber-400 transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 mb-2">
            <span className="text-xs font-bold">المتفوقون</span>
            <div className="w-8 h-8 rounded-xl bg-amber-50 dark:bg-amber-950/50 text-amber-600 dark:text-amber-400 flex items-center justify-center group-hover:scale-110 transition-transform">
              <Trophy className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-amber-600 dark:text-amber-400">
            {honorStudents.length}
          </div>
          <div className="text-[11px] text-amber-600 dark:text-amber-400 font-semibold mt-1 flex items-center gap-1">
            <span>لوحة الشرف</span>
            <ChevronLeft className="w-3 h-3" />
          </div>
        </div>

        {/* Students Needing Support */}
        <div 
          onClick={() => setActiveScreen('needsSupport')}
          className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs hover:border-rose-400 transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 mb-2">
            <span className="text-xs font-bold">يحتاجون متابعة</span>
            <div className="w-8 h-8 rounded-xl bg-rose-50 dark:bg-rose-950/50 text-rose-600 dark:text-rose-400 flex items-center justify-center group-hover:scale-110 transition-transform">
              <AlertTriangle className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-rose-600 dark:text-rose-400">
            {supportStudents.length}
          </div>
          <div className="text-[11px] text-rose-600 dark:text-rose-400 font-semibold mt-1 flex items-center gap-1">
            <span>خطة الدعم</span>
            <ChevronLeft className="w-3 h-3" />
          </div>
        </div>

      </div>

      {/* Attendance & Performance Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left 2 Cols: Class Performance Comparison */}
        <div className="lg:col-span-2 bg-white dark:bg-slate-900 rounded-3xl p-5 sm:p-6 border border-slate-200 dark:border-slate-800 shadow-xs">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-extrabold text-base sm:text-lg text-slate-900 dark:text-white">
                مقارنة معدلات الأقسام
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                المتوسط العام لمادة الرياضيات لكل فوج دراسي
              </p>
            </div>
            <button
              onClick={() => setActiveScreen('statistics')}
              className="text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1 cursor-pointer"
            >
              <span>تفاصيل أكثر</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={classGpaComparison} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" opacity={0.5} />
                <XAxis dataKey="name" tick={{ fontSize: 12, fill: '#64748b' }} />
                <YAxis domain={[0, 20]} tick={{ fontSize: 12, fill: '#64748b' }} />
                <Tooltip
                  formatter={(value: any) => [`${value} / 20`, 'المعدل العام']}
                  contentStyle={{ backgroundColor: '#1e293b', color: '#fff', borderRadius: '12px', border: 'none' }}
                />
                <Bar dataKey="average" fill="#6366f1" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Right 1 Col: Pass / Fail Rate Donut */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-5 sm:p-6 border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col justify-between">
          <div>
            <h3 className="font-extrabold text-base sm:text-lg text-slate-900 dark:text-white">
              نسبة النجاح والرسوب
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-2">
              بناءً على الحد الأدنى للنجاح (10/20)
            </p>
          </div>

          <div className="h-48 relative flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={passFailData}
                  cx="50%"
                  cy="50%"
                  innerRadius={55}
                  outerRadius={75}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {passFailData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="text-2xl font-black text-emerald-600 dark:text-emerald-400">
                {passRate}%
              </span>
              <span className="text-[11px] text-slate-500 font-bold">نسبة النجاح</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-100 dark:border-slate-800 text-xs">
            <div className="flex items-center gap-2 p-2 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 font-bold">
              <CheckCircle2 className="w-4 h-4 text-emerald-500" />
              <span>ناجحون: {passingCount}</span>
            </div>
            <div className="flex items-center gap-2 p-2 rounded-xl bg-rose-50 dark:bg-rose-950/40 text-rose-800 dark:text-rose-300 font-bold">
              <XCircle className="w-4 h-4 text-rose-500" />
              <span>دون المعدل: {gradedStudents.length - passingCount}</span>
            </div>
          </div>
        </div>

      </div>

      {/* Top Performers vs Attention Needed Two-Column Block */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Top 3 Honor Roll */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-5 sm:p-6 border border-slate-200 dark:border-slate-800 shadow-xs">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-amber-100 dark:bg-amber-950/60 text-amber-600 flex items-center justify-center">
                <Trophy className="w-4 h-4" />
              </div>
              <div>
                <h3 className="font-extrabold text-base text-slate-900 dark:text-white">
                  أوائل التلاميذ المتفوقين
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  أعلى المعدلات المحصلة في المادة
                </p>
              </div>
            </div>
            <button
              onClick={() => setActiveScreen('honors')}
              className="text-xs font-bold text-amber-600 dark:text-amber-400 hover:underline"
            >
              عرض الكل ({honorStudents.length})
            </button>
          </div>

          <div className="space-y-2.5">
            {honorStudents.slice(0, 4).map((item, idx) => {
              const classObj = classes.find((c) => c.id === item.student.classId);
              return (
                <div
                  key={item.student.id}
                  onClick={() => {
                    setSelectedStudentId(item.student.id);
                    setActiveScreen('studentDetail');
                  }}
                  className="flex items-center justify-between p-3 rounded-2xl bg-amber-50/40 dark:bg-amber-950/20 border border-amber-200/60 dark:border-amber-900/30 hover:border-amber-400 transition-all cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center font-black text-xs ${
                      idx === 0 ? 'bg-amber-500 text-white shadow-md' : idx === 1 ? 'bg-slate-300 text-slate-800' : 'bg-amber-700 text-white'
                    }`}>
                      #{idx + 1}
                    </div>
                    <div>
                      <h4 className="font-bold text-sm text-slate-900 dark:text-white">
                        {item.student.lastName} {item.student.firstName}
                      </h4>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {classObj?.name || 'قسم غير محدد'}
                      </p>
                    </div>
                  </div>
                  <div className="text-left">
                    <span className="text-base font-black text-amber-600 dark:text-amber-400">
                      {item.gpa.toFixed(2)}
                    </span>
                    <span className="text-xs text-slate-400"> /20</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Urgent Attention / Support Alert */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-5 sm:p-6 border border-slate-200 dark:border-slate-800 shadow-xs">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-rose-100 dark:bg-rose-950/60 text-rose-600 flex items-center justify-center">
                <AlertTriangle className="w-4 h-4" />
              </div>
              <div>
                <h3 className="font-extrabold text-base text-slate-900 dark:text-white">
                  تلاميذ يحتاجون لمتابعة عاجلة
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  بسبب انخفاض المعدل أو تكرار الغياب
                </p>
              </div>
            </div>
            <button
              onClick={() => setActiveScreen('needsSupport')}
              className="text-xs font-bold text-rose-600 dark:text-rose-400 hover:underline"
            >
              عرض الكل ({supportStudents.length})
            </button>
          </div>

          <div className="space-y-2.5">
            {supportStudents.slice(0, 4).map((item) => {
              const classObj = classes.find((c) => c.id === item.student.classId);
              return (
                <div
                  key={item.student.id}
                  onClick={() => {
                    setSelectedStudentId(item.student.id);
                    setActiveScreen('studentDetail');
                  }}
                  className="p-3 rounded-2xl bg-rose-50/40 dark:bg-rose-950/20 border border-rose-200/60 dark:border-rose-900/30 hover:border-rose-400 transition-all cursor-pointer"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-bold text-sm text-slate-900 dark:text-white">
                        {item.student.lastName} {item.student.firstName}
                      </h4>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {classObj?.name} • هاتف الولي: {item.student.parentPhone || 'غير متوفر'}
                      </p>
                    </div>
                    <div className="text-left">
                      <span className="text-base font-black text-rose-600 dark:text-rose-400">
                        {item.gpa.toFixed(2)}
                      </span>
                      <span className="text-xs text-slate-400"> /20</span>
                    </div>
                  </div>
                  {item.supportReasons.length > 0 && (
                    <div className="mt-2 text-[11px] text-rose-700 dark:text-rose-300 font-semibold bg-rose-100/60 dark:bg-rose-900/40 px-2 py-1 rounded-lg">
                      ⚠️ {item.supportReasons[0]}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

      </div>

    </div>
  );
};
