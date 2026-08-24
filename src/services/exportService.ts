import * as XLSX from 'xlsx';
import { jsPDF } from 'jspdf';
import 'jspdf-autotable';
import { Student, SchoolClass, Assessment, Grade, AttendanceRecord, StudentComputedStats, TeacherProfile } from '../types';

export interface ImportValidationResult {
  valid: boolean;
  totalRows: number;
  validStudents: Partial<Student>[];
  errors: string[];
  warnings: string[];
}

export class ExportService {
  /**
   * Export students list to Excel (.xlsx)
   */
  public static exportStudentsToExcel(
    className: string,
    students: Student[],
    computedStats?: StudentComputedStats[]
  ) {
    const data = students.map((s, index) => {
      const stats = computedStats?.find((cs) => cs.student.id === s.id);
      return {
        'الرقم': index + 1,
        'رقم التلميذ': s.studentNumber || '-',
        'اللقب': s.lastName,
        'الاسم': s.firstName,
        'الجنس': s.gender === 'male' ? 'ذكر' : 'أنثى',
        'تاريخ الميلاد': s.dateOfBirth || '-',
        'هاتف الولي': s.parentPhone || '-',
        'المعدل العام': stats ? stats.gpa.toFixed(2) : '-',
        'الترتيب': stats ? stats.rank : '-',
        'نسبة الحضور %': stats ? `${stats.attendanceRate}%` : '-',
        'ملاحظات': s.notes || '',
      };
    });

    const worksheet = XLSX.utils.json_to_sheet(data);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'قائمة التلاميذ');

    // Auto column widths
    const wscols = [
      { wch: 6 },  // No
      { wch: 14 }, // Reg No
      { wch: 18 }, // Last Name
      { wch: 18 }, // First Name
      { wch: 8 },  // Gender
      { wch: 14 }, // DOB
      { wch: 16 }, // Phone
      { wch: 12 }, // GPA
      { wch: 8 },  // Rank
      { wch: 14 }, // Attendance
      { wch: 25 }, // Notes
    ];
    worksheet['!cols'] = wscols;

