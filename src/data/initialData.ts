import { 
  TeacherProfile, 
  AcademicYear, 
  SchoolClass, 
  Student, 
  Assessment, 
  Grade, 
  AttendanceRecord, 
  StudentEvaluation 
} from '../types';

export const INITIAL_TEACHER: TeacherProfile = {
  uid: 'demo_teacher_01',
  name: 'الأستاذ أحمد السعيد',
  email: 'yahiaahmedseid1@gmail.com',
  school: 'ثانوية ومتوسطة النور النموذجية',
  subject: 'الرياضيات والعلوم الدقيقة',
  phone: '0661234567',
  createdAt: '2025-09-01T08:00:00Z',
};

export const INITIAL_ACADEMIC_YEARS: AcademicYear[] = [
  { id: 'year_2025_2026', teacherId: 'demo_teacher_01', name: '2025-2026', isCurrent: true, isArchived: false, createdAt: '2025-09-01' },
  { id: 'year_2024_2025', teacherId: 'demo_teacher_01', name: '2024-2025', isCurrent: false, isArchived: true, createdAt: '2024-09-01' },
  { id: 'year_2026_2027', teacherId: 'demo_teacher_01', name: '2026-2027', isCurrent: false, isArchived: false, createdAt: '2026-06-01' },
];

export const INITIAL_CLASSES: SchoolClass[] = [
  {
    id: 'class_3m1',
    teacherId: 'demo_teacher_01',
    academicYearId: 'year_2025_2026',
    name: '3 متوسط (أ)',
    level: 'التعليم المتوسط',
    subject: 'الرياضيات',
    room: 'القاعة 04',
    color: 'indigo',
    notes: 'فوج نشيط ومتميز في الحساب الذهني والهندسة',
    createdAt: '2025-09-05',
  },
  {
    id: 'class_4m2',
    teacherId: 'demo_teacher_01',
    academicYearId: 'year_2025_2026',
    name: '4 متوسط (ب) - مقبلون على شهادة التعليم',
    level: 'التعليم المتوسط',
    subject: 'الرياضيات',
    room: 'القاعة 12',
    color: 'emerald',
    notes: 'قسم بحاجة إلى تكثيف التمارين والتحضير لشهادة BEM',
    createdAt: '2025-09-05',
  },
  {
    id: 'class_1as_sci',
    teacherId: 'demo_teacher_01',
    academicYearId: 'year_2025_2026',
    name: '1 ثانوي جذع مشترك علوم وتكنولوجيا',
    level: 'التعليم الثانوي',
    subject: 'الرياضيات',
    room: 'مدرج العلوم',
    color: 'amber',
    notes: 'مستوى متقارب مع بعض التلاميذ بحاجة لدعم في الدوال',
    createdAt: '2025-09-06',
  },
];

