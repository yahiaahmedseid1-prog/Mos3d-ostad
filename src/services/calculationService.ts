import { 
  Student, 
  SchoolClass, 
  Assessment, 
  Grade, 
  AttendanceRecord, 
  StudentEvaluation, 
  GradeThresholds, 
  StudentComputedStats, 
  ClassComputedStats,
  AttendanceStatus 
} from '../types';

export const DEFAULT_THRESHOLDS: GradeThresholds = {
  honors: 16.0,
  veryGood: 14.0,
  good: 12.0,
  acceptable: 10.0,
  passingThreshold: 10.0,
};

export class CalculationService {
  /**
   * Calculate GPA from 0 to 20 based on weighted assessments:
   * GPA = Σ(Score * Coefficient) / Σ(Coefficients)
   */
  public static calculateStudentGPA(
    studentId: string,
    assessments: Assessment[],
    grades: Grade[]
  ): { gpa: number; assessmentGrades: { assessment: Assessment; grade?: Grade; scoreNormalized: number }[] } {
    const studentGrades = grades.filter((g) => g.studentId === studentId);
    
    let weightedSum = 0;
    let coefficientSum = 0;

    const assessmentGrades = assessments.map((assessment) => {
      const grade = studentGrades.find((g) => g.assessmentId === assessment.id);
      let scoreNormalized = 0;

      if (grade !== undefined && grade.score !== undefined && !isNaN(grade.score)) {
        // Normalize score to /20 basis if maxScore is different
        const normalized = assessment.maxScore > 0 ? (grade.score / assessment.maxScore) * 20 : grade.score;
        scoreNormalized = Math.min(20, Math.max(0, normalized));
        
        weightedSum += scoreNormalized * (assessment.coefficient || 1);
        coefficientSum += (assessment.coefficient || 1);
      }

      return {
        assessment,
        grade,
        scoreNormalized: grade !== undefined ? scoreNormalized : 0,
      };
    });

    const gpa = coefficientSum > 0 ? Number((weightedSum / coefficientSum).toFixed(2)) : 0;

    return {
      gpa,
      assessmentGrades,
    };
  }

  /**
   * Calculate attendance statistics for a single student
   */
  public static calculateStudentAttendance(
    studentId: string,
    attendanceRecords: AttendanceRecord[]
  ): {
    totalPresent: number;
    totalAbsent: number;
    totalLate: number;
    totalExcused: number;
    totalSessions: number;
    attendanceRate: number;
  } {
    let totalPresent = 0;
    let totalAbsent = 0;
    let totalLate = 0;
    let totalExcused = 0;
    let totalSessions = 0;

    attendanceRecords.forEach((record) => {
      const status = record.records?.[studentId];
      if (status) {
        totalSessions++;
        if (status === 'present') totalPresent++;
        else if (status === 'absent') totalAbsent++;
        else if (status === 'late') totalLate++;
        else if (status === 'excused') totalExcused++;
      }
    });

    // Attendance Rate calculation: (present + excused + 0.5 * late) / totalSessions * 100
    const effectiveAttended = totalPresent + totalExcused + (totalLate * 0.5);
    const attendanceRate = totalSessions > 0 ? Number(((effectiveAttended / totalSessions) * 100).toFixed(1)) : 100;

    return {
      totalPresent,
      totalAbsent,
      totalLate,
      totalExcused,
      totalSessions,
      attendanceRate,
    };
  }

