import React, { useState, useRef } from 'react';
import { 
  Users, 
  UserPlus, 
  Search, 
  Filter, 
  FileSpreadsheet, 
  FileText, 
  UploadCloud, 
  Trash2, 
  Edit3, 
  ArrowUpDown, 
  CheckCircle2, 
  AlertTriangle, 
  X, 
  Phone, 
  Calendar, 
  Eye,
  Check,
  ChevronDown
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Student } from '../types';
import { ExportService, ImportValidationResult } from '../services/exportService';
import { GoogleAdSenseBanner } from '../components/GoogleAdSenseBanner';

export const StudentsScreen: React.FC = () => {
  const { 
    students, 
    classes, 
    addStudent, 
    updateStudent, 
    deleteStudent, 
    bulkAddStudents,
    selectedClassId, 
    setSelectedClassId,
    setSelectedStudentId,
    setActiveScreen,
    getStudentStats,
    getAllStudentsStats,
    activeYearId
  } = useApp();

  const fileInputRef = useRef<HTMLInputElement>(null);

  // Filter & Search states
  const [searchQuery, setSearchQuery] = useState('');
  const [classFilter, setClassFilter] = useState<string>(selectedClassId || 'all');
  const [genderFilter, setGenderFilter] = useState<'all' | 'male' | 'female'>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | 'passing' | 'needsSupport' | 'honors'>('all');
  const [sortBy, setSortBy] = useState<'name' | 'gpa' | 'attendance' | 'number'>('name');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');

  // Modals state
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingStudent, setEditingStudent] = useState<Student | null>(null);

  // Import Modal State
  const [isImportModalOpen, setIsImportModalOpen] = useState(false);
  const [importTargetClassId, setImportTargetClassId] = useState(classes[0]?.id || '');
  const [importResult, setImportResult] = useState<ImportValidationResult | null>(null);
  const [isParsingFile, setIsParsingFile] = useState(false);

  // Student Form State
  const [formFirstName, setFormFirstName] = useState('');
  const [formLastName, setFormLastName] = useState('');
  const [formStudentNumber, setFormStudentNumber] = useState('');
  const [formClassId, setFormClassId] = useState(classes[0]?.id || '');
  const [formGender, setFormGender] = useState<'male' | 'female'>('male');
  const [formDob, setFormDob] = useState('');
  const [formParentPhone, setFormParentPhone] = useState('');
  const [formParentName, setFormParentName] = useState('');
  const [formNotes, setFormNotes] = useState('');

  const allStats = getAllStudentsStats();

  // Filter logic
  const filteredStudents = students.filter((s) => {
    // Class filter
    if (classFilter !== 'all' && s.classId !== classFilter) return false;
    // Gender filter
    if (genderFilter !== 'all' && s.gender !== genderFilter) return false;
    // Search query
    const fullName = `${s.firstName} ${s.lastName}`.toLowerCase();
    const query = searchQuery.toLowerCase();
    if (searchQuery && !fullName.includes(query) && !s.studentNumber.includes(query) && !(s.parentPhone || '').includes(query)) {
      return false;
    }
    // Status filter
    if (statusFilter !== 'all') {
      const stats = getStudentStats(s.id);
      if (statusFilter === 'honors' && !stats?.isHonors) return false;
      if (statusFilter === 'needsSupport' && !stats?.needsSupport) return false;
      if (statusFilter === 'passing' && !stats?.isPassing) return false;
    }
    return true;
  });

  // Sort logic
  const sortedStudents = [...filteredStudents].sort((a, b) => {
    const statsA = getStudentStats(a.id);
    const statsB = getStudentStats(b.id);

    if (sortBy === 'name') {
      const nameA = `${a.lastName} ${a.firstName}`;
      const nameB = `${b.lastName} ${b.firstName}`;
      return sortOrder === 'asc' ? nameA.localeCompare(nameB, 'ar') : nameB.localeCompare(nameA, 'ar');
    }
    if (sortBy === 'gpa') {
      const gpaA = statsA?.gpa || 0;
      const gpaB = statsB?.gpa || 0;
      return sortOrder === 'asc' ? gpaA - gpaB : gpaB - gpaA;
    }
    if (sortBy === 'attendance') {
      const attA = statsA?.attendanceRate || 0;
      const attB = statsB?.attendanceRate || 0;
      return sortOrder === 'asc' ? attA - attB : attB - attA;
    }
    if (sortBy === 'number') {
      return sortOrder === 'asc' ? a.studentNumber.localeCompare(b.studentNumber) : b.studentNumber.localeCompare(a.studentNumber);
    }
    return 0;
  });

  const openAddStudent = () => {
    setEditingStudent(null);
    setFormFirstName('');
    setFormLastName('');
    setFormStudentNumber(`ST-${Date.now() % 100000}`);
    setFormClassId(classFilter !== 'all' ? classFilter : classes[0]?.id || '');
    setFormGender('male');
    setFormDob('');
    setFormParentPhone('');
    setFormParentName('');
    setFormNotes('');
    setIsAddModalOpen(true);
  };

  const openEditStudent = (st: Student, e: React.MouseEvent) => {
    e.stopPropagation();
    setEditingStudent(st);
    setFormFirstName(st.firstName);
    setFormLastName(st.lastName);
    setFormStudentNumber(st.studentNumber);
    setFormClassId(st.classId);
    setFormGender(st.gender);
    setFormDob(st.dateOfBirth || '');
    setFormParentPhone(st.parentPhone || '');
    setFormParentName(st.parentName || '');
    setFormNotes(st.notes || '');
    setIsAddModalOpen(true);
  };

  const handleSaveStudent = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formFirstName.trim() || !formClassId) return;

    if (editingStudent) {
      await updateStudent(editingStudent.id, {
        firstName: formFirstName,
        lastName: formLastName,
        studentNumber: formStudentNumber,
        classId: formClassId,
        gender: formGender,
        dateOfBirth: formDob,
        parentPhone: formParentPhone,
        parentName: formParentName,
        notes: formNotes,
      });
    } else {
      await addStudent({
        academicYearId: activeYearId,
        classId: formClassId,
        firstName: formFirstName,
        lastName: formLastName,
        studentNumber: formStudentNumber,
        gender: formGender,
        dateOfBirth: formDob,
        parentPhone: formParentPhone,
        parentName: formParentName,
        notes: formNotes,
      });
    }
    setIsAddModalOpen(false);
  };

  const handleDeleteStudent = async (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (window.confirm('هل أنت متأكد من حذف هذا التلميذ؟')) {
      await deleteStudent(id);
    }
  };

  // Excel Export Handler
  const handleExportExcel = () => {
    const targetClassName = classFilter !== 'all' ? classes.find((c) => c.id === classFilter)?.name || 'كل الأقسام' : 'جميع التلاميذ';
    ExportService.exportStudentsToExcel(targetClassName, sortedStudents, allStats);
  };

  // Excel File Upload & Parse
  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsParsingFile(true);
    const result = await ExportService.parseStudentsExcelFile(file);
    setImportResult(result);
    setIsParsingFile(false);
  };

  const handleCommitImport = async () => {
    if (!importResult || !importResult.valid || importResult.validStudents.length === 0) return;
    await bulkAddStudents(importResult.validStudents, importTargetClassId);
    setIsImportModalOpen(false);
    setImportResult(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
            إدارة التلاميذ ({students.length})
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            سجل شامل لبيانات التلاميذ، أرقام أولياء الأمور، كشوفات التقويم واستيراد/تصدير Excel.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setIsImportModalOpen(true)}
            className="flex items-center gap-1.5 px-3.5 py-2.5 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow-md shadow-emerald-600/20 transition-all cursor-pointer"
          >
            <UploadCloud className="w-4 h-4" />
            <span>استيراد Excel</span>
          </button>
          
          <button
            onClick={handleExportExcel}
            className="flex items-center gap-1.5 px-3.5 py-2.5 rounded-2xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold shadow-md transition-all cursor-pointer"
          >
            <FileSpreadsheet className="w-4 h-4 text-emerald-400" />
            <span>تصدير Excel</span>
          </button>

          <button
            onClick={openAddStudent}
            className="flex items-center gap-1.5 px-4 py-2.5 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold shadow-lg shadow-indigo-500/25 transition-all cursor-pointer"
          >
            <UserPlus className="w-4 h-4" />
            <span>إضافة تلميذ</span>
          </button>
        </div>
      </div>

      {/* Google AdSense Placement */}
      <GoogleAdSenseBanner locationLabel="قائمة التلاميذ" />

      {/* Filter and Search Bar */}
      <div className="bg-white dark:bg-slate-900 p-4 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          
          {/* Search Input */}
          <div className="relative lg:col-span-2">
            <Search className="w-4 h-4 text-slate-400 absolute right-3.5 top-3" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="ابحث بالاسم، اللقب، رقم التسجيل، أو هاتف الولي..."
              className="w-full pl-4 pr-10 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          {/* Class Filter */}
          <div>
            <select
              value={classFilter}
              onChange={(e) => setClassFilter(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs sm:text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option value="all">كل الأقسام ({classes.length})</option>
              {classes.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          {/* Status Filter */}
          <div>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as any)}
              className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs sm:text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option value="all">جميع الحالات</option>
              <option value="honors">🏆 المتفوقون (16+)</option>
              <option value="passing">✅ الناجحون (10+)</option>
              <option value="needsSupport">⚠️ يحتاجون متابعة</option>
            </select>
          </div>

          {/* Sort Filter */}
          <div className="flex items-center gap-2">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs sm:text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option value="name">ترتيب حسب الاسم</option>
              <option value="gpa">ترتيب حسب المعدل</option>
              <option value="attendance">ترتيب حسب الحضور</option>
              <option value="number">ترتيب حسب الرقم</option>
            </select>
            <button
              onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}
              className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-600 dark:text-slate-300 transition-colors"
              title="عكس الترتيب"
            >
              <ArrowUpDown className="w-4 h-4" />
            </button>
          </div>

        </div>
      </div>

      {/* Students Data Table */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-right text-xs sm:text-sm">
            <thead className="bg-slate-50 dark:bg-slate-800/60 text-slate-500 font-bold border-b border-slate-200 dark:border-slate-800">
              <tr>
                <th className="py-3.5 px-4">رقم التلميذ</th>
                <th className="py-3.5 px-4">الاسم واللقب</th>
                <th className="py-3.5 px-4">القسم</th>
                <th className="py-3.5 px-4">المعدل العام</th>
                <th className="py-3.5 px-4">الترتيب</th>
                <th className="py-3.5 px-4">المواظبة والحضور</th>
                <th className="py-3.5 px-4">هاتف الولي</th>
                <th className="py-3.5 px-4 text-center">إجراءات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {sortedStudents.length === 0 ? (
                <tr>
                  <td colSpan={8} className="text-center py-12 text-slate-400">
                    لم يتم العثور على أي تلميذ يطابق خيارات البحث الحالية.
                  </td>
                </tr>
              ) : (
                sortedStudents.map((student) => {
                  const stats = getStudentStats(student.id);
                  const classObj = classes.find((c) => c.id === student.classId);

                  return (
                    <tr
                      key={student.id}
                      onClick={() => {
                        setSelectedStudentId(student.id);
                        setActiveScreen('studentDetail');
                      }}
                      className="hover:bg-slate-50 dark:hover:bg-slate-800/40 cursor-pointer transition-colors"
                    >
                      <td className="py-3 px-4 font-mono text-slate-500">
                        {student.studentNumber}
                      </td>
                      <td className="py-3 px-4 font-bold text-slate-900 dark:text-white flex items-center gap-2">
                        <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-black ${
                          student.gender === 'female' ? 'bg-pink-100 text-pink-700 dark:bg-pink-950/60 dark:text-pink-300' : 'bg-blue-100 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300'
                        }`}>
                          {student.gender === 'female' ? '♀' : '♂'}
                        </div>
                        <span>{student.lastName} {student.firstName}</span>
                      </td>
                      <td className="py-3 px-4 text-slate-600 dark:text-slate-400">
                        <span className="px-2 py-0.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-[11px] font-bold">
                          {classObj?.name || 'غير محدد'}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-1.5">
                          <span className="font-black text-sm text-indigo-600 dark:text-indigo-400">
                            {stats ? stats.gpa.toFixed(2) : '0.00'}
                          </span>
                          <span className="text-[10px] text-slate-400">/20</span>
                          {stats?.statusLabel && (
                            <span className={`text-[10px] px-1.5 py-0.2 rounded-full border ${stats.statusBadgeColor}`}>
                              {stats.statusLabel}
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="py-3 px-4 font-black text-slate-700 dark:text-slate-300">
                        {stats ? `#${stats.rank} / ${stats.totalStudentsInClass}` : '-'}
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-1.5">
                          <span className={`font-bold ${
                            (stats?.attendanceRate || 100) < 80 ? 'text-rose-600' : 'text-emerald-600 dark:text-emerald-400'
                          }`}>
                            {stats ? `${stats.attendanceRate}%` : '100%'}
                          </span>
                          {stats && stats.totalAbsent > 0 && (
                            <span className="text-[10px] text-rose-500 font-semibold">
                              ({stats.totalAbsent} غياب)
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="py-3 px-4 text-slate-500 font-mono text-xs">
                        {student.parentPhone ? (
                          <span className="flex items-center gap-1">
                            <Phone className="w-3 h-3 text-slate-400" />
                            {student.parentPhone}
                          </span>
                        ) : (
                          '-'
                        )}
                      </td>
                      <td className="py-3 px-4 text-center">
                        <div className="flex items-center justify-center gap-1">
                          <button
                            onClick={(e) => openEditStudent(student, e)}
                            className="p-1.5 text-slate-400 hover:text-indigo-600 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                            title="تعديل"
                          >
                            <Edit3 className="w-4 h-4" />
                          </button>
                          <button
                            onClick={(e) => handleDeleteStudent(student.id, e)}
                            className="p-1.5 text-slate-400 hover:text-rose-600 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                            title="حذف"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add / Edit Student Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4 animate-in fade-in">
          <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-lg w-full p-6 border border-slate-200 dark:border-slate-800 shadow-2xl">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800 mb-4">
              <h3 className="font-black text-lg text-slate-900 dark:text-white">
                {editingStudent ? 'تعديل بيانات التلميذ' : 'إضافة تلميذ جديد'}
              </h3>
              <button
                onClick={() => setIsAddModalOpen(false)}
                className="p-1 rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveStudent} className="space-y-4 text-xs sm:text-sm">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                    اللقب <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={formLastName}
                    onChange={(e) => setFormLastName(e.target.value)}
                    placeholder="مثال: بن علي"
                    required
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                    الاسم <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={formFirstName}
                    onChange={(e) => setFormFirstName(e.target.value)}
                    placeholder="مثال: يوسف"
                    required
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                    رقم التلميذ / التسجيل <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={formStudentNumber}
                    onChange={(e) => setFormStudentNumber(e.target.value)}
                    required
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white font-mono focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                    القسم <span className="text-rose-500">*</span>
                  </label>
                  <select
                    value={formClassId}
                    onChange={(e) => setFormClassId(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white font-bold focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  >
                    {classes.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">الجنس</label>
                  <div className="flex items-center gap-3 py-2">
                    <label className="flex items-center gap-1.5 cursor-pointer">
                      <input
                        type="radio"
                        checked={formGender === 'male'}
                        onChange={() => setFormGender('male')}
                        className="text-indigo-600"
                      />
                      <span>ذكر ♂</span>
                    </label>
                    <label className="flex items-center gap-1.5 cursor-pointer">
                      <input
                        type="radio"
                        checked={formGender === 'female'}
                        onChange={() => setFormGender('female')}
                        className="text-pink-600"
                      />
                      <span>أنثى ♀</span>
                    </label>
                  </div>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">تاريخ الميلاد</label>
                  <input
                    type="date"
                    value={formDob}
                    onChange={(e) => setFormDob(e.target.value)}
                    className="w-full px-3 py-1.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">رقم هاتف الولي</label>
                  <input
                    type="tel"
                    value={formParentPhone}
                    onChange={(e) => setFormParentPhone(e.target.value)}
                    placeholder="0660XXXXXX"
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">اسم ولي الأمر</label>
                  <input
                    type="text"
                    value={formParentName}
                    onChange={(e) => setFormParentName(e.target.value)}
                    placeholder="الاسم الكامل للولي"
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">ملاحظات تربوية</label>
                <textarea
                  value={formNotes}
                  onChange={(e) => setFormNotes(e.target.value)}
                  rows={2}
                  placeholder="أي ملاحظات خاصة بالتلميذ..."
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
                  حفظ بيانات التلميذ
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Excel Import Modal */}
      {isImportModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4 animate-in fade-in">
          <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-2xl w-full p-6 border border-slate-200 dark:border-slate-800 shadow-2xl">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800 mb-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 flex items-center justify-center">
                  <UploadCloud className="w-5 h-5" />
                </div>
                <h3 className="font-black text-lg text-slate-900 dark:text-white">
                  استيراد قائمة التلاميذ من ملف Excel
                </h3>
              </div>
              <button
                onClick={() => {
                  setIsImportModalOpen(false);
                  setImportResult(null);
                }}
                className="p-1 rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4 text-xs sm:text-sm">
              {/* Select target class */}
              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                  القسم المستهدف لإضافة التلاميذ إليه:
                </label>
                <select
                  value={importTargetClassId}
                  onChange={(e) => setImportTargetClassId(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white font-bold"
                >
                  {classes.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name} ({c.level})
                    </option>
                  ))}
                </select>
              </div>

              {/* Upload Dropzone */}
              <div className="p-6 border-2 border-dashed border-slate-300 dark:border-slate-700 rounded-2xl text-center bg-slate-50/50 dark:bg-slate-800/30">
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleFileUpload}
                  accept=".xlsx, .xls, .csv"
                  className="hidden"
                  id="excel-file-input"
                />
                <label
                  htmlFor="excel-file-input"
                  className="cursor-pointer flex flex-col items-center justify-center gap-2"
                >
                  <FileSpreadsheet className="w-10 h-10 text-emerald-500 animate-bounce" />
                  <span className="font-bold text-slate-800 dark:text-slate-200">
                    اضغط هنا لاختيار ملف Excel (.xlsx / .csv)
                  </span>
                  <span className="text-xs text-slate-400">
                    يجب أن يحتوي الملف على أعمدة: الاسم، اللقب، رقم التسجيل (اختياري)، هاتف الولي (اختياري)
                  </span>
                </label>
              </div>

              {/* Parsing Indicator */}
              {isParsingFile && (
                <div className="p-3 text-center text-xs font-bold text-indigo-600">
                  جارٍ فحص وتحليل الملف...
                </div>
              )}

              {/* Import Results & Validation Report */}
              {importResult && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 rounded-xl bg-slate-100 dark:bg-slate-800">
                    <span className="font-bold text-slate-800 dark:text-slate-200">
                      عدد الصفوف المقروءة: {importResult.totalRows} | الصالحة للإضافة: {importResult.validStudents.length}
                    </span>
                    {importResult.valid ? (
                      <span className="text-xs px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-bold flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5" /> جاهز للاستيراد
                      </span>
                    ) : (
                      <span className="text-xs px-2 py-0.5 rounded-full bg-rose-100 text-rose-800 font-bold flex items-center gap-1">
                        <AlertTriangle className="w-3.5 h-3.5" /> يحتوي على أخطاء
                      </span>
                    )}
                  </div>

                  {/* Warnings or Errors */}
                  {importResult.errors.length > 0 && (
                    <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900 text-rose-800 dark:text-rose-300 text-xs space-y-1">
                      <div className="font-bold">أخطاء تم اكتشافها:</div>
                      {importResult.errors.map((err, idx) => (
                        <div key={idx}>• {err}</div>
                      ))}
                    </div>
                  )}

                  {importResult.warnings.length > 0 && (
                    <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900 text-amber-800 dark:text-amber-300 text-xs space-y-1">
                      <div className="font-bold">تنبيهات:</div>
                      {importResult.warnings.map((warn, idx) => (
                        <div key={idx}>• {warn}</div>
                      ))}
                    </div>
                  )}

                  {/* Preview Table (First 5 records) */}
                  <div className="max-h-40 overflow-y-auto border border-slate-200 dark:border-slate-700 rounded-xl">
                    <table className="w-full text-right text-xs">
                      <thead className="bg-slate-100 dark:bg-slate-800 font-bold">
                        <tr>
                          <th className="p-2">الرقم</th>
                          <th className="p-2">اللقب والاسم</th>
                          <th className="p-2">الجنس</th>
                          <th className="p-2">الهاتف</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                        {importResult.validStudents.slice(0, 5).map((st, idx) => (
                          <tr key={idx}>
                            <td className="p-2 font-mono">{st.studentNumber}</td>
                            <td className="p-2 font-bold">{st.lastName} {st.firstName}</td>
                            <td className="p-2">{st.gender === 'female' ? 'أنثى' : 'ذكر'}</td>
                            <td className="p-2">{st.parentPhone || '-'}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setIsImportModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold hover:bg-slate-200"
                >
                  إلغاء
                </button>
                <button
                  type="button"
                  disabled={!importResult || !importResult.valid}
                  onClick={handleCommitImport}
                  className="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white font-bold shadow-md cursor-pointer"
                >
                  تأكيد وحفظ التلاميذ في القسم ({importResult?.validStudents.length || 0})
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