export const INITIAL_STUDENTS: Student[] = [
  // Class 3M1
  { id: 'st_01', teacherId: 'demo_teacher_01', classId: 'class_3m1', academicYearId: 'year_2025_2026', studentNumber: '202501', firstName: 'ياسين', lastName: 'بلمختار', gender: 'male', dateOfBirth: '2011-04-12', parentPhone: '0550112233', parentName: 'بلمختار محمد', notes: 'تلميذ متفوق جداً وذكي' , createdAt: '2025-09-08' },
  { id: 'st_02', teacherId: 'demo_teacher_01', classId: 'class_3m1', academicYearId: 'year_2025_2026', studentNumber: '202502', firstName: 'مريم', lastName: 'بن شريف', gender: 'female', dateOfBirth: '2011-08-20', parentPhone: '0550223344', parentName: 'بن شريف عبد القادر', notes: 'مواظبة وهادئة' , createdAt: '2025-09-08' },
  { id: 'st_03', teacherId: 'demo_teacher_01', classId: 'class_3m1', academicYearId: 'year_2025_2026', studentNumber: '202503', firstName: 'أمين', lastName: 'قادري', gender: 'male', dateOfBirth: '2011-01-15', parentPhone: '0550334455', parentName: 'قادري العربي', notes: 'مشاركة ممتازة في القسم' , createdAt: '2025-09-08' },
  { id: 'st_04', teacherId: 'demo_teacher_01', classId: 'class_3m1', academicYearId: 'year_2025_2026', studentNumber: '202504', firstName: 'فاطمة الزهراء', lastName: 'رحماني', gender: 'female', dateOfBirth: '2011-11-05', parentPhone: '0550445566', parentName: 'رحماني خالد', notes: 'تلميذة مجتهدة' , createdAt: '2025-09-08' },
  { id: 'st_05', teacherId: 'demo_teacher_01', classId: 'class_3m1', academicYearId: 'year_2025_2026', studentNumber: '202505', firstName: 'إلياس', lastName: 'عمراني', gender: 'male', dateOfBirth: '2011-03-30', parentPhone: '0550556677', parentName: 'عمراني رشيد', notes: 'يحتاج تركيزاً أكبر أثناء الفروض' , createdAt: '2025-09-08' },
  { id: 'st_06', teacherId: 'demo_teacher_01', classId: 'class_3m1', academicYearId: 'year_2025_2026', studentNumber: '202506', firstName: 'سارة', lastName: 'بوزيد', gender: 'female', dateOfBirth: '2011-07-14', parentPhone: '0550667788', parentName: 'بوزيد كمال', notes: 'مستوى حسن' , createdAt: '2025-09-08' },
  { id: 'st_07', teacherId: 'demo_teacher_01', classId: 'class_3m1', academicYearId: 'year_2025_2026', studentNumber: '202507', firstName: 'وليد', lastName: 'منصوري', gender: 'male', dateOfBirth: '2011-09-22', parentPhone: '0550778899', parentName: 'منصوري فريد', notes: 'يعاني من صعوبات في الهندسة الفضائية ويحتاج دعم' , createdAt: '2025-09-08' },
  { id: 'st_08', teacherId: 'demo_teacher_01', classId: 'class_3m1', academicYearId: 'year_2025_2026', studentNumber: '202508', firstName: 'خديجة', lastName: 'زروقي', gender: 'female', dateOfBirth: '2011-06-18', parentPhone: '0550889900', parentName: 'زروقي مراد', notes: 'تتحسن باستمرار' , createdAt: '2025-09-08' },
  { id: 'st_09', teacherId: 'demo_teacher_01', classId: 'class_3m1', academicYearId: 'year_2025_2026', studentNumber: '202509', firstName: 'أنس', lastName: 'حاجي', gender: 'male', dateOfBirth: '2011-12-02', parentPhone: '0550990011', parentName: 'حاجي بلال', notes: 'غيابات متكررة ويحتاج اتصال بالولي' , createdAt: '2025-09-08' },
  { id: 'st_10', teacherId: 'demo_teacher_01', classId: 'class_3m1', academicYearId: 'year_2025_2026', studentNumber: '202510', firstName: 'نهى', lastName: 'سعيدي', gender: 'female', dateOfBirth: '2011-02-28', parentPhone: '0550001122', parentName: 'سعيدي طارق', notes: 'ذكاء حاد ومواظبة تامة' , createdAt: '2025-09-08' },

  // Class 4M2
  { id: 'st_11', teacherId: 'demo_teacher_01', classId: 'class_4m2', academicYearId: 'year_2025_2026', studentNumber: '202401', firstName: 'عبد الرحمن', lastName: 'طاهري', gender: 'male', dateOfBirth: '2010-05-10', parentPhone: '0660112233', parentName: 'طاهري جمال', notes: 'ممتاز في الجبر' , createdAt: '2025-09-08' },
  { id: 'st_12', teacherId: 'demo_teacher_01', classId: 'class_4m2', academicYearId: 'year_2025_2026', studentNumber: '202402', firstName: 'نور الهدى', lastName: 'مبارك', gender: 'female', dateOfBirth: '2010-09-14', parentPhone: '0660223344', parentName: 'مبارك علي', notes: 'من الأوائل على مستوى الدفعة' , createdAt: '2025-09-08' },
  { id: 'st_13', teacherId: 'demo_teacher_01', classId: 'class_4m2', academicYearId: 'year_2025_2026', studentNumber: '202403', firstName: 'صهيب', lastName: 'لعريبي', gender: 'male', dateOfBirth: '2010-03-21', parentPhone: '0660334455', parentName: 'لعريبي مصطفى', notes: 'جيد' , createdAt: '2025-09-08' },
  { id: 'st_14', teacherId: 'demo_teacher_01', classId: 'class_4m2', academicYearId: 'year_2025_2026', studentNumber: '202404', firstName: 'إيمان', lastName: 'حمودي', gender: 'female', dateOfBirth: '2010-10-30', parentPhone: '0660445566', parentName: 'حمودي عمار', notes: 'تحتاج دعم إضافي في الإحصاء' , createdAt: '2025-09-08' },
  { id: 'st_15', teacherId: 'demo_teacher_01', classId: 'class_4m2', academicYearId: 'year_2025_2026', studentNumber: '202405', firstName: 'حمزة', lastName: 'قاسم', gender: 'male', dateOfBirth: '2010-12-19', parentPhone: '0660556677', parentName: 'قاسم عبد الله', notes: 'ضعف في التركيز' , createdAt: '2025-09-08' },

  // Class 1AS
  { id: 'st_16', teacherId: 'demo_teacher_01', classId: 'class_1as_sci', academicYearId: 'year_2025_2026', studentNumber: '202301', firstName: 'رياض', lastName: 'شعباني', gender: 'male', dateOfBirth: '2009-04-05', parentPhone: '0770112233', parentName: 'شعباني سليم', notes: 'عبقري في البرهان الرياضي' , createdAt: '2025-09-08' },
  { id: 'st_17', teacherId: 'demo_teacher_01', classId: 'class_1as_sci', academicYearId: 'year_2025_2026', studentNumber: '202302', firstName: 'آية', lastName: 'مزوار', gender: 'female', dateOfBirth: '2009-08-11', parentPhone: '0770223344', parentName: 'مزوار نور الدين', notes: 'معدل عام مرتفع' , createdAt: '2025-09-08' },
  { id: 'st_18', teacherId: 'demo_teacher_01', classId: 'class_1as_sci', academicYearId: 'year_2025_2026', studentNumber: '202303', firstName: 'زكرياء', lastName: 'داود', gender: 'male', dateOfBirth: '2009-01-29', parentPhone: '0770334455', parentName: 'داود يوسف', notes: 'مواظب ومجتهد' , createdAt: '2025-09-08' },
];

