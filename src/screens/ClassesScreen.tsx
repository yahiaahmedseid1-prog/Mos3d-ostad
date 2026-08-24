import React, { useState } from 'react';
import { 
  School, 
  Plus, 
  Users, 
  TrendingUp, 
  Percent, 
  Trophy, 
  AlertCircle, 
  CalendarCheck, 
  ClipboardEdit, 
  FileSpreadsheet, 
  Edit3, 
  Trash2, 
  X, 
  ChevronLeft,
  Search,
  BookOpen
} from 'lucide-react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, PieChart, Pie, Cell } from 'recharts';
import { useApp } from '../context/AppContext';
import { SchoolClass } from '../types';
import { ExportService } from '../services/exportService';
import { GoogleAdSenseBanner } from '../components/GoogleAdSenseBanner';

export const ClassesScreen: React.FC = () => {
  const { 
    classes, 
    addClass, 
    updateClass, 
    deleteClass, 
    getClassStats, 
    activeYearId,
    setActiveScreen,
    setSelectedClassId,
    setSelectedStudentId,
    students,
    assessments,
    grades
  } = useApp();

  const [selectedClass, setSelectedClass] = useState<SchoolClass | null>(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingClass, setEditingClass] = useState<SchoolClass | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  // Form State
  const [formName, setFormName] = useState('');
  const [formLevel, setFormLevel] = useState('التعليم المتوسط');
  const [formSubject, setFormSubject] = useState('الرياضيات');
  const [formRoom, setFormRoom] = useState('');
  const [formNotes, setFormNotes] = useState('');

  const filteredClasses = classes.filter((c) => 
    c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.level.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.subject.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const openAddModal = () => {
    setEditingClass(null);
    setFormName('');
    setFormLevel('التعليم المتوسط');
    setFormSubject('الرياضيات');
    setFormRoom('');
    setFormNotes('');
    setIsAddModalOpen(true);
  };

  const openEditModal = (cls: SchoolClass, e: React.MouseEvent) => {
    e.stopPropagation();
    setEditingClass(cls);
    setFormName(cls.name);
    setFormLevel(cls.level);
    setFormSubject(cls.subject);
    setFormRoom(cls.room || '');
    setFormNotes(cls.notes || '');
    setIsAddModalOpen(true);
  };

  const handleSaveClass = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName.trim()) return;

    if (editingClass) {
      await updateClass(editingClass.id, {
        name: formName,
        level: formLevel,
        subject: formSubject,
        room: formRoom,
        notes: formNotes,
      });
    } else {
      await addClass({
        academicYearId: activeYearId,
        name: formName,
        level: formLevel,
        subject: formSubject,
        room: formRoom,
        notes: formNotes,
      });
    }
    setIsAddModalOpen(false);
  };

  const handleDeleteClass = async (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (window.confirm('هل أنت متأكد من رغبتك في حذف هذا القسم وجميع بياناته المرتبطة؟')) {
      await deleteClass(id);
      if (selectedClass?.id === id) {
        setSelectedClass(null);
      }
    }
  };

  // If a class is clicked, show its dedicated rich dashboard
  if (selectedClass) {
    const classStats = getClassStats(selectedClass.id);
    const passFailData = [
      { name: 'ناجح', value: classStats?.studentsStats.filter((s) => s.isPassing).length || 0, color: '#10b981' },
      { name: 'راسب / دعم', value: classStats?.studentsStats.filter((s) => !s.isPassing).length || 0, color: '#f43f5e' },
    ];

    const handleExportClassExcel = () => {
      if (classStats) {
        const classStudents = students.filter((s) => s.classId === selectedClass.id);
        const classAssessments = assessments.filter((a) => a.classId === selectedClass.id);
        ExportService.exportGradesMatrixToExcel(selectedClass, classStudents, classAssessments, grades, classStats.studentsStats);
      }
    };

    return (
      <div className="space-y-6 pb-12">
        {/* Top Breadcrumb & Actions */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-slate-900 p-5 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xs">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSelectedClass(null)}
              className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 transition-colors cursor-pointer"
              title="الرجوع للأقسام"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 font-bold border border-indigo-200 dark:border-indigo-800">
                  {selectedClass.level}
                </span>
                <span className="text-xs text-slate-400">
                  {selectedClass.room ? `القاعة: ${selectedClass.room}` : ''}
                </span>
              </div>
              <h1 className="text-2xl font-black text-slate-900 dark:text-white mt-1">
                {selectedClass.name}
              </h1>
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => {
                setSelectedClassId(selectedClass.id);
                setActiveScreen('attendance');
              }}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition-all shadow-xs cursor-pointer"
            >
              <CalendarCheck className="w-4 h-4" />
              <span>تسجيل الحضور</span>
            </button>
            <button
              onClick={() => {
                setSelectedClassId(selectedClass.id);
                setActiveScreen('grades');
              }}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold transition-all shadow-xs cursor-pointer"
            >
              <ClipboardEdit className="w-4 h-4" />
              <span>إدخال العلامات</span>
            </button>
            <button
              onClick={handleExportClassExcel}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold transition-all shadow-xs cursor-pointer"
            >
              <FileSpreadsheet className="w-4 h-4 text-emerald-400" />
              <span>تصدير Excel</span>
            </button>
          </div>
        </div>

        {/* Class Metrics 6-Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800">
            <span className="text-xs text-slate-500 font-bold block mb-1">عدد التلاميذ</span>
            <div className="text-2xl font-black text-slate-900 dark:text-white flex items-center gap-2">
              <Users className="w-5 h-5 text-indigo-500" />
              {classStats?.totalStudents || 0}
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800">
            <span className="text-xs text-slate-500 font-bold block mb-1">متوسط القسم</span>
            <div className="text-2xl font-black text-purple-600 dark:text-purple-400 flex items-center gap-2">
              <TrendingUp className="w-5 h-5" />
              {classStats?.classAverage.toFixed(2) || '0.00'}
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800">
            <span className="text-xs text-slate-500 font-bold block mb-1">نسبة النجاح</span>
            <div className="text-2xl font-black text-emerald-600 dark:text-emerald-400 flex items-center gap-2">
              <Percent className="w-5 h-5" />
              {classStats?.passRate}%
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800">
            <span className="text-xs text-slate-500 font-bold block mb-1">نسبة الحضور</span>
            <div className="text-2xl font-black text-blue-600 dark:text-blue-400 flex items-center gap-2">
              <CalendarCheck className="w-5 h-5" />
              {classStats?.averageAttendanceRate}%
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800">
            <span className="text-xs text-slate-500 font-bold block mb-1">أعلى معدل</span>
            <div className="text-xl font-black text-amber-600 dark:text-amber-400 flex items-center gap-1.5">
              <Trophy className="w-4 h-4" />
              {classStats?.topStudent ? `${classStats.topStudent.gpa.toFixed(2)}` : '-'}
            </div>
            <span className="text-[10px] text-slate-400 truncate block">
              {classStats?.topStudent?.student.firstName}
            </span>
          </div>

          <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800">
            <span className="text-xs text-slate-500 font-bold block mb-1">يحتاجون دعم</span>
            <div className="text-2xl font-black text-rose-600 dark:text-rose-400 flex items-center gap-2">
              <AlertCircle className="w-5 h-5" />
              {classStats?.needsSupportCount || 0}
            </div>
          </div>
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-white dark:bg-slate-900 p-5 rounded-3xl border border-slate-200 dark:border-slate-800">
            <h3 className="font-bold text-sm text-slate-900 dark:text-white mb-4">
              توزيع معدلات تلاميذ القسم
            </h3>
            <div className="h-56">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={classStats?.gradeDistribution || []}>
                  <XAxis dataKey="range" tick={{ fontSize: 11 }} />
                  <YAxis tick={{ fontSize: 11 }} />
                  <Tooltip
                    formatter={(val: any) => [`${val} تلاميذ`, 'العدد']}
                    contentStyle={{ backgroundColor: '#1e293b', color: '#fff', borderRadius: '8px' }}
                  />
                  <Bar dataKey="count" fill="#6366f1" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 p-5 rounded-3xl border border-slate-200 dark:border-slate-800 flex flex-col justify-between">
            <h3 className="font-bold text-sm text-slate-900 dark:text-white mb-2">
              نسبة النجاح / الرسوب
            </h3>
            <div className="h-44 flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={passFailData} cx="50%" cy="50%" innerRadius={45} outerRadius={65} dataKey="value">
                    {passFailData.map((e, idx) => (
                      <Cell key={idx} fill={e.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="flex items-center justify-around text-xs pt-2 border-t border-slate-100 dark:border-slate-800">
              <span className="text-emerald-600 font-bold">ناجح: {classStats?.passRate}%</span>
              <span className="text-rose-600 font-bold">راسب: {classStats?.failRate}%</span>
            </div>
          </div>
        </div>

        {/* Students Table in Class */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-xs">
          <div className="p-4 sm:p-5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
            <h3 className="font-extrabold text-base text-slate-900 dark:text-white">
              قائمة تلاميذ القسم وترتيبهم ({classStats?.studentsStats.length || 0})
            </h3>
            <button
              onClick={() => {
                setSelectedClassId(selectedClass.id);
                setActiveScreen('students');
              }}
              className="text-xs font-bold text-indigo-600 hover:underline"
            >
              إدارة التلاميذ
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-right text-xs sm:text-sm">
              <thead className="bg-slate-50 dark:bg-slate-800/50 text-slate-500 font-bold border-b border-slate-200 dark:border-slate-800">
                <tr>
                  <th className="py-3 px-4">الترتيب</th>
                  <th className="py-3 px-4">رقم التلميذ</th>
                  <th className="py-3 px-4">الاسم واللقب</th>
                  <th className="py-3 px-4">المعدل العام</th>
                  <th className="py-3 px-4">التقدير</th>
                  <th className="py-3 px-4">نسبة الحضور</th>
                  <th className="py-3 px-4 text-center">إجراءات</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {classStats?.studentsStats.map((item) => (
                  <tr 
                    key={item.student.id}
                    onClick={() => {
                      setSelectedStudentId(item.student.id);
                      setActiveScreen('studentDetail');
                    }}
                    className="hover:bg-slate-50 dark:hover:bg-slate-800/40 cursor-pointer transition-colors"
                  >
                    <td className="py-3 px-4 font-black text-slate-700 dark:text-slate-300">
                      #{item.rank}
                    </td>
                    <td className="py-3 px-4 text-slate-500 font-mono">
                      {item.student.studentNumber}
                    </td>
                    <td className="py-3 px-4 font-bold text-slate-900 dark:text-white">
                      {item.student.lastName} {item.student.firstName}
                    </td>
                    <td className="py-3 px-4 font-black text-base text-indigo-600 dark:text-indigo-400">
                      {item.gpa.toFixed(2)} <span className="text-[10px] text-slate-400 font-normal">/20</span>
                    </td>
                    <td className="py-3 px-4">
                      <span className={`px-2 py-0.5 rounded-full text-xs font-bold border ${item.statusBadgeColor}`}>
                        {item.statusLabel}
                      </span>
                    </td>
                    <td className="py-3 px-4 font-bold text-slate-700 dark:text-slate-300">
                      {item.attendanceRate}%
                    </td>
                    <td className="py-3 px-4 text-center">
                      <button className="px-2.5 py-1 rounded-lg bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 text-xs font-bold hover:bg-indigo-100">
                        فتح الملف
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    );
  }

  // General Classes Overview Screen
  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
            إدارة الأقسام والفصول
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            إضافة وإدارة جميع الأفواج التعليمية، متابعة المتوسطات الحسابية ولوحات الشرف.
          </p>
        </div>

        <button
          onClick={openAddModal}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs sm:text-sm font-bold shadow-lg shadow-indigo-500/25 transition-all cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>إضافة قسم جديد</span>
        </button>
      </div>

      {/* Google AdSense Placement */}
      <GoogleAdSenseBanner locationLabel="الأقسام والفصول" />

      {/* Search & Filter */}
      <div className="relative max-w-md">
        <Search className="w-4 h-4 text-slate-400 absolute right-3.5 top-3" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="ابحث عن قسم، مادة، أو مستوى..."
          className="w-full pl-4 pr-10 py-2.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
      </div>

      {/* Classes Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredClasses.map((cls) => {
          const stats = getClassStats(cls.id);
          return (
            <div
              key={cls.id}
              onClick={() => setSelectedClass(cls)}
              className="bg-white dark:bg-slate-900 rounded-3xl p-5 sm:p-6 border border-slate-200 dark:border-slate-800 shadow-xs hover:shadow-md hover:border-indigo-400 transition-all cursor-pointer flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-start justify-between gap-2 mb-3">
                  <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800">
                    {cls.level}
                  </span>
                  <div className="flex items-center gap-1 opacity-80 group-hover:opacity-100">
                    <button
                      onClick={(e) => openEditModal(cls, e)}
                      className="p-1.5 rounded-lg text-slate-400 hover:text-indigo-600 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                      title="تعديل"
                    >
                      <Edit3 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={(e) => handleDeleteClass(cls.id, e)}
                      className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                      title="حذف"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <h3 className="text-lg font-black text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                  {cls.name}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 flex items-center gap-1.5">
                  <BookOpen className="w-3.5 h-3.5 text-indigo-500" />
                  <span>المادة: {cls.subject}</span>
                  {cls.room && <span>• {cls.room}</span>}
                </p>

                {cls.notes && (
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-3 p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/40 line-clamp-2">
                    {cls.notes}
                  </p>
                )}
              </div>

              {/* Class KPI Footer */}
              <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800 grid grid-cols-3 gap-2 text-center">
                <div>
                  <span className="block text-[10px] text-slate-400 font-bold">التلاميذ</span>
                  <span className="text-sm font-black text-slate-800 dark:text-slate-200">
                    {stats?.totalStudents || 0}
                  </span>
                </div>
                <div>
                  <span className="block text-[10px] text-slate-400 font-bold">المعدل</span>
                  <span className="text-sm font-black text-purple-600 dark:text-purple-400">
                    {stats?.classAverage.toFixed(2) || '0.00'}
                  </span>
                </div>
                <div>
                  <span className="block text-[10px] text-slate-400 font-bold">النجاح</span>
                  <span className="text-sm font-black text-emerald-600 dark:text-emerald-400">
                    {stats?.passRate}%
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Add / Edit Class Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4 animate-in fade-in">
          <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-lg w-full p-6 border border-slate-200 dark:border-slate-800 shadow-2xl">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800 mb-4">
              <h3 className="font-black text-lg text-slate-900 dark:text-white">
                {editingClass ? 'تعديل بيانات القسم' : 'إضافة قسم جديد'}
              </h3>
              <button
                onClick={() => setIsAddModalOpen(false)}
                className="p-1 rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveClass} className="space-y-4 text-xs sm:text-sm">
              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                  اسم القسم <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                  placeholder="مثال: 3 متوسط (أ) أو 1 ثانوي علوم"
                  required
                  className="w-full px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">المستوى</label>
                  <select
                    value={formLevel}
                    onChange={(e) => setFormLevel(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  >
                    <option value="التعليم الابتدائي">التعليم الابتدائي</option>
                    <option value="التعليم المتوسط">التعليم المتوسط</option>
                    <option value="التعليم الثانوي">التعليم الثانوي</option>
                    <option value="التعليم الجامعي / معهد">جامعي / معهد</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">المادة</label>
                  <input
                    type="text"
                    value={formSubject}
                    onChange={(e) => setFormSubject(e.target.value)}
                    placeholder="مثال: الرياضيات، الفيزياء..."
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">القاعة / المكان</label>
                <input
                  type="text"
                  value={formRoom}
                  onChange={(e) => setFormRoom(e.target.value)}
                  placeholder="مثال: القاعة 04 أو مدرج العلوم"
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">ملاحظات عن القسم</label>
                <textarea
                  value={formNotes}
                  onChange={(e) => setFormNotes(e.target.value)}
                  rows={2}
                  placeholder="أي ملاحظات تربوية أو تنظيمية خاصة بهذا الفوج..."
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold hover:bg-slate-200"
                >
                  إلغاء
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold shadow-md"
                >
                  حفظ القسم
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