    const fileName = `قائمة_تلاميذ_${className.replace(/\s+/g, '_')}_${new Date().toISOString().split('T')[0]}.xlsx`;
    XLSX.writeFile(workbook, fileName);
  }

  /**
   * Export Class Grades Matrix to Excel (.xlsx)
   */
  public static exportGradesMatrixToExcel(
    classInfo: SchoolClass,
    students: Student[],
    assessments: Assessment[],
    grades: Grade[],
    computedStats: StudentComputedStats[]
  ) {
    const sortedStudents = [...students].sort((a, b) => {
      const statsA = computedStats.find((cs) => cs.student.id === a.id);
      const statsB = computedStats.find((cs) => cs.student.id === b.id);
      return (statsA?.rank || 999) - (statsB?.rank || 999);
    });

    const data = sortedStudents.map((student, idx) => {
      const stats = computedStats.find((cs) => cs.student.id === student.id);
      const row: Record<string, any> = {
        'الترتيب': stats ? stats.rank : idx + 1,
        'رقم التلميذ': student.studentNumber,
        'الاسم واللقب': `${student.lastName} ${student.firstName}`,
      };

      // Add each assessment score
      assessments.forEach((assessment) => {
        const grade = grades.find((g) => g.assessmentId === assessment.id && g.studentId === student.id);
        const colHeader = `${assessment.name} (معامل ${assessment.coefficient})`;
        row[colHeader] = grade !== undefined ? grade.score : '-';
      });

      row['المعدل العام (/20)'] = stats ? stats.gpa.toFixed(2) : '0.00';
      row['التقدير'] = stats ? stats.statusLabel : '-';
      row['النتيجة'] = stats?.isPassing ? 'ناجح' : 'راسب / يحتاج دعم';

      return row;
    });

    const worksheet = XLSX.utils.json_to_sheet(data);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'كشف النقاط');

    const fileName = `كشف_نقاط_${classInfo.name.replace(/\s+/g, '_')}_${new Date().toISOString().split('T')[0]}.xlsx`;
    XLSX.writeFile(workbook, fileName);
  }

  /**
   * Export Class Attendance Log to Excel (.xlsx)
   */
  public static exportAttendanceToExcel(
    className: string,
    students: Student[],
    attendanceRecords: AttendanceRecord[],
    computedStats: StudentComputedStats[]
  ) {
    const data = students.map((student, idx) => {
      const stats = computedStats.find((cs) => cs.student.id === student.id);
      const row: Record<string, any> = {
        'الرقم': idx + 1,
        'رقم التلميذ': student.studentNumber,
        'الاسم واللقب': `${student.lastName} ${student.firstName}`,
        'نسبة الحضور': stats ? `${stats.attendanceRate}%` : '100%',
        'حاضر': stats ? stats.totalPresent : 0,
        'غائب': stats ? stats.totalAbsent : 0,
        'متأخر': stats ? stats.totalLate : 0,
        'غياب مبرر': stats ? stats.totalExcused : 0,
        'إجمالي الحصص': stats ? stats.totalSessions : 0,
      };

      // Specific session records
      attendanceRecords.slice(-10).forEach((rec) => {
        const status = rec.records?.[student.id];
        const statusArabic = status === 'present' ? 'حاضر' : status === 'absent' ? 'غائب' : status === 'late' ? 'متأخر' : status === 'excused' ? 'مبرر' : '-';
        row[`${rec.date} (${rec.sessionName})`] = statusArabic;
      });

      return row;
    });

    const worksheet = XLSX.utils.json_to_sheet(data);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'سجل الحضور');

    const fileName = `سجل_حضور_${className.replace(/\s+/g, '_')}_${new Date().toISOString().split('T')[0]}.xlsx`;
    XLSX.writeFile(workbook, fileName);
  }

  /**
   * Parse & Validate Imported Excel file of students
   */
  public static async parseStudentsExcelFile(file: File): Promise<ImportValidationResult> {
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const buffer = e.target?.result;
          const workbook = XLSX.read(buffer, { type: 'binary' });
          const firstSheetName = workbook.SheetNames[0];
          const worksheet = workbook.Sheets[firstSheetName];
          const rawRows: any[] = XLSX.utils.sheet_to_json(worksheet, { defval: '' });

          if (!rawRows || rawRows.length === 0) {
            resolve({
              valid: false,
              totalRows: 0,
              validStudents: [],
              errors: ['الملف فارغ أو لا يحتوي على بيانات صالحة'],
              warnings: [],
            });
            return;
          }

          const validStudents: Partial<Student>[] = [];
          const errors: string[] = [];
          const warnings: string[] = [];
          const seenNumbers = new Set<string>();

          rawRows.forEach((row, index) => {
            const rowNum = index + 2; // excel row index
            // Flexible column header matching in Arabic and English
            const firstName = row['الاسم'] || row['الاسم الشخصي'] || row['First Name'] || row['FirstName'] || row['Prenom'] || '';
            const lastName = row['اللقب'] || row['الاسم العائلي'] || row['Last Name'] || row['LastName'] || row['Nom'] || '';
            const studentNumber = String(row['رقم التلميذ'] || row['رقم التسجيل'] || row['الرقم'] || row['Student ID'] || row['ID'] || `ST-${Date.now() % 10000 + index}`).trim();
            const genderRaw = String(row['الجنس'] || row['Gender'] || '').trim().toLowerCase();
            const gender: 'male' | 'female' = (genderRaw.includes('أنث') || genderRaw === 'f' || genderRaw === 'female') ? 'female' : 'male';
            const dateOfBirth = String(row['تاريخ الميلاد'] || row['DOB'] || '').trim();
            const parentPhone = String(row['هاتف الولي'] || row['الهاتف'] || row['Phone'] || '').trim();
            const notes = String(row['ملاحظات'] || row['Notes'] || '').trim();

            if (!firstName && !lastName) {
              errors.push(`السطر ${rowNum}: لم يتم العثور على اسم أو لقب التلميذ`);
              return;
            }

            if (seenNumbers.has(studentNumber)) {
              warnings.push(`السطر ${rowNum}: تكرار رقم التلميذ (${studentNumber})`);
            } else {
              seenNumbers.add(studentNumber);
            }

            validStudents.push({
              firstName: String(firstName).trim() || 'بدون اسم',
              lastName: String(lastName).trim() || '',
              studentNumber,
              gender,
              dateOfBirth,
              parentPhone,
              notes,
            });
          });

          resolve({
            valid: validStudents.length > 0,
            totalRows: rawRows.length,
            validStudents,
            errors,
            warnings,
          });
        } catch (err: any) {
          resolve({
            valid: false,
            totalRows: 0,
            validStudents: [],
            errors: [`حدث خطأ أثناء قراءة ملف Excel: ${err.message || err}`],
            warnings: [],
          });
        }
      };
      reader.readAsBinaryString(file);
    });
  }

  /**
   * Export Individual Student Bulletin / Report Card to PDF
   */
  public static exportStudentReportPDF(
    teacher: TeacherProfile | null,
    classInfo: SchoolClass,
    stats: StudentComputedStats,
    academicYearName: string
  ) {
    const doc = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4',
    });

    const { student, gpa, rank, totalStudentsInClass, statusLabel, attendanceRate, totalAbsent, totalLate, assessmentGrades, latestEvaluation } = stats;

    // Background & Header Card
    doc.setFillColor(248, 250, 252);
    doc.rect(10, 10, 190, 277, 'F');
    doc.setDrawColor(203, 213, 225);
    doc.rect(10, 10, 190, 277, 'S');

    // Title banner
    doc.setFillColor(30, 41, 59);
    doc.rect(12, 12, 186, 26, 'F');
    
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(16);
    doc.text('مساعد الأستاذ - كشف تقييم التلميذ الفردي', 105, 24, { align: 'center' });
    doc.setFontSize(10);
    doc.text(`السنة الدراسية: ${academicYearName} | المادة: ${classInfo.subject} | القسم: ${classInfo.name}`, 105, 33, { align: 'center' });

    // Teacher & School Info Box
    doc.setTextColor(51, 65, 85);
    doc.setFontSize(10);
    doc.text(`المؤسسة: ${teacher?.school || 'المؤسسة التعليمية'}`, 185, 46, { align: 'right' });
    doc.text(`الأستاذ: ${teacher?.name || 'الأستاذ'}`, 185, 52, { align: 'right' });
    doc.text(`تاريخ الإصدار: ${new Date().toLocaleDateString('ar-DZ')}`, 20, 46);

    // Student Info Box
    doc.setFillColor(238, 242, 255);
    doc.setDrawColor(199, 210, 254);
    doc.roundedRect(15, 58, 180, 24, 3, 3, 'FD');

    doc.setTextColor(30, 27, 75);
    doc.setFontSize(11);
    doc.text(`اسم ولقب التلميذ: ${student.lastName} ${student.firstName}`, 185, 66, { align: 'right' });
    doc.text(`رقم التسجيل: ${student.studentNumber || '-'}`, 185, 74, { align: 'right' });
    doc.text(`الترتيب في القسم: ${rank} من ${totalStudentsInClass}`, 80, 66, { align: 'right' });
    doc.text(`المعدل العام: ${gpa.toFixed(2)} / 20`, 80, 74, { align: 'right' });

    // Grades Table
    const tableBody = assessmentGrades.map((ag) => [
      ag.grade ? `${ag.grade.score} / ${ag.assessment.maxScore}` : 'غير مقيم',
      ag.assessment.coefficient.toString(),
      ag.assessment.type,
      ag.assessment.name,
    ]);

    (doc as any).autoTable({
      startY: 88,
      margin: { left: 15, right: 15 },
      head: [['العلامة المحصلة', 'المعامل', 'نوع التقييم', 'اسم التقييم']],
      body: tableBody,
      theme: 'grid',
      headStyles: { fillColor: [79, 70, 229], textColor: [255, 255, 255], halign: 'center' },
      styles: { halign: 'center', fontSize: 9 },
    });

    const finalY = (doc as any).lastAutoTable?.finalY || 160;

    // Attendance & Discipline Summary Box
    doc.setFillColor(241, 245, 249);
    doc.setDrawColor(203, 213, 225);
    doc.roundedRect(15, finalY + 6, 180, 30, 2, 2, 'FD');

    doc.setTextColor(15, 23, 42);
    doc.setFontSize(10);
    doc.text('إحصائيات المواظبة والحضور:', 185, finalY + 14, { align: 'right' });
    doc.text(`نسبة الحضور: ${attendanceRate}%`, 180, finalY + 24, { align: 'right' });
    doc.text(`مجموع الغيابات: ${totalAbsent} حصة`, 125, finalY + 24, { align: 'right' });
    doc.text(`التأخرات: ${totalLate} مرات`, 70, finalY + 24, { align: 'right' });
    doc.text(`التقدير العام: ${statusLabel}`, 25, finalY + 24);

    // Evaluation & Teacher Comments Box
    doc.setFillColor(255, 255, 255);
    doc.roundedRect(15, finalY + 42, 180, 35, 2, 2, 'FD');
    doc.text('ملاحظات وتوصيات الأستاذ:', 185, finalY + 50, { align: 'right' });
    const notesText = latestEvaluation?.teacherNotes || student.notes || 'تلميذ مواظب، يُرجى مواصلة الجهد لتحقيق نتائج أفضل.';
    doc.setFontSize(9);
    doc.setTextColor(71, 85, 105);
    doc.text(notesText, 185, finalY + 58, { align: 'right', maxWidth: 170 });

    // Signatures
    doc.setTextColor(15, 23, 42);
    doc.setFontSize(10);
    doc.text('ختم وتوقيع الأستاذ:', 170, 268, { align: 'right' });
    doc.text('ملاحظة وتوقيع ولي الأمر:', 50, 268, { align: 'right' });

    doc.save(`كشف_تقييم_${student.lastName}_${student.firstName}.pdf`);
  }

  /**
   * Export Class Honor Certificate PDF
   */
  public static exportHonorCertificatePDF(
    teacher: TeacherProfile | null,
    classInfo: SchoolClass,
    stats: StudentComputedStats,
    academicYearName: string
  ) {
    const doc = new jsPDF({
      orientation: 'landscape',
      unit: 'mm',
      format: 'a4',
    });

    const { student, gpa, rank } = stats;

    // Ornate Border
    doc.setFillColor(254, 243, 199);
    doc.rect(0, 0, 297, 210, 'F');

    doc.setDrawColor(217, 119, 6);
    doc.setLineWidth(3);
    doc.roundedRect(10, 10, 277, 190, 6, 6, 'S');
    doc.setLineWidth(1);
    doc.roundedRect(14, 14, 269, 182, 4, 4, 'S');

    // Title
    doc.setTextColor(180, 83, 9);
    doc.setFontSize(28);
    doc.text('🏆 شـهـادة تـفـوق وتـقـديـر 🏆', 148.5, 45, { align: 'center' });

    doc.setTextColor(55, 65, 81);
    doc.setFontSize(14);
    doc.text('يسر إدارة المؤسسة وأستاذ المادة أن يمنح هذه الشهادة للتلميذ(ة) المتميز(ة):', 148.5, 68, { align: 'center' });

    // Student Name
    doc.setTextColor(30, 41, 59);
    doc.setFontSize(26);
    doc.text(`${student.lastName} ${student.firstName}`, 148.5, 90, { align: 'center' });

    // Details
    doc.setFontSize(14);
    doc.setTextColor(75, 85, 99);
    doc.text(`تقديراً لجهوده المتميزة وتفوقه الدراسي في مادة ${classInfo.subject}`, 148.5, 110, { align: 'center' });
    doc.text(`بالقسم: ${classInfo.name} | السنة الدراسية: ${academicYearName}`, 148.5, 122, { align: 'center' });

    // Grade & Rank badge
    doc.setTextColor(180, 83, 9);
    doc.setFontSize(18);
    doc.text(`بمعدل مشرف قدره: (${gpa.toFixed(2)} / 20) — والترتيب: (${rank}) في القسم`, 148.5, 142, { align: 'center' });

    // Signatures
    doc.setFontSize(12);
    doc.setTextColor(30, 41, 59);
    doc.text(`المؤسسة: ${teacher?.school || 'المؤسسة التعليمية'}`, 260, 175, { align: 'right' });
    doc.text(`توقيع الأستاذ: ${teacher?.name || 'الأستاذ'}`, 60, 175, { align: 'center' });

    doc.save(`شهادة_تفوق_${student.lastName}_${student.firstName}.pdf`);
  }

  /**
   * Export Full Class Summary Bulletin to PDF
   */
  public static exportClassSummaryPDF(
    teacher: TeacherProfile | null,
    classInfo: SchoolClass,
    classStats: {
      classAverage: number;
      passRate: number;
      failRate: number;
      averageAttendanceRate: number;
      studentsStats: StudentComputedStats[];
    },
    academicYearName: string
  ) {
    const doc = new jsPDF({
      orientation: 'landscape',
      unit: 'mm',
      format: 'a4',
    });

    // Title banner
    doc.setFillColor(30, 41, 59);
    doc.rect(10, 10, 277, 24, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(16);
    doc.text(`مساعد الأستاذ - كشف النقاط الشامل لقسم: ${classInfo.name}`, 148.5, 22, { align: 'center' });
    doc.setFontSize(10);
    doc.text(`المادة: ${classInfo.subject} | السنة الدراسية: ${academicYearName} | المؤسسة: ${teacher?.school || 'المؤسسة التعليمية'}`, 148.5, 30, { align: 'center' });

    // Table Data
    const tableBody = classStats.studentsStats.map((s) => [
      s.attendanceRate ? `${s.attendanceRate}%` : '100%',
      s.statusLabel,
      s.gpa.toFixed(2),
      s.student.studentNumber,
      `${s.student.lastName} ${s.student.firstName}`,
      `#${s.rank}`,
    ]);

    (doc as any).autoTable({
      startY: 40,
      margin: { left: 10, right: 10 },
      head: [['نسبة الحضور', 'التقدير', 'المعدل العام (/20)', 'رقم التلميذ', 'الاسم واللقب', 'الترتيب']],
      body: tableBody,
      theme: 'grid',
      headStyles: { fillColor: [79, 70, 229], textColor: [255, 255, 255], halign: 'center' },
      styles: { halign: 'center', fontSize: 9 },
    });

    const finalY = (doc as any).lastAutoTable?.finalY || 160;

    // Summary KPI Footer
    doc.setFontSize(10);
    doc.setTextColor(30, 41, 59);
    doc.text(`إجمالي التلاميذ: ${classStats.studentsStats.length} | معدل القسم العام: ${classStats.classAverage.toFixed(2)}/20 | نسبة النجاح: ${classStats.passRate}% | متوسط المواظبة: ${classStats.averageAttendanceRate}%`, 148.5, finalY + 12, { align: 'center' });

    doc.save(`كشف_نقاط_شامل_${classInfo.name.replace(/\s+/g, '_')}.pdf`);
  }
}

