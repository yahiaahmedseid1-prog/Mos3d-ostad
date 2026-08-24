import React, { createContext, useContext, useState, useEffect, useMemo, ReactNode } from 'react';
import { 
  TeacherProfile, 
  AcademicYear, 
  SchoolClass, 
  Student, 
  Assessment, 
  Grade, 
  AttendanceRecord, 
  StudentEvaluation, 
  GradeThresholds, 
  NotificationItem,
  StudentComputedStats,
  ClassComputedStats,
  AdSenseConfig
} from '../types';
import { 
  INITIAL_TEACHER, 
  INITIAL_ACADEMIC_YEARS, 
  INITIAL_CLASSES, 
  INITIAL_STUDENTS, 
  INITIAL_ASSESSMENTS, 
  INITIAL_GRADES, 
  INITIAL_ATTENDANCE, 
  INITIAL_EVALUATIONS 
} from '../data/initialData';
import { CalculationService, DEFAULT_THRESHOLDS } from '../services/calculationService';
import { AdSenseService } from '../services/adService';
import { 
  auth, 
  database, 
  onAuthStateChanged, 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signOut, 
  sendPasswordResetEmail,
  ref, 
  set, 
  get, 
  onValue, 
  update, 
  remove, 
  logAppEvent,
  FirebaseUser 
} from '../services/firebase';

interface AppContextType {
  // Auth & Profile
  user: TeacherProfile | null;
  firebaseUser: FirebaseUser | null;
  isLoading: boolean;
  isOffline: boolean;
  isSyncing: boolean;
  login: (email: string, pass: string) => Promise<void>;
  register: (name: string, email: string, pass: string, school: string, subject: string) => Promise<void>;
  logout: () => Promise<void>;
  resetPassword: (email: string) => Promise<void>;
  updateProfile: (profile: Partial<TeacherProfile>) => Promise<void>;
  useDemoAccount: () => void;

  // Active Context
  activeYearId: string;
  setActiveYearId: (yearId: string) => void;
  selectedClassId: string | null;
  setSelectedClassId: (classId: string | null) => void;
  selectedStudentId: string | null;
  setSelectedStudentId: (studentId: string | null) => void;
  activeScreen: string;
  setActiveScreen: (screen: string) => void;

  // Data Collections
  academicYears: AcademicYear[];
  classes: SchoolClass[];
  students: Student[];
  assessments: Assessment[];
  grades: Grade[];
  attendanceRecords: AttendanceRecord[];
  evaluations: StudentEvaluation[];
  thresholds: GradeThresholds;
  notifications: NotificationItem[];
  adSenseConfig: AdSenseConfig;
  updateAdSenseConfig: (cfg: Partial<AdSenseConfig>) => void;

  // Actions
  addAcademicYear: (name: string) => Promise<void>;
  setCurrentAcademicYear: (yearId: string) => Promise<void>;
  archiveAcademicYear: (yearId: string) => Promise<void>;

  addClass: (classData: Omit<SchoolClass, 'id' | 'teacherId' | 'createdAt'>) => Promise<string>;
  updateClass: (id: string, classData: Partial<SchoolClass>) => Promise<void>;
  deleteClass: (id: string) => Promise<void>;

  addStudent: (studentData: Omit<Student, 'id' | 'teacherId' | 'createdAt'>) => Promise<string>;
  updateStudent: (id: string, studentData: Partial<Student>) => Promise<void>;
  deleteStudent: (id: string) => Promise<void>;
  bulkAddStudents: (studentsData: Partial<Student>[], classId: string) => Promise<number>;

  addAssessment: (assessmentData: Omit<Assessment, 'id' | 'teacherId' | 'createdAt'>) => Promise<string>;
  updateAssessment: (id: string, assessmentData: Partial<Assessment>) => Promise<void>;
  deleteAssessment: (id: string) => Promise<void>;