export const INITIAL_ASSESSMENTS: Assessment[] = [
  // Class 3M1 Assessments
  { id: 'ass_3m1_q1', teacherId: 'demo_teacher_01', classId: 'class_3m1', academicYearId: 'year_2025_2026', term: 'term1', name: 'الفرض المحروس الأول', type: 'quiz', coefficient: 1, maxScore: 20, date: '2025-10-15', createdAt: '2025-10-10' },
  { id: 'ass_3m1_q2', teacherId: 'demo_teacher_01', classId: 'class_3m1', academicYearId: 'year_2025_2026', term: 'term1', name: 'الفرض المحروس الثاني', type: 'quiz', coefficient: 1, maxScore: 20, date: '2025-11-12', createdAt: '2025-11-05' },
  { id: 'ass_3m1_hw', teacherId: 'demo_teacher_01', classId: 'class_3m1', academicYearId: 'year_2025_2026', term: 'term1', name: 'الواجب المنزلي والمشاريع', type: 'homework', coefficient: 1, maxScore: 20, date: '2025-11-25', createdAt: '2025-11-20' },
  { id: 'ass_3m1_exam', teacherId: 'demo_teacher_01', classId: 'class_3m1', academicYearId: 'year_2025_2026', term: 'term1', name: 'امتحان الفصل الأول الشامل', type: 'exam', coefficient: 3, maxScore: 20, date: '2025-12-05', createdAt: '2025-12-01' },
  { id: 'ass_3m1_part', teacherId: 'demo_teacher_01', classId: 'class_3m1', academicYearId: 'year_2025_2026', term: 'term1', name: 'التقويم المستمر والمشاركة', type: 'continuous', coefficient: 1, maxScore: 20, date: '2025-12-10', createdAt: '2025-12-01' },

  // Class 4M2 Assessments
  { id: 'ass_4m2_q1', teacherId: 'demo_teacher_01', classId: 'class_4m2', academicYearId: 'year_2025_2026', term: 'term1', name: 'الفرض الأول - الحساب الحرفي', type: 'quiz', coefficient: 1, maxScore: 20, date: '2025-10-18', createdAt: '2025-10-12' },
  { id: 'ass_4m2_exam', teacherId: 'demo_teacher_01', classId: 'class_4m2', academicYearId: 'year_2025_2026', term: 'term1', name: 'امتحان الفصل الأول التجريبي', type: 'exam', coefficient: 3, maxScore: 20, date: '2025-12-08', createdAt: '2025-12-02' },

  // Class 1AS Assessments
  { id: 'ass_1as_q1', teacherId: 'demo_teacher_01', classId: 'class_1as_sci', academicYearId: 'year_2025_2026', term: 'term1', name: 'الفرض الأول - المجموعات والأعداد', type: 'quiz', coefficient: 1, maxScore: 20, date: '2025-10-20', createdAt: '2025-10-15' },
  { id: 'ass_1as_exam', teacherId: 'demo_teacher_01', classId: 'class_1as_sci', academicYearId: 'year_2025_2026', term: 'term1', name: 'امتحان الفصل الأول في الدوال', type: 'exam', coefficient: 3, maxScore: 20, date: '2025-12-09', createdAt: '2025-12-03' },
];