  /**
   * Determine student status label and badge styling
   */
  public static getStudentStatusLabel(gpa: number, thresholds: GradeThresholds = DEFAULT_THRESHOLDS): {
    label: string;
    badgeColor: string;
    isHonors: boolean;
    isPassing: boolean;
  } {
    if (gpa >= thresholds.honors) {
      return { label: '🏆 متفوق', badgeColor: 'bg-amber-100 text-amber-800 border-amber-300 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-700', isHonors: true, isPassing: true };
    }
    if (gpa >= thresholds.veryGood) {
      return { label: '⭐ جيد جدًا', badgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-300 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-700', isHonors: false, isPassing: true };
    }
    if (gpa >= thresholds.good) {
      return { label: '👍 جيد', badgeColor: 'bg-teal-100 text-teal-800 border-teal-300 dark:bg-teal-950/60 dark:text-teal-300 dark:border-teal-700', isHonors: false, isPassing: true };
    }
    if (gpa >= thresholds.acceptable) {
      return { label: '✅ مقبول', badgeColor: 'bg-blue-100 text-blue-800 border-blue-300 dark:bg-blue-950/60 dark:text-blue-300 dark:border-blue-700', isHonors: false, isPassing: true };
    }
    return { label: '⚠️ يحتاج إلى دعم', badgeColor: 'bg-rose-100 text-rose-800 border-rose-300 dark:bg-rose-950/60 dark:text-rose-300 dark:border-rose-700', isHonors: false, isPassing: false };
  }

  /**
   * Check reasons why a student may need immediate follow-up / support
   */
  public static checkSupportReasons(
    gpa: number,
    totalAbsent: number,
    assessmentGrades: { assessment: Assessment; grade?: Grade; scoreNormalized: number }[],
    thresholds: GradeThresholds = DEFAULT_THRESHOLDS
  ): string[] {
    const reasons: string[] = [];

    if (gpa < thresholds.passingThreshold && assessmentGrades.some((a) => a.grade !== undefined)) {
      reasons.push(`المعدل العام (${gpa.toFixed(2)}/20) أقل من حد النجاح (${thresholds.passingThreshold}/20)`);
    }

    if (totalAbsent >= 3) {
      reasons.push(`كثرة الغيابات غير المبررة (${totalAbsent} غيابات)`);
    }

    // Check for multiple low grades (<10)
    const gradedItems = assessmentGrades.filter((a) => a.grade !== undefined);
    const lowGrades = gradedItems.filter((a) => a.scoreNormalized < 10);
    if (lowGrades.length >= 2) {
      reasons.push(`تكرار علامات ضعيفة في ${lowGrades.length} تقييمات`);
    }

    // Check for downward trajectory if 2 or more grades
    if (gradedItems.length >= 2) {
      const sortedByDate = [...gradedItems].sort((a, b) => new Date(a.assessment.date).getTime() - new Date(b.assessment.date).getTime());
      const lastScore = sortedByDate[sortedByDate.length - 1].scoreNormalized;
      const prevScore = sortedByDate[sortedByDate.length - 2].scoreNormalized;
      if (prevScore - lastScore >= 4) {
        reasons.push(`انخفاض ملحوظ في العلامات (من ${prevScore.toFixed(1)} إلى ${lastScore.toFixed(1)})`);
      }
    }

    return reasons;
  }

  /**
   * Compute full stats and rankings for all students in a class
   */
  public static computeClassStats(
    classInfo: SchoolClass,
    students: Student[],
    assessments: Assessment[],
    grades: Grade[],
    attendanceRecords: AttendanceRecord[],
    evaluations: StudentEvaluation[] = [],
    thresholds: GradeThresholds = DEFAULT_THRESHOLDS
  ): ClassComputedStats {
    const classStudents = students.filter((s) => s.classId === classInfo.id);
    const classAssessments = assessments.filter((a) => a.classId === classInfo.id);
    const classAttendance = attendanceRecords.filter((a) => a.classId === classInfo.id);
    const classGrades = grades.filter((g) => g.classId === classInfo.id);

    // Compute raw stats for each student
    const studentStatsList: Omit<StudentComputedStats, 'rank'>[] = classStudents.map((student) => {
      const { gpa, assessmentGrades } = this.calculateStudentGPA(student.id, classAssessments, classGrades);
      const attendance = this.calculateStudentAttendance(student.id, classAttendance);
      const status = this.getStudentStatusLabel(gpa, thresholds);
      const supportReasons = this.checkSupportReasons(gpa, attendance.totalAbsent, assessmentGrades, thresholds);
      const latestEvaluation = evaluations.find((e) => e.studentId === student.id);

      return {
        student,
        gpa,
        totalStudentsInClass: classStudents.length,
        isPassing: status.isPassing,
        statusLabel: status.label,
        statusBadgeColor: status.badgeColor,
        assessmentGrades,
        totalPresent: attendance.totalPresent,
        totalAbsent: attendance.totalAbsent,
        totalLate: attendance.totalLate,
        totalExcused: attendance.totalExcused,
        totalSessions: attendance.totalSessions,
        attendanceRate: attendance.attendanceRate,
        supportReasons,
        needsSupport: supportReasons.length > 0,
        isHonors: status.isHonors,
        latestEvaluation,
      };
    });

    // Rank students by GPA descending (handling ties)
    const sortedByGpa = [...studentStatsList].sort((a, b) => b.gpa - a.gpa);
    const finalStudentStats: StudentComputedStats[] = sortedByGpa.map((item, index) => {
      // If GPA matches previous student, give same rank
      let rank = index + 1;
      if (index > 0 && item.gpa === sortedByGpa[index - 1].gpa) {
        rank = (sortedByGpa[index - 1] as any).rank || index;
      }
      (item as any).rank = rank;
      return {
        ...item,
        rank,
      };
    });

    // Summary calculations
    const totalStudents = classStudents.length;
    const hasGrades = finalStudentStats.some((s) => s.assessmentGrades.some((a) => a.grade !== undefined));
    
    const sumGpa = finalStudentStats.reduce((acc, s) => acc + s.gpa, 0);
    const classAverage = totalStudents > 0 && hasGrades ? Number((sumGpa / totalStudents).toFixed(2)) : 0;

    const passingStudents = finalStudentStats.filter((s) => s.isPassing && s.gpa > 0);
    const passRate = totalStudents > 0 && hasGrades ? Number(((passingStudents.length / totalStudents) * 100).toFixed(1)) : 0;
    const failRate = totalStudents > 0 && hasGrades ? Number((100 - passRate).toFixed(1)) : 0;

    const sumAttendanceRate = finalStudentStats.reduce((acc, s) => acc + s.attendanceRate, 0);
    const averageAttendanceRate = totalStudents > 0 ? Number((sumAttendanceRate / totalStudents).toFixed(1)) : 100;

    const topStudent = finalStudentStats.length > 0 ? finalStudentStats[0] : undefined;
    const lowestStudent = finalStudentStats.length > 0 ? finalStudentStats[finalStudentStats.length - 1] : undefined;

    const honorsCount = finalStudentStats.filter((s) => s.isHonors).length;
    const needsSupportCount = finalStudentStats.filter((s) => s.needsSupport).length;

    // Grade Distribution Histogram
    const gradeDistribution = [
      { range: '16-20', label: 'متفوق (16-20)', count: finalStudentStats.filter((s) => s.gpa >= 16).length },
      { range: '14-16', label: 'جيد جدا (14-16)', count: finalStudentStats.filter((s) => s.gpa >= 14 && s.gpa < 16).length },
      { range: '12-14', label: 'جيد (12-14)', count: finalStudentStats.filter((s) => s.gpa >= 12 && s.gpa < 14).length },
      { range: '10-12', label: 'مقبول (10-12)', count: finalStudentStats.filter((s) => s.gpa >= 10 && s.gpa < 12).length },
      { range: '0-10', label: 'دون المعدل (0-10)', count: finalStudentStats.filter((s) => s.gpa < 10).length },
    ];

    return {
      classInfo,
      totalStudents,
      classAverage,
      passRate,
      failRate,
      averageAttendanceRate,
      topStudent,
      lowestStudent,
      honorsCount,
      needsSupportCount,
      studentsStats: finalStudentStats,
      gradeDistribution,
    };
  }
}