  saveGrade: (assessmentId: string, studentId: string, classId: string, score: number, remarks?: string) => Promise<void>;
  bulkSaveGrades: (assessmentId: string, classId: string, studentScores: { studentId: string; score: number }[]) => Promise<void>;

  saveAttendance: (classId: string, date: string, sessionName: string, records: Record<string, any>, notes?: string) => Promise<void>;
  deleteAttendance: (attendanceId: string) => Promise<void>;

  saveEvaluation: (evaluationData: Omit<StudentEvaluation, 'id' | 'teacherId' | 'updatedAt'>) => Promise<void>;

  updateThresholds: (thresholds: GradeThresholds) => Promise<void>;
  markNotificationRead: (id: string) => void;
  clearAllNotifications: () => void;

  // Calculations & Analytics
  getClassStats: (classId: string) => ClassComputedStats | null;
  getStudentStats: (studentId: string) => StudentComputedStats | null;
  getAllStudentsStats: () => StudentComputedStats[];
  getHonorStudents: (topCount?: number, classId?: string) => StudentComputedStats[];
  getStudentsNeedingSupport: (classId?: string) => StudentComputedStats[];

  // Settings & Theme
  darkMode: boolean;
  setDarkMode: (dark: boolean) => void;
  resetToSampleData: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const LOCAL_STORAGE_KEY = 'teacher_assistant_data_v1';

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<TeacherProfile | null>(null);
  const [firebaseUser, setFirebaseUser] = useState<FirebaseUser | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isOffline, setIsOffline] = useState<boolean>(!navigator.onLine);
  const [isSyncing, setIsSyncing] = useState<boolean>(false);

  // Theme
  const [darkMode, setDarkModeState] = useState<boolean>(() => {
    const saved = localStorage.getItem('teacher_app_dark_mode');
    return saved ? JSON.parse(saved) : false;
  });

  const setDarkMode = (val: boolean) => {
    setDarkModeState(val);
    localStorage.setItem('teacher_app_dark_mode', JSON.stringify(val));
    if (val) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  // Online / Offline tracking
  useEffect(() => {
    const handleOnline = () => setIsOffline(false);
    const handleOffline = () => setIsOffline(true);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  // Application Data States
  const [academicYears, setAcademicYears] = useState<AcademicYear[]>(INITIAL_ACADEMIC_YEARS);
  const [classes, setClasses] = useState<SchoolClass[]>(INITIAL_CLASSES);
  const [students, setStudents] = useState<Student[]>(INITIAL_STUDENTS);
  const [assessments, setAssessments] = useState<Assessment[]>(INITIAL_ASSESSMENTS);
  const [grades, setGrades] = useState<Grade[]>(INITIAL_GRADES);
  const [attendanceRecords, setAttendanceRecords] = useState<AttendanceRecord[]>(INITIAL_ATTENDANCE);
  const [evaluations, setEvaluations] = useState<StudentEvaluation[]>(INITIAL_EVALUATIONS);
  const [thresholds, setThresholds] = useState<GradeThresholds>(DEFAULT_THRESHOLDS);

  // Active View State
  const [activeScreen, setActiveScreenState] = useState<string>('dashboard');
  const [activeYearId, setActiveYearId] = useState<string>('year_2025_2026');
  const [selectedClassId, setSelectedClassId] = useState<string | null>(null);
  const [selectedStudentId, setSelectedStudentId] = useState<string | null>(null);

  // Google AdSense state
  const [adSenseConfig, setAdSenseConfig] = useState<AdSenseConfig>(AdSenseService.getConfig());

  const updateAdSenseConfig = (cfg: Partial<AdSenseConfig>) => {
    const updated = AdSenseService.updateConfig(cfg);
    setAdSenseConfig(updated);
  };

  // Screen navigation
  const setActiveScreen = (screen: string) => {
    setActiveScreenState(screen);
    // Smooth scroll to top on screen transition
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // Notifications State
  const [notifications, setNotifications] = useState<NotificationItem[]>([
    {
      id: 'notif_1',
      type: 'warning',
      title: 'تنبيه متابعة التلاميذ',
      message: 'يوجد تلميذان (وليد منصوري، أنس حاجي) بحاجة إلى خطة دعم ومتابعة فورية.',
      timestamp: new Date().toISOString(),
      read: false,
      actionScreen: 'needsSupport',
    },
    {
      id: 'notif_2',
      type: 'info',
      title: 'تسجيل الحضور اليومي',
      message: 'تذكير: تأكد من تسجيل حصص اليوم لقسم 3 متوسط (أ).',
      timestamp: new Date().toISOString(),
      read: false,
      actionScreen: 'attendance',
    },
    {
      id: 'notif_3',
      type: 'success',
      title: 'نتائج مشرفة',
      message: 'حصل 3 تلاميذ على معدلات تفوق (16/20 فأعلى) في امتحان الرياضيات.',
      timestamp: new Date().toISOString(),
      read: false,
      actionScreen: 'honors',
    },
  ]);

  // Load from local storage cache initially
  useEffect(() => {
    try {
      const cached = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (cached) {
        const parsed = JSON.parse(cached);
        if (parsed.academicYears) setAcademicYears(parsed.academicYears);
        if (parsed.classes) setClasses(parsed.classes);
        if (parsed.students) setStudents(parsed.students);
        if (parsed.assessments) setAssessments(parsed.assessments);
        if (parsed.grades) setGrades(parsed.grades);
        if (parsed.attendanceRecords) setAttendanceRecords(parsed.attendanceRecords);
        if (parsed.evaluations) setEvaluations(parsed.evaluations);
        if (parsed.thresholds) setThresholds(parsed.thresholds);
        if (parsed.user) setUser(parsed.user);
      } else {
        // Default to demo user for instant live preview
        setUser(INITIAL_TEACHER);
      }
    } catch (e) {
      console.warn('Error reading from local cache:', e);
      setUser(INITIAL_TEACHER);
    }
    setIsLoading(false);
  }, []);

  // Save changes to local cache
  const saveToLocalCache = (overrides: Partial<any> = {}) => {
    try {
      const payload = {
        user: overrides.user !== undefined ? overrides.user : user,
        academicYears: overrides.academicYears || academicYears,
        classes: overrides.classes || classes,
        students: overrides.students || students,
        assessments: overrides.assessments || assessments,
        grades: overrides.grades || grades,
        attendanceRecords: overrides.attendanceRecords || attendanceRecords,
        evaluations: overrides.evaluations || evaluations,
        thresholds: overrides.thresholds || thresholds,
      };
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(payload));
    } catch (e) {
      console.warn('Failed saving cache:', e);
    }
  };

  // Sync to Firebase if authenticated and online
  const syncToFirebaseNode = async (nodePath: string, data: any) => {
    if (!user || user.uid === 'demo_teacher_01' || isOffline) return;
    try {
      setIsSyncing(true);
      const nodeRef = ref(database, `teachers/${user.uid}/${nodePath}`);
      await set(nodeRef, data);
    } catch (err) {
      console.warn(`Firebase sync failed for ${nodePath}:`, err);
    } finally {
      setIsSyncing(false);
    }
  };

  // Firebase Auth State Listener
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (fbUser) => {
      setFirebaseUser(fbUser);
      if (fbUser) {
        try {
          // Fetch teacher profile from RTDB
          const teacherRef = ref(database, `users/${fbUser.uid}`);
          const snapshot = await get(teacherRef);
          if (snapshot.exists()) {
            const data = snapshot.val();
            setUser(data);
            saveToLocalCache({ user: data });
          } else {
            const newProfile: TeacherProfile = {
              uid: fbUser.uid,
              name: fbUser.displayName || fbUser.email?.split('@')[0] || 'الأستاذ',
              email: fbUser.email || '',
              school: 'المؤسسة التعليمية',
              subject: 'المادة التعليمية',
              createdAt: new Date().toISOString(),
            };
            await set(teacherRef, newProfile);
            setUser(newProfile);
            saveToLocalCache({ user: newProfile });
          }

          // Listen to user data from RTDB
          const dataRef = ref(database, `teachers/${fbUser.uid}`);
          onValue(dataRef, (snapshot) => {
            if (snapshot.exists()) {
              const val = snapshot.val();
              if (val.classes) setClasses(Object.values(val.classes));
              if (val.students) setStudents(Object.values(val.students));
              if (val.assessments) setAssessments(Object.values(val.assessments));
              if (val.grades) setGrades(Object.values(val.grades));
              if (val.attendance) setAttendanceRecords(Object.values(val.attendance));
              if (val.evaluations) setEvaluations(Object.values(val.evaluations));
              if (val.academicYears) setAcademicYears(Object.values(val.academicYears));
              if (val.thresholds) setThresholds(val.thresholds);
            }
          });
        } catch (err) {
          console.warn('Firebase RTDB read error:', err);
        }
      }
    });

    return () => unsubscribe();
  }, []);

  // Auth Functions
  const login = async (email: string, pass: string) => {
    try {
      setIsLoading(true);
      const res = await signInWithEmailAndPassword(auth, email, pass);
      logAppEvent('login', { method: 'email' });
    } catch (err: any) {
      throw new Error(err.message || 'فشل تسجيل الدخول. يرجى التحقق من البريد وكلمة المرور.');
    } finally {
      setIsLoading(false);
    }
  };

  const register = async (name: string, email: string, pass: string, school: string, subject: string) => {
    try {
      setIsLoading(true);
      const res = await createUserWithEmailAndPassword(auth, email, pass);
      const newProfile: TeacherProfile = {
        uid: res.user.uid,
        name,
        email,
        school,
        subject,
        createdAt: new Date().toISOString(),
      };
      await set(ref(database, `users/${res.user.uid}`), newProfile);
      setUser(newProfile);
      saveToLocalCache({ user: newProfile });
      logAppEvent('sign_up', { method: 'email' });
    } catch (err: any) {
      throw new Error(err.message || 'فشل إنشاء الحساب.');
    } finally {
      setIsLoading(false);
    }
  };

  const logout = async () => {
    await signOut(auth);
    setUser(null);
    setFirebaseUser(null);
    localStorage.removeItem(LOCAL_STORAGE_KEY);
  };

  const resetPassword = async (email: string) => {
    await sendPasswordResetEmail(auth, email);
  };

  const updateProfile = async (profileUpdate: Partial<TeacherProfile>) => {
    if (!user) return;
    const updated = { ...user, ...profileUpdate };
    setUser(updated);
    saveToLocalCache({ user: updated });
    if (user.uid !== 'demo_teacher_01') {
      await update(ref(database, `users/${user.uid}`), profileUpdate);
    }
  };

  const useDemoAccount = () => {
    setUser(INITIAL_TEACHER);
    setAcademicYears(INITIAL_ACADEMIC_YEARS);
    setClasses(INITIAL_CLASSES);
    setStudents(INITIAL_STUDENTS);
    setAssessments(INITIAL_ASSESSMENTS);
    setGrades(INITIAL_GRADES);
    setAttendanceRecords(INITIAL_ATTENDANCE);
    setEvaluations(INITIAL_EVALUATIONS);
    setThresholds(DEFAULT_THRESHOLDS);
    saveToLocalCache({
      user: INITIAL_TEACHER,
      academicYears: INITIAL_ACADEMIC_YEARS,
      classes: INITIAL_CLASSES,
      students: INITIAL_STUDENTS,
      assessments: INITIAL_ASSESSMENTS,
      grades: INITIAL_GRADES,
      attendanceRecords: INITIAL_ATTENDANCE,
      evaluations: INITIAL_EVALUATIONS,
      thresholds: DEFAULT_THRESHOLDS,
    });
  };

  const resetToSampleData = () => {
    useDemoAccount();
  };

  // Academic Years
  const addAcademicYear = async (name: string) => {
    const newYear: AcademicYear = {
      id: `year_${Date.now()}`,
      teacherId: user?.uid || 'demo_teacher_01',
      name,
      isCurrent: false,
      isArchived: false,
      createdAt: new Date().toISOString(),
    };
    const updated = [...academicYears, newYear];
    setAcademicYears(updated);
    saveToLocalCache({ academicYears: updated });
    await syncToFirebaseNode(`academicYears/${newYear.id}`, newYear);
    logAppEvent('add_academic_year');
  };

  const setCurrentAcademicYear = async (yearId: string) => {
    const updated = academicYears.map((y) => ({
      ...y,
      isCurrent: y.id === yearId,
    }));
    setAcademicYears(updated);
    setActiveYearId(yearId);
    saveToLocalCache({ academicYears: updated });
    await syncToFirebaseNode('academicYears', updated);
  };

  const archiveAcademicYear = async (yearId: string) => {
    const updated = academicYears.map((y) => (y.id === yearId ? { ...y, isArchived: !y.isArchived } : y));
    setAcademicYears(updated);
    saveToLocalCache({ academicYears: updated });
    await syncToFirebaseNode('academicYears', updated);
  };

  // Class Management
  const addClass = async (classData: Omit<SchoolClass, 'id' | 'teacherId' | 'createdAt'>): Promise<string> => {
    const newId = `class_${Date.now()}`;
    const newClass: SchoolClass = {
      ...classData,
      id: newId,
      teacherId: user?.uid || 'demo_teacher_01',
      createdAt: new Date().toISOString(),
    };
    const updated = [...classes, newClass];
    setClasses(updated);
    saveToLocalCache({ classes: updated });
    await syncToFirebaseNode(`classes/${newId}`, newClass);
    logAppEvent('add_class');
    return newId;
  };

  const updateClass = async (id: string, classData: Partial<SchoolClass>) => {
    const updated = classes.map((c) => (c.id === id ? { ...c, ...classData } : c));
    setClasses(updated);
    saveToLocalCache({ classes: updated });
    await syncToFirebaseNode(`classes/${id}`, updated.find((c) => c.id === id));
  };

  const deleteClass = async (id: string) => {
    const updatedClasses = classes.filter((c) => c.id !== id);
    const updatedStudents = students.filter((s) => s.classId !== id);
    const updatedAssessments = assessments.filter((a) => a.classId !== id);
    const updatedGrades = grades.filter((g) => g.classId !== id);
    const updatedAttendance = attendanceRecords.filter((att) => att.classId !== id);

    setClasses(updatedClasses);
    setStudents(updatedStudents);
    setAssessments(updatedAssessments);
    setGrades(updatedGrades);
    setAttendanceRecords(updatedAttendance);

    saveToLocalCache({
      classes: updatedClasses,
      students: updatedStudents,
      assessments: updatedAssessments,
      grades: updatedGrades,
      attendanceRecords: updatedAttendance,
    });

    if (user && user.uid !== 'demo_teacher_01') {
      await remove(ref(database, `teachers/${user.uid}/classes/${id}`));
    }
  };

  // Student Management
  const addStudent = async (studentData: Omit<Student, 'id' | 'teacherId' | 'createdAt'>): Promise<string> => {
    const newId = `st_${Date.now()}`;
    const newStudent: Student = {
      ...studentData,
      id: newId,
      teacherId: user?.uid || 'demo_teacher_01',
      createdAt: new Date().toISOString(),
    };
    const updated = [...students, newStudent];
    setStudents(updated);
    saveToLocalCache({ students: updated });
    await syncToFirebaseNode(`students/${newId}`, newStudent);
    logAppEvent('add_student');
    return newId;
  };

  const updateStudent = async (id: string, studentData: Partial<Student>) => {
    const updated = students.map((s) => (s.id === id ? { ...s, ...studentData } : s));
    setStudents(updated);
    saveToLocalCache({ students: updated });
    await syncToFirebaseNode(`students/${id}`, updated.find((s) => s.id === id));
  };

  const deleteStudent = async (id: string) => {
    const updatedStudents = students.filter((s) => s.id !== id);
    const updatedGrades = grades.filter((g) => g.studentId !== id);
    const updatedEvaluations = evaluations.filter((e) => e.studentId !== id);

    setStudents(updatedStudents);
    setGrades(updatedGrades);
    setEvaluations(updatedEvaluations);

    saveToLocalCache({
      students: updatedStudents,
      grades: updatedGrades,
      evaluations: updatedEvaluations,
    });

    if (user && user.uid !== 'demo_teacher_01') {
      await remove(ref(database, `teachers/${user.uid}/students/${id}`));
    }
  };

  const bulkAddStudents = async (studentsData: Partial<Student>[], classId: string): Promise<number> => {
    const newStudents: Student[] = studentsData.map((s, idx) => ({
      id: `st_${Date.now()}_${idx}`,
      teacherId: user?.uid || 'demo_teacher_01',
      classId,
      academicYearId: activeYearId,
      studentNumber: s.studentNumber || `ST-${Date.now() % 10000 + idx}`,
      firstName: s.firstName || 'تلميذ',
      lastName: s.lastName || '',
      gender: s.gender || 'male',
      dateOfBirth: s.dateOfBirth || '',
      parentPhone: s.parentPhone || '',
      notes: s.notes || '',
      createdAt: new Date().toISOString(),
    }));

    const updated = [...students, ...newStudents];
    setStudents(updated);
    saveToLocalCache({ students: updated });

    if (user && user.uid !== 'demo_teacher_01') {
      const updates: Record<string, any> = {};
      newStudents.forEach((st) => {
        updates[`teachers/${user.uid}/students/${st.id}`] = st;
      });
      await update(ref(database), updates);
    }
    logAppEvent('bulk_import_students', { count: newStudents.length });
    return newStudents.length;
  };

  // Assessments
  const addAssessment = async (assessmentData: Omit<Assessment, 'id' | 'teacherId' | 'createdAt'>): Promise<string> => {
    const newId = `ass_${Date.now()}`;
    const newAssessment: Assessment = {
      ...assessmentData,
      id: newId,
      teacherId: user?.uid || 'demo_teacher_01',
      createdAt: new Date().toISOString(),
    };
    const updated = [...assessments, newAssessment];
    setAssessments(updated);
    saveToLocalCache({ assessments: updated });
    await syncToFirebaseNode(`assessments/${newId}`, newAssessment);
    logAppEvent('add_assessment');
    return newId;
  };

  const updateAssessment = async (id: string, assessmentData: Partial<Assessment>) => {
    const updated = assessments.map((a) => (a.id === id ? { ...a, ...assessmentData } : a));
    setAssessments(updated);
    saveToLocalCache({ assessments: updated });
    await syncToFirebaseNode(`assessments/${id}`, updated.find((a) => a.id === id));
  };

  const deleteAssessment = async (id: string) => {
    const updatedAssessments = assessments.filter((a) => a.id !== id);
    const updatedGrades = grades.filter((g) => g.assessmentId !== id);

    setAssessments(updatedAssessments);
    setGrades(updatedGrades);
    saveToLocalCache({
      assessments: updatedAssessments,
      grades: updatedGrades,
    });

    if (user && user.uid !== 'demo_teacher_01') {
      await remove(ref(database, `teachers/${user.uid}/assessments/${id}`));
    }
  };

  // Grades
  const saveGrade = async (assessmentId: string, studentId: string, classId: string, score: number, remarks?: string) => {
    const existingIndex = grades.findIndex((g) => g.assessmentId === assessmentId && g.studentId === studentId);
    let updated: Grade[];
    const gradeObj: Grade = {
      assessmentId,
      studentId,
      classId,
      teacherId: user?.uid || 'demo_teacher_01',
      academicYearId: activeYearId,
      score: Math.min(20, Math.max(0, score)),
      remarks,
      updatedAt: new Date().toISOString(),
    };

    if (existingIndex >= 0) {
      updated = [...grades];
      updated[existingIndex] = gradeObj;
    } else {
      updated = [...grades, gradeObj];
    }

    setGrades(updated);
    saveToLocalCache({ grades: updated });
    await syncToFirebaseNode(`grades/${classId}_${studentId}_${assessmentId}`, gradeObj);
    logAppEvent('save_grade');
  };

  const bulkSaveGrades = async (assessmentId: string, classId: string, studentScores: { studentId: string; score: number }[]) => {
    let updated = [...grades];
    const timestamp = new Date().toISOString();
    const fbUpdates: Record<string, any> = {};

    studentScores.forEach(({ studentId, score }) => {
      const cleanScore = Math.min(20, Math.max(0, score));
      const gradeObj: Grade = {
        assessmentId,
        studentId,
        classId,
        teacherId: user?.uid || 'demo_teacher_01',
        academicYearId: activeYearId,
        score: cleanScore,
        updatedAt: timestamp,
      };

      const idx = updated.findIndex((g) => g.assessmentId === assessmentId && g.studentId === studentId);
      if (idx >= 0) {
        updated[idx] = gradeObj;
      } else {
        updated.push(gradeObj);
      }

      if (user && user.uid !== 'demo_teacher_01') {
        fbUpdates[`teachers/${user.uid}/grades/${classId}_${studentId}_${assessmentId}`] = gradeObj;
      }
    });

    setGrades(updated);
    saveToLocalCache({ grades: updated });

    if (Object.keys(fbUpdates).length > 0) {
      await update(ref(database), fbUpdates);
    }
    logAppEvent('bulk_save_grades', { count: studentScores.length });
  };

  // Attendance
  const saveAttendance = async (classId: string, date: string, sessionName: string, records: Record<string, any>, notes?: string) => {
    const existingIndex = attendanceRecords.findIndex((a) => a.classId === classId && a.date === date && a.sessionName === sessionName);
    let updated: AttendanceRecord[];
    const attId = existingIndex >= 0 ? attendanceRecords[existingIndex].id : `att_${Date.now()}`;
    const newRecord: AttendanceRecord = {
      id: attId,
      teacherId: user?.uid || 'demo_teacher_01',
      classId,
      academicYearId: activeYearId,
      date,
      sessionName,
      records,
      notes,
      createdAt: new Date().toISOString(),
    };

    if (existingIndex >= 0) {
      updated = [...attendanceRecords];
      updated[existingIndex] = newRecord;
    } else {
      updated = [...attendanceRecords, newRecord];
    }

    setAttendanceRecords(updated);
    saveToLocalCache({ attendanceRecords: updated });
    await syncToFirebaseNode(`attendance/${attId}`, newRecord);
    logAppEvent('save_attendance');
  };

  const deleteAttendance = async (attendanceId: string) => {
    const updated = attendanceRecords.filter((a) => a.id !== attendanceId);
    setAttendanceRecords(updated);
    saveToLocalCache({ attendanceRecords: updated });
    if (user && user.uid !== 'demo_teacher_01') {
      await remove(ref(database, `teachers/${user.uid}/attendance/${attendanceId}`));
    }
  };

  // Evaluations
  const saveEvaluation = async (evaluationData: Omit<StudentEvaluation, 'id' | 'teacherId' | 'updatedAt'>) => {
    const existingIndex = evaluations.findIndex((e) => e.studentId === evaluationData.studentId && e.term === evaluationData.term);
    let updated: StudentEvaluation[];
    const evalId = existingIndex >= 0 ? evaluations[existingIndex].id : `eval_${Date.now()}`;
    const evalObj: StudentEvaluation = {
      ...evaluationData,
      id: evalId,
      teacherId: user?.uid || 'demo_teacher_01',
      updatedAt: new Date().toISOString(),
    };

    if (existingIndex >= 0) {
      updated = [...evaluations];
      updated[existingIndex] = evalObj;
    } else {
      updated = [...evaluations, evalObj];
    }

    setEvaluations(updated);
    saveToLocalCache({ evaluations: updated });
    await syncToFirebaseNode(`evaluations/${evalId}`, evalObj);
    logAppEvent('save_evaluation');
  };

  // Thresholds
  const updateThresholds = async (newThresholds: GradeThresholds) => {
    setThresholds(newThresholds);
    saveToLocalCache({ thresholds: newThresholds });
    await syncToFirebaseNode('thresholds', newThresholds);
  };

  // Notifications
  const markNotificationRead = (id: string) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
  };

  const clearAllNotifications = () => {
    setNotifications([]);
  };

  // Calculation Selectors
  const getClassStats = (classId: string): ClassComputedStats | null => {
    const classInfo = classes.find((c) => c.id === classId);
    if (!classInfo) return null;
    return CalculationService.computeClassStats(
      classInfo,
      students,
      assessments,
      grades,
      attendanceRecords,
      evaluations,
      thresholds
    );
  };

  const getStudentStats = (studentId: string): StudentComputedStats | null => {
    const student = students.find((s) => s.id === studentId);
    if (!student) return null;
    const classInfo = classes.find((c) => c.id === student.classId);
    if (!classInfo) return null;

    const classStats = getClassStats(student.classId);
    return classStats?.studentsStats.find((s) => s.student.id === studentId) || null;
  };

  const getAllStudentsStats = (): StudentComputedStats[] => {
    const allStats: StudentComputedStats[] = [];
    classes.forEach((c) => {
      const classStat = getClassStats(c.id);
      if (classStat) {
        allStats.push(...classStat.studentsStats);
      }
    });
    return allStats;
  };

  const getHonorStudents = (topCount?: number, classId?: string): StudentComputedStats[] => {
    let studentPool: StudentComputedStats[] = [];
    if (classId) {
      studentPool = getClassStats(classId)?.studentsStats || [];
    } else {
      studentPool = getAllStudentsStats();
    }
    const honors = studentPool.filter((s) => s.isHonors || s.gpa >= thresholds.honors).sort((a, b) => b.gpa - a.gpa);
    return topCount ? honors.slice(0, topCount) : honors;
  };

  const getStudentsNeedingSupport = (classId?: string): StudentComputedStats[] => {
    let studentPool: StudentComputedStats[] = [];
    if (classId) {
      studentPool = getClassStats(classId)?.studentsStats || [];
    } else {
      studentPool = getAllStudentsStats();
    }
    return studentPool.filter((s) => s.needsSupport);
  };

  return (
    <AppContext.Provider
      value={{
        user,
        firebaseUser,
        isLoading,
        isOffline,
        isSyncing,
        login,
        register,
        logout,
        resetPassword,
        updateProfile,
        useDemoAccount,

        activeYearId,
        setActiveYearId,
        selectedClassId,
        setSelectedClassId,
        selectedStudentId,
        setSelectedStudentId,
        activeScreen,
        setActiveScreen,

        academicYears,
        classes,
        students,
        assessments,
        grades,
        attendanceRecords,
        evaluations,
        thresholds,
        notifications,
        adSenseConfig,
        updateAdSenseConfig,

        addAcademicYear,
        setCurrentAcademicYear,
        archiveAcademicYear,

        addClass,
        updateClass,
        deleteClass,

        addStudent,
        updateStudent,
        deleteStudent,
        bulkAddStudents,

        addAssessment,
        updateAssessment,
        deleteAssessment,

        saveGrade,
        bulkSaveGrades,

        saveAttendance,
        deleteAttendance,

        saveEvaluation,

        updateThresholds,
        markNotificationRead,
        clearAllNotifications,

        getClassStats,
        getStudentStats,
        getAllStudentsStats,
        getHonorStudents,
        getStudentsNeedingSupport,

        darkMode,
        setDarkMode,
        resetToSampleData,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
