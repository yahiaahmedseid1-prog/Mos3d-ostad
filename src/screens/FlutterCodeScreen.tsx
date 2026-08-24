import React, { useState } from 'react';
import { 
  Code2, 
  Copy, 
  Check, 
  Download, 
  Smartphone, 
  FolderTree, 
  Terminal, 
  FileCode, 
  Sparkles,
  Layers
} from 'lucide-react';

export const FlutterCodeScreen: React.FC = () => {
  const [selectedFile, setSelectedFile] = useState<string>('pubspec.yaml');
  const [copied, setCopied] = useState(false);

  const flutterFiles: Record<string, { title: string; lang: string; code: string }> = {
    'pubspec.yaml': {
      title: 'pubspec.yaml (Dependencies)',
      lang: 'yaml',
      code: `name: teacher_assistant
description: "تطبيق مساعد الأستاذ لإدارة الأقسام والتلاميذ والعلامات والحضور"
publish_to: 'none'
version: 1.0.0+1

environment:
  sdk: '>=3.0.0 <4.0.0'

dependencies:
  flutter:
    sdk: flutter
  flutter_localizations:
    sdk: flutter

  # UI & Design
  cupertino_icons: ^1.0.6
  google_fonts: ^6.1.0
  fl_chart: ^0.66.0

  # State Management & DI
  provider: ^6.1.1
  get_it: ^7.6.0

  # Firebase Ecosystem
  firebase_core: ^2.24.2
  firebase_auth: ^4.16.0
  firebase_database: ^10.4.0
  firebase_analytics: ^10.8.0

  # Local Persistence
  shared_preferences: ^2.2.2
  hive: ^2.2.3
  hive_flutter: ^1.1.0

  # Export & Documents
  pdf: ^3.10.7
  printing: ^5.11.1
  excel: ^4.0.2
  path_provider: ^2.1.2
  share_plus: ^7.2.2
  intl: ^0.19.0

  # Ads Network (Google AdMob / AdSense)
  google_mobile_ads: ^5.1.0

dev_dependencies:
  flutter_test:
    sdk: flutter
  flutter_lints: ^3.0.0

flutter:
  uses-material-design: true
  assets:
    - assets/images/
    - assets/icons/
`,
    },
    'main.dart': {
      title: 'lib/main.dart (Entry Point)',
      lang: 'dart',
      code: `import 'package:flutter/material.dart';
import 'package:flutter_localizations/flutter_localizations.dart';
import 'package:provider/provider.dart';
import 'package:firebase_core/firebase_core.dart';
import 'package:google_mobile_ads/google_mobile_ads.dart';

import 'providers/app_provider.dart';
import 'screens/home_dashboard_screen.dart';
import 'theme/app_theme.dart';

void main() async {
  WidgetsFlutterBinding.ensureInitialized();
  
  // 1. Initialize Firebase
  await Firebase.initializeApp();

  // 2. Initialize Google Mobile Ads SDK
  await MobileAds.instance.initialize();

  runApp(
    MultiProvider(
      providers: [
        ChangeNotifierProvider(create: (_) => AppProvider()..initialize()),
      ],
      child: const TeacherAssistantApp(),
    ),
  );
}

class TeacherAssistantApp extends StatelessWidget {
  const TeacherAssistantApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'مساعد الأستاذ - Teacher Assistant',
      debugShowCheckedModeBanner: false,
      theme: AppTheme.lightTheme,
      darkTheme: AppTheme.darkTheme,
      themeMode: ThemeMode.system,
      
      // Full RTL Arabic Localization
      locale: const Locale('ar', 'DZ'),
      supportedLocales: const [
        Locale('ar', 'DZ'),
        Locale('fr', 'FR'),
        Locale('en', 'US'),
      ],
      localizationsDelegates: const [
        GlobalMaterialLocalizations.delegate,
        GlobalWidgetsLocalizations.delegate,
        GlobalCupertinoLocalizations.delegate,
      ],

      home: const HomeDashboardScreen(),
    );
  }
}
`,
    },
    'student_model.dart': {
      title: 'lib/models/student.dart',
      lang: 'dart',
      code: `class Student {
  final String id;
  final String classId;
  final String academicYearId;
  final String firstName;
  final String lastName;
  final String studentNumber;
  final String gender; // 'male' | 'female'
  final String? dateOfBirth;
  final String? parentPhone;
  final String? parentName;
  final String? notes;

  Student({
    required this.id,
    required this.classId,
    required this.academicYearId,
    required this.firstName,
    required this.lastName,
    required this.studentNumber,
    required this.gender,
    this.dateOfBirth,
    this.parentPhone,
    this.parentName,
    this.notes,
  });

  String get fullName => '$lastName $firstName';

  Map<String, dynamic> toMap() {
    return {
      'id': id,
      'classId': classId,
      'academicYearId': academicYearId,
      'firstName': firstName,
      'lastName': lastName,
      'studentNumber': studentNumber,
      'gender': gender,
      'dateOfBirth': dateOfBirth,
      'parentPhone': parentPhone,
      'parentName': parentName,
      'notes': notes,
    };
  }

  factory Student.fromMap(Map<String, dynamic> map, String docId) {
    return Student(
      id: docId,
      classId: map['classId'] ?? '',
      academicYearId: map['academicYearId'] ?? '',
      firstName: map['firstName'] ?? '',
      lastName: map['lastName'] ?? '',
      studentNumber: map['studentNumber'] ?? '',
      gender: map['gender'] ?? 'male',
      dateOfBirth: map['dateOfBirth'],
      parentPhone: map['parentPhone'],
      parentName: map['parentName'],
      notes: map['notes'],
    );
  }
}
`,
    },
    'calculation_service.dart': {
      title: 'lib/services/calculation_service.dart',
      lang: 'dart',
      code: `import '../models/student.dart';
import '../models/grade.dart';
import '../models/assessment.dart';
import '../models/attendance.dart';

class StudentMetrics {
  final double gpa;
  final int rank;
  final int totalStudents;
  final double attendanceRate;
  final int totalAbsences;
  final bool isPassing;
  final String statusLabel;

  StudentMetrics({
    required this.gpa,
    required this.rank,
    required this.totalStudents,
    required this.attendanceRate,
    required this.totalAbsences,
    required this.isPassing,
    required this.statusLabel,
  });
}

class CalculationService {
  /// Calculates GPA with weighted coefficients
  static double calculateStudentGpa(
    String studentId,
    List<Assessment> assessments,
    List<Grade> grades,
  ) {
    double totalWeighted = 0;
    double totalCoeff = 0;

    for (var assessment in assessments) {
      final grade = grades.firstWhere(
        (g) => g.studentId == studentId && g.assessmentId == assessment.id,
        orElse: () => Grade.empty(),
      );

      if (grade.score >= 0) {
        final normalized = (grade.score / assessment.maxScore) * 20.0;
        totalWeighted += normalized * assessment.coefficient;
        totalCoeff += assessment.coefficient;
      }
    }

    if (totalCoeff == 0) return 0.0;
    return totalWeighted / totalCoeff;
  }

  static String getStatusLabel(double gpa) {
    if (gpa >= 18) return 'ممتاز جداً (امتياز)';
    if (gpa >= 16) return 'ممتاز (لوحة شرف)';
    if (gpa >= 14) return 'جيد جداً (تهنئة)';
    if (gpa >= 12) return 'جيد (تشجيع)';
    if (gpa >= 10) return 'مقبول (ناجح)';
    if (gpa >= 8) return 'دون المتوسط (استدراك)';
    return 'ضعيف (يحتاج متابعة)';
  }
}
`,
    },
    'startio_ad_service.dart': {
      title: 'lib/services/ad_service.dart (Start.io)',
      lang: 'dart',
      code: `import 'package:startapp_sdk/startapp_sdk.dart';

class AdService {
  static final AdService instance = AdService._();
  AdService._();

  final StartAppSdk _sdk = StartAppSdk();
  StartAppInterstitialAd? _interstitialAd;
  bool _isInterstitialLoaded = false;
  int _actionCounter = 0;
  static const int actionThreshold = 3;

  Future<void> init() async {
    await _sdk.setTestAdsEnabled(true);
    _loadInterstitial();
  }

  void _loadInterstitial() {
    _sdk.loadInterstitialAd().then((ad) {
      _interstitialAd = ad;
      _isInterstitialLoaded = true;
    }).catchError((err) {
      _isInterstitialLoaded = false;
    });
  }

  void recordActionAndCheckAd() {
    _actionCounter++;
    if (_actionCounter >= actionThreshold && _isInterstitialLoaded) {
      _interstitialAd?.show();
      _actionCounter = 0;
      _loadInterstitial();
    }
  }
}
`,
    },
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const downloadAllFlutterCode = () => {
    let completeBundle = `/*
  Teacher Assistant - Flutter & Dart Complete Code Architecture
  Application Name: مساعد الأستاذ
  Target: Android / iOS / Desktop
*/\n\n`;

    Object.entries(flutterFiles).forEach(([filename, file]) => {
      completeBundle += `// ==========================================\n// FILE: ${file.title}\n// ==========================================\n\n${file.code}\n\n`;
    });

    const blob = new Blob([completeBundle], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'teacher_assistant_flutter_source_code.dart';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Top Banner */}
      <div className="bg-gradient-to-l from-indigo-900 via-slate-900 to-indigo-950 text-white rounded-3xl p-6 sm:p-8 shadow-xl relative overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-300 text-xs font-bold mb-3 border border-indigo-500/30">
            <Smartphone className="w-4 h-4" />
            <span>مشروع Flutter و Dart الأصلي (Android & iOS)</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-white">
            كود وبنية تطبيق Flutter
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 max-w-xl mt-1 leading-relaxed">
            تمت هيكلة المشروع وبناء منطق الأعمال 1:1 ليتوافق مع بنية Flutter الحديثة (Material 3، Firebase Realtime، Start.io، وProvider).
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={downloadAllFlutterCode}
            className="flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold shadow-lg shadow-indigo-500/25 transition-all cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>تحميل ملفات Dart و Flutter</span>
          </button>
        </div>
      </div>

      {/* Code Browser Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        
        {/* File Tree Selector */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-4 border border-slate-200 dark:border-slate-800 shadow-xs space-y-2">
          <span className="text-xs font-bold text-slate-400 px-3 uppercase tracking-wider block mb-2">
            ملفات المشروع (Project Tree)
          </span>

          {Object.entries(flutterFiles).map(([key, file]) => (
            <button
              key={key}
              onClick={() => setSelectedFile(key)}
              className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs font-bold text-right transition-all cursor-pointer ${
                selectedFile === key
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              <FileCode className="w-4 h-4 shrink-0" />
              <span className="truncate font-mono">{key}</span>
            </button>
          ))}

          <div className="pt-4 mt-4 border-t border-slate-100 dark:border-slate-800 text-[11px] text-slate-400 p-2 leading-relaxed">
            💡 يمكنك تشغيل المشروع مباشرة على أجهزة Android و iOS عبر أمر:
            <code className="block mt-1 p-1.5 rounded-lg bg-slate-900 text-emerald-400 font-mono text-[10px] dir-ltr text-left">
              flutter run -d android
            </code>
          </div>
        </div>

        {/* Code Viewer */}
        <div className="lg:col-span-3 bg-slate-950 text-slate-100 rounded-3xl border border-slate-800 shadow-xl overflow-hidden flex flex-col">
          {/* Editor Header */}
          <div className="flex items-center justify-between px-5 py-3.5 bg-slate-900/90 border-b border-slate-800 text-xs">
            <div className="flex items-center gap-2 font-mono text-indigo-400 font-bold">
              <Code2 className="w-4 h-4" />
              <span>{flutterFiles[selectedFile]?.title}</span>
            </div>

            <button
              onClick={() => copyToClipboard(flutterFiles[selectedFile]?.code || '')}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs transition-colors cursor-pointer"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'تم النسخ' : 'نسخ الكود'}</span>
            </button>
          </div>

          {/* Code Content */}
          <div className="p-5 overflow-x-auto flex-1 font-mono text-xs leading-relaxed max-h-[500px]">
            <pre className="text-slate-300">
              <code>{flutterFiles[selectedFile]?.code}</code>
            </pre>
          </div>
        </div>

      </div>
    </div>
  );
};
