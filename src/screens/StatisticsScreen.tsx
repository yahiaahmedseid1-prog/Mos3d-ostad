import React, { useState } from 'react';
import { 
  BarChart3, 
  TrendingUp, 
  Award, 
  Percent, 
  Users, 
  CalendarCheck, 
  ArrowUpRight, 
  CheckCircle2, 
  XCircle,
  School,
  Sparkles
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  CartesianGrid, 
  PieChart, 
  Pie, 
  Cell, 
  Legend 
} from 'recharts';
import { useApp } from '../context/AppContext';
import { GoogleAdSenseBanner } from '../components/GoogleAdSenseBanner';

export const StatisticsScreen: React.FC = () => {
  const { classes, students, getAllStudentsStats, getClassStats } = useApp();
  const [selectedClassFilter, setSelectedClassFilter] = useState<string>('all');

  const allStats = getAllStudentsStats();
  const targetStats = selectedClassFilter === 'all' 
    ? allStats 
    : allStats.filter((s) => s.student.classId === selectedClassFilter);

  // 1. GPA Distribution
  const gradeDistribution = [
    { range: '0 - 7.99 (ضعيف)', count: targetStats.filter((s) => s.gpa < 8).length, color: '#f43f5e' },
    { range: '8 - 9.99 (دون المتوسط)', count: targetStats.filter((s) => s.gpa >= 8 && s.gpa < 10).length, color: '#fb923c' },
    { range: '10 - 11.99 (مقبول)', count: targetStats.filter((s) => s.gpa >= 10 && s.gpa < 12).length, color: '#3b82f6' },
    { range: '12 - 13.99 (متوسط)', count: targetStats.filter((s) => s.gpa >= 12 && s.gpa < 14).length, color: '#8b5cf6' },
    { range: '14 - 15.99 (جيد)', count: targetStats.filter((s) => s.gpa >= 14 && s.gpa < 16).length, color: '#10b981' },
    { range: '16 - 20 (ممتاز)', count: targetStats.filter((s) => s.gpa >= 16).length, color: '#f59e0b' },
  ];

  // 2. Class Comparison
  const classComparison = classes.map((c) => {
    const cs = getClassStats(c.id);
    return {
      name: c.name.length > 12 ? c.name.slice(0, 12) + '...' : c.name,
      average: Number(cs?.classAverage.toFixed(2) || 0),
      passRate: Number(cs?.passRate || 0),
      attendance: Number(cs?.averageAttendanceRate || 0),
    };
  });

  // 3. Gender Comparison
  const maleStudents = targetStats.filter((s) => s.student.gender === 'male');
  const femaleStudents = targetStats.filter((s) => s.student.gender === 'female');

  const maleAvg = maleStudents.length > 0 ? (maleStudents.reduce((a, b) => a + b.gpa, 0) / maleStudents.length).toFixed(2) : '0.00';
  const femaleAvg = femaleStudents.length > 0 ? (femaleStudents.reduce((a, b) => a + b.gpa, 0) / femaleStudents.length).toFixed(2) : '0.00';

  const malePassCount = maleStudents.filter((s) => s.isPassing).length;
  const femalePassCount = femaleStudents.filter((s) => s.isPassing).length;

  const malePassRate = maleStudents.length > 0 ? ((malePassCount / maleStudents.length) * 100).toFixed(1) : '0.0';
  const femalePassRate = femaleStudents.length > 0 ? ((femalePassCount / femaleStudents.length) * 100).toFixed(1) : '0.0';

  const genderComparisonData = [
    { gender: 'الذكور (♂)', average: Number(maleAvg), passRate: Number(malePassRate) },
    { gender: 'الإناث (♀)', average: Number(femaleAvg), passRate: Number(femalePassRate) },
  ];

  // 4. Pass / Fail Pie
  const passCount = targetStats.filter((s) => s.isPassing).length;
  const failCount = targetStats.length - passCount;
  const passFailData = [
    { name: 'ناجح (>=10)', value: passCount, color: '#10b981' },
    { name: 'دون المعدل (<10)', value: failCount, color: '#f43f5e' },
  ];

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
            الإحصائيات والرسوم البيانية
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            تحليل بياني معمّق للأداء التربوي، توزيع النقاط، ونسب المواظبة والنجاح.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <select
            value={selectedClassFilter}
            onChange={(e) => setSelectedClassFilter(e.target.value)}
            className="px-3.5 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white font-bold text-xs sm:text-sm shadow-xs"
          >
            <option value="all">جميع الأقسام مجتمعة</option>
            {classes.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Google AdSense Placement */}
      <GoogleAdSenseBanner locationLabel="الإحصائيات والرسوم" />

      {/* Top 3 Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white dark:bg-slate-900 p-5 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xs">
          <div className="flex items-center justify-between text-slate-400 mb-2">
            <span className="text-xs font-bold">المتوسط الحسابي العام</span>
            <TrendingUp className="w-5 h-5 text-indigo-500" />
          </div>
          <div className="text-3xl font-black text-indigo-600 dark:text-indigo-400">
            {targetStats.length > 0 ? (targetStats.reduce((a, b) => a + b.gpa, 0) / targetStats.length).toFixed(2) : '0.00'}
            <span className="text-xs text-slate-400 font-normal"> /20</span>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-5 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xs">
          <div className="flex items-center justify-between text-slate-400 mb-2">
            <span className="text-xs font-bold">نسبة النجاح العامة</span>
            <CheckCircle2 className="w-5 h-5 text-emerald-500" />
          </div>
          <div className="text-3xl font-black text-emerald-600 dark:text-emerald-400">
            {targetStats.length > 0 ? ((passCount / targetStats.length) * 100).toFixed(1) : '0.0'}%
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-5 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xs">
          <div className="flex items-center justify-between text-slate-400 mb-2">
            <span className="text-xs font-bold">متوسط المواظبة والحضور</span>
            <CalendarCheck className="w-5 h-5 text-blue-500" />
          </div>
          <div className="text-3xl font-black text-blue-600 dark:text-blue-400">
            {targetStats.length > 0 ? (targetStats.reduce((a, b) => a + b.attendanceRate, 0) / targetStats.length).toFixed(1) : '100'}%
          </div>
        </div>
      </div>

      {/* Row 1 Charts: GPA Distribution Histogram */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl p-5 sm:p-6 border border-slate-200 dark:border-slate-800 shadow-xs">
        <h3 className="font-extrabold text-base text-slate-900 dark:text-white mb-1">
          منحنى توزيع المعدلات (Histogram)
        </h3>
        <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">
          عدد التلاميذ المصنفين في كل شريحة نقطية
        </p>

        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={gradeDistribution}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" opacity={0.5} />
              <XAxis dataKey="range" tick={{ fontSize: 11, fill: '#64748b' }} />
              <YAxis tick={{ fontSize: 11, fill: '#64748b' }} />
              <Tooltip
                formatter={(val: any) => [`${val} تلاميذ`, 'العدد']}
                contentStyle={{ backgroundColor: '#1e293b', color: '#fff', borderRadius: '10px' }}
              />
              <Bar dataKey="count" radius={[8, 8, 0, 0]}>
                {gradeDistribution.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Row 2: Classes Comparison & Pass/Fail */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Classes Multi-Bar */}
        <div className="lg:col-span-2 bg-white dark:bg-slate-900 rounded-3xl p-5 sm:p-6 border border-slate-200 dark:border-slate-800 shadow-xs">
          <h3 className="font-extrabold text-base text-slate-900 dark:text-white mb-1">
            مقارنة أداء الأقسام (المعدل vs نسبة النجاح)
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">
            المقارنة بين جميع الأفواج المسندة للأستاذ
          </p>

          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={classComparison}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" opacity={0.5} />
                <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip contentStyle={{ backgroundColor: '#1e293b', color: '#fff', borderRadius: '10px' }} />
                <Legend />
                <Bar dataKey="average" name="المعدل العام (/20)" fill="#6366f1" radius={[6, 6, 0, 0]} />
                <Bar dataKey="passRate" name="نسبة النجاح (%)" fill="#10b981" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Pass / Fail Donut */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-5 sm:p-6 border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col justify-between">
          <div>
            <h3 className="font-extrabold text-base text-slate-900 dark:text-white mb-1">
              مخطط النجاح والرسوب
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-2">
              العتبة البيداغوجية 10 من 20
            </p>
          </div>

          <div className="h-48 flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={passFailData} cx="50%" cy="50%" innerRadius={50} outerRadius={70} dataKey="value">
                  {passFailData.map((e, idx) => (
                    <Cell key={idx} fill={e.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="space-y-1 text-xs pt-2 border-t border-slate-100 dark:border-slate-800">
            <div className="flex justify-between font-bold text-emerald-600">
              <span>ناجحون:</span>
              <span>{passCount} تلميذ ({targetStats.length > 0 ? ((passCount / targetStats.length) * 100).toFixed(1) : 0}%)</span>
            </div>
            <div className="flex justify-between font-bold text-rose-600">
              <span>دون المعدل:</span>
              <span>{failCount} تلميذ ({targetStats.length > 0 ? ((failCount / targetStats.length) * 100).toFixed(1) : 0}%)</span>
            </div>
          </div>
        </div>
      </div>

      {/* Row 3: Gender Comparison */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl p-5 sm:p-6 border border-slate-200 dark:border-slate-800 shadow-xs">
        <h3 className="font-extrabold text-base text-slate-900 dark:text-white mb-4 flex items-center gap-2">
          <Users className="w-5 h-5 text-indigo-500" />
          <span>مقارنة الأداء الأكاديمي حسب الجنس (ذكور vs إناث)</span>
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-4 rounded-2xl bg-blue-50 dark:bg-blue-950/30 border border-blue-100 dark:border-blue-900/30">
            <div className="flex items-center justify-between mb-2">
              <span className="font-bold text-blue-900 dark:text-blue-200">الذكور ♂ ({maleStudents.length})</span>
              <span className="text-xs px-2 py-0.5 rounded-full bg-blue-200 text-blue-800 font-bold">
                نجاح: {malePassRate}%
              </span>
            </div>
            <div className="text-2xl font-black text-blue-600 dark:text-blue-400">
              {maleAvg} <span className="text-xs text-slate-500 font-normal">/20</span>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-pink-50 dark:bg-pink-950/30 border border-pink-100 dark:border-pink-900/30">
            <div className="flex items-center justify-between mb-2">
              <span className="font-bold text-pink-900 dark:text-pink-200">الإناث ♀ ({femaleStudents.length})</span>
              <span className="text-xs px-2 py-0.5 rounded-full bg-pink-200 text-pink-800 font-bold">
                نجاح: {femalePassRate}%
              </span>
            </div>
            <div className="text-2xl font-black text-pink-600 dark:text-pink-400">
              {femaleAvg} <span className="text-xs text-slate-500 font-normal">/20</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