export const INITIAL_GRADES: Grade[] = [
  // Class 3M1 Grades
  // st_01 (بلمختار ياسين - المتفوق الأول)
  { assessmentId: 'ass_3m1_q1', studentId: 'st_01', classId: 'class_3m1', teacherId: 'demo_teacher_01', academicYearId: 'year_2025_2026', score: 19.5, updatedAt: '2025-10-16' },
  { assessmentId: 'ass_3m1_q2', studentId: 'st_01', classId: 'class_3m1', teacherId: 'demo_teacher_01', academicYearId: 'year_2025_2026', score: 19.0, updatedAt: '2025-11-13' },
  { assessmentId: 'ass_3m1_hw', studentId: 'st_01', classId: 'class_3m1', teacherId: 'demo_teacher_01', academicYearId: 'year_2025_2026', score: 20.0, updatedAt: '2025-11-26' },
  { assessmentId: 'ass_3m1_exam', studentId: 'st_01', classId: 'class_3m1', teacherId: 'demo_teacher_01', academicYearId: 'year_2025_2026', score: 19.25, updatedAt: '2025-12-07' },
  { assessmentId: 'ass_3m1_part', studentId: 'st_01', classId: 'class_3m1', teacherId: 'demo_teacher_01', academicYearId: 'year_2025_2026', score: 20.0, updatedAt: '2025-12-11' },

  // st_02 (بن شريف مريم - متفوقة ثانية)
  { assessmentId: 'ass_3m1_q1', studentId: 'st_02', classId: 'class_3m1', teacherId: 'demo_teacher_01', academicYearId: 'year_2025_2026', score: 18.0, updatedAt: '2025-10-16' },
  { assessmentId: 'ass_3m1_q2', studentId: 'st_02', classId: 'class_3m1', teacherId: 'demo_teacher_01', academicYearId: 'year_2025_2026', score: 18.5, updatedAt: '2025-11-13' },
  { assessmentId: 'ass_3m1_hw', studentId: 'st_02', classId: 'class_3m1', teacherId: 'demo_teacher_01', academicYearId: 'year_2025_2026', score: 19.0, updatedAt: '2025-11-26' },
  { assessmentId: 'ass_3m1_exam', studentId: 'st_02', classId: 'class_3m1', teacherId: 'demo_teacher_01', academicYearId: 'year_2025_2026', score: 17.5, updatedAt: '2025-12-07' },
  { assessmentId: 'ass_3m1_part', studentId: 'st_02', classId: 'class_3m1', teacherId: 'demo_teacher_01', academicYearId: 'year_2025_2026', score: 19.0, updatedAt: '2025-12-11' },

  // st_03 (قادري أمين - جيد جدا)
  { assessmentId: 'ass_3m1_q1', studentId: 'st_03', classId: 'class_3m1', teacherId: 'demo_teacher_01', academicYearId: 'year_2025_2026', score: 16.0, updatedAt: '2025-10-16' },
  { assessmentId: 'ass_3m1_q2', studentId: 'st_03', classId: 'class_3m1', teacherId: 'demo_teacher_01', academicYearId: 'year_2025_2026', score: 15.5, updatedAt: '2025-11-13' },
  { assessmentId: 'ass_3m1_hw', studentId: 'st_03', classId: 'class_3m1', teacherId: 'demo_teacher_01', academicYearId: 'year_2025_2026', score: 17.0, updatedAt: '2025-11-26' },
  { assessmentId: 'ass_3m1_exam', studentId: 'st_03', classId: 'class_3m1', teacherId: 'demo_teacher_01', academicYearId: 'year_2025_2026', score: 14.5, updatedAt: '2025-12-07' },
  { assessmentId: 'ass_3m1_part', studentId: 'st_03', classId: 'class_3m1', teacherId: 'demo_teacher_01', academicYearId: 'year_2025_2026', score: 16.0, updatedAt: '2025-12-11' },

  // st_04 (رحماني فاطمة الزهراء - جيد)
  { assessmentId: 'ass_3m1_q1', studentId: 'st_04', classId: 'class_3m1', teacherId: 'demo_teacher_01', academicYearId: 'year_2025_2026', score: 13.5, updatedAt: '2025-10-16' },
  { assessmentId: 'ass_3m1_q2', studentId: 'st_04', classId: 'class_3m1', teacherId: 'demo_teacher_01', academicYearId: 'year_2025_2026', score: 14.0, updatedAt: '2025-11-13' },
  { assessmentId: 'ass_3m1_hw', studentId: 'st_04', classId: 'class_3m1', teacherId: 'demo_teacher_01', academicYearId: 'year_2025_2026', score: 15.0, updatedAt: '2025-11-26' },
  { assessmentId: 'ass_3m1_exam', studentId: 'st_04', classId: 'class_3m1', teacherId: 'demo_teacher_01', academicYearId: 'year_2025_2026', score: 13.0, updatedAt: '2025-12-07' },
  { assessmentId: 'ass_3m1_part', studentId: 'st_04', classId: 'class_3m1', teacherId: 'demo_teacher_01', academicYearId: 'year_2025_2026', score: 14.0, updatedAt: '2025-12-11' },

  // st_05 (عمراني إلياس - مقبول)
  { assessmentId: 'ass_3m1_q1', studentId: 'st_05', classId: 'class_3m1', teacherId: 'demo_teacher_01', academicYearId: 'year_2025_2026', score: 11.0, updatedAt: '2025-10-16' },
  { assessmentId: 'ass_3m1_q2', studentId: 'st_05', classId: 'class_3m1', teacherId: 'demo_teacher_01', academicYearId: 'year_2025_2026', score: 10.5, updatedAt: '2025-11-13' },
  { assessmentId: 'ass_3m1_hw', studentId: 'st_05', classId: 'class_3m1', teacherId: 'demo_teacher_01', academicYearId: 'year_2025_2026', score: 13.0, updatedAt: '2025-11-26' },
  { assessmentId: 'ass_3m1_exam', studentId: 'st_05', classId: 'class_3m1', teacherId: 'demo_teacher_01', academicYearId: 'year_2025_2026', score: 10.0, updatedAt: '2025-12-07' },
  { assessmentId: 'ass_3m1_part', studentId: 'st_05', classId: 'class_3m1', teacherId: 'demo_teacher_01', academicYearId: 'year_2025_2026', score: 12.0, updatedAt: '2025-12-11' },

  // st_07 (منصوري وليد - يحتاج دعم)
  { assessmentId: 'ass_3m1_q1', studentId: 'st_07', classId: 'class_3m1', teacherId: 'demo_teacher_01', academicYearId: 'year_2025_2026', score: 7.5, updatedAt: '2025-10-16' },
  { assessmentId: 'ass_3m1_q2', studentId: 'st_07', classId: 'class_3m1', teacherId: 'demo_teacher_01', academicYearId: 'year_2025_2026', score: 8.0, updatedAt: '2025-11-13' },
  { assessmentId: 'ass_3m1_hw', studentId: 'st_07', classId: 'class_3m1', teacherId: 'demo_teacher_01', academicYearId: 'year_2025_2026', score: 10.0, updatedAt: '2025-11-26' },
  { assessmentId: 'ass_3m1_exam', studentId: 'st_07', classId: 'class_3m1', teacherId: 'demo_teacher_01', academicYearId: 'year_2025_2026', score: 6.5, updatedAt: '2025-12-07' },
  { assessmentId: 'ass_3m1_part', studentId: 'st_07', classId: 'class_3m1', teacherId: 'demo_teacher_01', academicYearId: 'year_2025_2026', score: 9.0, updatedAt: '2025-12-11' },

  // st_09 (حاجي أنس - يحتاج دعم وغيابات)
  { assessmentId: 'ass_3m1_q1', studentId: 'st_09', classId: 'class_3m1', teacherId: 'demo_teacher_01', academicYearId: 'year_2025_2026', score: 6.0, updatedAt: '2025-10-16' },
  { assessmentId: 'ass_3m1_q2', studentId: 'st_09', classId: 'class_3m1', teacherId: 'demo_teacher_01', academicYearId: 'year_2025_2026', score: 5.5, updatedAt: '2025-11-13' },
  { assessmentId: 'ass_3m1_hw', studentId: 'st_09', classId: 'class_3m1', teacherId: 'demo_teacher_01', academicYearId: 'year_2025_2026', score: 8.0, updatedAt: '2025-11-26' },
  { assessmentId: 'ass_3m1_exam', studentId: 'st_09', classId: 'class_3m1', teacherId: 'demo_teacher_01', academicYearId: 'year_2025_2026', score: 5.0, updatedAt: '2025-12-07' },
  { assessmentId: 'ass_3m1_part', studentId: 'st_09', classId: 'class_3m1', teacherId: 'demo_teacher_01', academicYearId: 'year_2025_2026', score: 8.0, updatedAt: '2025-12-11' },

  // st_10 (سعيدي نهى - متفوقة)
  { assessmentId: 'ass_3m1_q1', studentId: 'st_10', classId: 'class_3m1', teacherId: 'demo_teacher_01', academicYearId: 'year_2025_2026', score: 17.5, updatedAt: '2025-10-16' },
  { assessmentId: 'ass_3m1_q2', studentId: 'st_10', classId: 'class_3m1', teacherId: 'demo_teacher_01', academicYearId: 'year_2025_2026', score: 18.0, updatedAt: '2025-11-13' },
  { assessmentId: 'ass_3m1_hw', studentId: 'st_10', classId: 'class_3m1', teacherId: 'demo_teacher_01', academicYearId: 'year_2025_2026', score: 18.5, updatedAt: '2025-11-26' },
  { assessmentId: 'ass_3m1_exam', studentId: 'st_10', classId: 'class_3m1', teacherId: 'demo_teacher_01', academicYearId: 'year_2025_2026', score: 17.0, updatedAt: '2025-12-07' },
  { assessmentId: 'ass_3m1_part', studentId: 'st_10', classId: 'class_3m1', teacherId: 'demo_teacher_01', academicYearId: 'year_2025_2026', score: 19.0, updatedAt: '2025-12-11' },

  // Class 4M2 Grades
  { assessmentId: 'ass_4m2_q1', studentId: 'st_11', classId: 'class_4m2', teacherId: 'demo_teacher_01', academicYearId: 'year_2025_2026', score: 18.0, updatedAt: '2025-10-20' },
  { assessmentId: 'ass_4m2_exam', studentId: 'st_11', classId: 'class_4m2', teacherId: 'demo_teacher_01', academicYearId: 'year_2025_2026', score: 17.5, updatedAt: '2025-12-10' },
  { assessmentId: 'ass_4m2_q1', studentId: 'st_12', classId: 'class_4m2', teacherId: 'demo_teacher_01', academicYearId: 'year_2025_2026', score: 19.0, updatedAt: '2025-10-20' },
  { assessmentId: 'ass_4m2_exam', studentId: 'st_12', classId: 'class_4m2', teacherId: 'demo_teacher_01', academicYearId: 'year_2025_2026', score: 19.5, updatedAt: '2025-12-10' },
  { assessmentId: 'ass_4m2_q1', studentId: 'st_15', classId: 'class_4m2', teacherId: 'demo_teacher_01', academicYearId: 'year_2025_2026', score: 8.0, updatedAt: '2025-10-20' },
  { assessmentId: 'ass_4m2_exam', studentId: 'st_15', classId: 'class_4m2', teacherId: 'demo_teacher_01', academicYearId: 'year_2025_2026', score: 7.5, updatedAt: '2025-12-10' },

  // Class 1AS Grades
  { assessmentId: 'ass_1as_q1', studentId: 'st_16', classId: 'class_1as_sci', teacherId: 'demo_teacher_01', academicYearId: 'year_2025_2026', score: 19.0, updatedAt: '2025-10-22' },
  { assessmentId: 'ass_1as_exam', studentId: 'st_16', classId: 'class_1as_sci', teacherId: 'demo_teacher_01', academicYearId: 'year_2025_2026', score: 18.5, updatedAt: '2025-12-12' },
  { assessmentId: 'ass_1as_q1', studentId: 'st_17', classId: 'class_1as_sci', teacherId: 'demo_teacher_01', academicYearId: 'year_2025_2026', score: 17.5, updatedAt: '2025-10-22' },
  { assessmentId: 'ass_1as_exam', studentId: 'st_17', classId: 'class_1as_sci', teacherId: 'demo_teacher_01', academicYearId: 'year_2025_2026', score: 18.0, updatedAt: '2025-12-12' },
];

