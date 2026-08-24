import React, { useState, useEffect } from 'react';
import { 
  CalendarCheck, 
  Check, 
  X, 
  Clock, 
  FileQuestion, 
  Save, 
  Users, 
  Calendar, 
  History, 
  Percent, 
  Sparkles,
  ChevronRight,
  Filter
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { AttendanceStatus } from '../types';
import { GoogleAdSenseBanner } from '../components/GoogleAdSenseBanner';

export const AttendanceScreen: React.FC = () => {
  const { 
    classes, 
    students, 
    attendanceRecords, 
    saveAttendance, 
    selectedClassId, 
    setSelectedClassId 
  } = useApp();

  const [currentClassId, setCurrentClassId] = useState<string>(
    selectedClassId || classes[0]?.id || ''
  );
  const [selectedDate, setSelectedDate] = useState<string>(
    new Date().toISOString().split('T')[0]
  );
  const [sessionName, setSessionName] = useState<string>('الحصة الصباحية');
  
  // Local state for current attendance sheet
  const [recordsMap, setRecordsMap] = useState<Record<string, AttendanceStatus>>({});
  const [notesMap, setNotesMap] = useState<Record<string, string>>({});
  const [isSaved, setIsSaved] = useState(false);

  // Students in selected class
  const classStudents = students.filter((s) => s.classId === currentClassId);

  // Load existing record for selected class & date if available
  useEffect(() => {
    const existing = attendanceRecords.find(
      (r) => r.classId === currentClassId && r.date === selectedDate
    );

    if (existing) {
      setRecordsMap({ ...existing.records });
      setNotesMap(existing.notes || {});
      setSessionName(existing.sessionName || 'الحصة الصباحية');
    } else {
      // Default all to present
      const initial: Record<string, AttendanceStatus> = {};
      classStudents.forEach((s) => {
        initial[s.id] = 'present';
      });
      setRecordsMap(initial);
      setNotesMap({});
    }
    setIsSaved(false);
  }, [currentClassId, selectedDate, attendanceRecords, students]);

  const setStudentStatus = (studentId: string, status: AttendanceStatus) => {
    setRecordsMap((prev) => ({ ...prev, [studentId]: status }));
    setIsSaved(false);
  };

  const handleMarkAll = (status: AttendanceStatus) => {
    const updated: Record<string, AttendanceStatus> = {};
    classStudents.forEach((s) => {
      updated[s.id] = status;
    });
    setRecordsMap(updated);
    setIsSaved(false);
  };

  const handleSaveAttendance = async () => {
    await saveAttendance(
      currentClassId,
      selectedDate,
      sessionName,
      recordsMap,
      notesMap
    );
    setIsSaved(true);
  };

  // Compute live session stats
  let presentCount = 0;
  let absentCount = 0;
  let lateCount = 0;
  let excusedCount = 0;

  classStudents.forEach((s) => {
    const st = recordsMap[s.id] || 'present';
    if (st === 'present') presentCount++;
    else if (st === 'absent') absentCount++;
    else if (st === 'late') lateCount++;
    else if (st === 'excused') excusedCount++;
  });

  const total = classStudents.length;
  const attendanceRate = total > 0 ? (((presentCount + lateCount) / total) * 100).toFixed(1) : '100.0';

  // Previous attendance history for this class
  const classHistory = attendanceRecords
    .filter((r) => r.classId === currentClassId)
    .sort((a, b) => b.date.localeCompare(a.date));

  return (
    <div className="space-y-6 pb-12">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
            تسجيل الحضور والغياب اليومي
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            تسجيل الحضور، الغياب، التأخرات والتبريرات مع تحديث تلقائي للمواظبة العامة.
          </p>
        </div>

        <button
          onClick={handleSaveAttendance}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-2xl text-xs sm:text-sm font-bold shadow-lg transition-all cursor-pointer ${
            isSaved
              ? 'bg-emerald-600 text-white'
              : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-indigo-500/25'
          }`}
        >
          {isSaved ? <Check className="w-4 h-4" /> : <Save className="w-4 h-4" />}
          <span>{isSaved ? 'تم حفظ الورقة بنجاح' : 'حفظ سجل الحضور'}</span>
        </button>
      </div>

      {/* Control Filters Bar */}
      <div className="bg-white dark:bg-slate-900 p-5 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xs grid grid-cols-1 sm:grid-cols-3 gap-4">
        {/* Select Class */}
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
            className="w-full px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white font-bold text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            {classes.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name} ({c.level})
              </option>
            ))}
          </select>
        </div>

        {/* Select Date */}
        <div>
          <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
            تاريخ الحصة:
          </label>
          <input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="w-full px-3.5 py-1.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white font-bold text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        {/* Session Name */}
        <div>
          <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
            فترة / حصة:
          </label>
          <select
            value={sessionName}
            onChange={(e) => setSessionName(e.target.value)}
            className="w-full px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white font-bold text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <option value="الحصة الصباحية">الحصة الصباحية (08:00 - 12:00)</option>
            <option value="الحصة المسائية">الحصة المسائية (13:00 - 17:00)</option>
            <option value="حصة الرياضيات الأولى">حصة الرياضيات الأولى</option>
            <option value="حصة الاستدراك والدعم">حصة الاستدراك والدعم</option>
          </select>
        </div>
      </div>

      {/* Session Realtime Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
        <div className="bg-white dark:bg-slate-900 p-3.5 rounded-2xl border border-slate-200 dark:border-slate-800 flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 flex items-center justify-center font-bold">
            <Users className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[11px] text-slate-400 font-bold block">إجمالي التلاميذ</span>
            <span className="text-xl font-black text-slate-900 dark:text-white">{total}</span>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-3.5 rounded-2xl border border-slate-200 dark:border-slate-800 flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 text-emerald-600 flex items-center justify-center font-bold">
            <Check className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[11px] text-slate-400 font-bold block">حاضرون</span>
            <span className="text-xl font-black text-emerald-600 dark:text-emerald-400">{presentCount}</span>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-3.5 rounded-2xl border border-slate-200 dark:border-slate-800 flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-rose-50 dark:bg-rose-950/50 text-rose-600 flex items-center justify-center font-bold">
            <X className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[11px] text-slate-400 font-bold block">غائبون</span>
            <span className="text-xl font-black text-rose-600 dark:text-rose-400">{absentCount}</span>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-3.5 rounded-2xl border border-slate-200 dark:border-slate-800 flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-amber-50 dark:bg-amber-950/50 text-amber-600 flex items-center justify-center font-bold">
            <Clock className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[11px] text-slate-400 font-bold block">متأخرون</span>
            <span className="text-xl font-black text-amber-600 dark:text-amber-400">{lateCount}</span>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-3.5 rounded-2xl border border-slate-200 dark:border-slate-800 flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-blue-50 dark:bg-blue-950/50 text-blue-600 flex items-center justify-center font-bold">
            <Percent className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[11px] text-slate-400 font-bold block">نسبة الحضور</span>
            <span className="text-xl font-black text-blue-600 dark:text-blue-400">{attendanceRate}%</span>
          </div>
        </div>
      </div>

      {/* Quick Batch Actions Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-100 dark:bg-slate-800/60 p-3 rounded-2xl">
        <span className="text-xs font-bold text-slate-600 dark:text-slate-300">
          إجراءات سريعة لجميع التلاميذ:
        </span>
        <div className="flex items-center gap-2">
          <button
            onClick={() => handleMarkAll('present')}
            className="px-3 py-1.5 rounded-xl bg-emerald-100 hover:bg-emerald-200 text-emerald-800 dark:bg-emerald-950/80 dark:text-emerald-300 text-xs font-bold transition-colors cursor-pointer"
          >
            ✓ تحديد الكل حاضر
          </button>
          <button
            onClick={() => handleMarkAll('absent')}
            className="px-3 py-1.5 rounded-xl bg-rose-100 hover:bg-rose-200 text-rose-800 dark:bg-rose-950/80 dark:text-rose-300 text-xs font-bold transition-colors cursor-pointer"
          >
            ✕ تحديد الكل غائب
          </button>
        </div>
      </div>

      {/* Attendance Sheet Table */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-right text-xs sm:text-sm">
            <thead className="bg-slate-50 dark:bg-slate-800/60 text-slate-500 font-bold border-b border-slate-200 dark:border-slate-800">
              <tr>
                <th className="py-3.5 px-4">الرقم</th>
                <th className="py-3.5 px-4">اسم ولقب التلميذ</th>
                <th className="py-3.5 px-4 text-center">حالة الحضور</th>
                <th className="py-3.5 px-4">ملاحظة / سبب الغياب</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {classStudents.map((student, idx) => {
                const currentStatus = recordsMap[student.id] || 'present';
                return (
                  <tr key={student.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                    <td className="py-3 px-4 font-mono text-slate-400">
                      {idx + 1}
                    </td>
                    <td className="py-3 px-4 font-bold text-slate-900 dark:text-white">
                      {student.lastName} {student.firstName}
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center justify-center gap-1.5">
                        {/* Present Button */}
                        <button
                          onClick={() => setStudentStatus(student.id, 'present')}
                          className={`px-3 py-1.5 rounded-xl font-bold text-xs flex items-center gap-1 transition-all cursor-pointer ${
                            currentStatus === 'present'
                              ? 'bg-emerald-600 text-white shadow-xs'
                              : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200'
                          }`}
                        >
                          <Check className="w-3.5 h-3.5" />
                          <span>حاضر</span>
                        </button>

                        {/* Absent Button */}
                        <button
                          onClick={() => setStudentStatus(student.id, 'absent')}
                          className={`px-3 py-1.5 rounded-xl font-bold text-xs flex items-center gap-1 transition-all cursor-pointer ${
                            currentStatus === 'absent'
                              ? 'bg-rose-600 text-white shadow-xs'
                              : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200'
                          }`}
                        >
                          <X className="w-3.5 h-3.5" />
                          <span>غائب</span>
                        </button>

                        {/* Late Button */}
                        <button
                          onClick={() => setStudentStatus(student.id, 'late')}
                          className={`px-3 py-1.5 rounded-xl font-bold text-xs flex items-center gap-1 transition-all cursor-pointer ${
                            currentStatus === 'late'
                              ? 'bg-amber-500 text-white shadow-xs'
                              : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200'
                          }`}
                        >
                          <Clock className="w-3.5 h-3.5" />
                          <span>متأخر</span>
                        </button>

                        {/* Excused Button */}
                        <button
                          onClick={() => setStudentStatus(student.id, 'excused')}
                          className={`px-3 py-1.5 rounded-xl font-bold text-xs flex items-center gap-1 transition-all cursor-pointer ${
                            currentStatus === 'excused'
                              ? 'bg-blue-600 text-white shadow-xs'
                              : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200'
                          }`}
                        >
                          <FileQuestion className="w-3.5 h-3.5" />
                          <span>مبرر</span>
                        </button>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <input
                        type="text"
                        value={notesMap[student.id] || ''}
                        onChange={(e) => {
                          setNotesMap({ ...notesMap, [student.id]: e.target.value });
                          setIsSaved(false);
                        }}
                        placeholder="سبب الغياب أو ملاحظة..."
                        className="w-full px-2.5 py-1 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs focus:outline-none focus:ring-1 focus:ring-indigo-500"
                      />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Previous Attendance Records Log */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl p-5 sm:p-6 border border-slate-200 dark:border-slate-800 shadow-xs">
        <h3 className="font-extrabold text-base text-slate-900 dark:text-white mb-4 flex items-center gap-2">
          <History className="w-5 h-5 text-indigo-500" />
          <span>سجل الحصص السابقة لهذا القسم ({classHistory.length})</span>
        </h3>

        <div className="space-y-2 max-h-60 overflow-y-auto">
          {classHistory.map((rec) => {
            const pres = Object.values(rec.records).filter((v) => v === 'present').length;
            const abs = Object.values(rec.records).filter((v) => v === 'absent').length;
            const lat = Object.values(rec.records).filter((v) => v === 'late').length;

            return (
              <div
                key={rec.id}
                onClick={() => {
                  setSelectedDate(rec.date);
                  setSessionName(rec.sessionName || 'الحصة الصباحية');
                }}
                className="flex items-center justify-between p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/40 hover:bg-indigo-50/50 dark:hover:bg-indigo-950/20 border border-slate-200 dark:border-slate-800 transition-colors cursor-pointer text-xs sm:text-sm"
              >
                <div className="flex items-center gap-3">
                  <Calendar className="w-4 h-4 text-slate-400" />
                  <div>
                    <span className="font-bold text-slate-900 dark:text-white font-mono">{rec.date}</span>
                    <span className="text-slate-500 text-xs mr-2">({rec.sessionName || 'حصة عادية'})</span>
                  </div>
                </div>

                <div className="flex items-center gap-4 text-xs">
                  <span className="text-emerald-600 font-bold">حاضر: {pres}</span>
                  <span className="text-rose-600 font-bold">غائب: {abs}</span>
                  <span className="text-amber-600 font-bold">متأخر: {lat}</span>
                  <span className="text-indigo-600 font-bold">تعديل ورقة الحضور ←</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
