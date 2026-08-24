export type AttendanceStatus = 'present' | 'absent' | 'late' | 'excused';

export type AssessmentType = 
  | 'quiz'          // فرض
  | 'test'          // اختبار
  | 'exam'          // امتحان
  | 'homework'      // واجب
  | 'participation' // مشاركة
  | 'activity'      // نشاط
  | 'project'       // مشروع
  | 'continuous';   // تقييم مستمر

export type AcademicTerm = 'term1' | 'term2' | 'term3' | 'annual';

export interface TeacherProfile {
  uid: string;
  name: string;
  email: string;
  school: string;
  subject: string;
  phone?: string;
  createdAt: string;
}

export interface AcademicYear {
  id: string;
  teacherId: string;
  name: string; // e.g. "2025-2026"
  isCurrent: boolean;
  isArchived: boolean;
  createdAt: string;
}

export interface SchoolClass {
  id: string;
  teacherId: string;
  academicYearId: string;
  name: string;      // e.g. "الثالثة متوسط - 1"
  level: string;     // e.g. "متوسط", "ثانوي", "ابتدائي"
  subject: string;   // e.g. "الرياضيات"
  room?: string;
  notes?: string;
  color?: string;
  createdAt: string;
}

export interface Student {
  id: string;
  teacherId: string;
  classId: string;
  academicYearId: string;
  studentNumber: string; // رقم التسجيل / رقم التلميذ
  firstName: string;
  lastName: string;
  gender: 'male' | 'female';
  dateOfBirth?: string;
  parentPhone?: string;
  parentName?: string;
  email?: string;
  notes?: string;
  avatarUrl?: string;
  createdAt: string;
}

export interface AttendanceRecord {
  id: string;
  teacherId: string;
  classId: string;
  academicYearId: string;
  date: string; // YYYY-MM-DD
  sessionName: string; // e.g. "الحصة 1 - الصباح"
  records: Record<string, AttendanceStatus>; // studentId -> status
  notes?: string;
  createdAt: string;
}

export interface Assessment {
  id: string;
  teacherId: string;
  classId: string;
  academicYearId: string;
  term: AcademicTerm;
  name: string; // e.g. "الفرض الأول"
  type: AssessmentType;
  coefficient: number; // المعامل (default 1, 2, 3...)
  maxScore: number; // default 20
  date: string;
  createdAt: string;
}

export interface Grade {
  id?: string;
  assessmentId: string;
  studentId: string;
  classId: string;
  teacherId: string;
  academicYearId: string;
  score: number; // 0 to 20
  remarks?: string;
  updatedAt: string;
}

export interface StudentEvaluation {
  id: string;
  studentId: string;
  classId: string;
  teacherId: string;
  academicYearId: string;
  term: AcademicTerm;
  participation: number; // 1 to 5
  behavior: number;      // 1 to 5
  discipline: number;    // 1 to 5
  homework: number;      // 1 to 5
  activity: number;      // 1 to 5
  teamwork: number;      // 1 to 5
  comprehension: number; // 1 to 5
  strengths: string;     // نقاط القوة
  weaknesses: string;    // نقاط الضعف
  teacherNotes: string;  // ملاحظات الأستاذ
  recommendations: string; // توصيات
  updatedAt: string;
}

export interface GradeThresholds {
  honors: number;      // 16 - 20 (متفوق)
  veryGood: number;    // 14 - <16 (جيد جدا)
  good: number;        // 12 - <14 (جيد)
  acceptable: number;  // 10 - <12 (مقبول)
  passingThreshold: number; // 10 (حد النجاح)
}

export interface StudentComputedStats {
  student: Student;
  gpa: number; // المعدل من 20
  rank: number; // الترتيب في القسم
  totalStudentsInClass: number;
  isPassing: boolean;
  statusLabel: string;
  statusBadgeColor: string;
  assessmentGrades: {
    assessment: Assessment;
    grade?: Grade;
    scoreNormalized: number;
  }[];
  totalPresent: number;
  totalAbsent: number;
  totalLate: number;
  totalExcused: number;
  totalSessions: number;
  attendanceRate: number; // 0 to 100 %
  supportReasons: string[]; // reasons if needing support
  needsSupport: boolean;
  isHonors: boolean;
  latestEvaluation?: StudentEvaluation;
}

export interface ClassComputedStats {
  classInfo: SchoolClass;
  totalStudents: number;
  classAverage: number;
  passRate: number; // %
  failRate: number; // %
  averageAttendanceRate: number; // %
  topStudent?: StudentComputedStats;
  lowestStudent?: StudentComputedStats;
  honorsCount: number;
  needsSupportCount: number;
  studentsStats: StudentComputedStats[];
  gradeDistribution: {
    range: string;
    count: number;
    label: string;
  }[];
}

export interface NotificationItem {
  id: string;
  type: 'warning' | 'info' | 'success' | 'alert';
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  actionScreen?: string;
  actionId?: string;
}

export interface AdSenseConfig {
  clientId: string; // e.g. "ca-pub-0000000000000000"
  bannerSlotId: string; // e.g. "1234567890"
  inFeedSlotId: string; // e.g. "0987654321"
  autoAdsEnabled: boolean;
  bannerAdsEnabled: boolean;
  inFeedAdsEnabled: boolean;
  testMode: boolean;
}

export interface CookiePreferences {
  essential: boolean;
  analytics: boolean;
  advertising: boolean;
  consentedAt?: string;
}