export const INITIAL_ATTENDANCE: AttendanceRecord[] = [
  {
    id: 'att_01',
    teacherId: 'demo_teacher_01',
    classId: 'class_3m1',
    academicYearId: 'year_2025_2026',
    date: '2025-11-03',
    sessionName: 'الحصة 1 (08:00 - 09:00)',
    records: {
      st_01: 'present',
      st_02: 'present',
      st_03: 'present',
      st_04: 'present',
      st_05: 'late',
      st_06: 'present',
      st_07: 'present',
      st_08: 'present',
      st_09: 'absent',
      st_10: 'present',
    },
    notes: 'تأخر التلميذ إلياس 10 دقائق بسبب المواصلات',
    createdAt: '2025-11-03',
  },
  {
    id: 'att_02',
    teacherId: 'demo_teacher_01',
    classId: 'class_3m1',
    academicYearId: 'year_2025_2026',
    date: '2025-11-10',
    sessionName: 'الحصة 3 (10:00 - 11:00)',
    records: {
      st_01: 'present',
      st_02: 'present',
      st_03: 'present',
      st_04: 'present',
      st_05: 'present',
      st_06: 'present',
      st_07: 'absent',
      st_08: 'present',
      st_09: 'absent',
      st_10: 'present',
    },
    notes: 'غياب غير مبرر للتلميذين أنس ووليد',
    createdAt: '2025-11-10',
  },
  {
    id: 'att_03',
    teacherId: 'demo_teacher_01',
    classId: 'class_3m1',
    academicYearId: 'year_2025_2026',
    date: '2025-11-17',
    sessionName: 'الحصة 2 (09:00 - 10:00)',
    records: {
      st_01: 'present',
      st_02: 'present',
      st_03: 'present',
      st_04: 'present',
      st_05: 'present',
      st_06: 'present',
      st_07: 'excused',
      st_08: 'present',
      st_09: 'absent',
      st_10: 'present',
    },
    notes: 'قدم وليد مبرراً طبياً، بينما أنس لا يزال غائباً بدون مبرر',
    createdAt: '2025-11-17',
  },
  {
    id: 'att_04',
    teacherId: 'demo_teacher_01',
    classId: 'class_3m1',
    academicYearId: 'year_2025_2026',
    date: '2025-11-24',
    sessionName: 'الحصة 4 (11:00 - 12:00)',
    records: {
      st_01: 'present',
      st_02: 'present',
      st_03: 'present',
      st_04: 'present',
      st_05: 'present',
      st_06: 'present',
      st_07: 'present',
      st_08: 'present',
      st_09: 'absent',
      st_10: 'present',
    },
    notes: 'حضور كامل ما عدا التلميذ أنس',
    createdAt: '2025-11-24',
  },
];

export const INITIAL_EVALUATIONS: StudentEvaluation[] = [
  {
    id: 'eval_01',
    studentId: 'st_01',
    classId: 'class_3m1',
    teacherId: 'demo_teacher_01',
    academicYearId: 'year_2025_2026',
    term: 'term1',
    participation: 5,
    behavior: 5,
    discipline: 5,
    homework: 5,
    activity: 5,
    teamwork: 5,
    comprehension: 5,
    strengths: 'سرعة البديهة، دقة الحسابات، التميز في التفكير المنطقي والهندسة',
    weaknesses: 'لا توجد، نتمنى له الاستمرار على هذا المستوى العالي',
    teacherNotes: 'تلميذ قدوة في القسم وخلوق جداً، يستحق كل التشجيع والتكريم.',
    recommendations: 'المشاركة في أولمبياد الرياضيات الوطني والمحلي.',
    updatedAt: '2025-12-15',
  },
  {
    id: 'eval_07',
    studentId: 'st_07',
    classId: 'class_3m1',
    teacherId: 'demo_teacher_01',
    academicYearId: 'year_2025_2026',
    term: 'term1',
    participation: 2,
    behavior: 4,
    discipline: 4,
    homework: 2,
    activity: 2,
    teamwork: 3,
    comprehension: 2,
    strengths: 'حسن السيرة والأخلاق، محاولة الفهم عند العمل الجماعي',
    weaknesses: 'نقص حل التمارين الفردية في المنزل، تردد في حل مسائل الهندسة',
    teacherNotes: 'يحتاج إلى جلسات استدراك ومتابعة دورية لحل الواجبات المنزلية.',
    recommendations: 'إشراك الولي في المتابعة الأسبوعية وإعطاء تمارين تدريجية مبسطة.',
    updatedAt: '2025-12-15',
  },
  {
    id: 'eval_09',
    studentId: 'st_09',
    classId: 'class_3m1',
    teacherId: 'demo_teacher_01',
    academicYearId: 'year_2025_2026',
    term: 'term1',
    participation: 1,
    behavior: 3,
    discipline: 2,
    homework: 1,
    activity: 1,
    teamwork: 2,
    comprehension: 2,
    strengths: 'لديه إمكانيات غير مستغلة',
    weaknesses: 'الغياب المتكرر، إهمال الكراس والواجبات، عدم الانتباه',
    teacherNotes: 'الوضع يستدعي استدعاء عاجل لولي الأمر لتدارك النقص قبل تفاقمه.',
    recommendations: 'مقابلة ولي الأمر وتكليفه ببرنامج علاجي مكثف.',
    updatedAt: '2025-12-15',
  }
];
