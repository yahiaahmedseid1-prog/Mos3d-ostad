import React, { useState } from 'react';
import { 
  Settings, 
  User, 
  Database, 
  Megaphone, 
  ShieldCheck, 
  Save, 
  Check, 
  Download, 
  RefreshCw, 
  Moon, 
  Sun,
  School,
  Sparkles,
  FileCheck,
  ExternalLink,
  BookOpen,
  Info,
  Mail,
  FileText
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export const SettingsScreen: React.FC = () => {
  const { 
    user, 
    updateProfile, 
    adSenseConfig, 
    updateAdSenseConfig, 
    isOffline, 
    isSyncing,
    darkMode,
    setDarkMode,
    classes,
    students,
    assessments,
    grades,
    attendanceRecords,
    evaluations,
    academicYears,
    setActiveScreen
  } = useApp();

  // Profile fields
  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [subject, setSubject] = useState(user?.subject || '');
  const [school, setSchool] = useState(user?.school || '');

  // Google AdSense fields
  const [publisherId, setPublisherId] = useState(adSenseConfig.publisherId);
  const [adsEnabled, setAdsEnabled] = useState(adSenseConfig.adsEnabled);
  const [testMode, setTestMode] = useState(adSenseConfig.testMode);
  const [autoAds, setAutoAds] = useState(adSenseConfig.autoAdsEnabled);

  const [isSaved, setIsSaved] = useState(false);

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    await updateProfile({
      name,
      email,
      subject,
      school,
    });
    updateAdSenseConfig({
      publisherId,
      adsEnabled,
      testMode,
      autoAdsEnabled: autoAds,
    });
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 3000);
  };

  // Export full JSON Backup
  const handleExportBackup = () => {
    const backupData = {
      version: '2.5.0',
      timestamp: new Date().toISOString(),
      user,
      classes,
      students,
      assessments,
      grades,
      attendanceRecords,
      evaluations,
      academicYears,
      adSenseConfig,
    };

    const blob = new Blob([JSON.stringify(backupData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `teacher_assistant_backup_${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleResetCookieConsent = () => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('teacher_assistant_cookie_consent');
      window.location.reload();
    }
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
            الإعدادات وملف الأستاذ
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            تخصيص البيانات الشخصية، إعدادات Google AdSense، وسياسات الاستخدام والنسخ الاحتياطي.
          </p>
        </div>

        <button
          onClick={handleSaveProfile}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-2xl text-xs sm:text-sm font-bold shadow-lg transition-all cursor-pointer ${
            isSaved ? 'bg-emerald-600 text-white' : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-indigo-500/25'
          }`}
        >
          {isSaved ? <Check className="w-4 h-4" /> : <Save className="w-4 h-4" />}
          <span>{isSaved ? 'تم حفظ الإعدادات بنجاح' : 'حفظ جميع التغييرات'}</span>
        </button>
      </div>

      <form onSubmit={handleSaveProfile} className="space-y-6">
        
        {/* 1. Teacher Profile Card */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-5 sm:p-6 border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
          <div className="flex items-center gap-2 pb-3 border-b border-slate-100 dark:border-slate-800">
            <User className="w-5 h-5 text-indigo-600" />
            <h3 className="font-extrabold text-base text-slate-900 dark:text-white">
              بيانات الأستاذ والمؤسسة التربوية
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs sm:text-sm">
            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                الاسم واللقب <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="w-full px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white font-bold"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                المادة المدرسة <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                required
                className="w-full px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white font-bold"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                اسم المؤسسة التعليمية <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                value={school}
                onChange={(e) => setSchool(e.target.value)}
                required
                className="w-full px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white font-bold"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                البريد الإلكتروني
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white font-mono"
              />
            </div>
          </div>
        </div>

        {/* 2. Google AdSense Configuration (Replaced Start.io) */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-5 sm:p-6 border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800 gap-2">
            <div className="flex items-center gap-2">
              <Megaphone className="w-5 h-5 text-indigo-500" />
              <h3 className="font-extrabold text-base text-slate-900 dark:text-white">
                إعدادات Google AdSense وقبول الإعلانات
              </h3>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300 font-bold border border-emerald-200 dark:border-emerald-800 flex items-center gap-1">
                <FileCheck className="w-3.5 h-3.5" />
                ملف ads.txt متوفر
              </span>
            </div>
          </div>

          <div className="p-3.5 rounded-2xl bg-indigo-50/70 dark:bg-indigo-950/30 border border-indigo-100 dark:border-indigo-900/50 text-xs text-indigo-900 dark:text-indigo-200">
            <p className="font-bold mb-1">تعليمات قبول Google AdSense:</p>
            <ul className="list-disc list-inside space-y-1 text-slate-600 dark:text-slate-300">
              <li>تم وضع وتنسيق ملف <code className="font-mono bg-white dark:bg-slate-800 px-1 py-0.5 rounded border border-indigo-200">/ads.txt</code> في جذر المشروع.</li>
              <li>تم إدراج صفحات سياسة الخصوصية، شروط الاستخدام، من نحن، اتصل بنا، والدليل البيداغوجي.</li>
              <li>يرجى استبدال معرف الناشر الخاص بك أدناه <code className="font-mono bg-white dark:bg-slate-800 px-1 py-0.5 rounded border border-indigo-200">ca-pub-XXXXXXXXXXXXXXXX</code> بعد الموافقة في حساب AdSense.</li>
            </ul>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-xs sm:text-sm">
            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                معرف الناشر في Google AdSense (Publisher ID)
              </label>
              <input
                type="text"
                value={publisherId}
                onChange={(e) => setPublisherId(e.target.value)}
                placeholder="ca-pub-0000000000000000"
                className="w-full px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white font-mono font-bold"
              />
            </div>

            <div className="flex flex-col justify-center gap-2 pt-2">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={adsEnabled}
                  onChange={(e) => setAdsEnabled(e.target.checked)}
                  className="w-4 h-4 rounded text-indigo-600"
                />
                <span className="font-bold text-slate-700 dark:text-slate-300">تفعيل مساحات إعلانات AdSense</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={autoAds}
                  onChange={(e) => setAutoAds(e.target.checked)}
                  className="w-4 h-4 rounded text-indigo-600"
                />
                <span className="font-bold text-slate-700 dark:text-slate-300">تفعيل الإعلانات التلقائية (Auto Ads)</span>
              </label>
            </div>

            <div className="flex flex-col justify-center pt-2">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={testMode}
                  onChange={(e) => setTestMode(e.target.checked)}
                  className="w-4 h-4 rounded text-indigo-600"
                />
                <span className="font-bold text-slate-700 dark:text-slate-300">وضع الاختبار والعرض التجريبي (Test Mode)</span>
              </label>
              <button
                type="button"
                onClick={handleResetCookieConsent}
                className="mt-2 text-right text-xs text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer"
              >
                إعادة ضبط نافذة موافقة الكوكيز (GDPR Consent)
              </button>
            </div>
          </div>
        </div>

        {/* 3. Quick Links to Legal & Compliance Pages */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-5 sm:p-6 border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
          <div className="flex items-center gap-2 pb-3 border-b border-slate-100 dark:border-slate-800">
            <ShieldCheck className="w-5 h-5 text-emerald-600" />
            <h3 className="font-extrabold text-base text-slate-900 dark:text-white">
              الصفحات القانونية والامتثال لسياسات Google
            </h3>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 text-xs">
            <button
              type="button"
              onClick={() => setActiveScreen('guide')}
              className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-indigo-500 text-right transition-all group"
            >
              <BookOpen className="w-5 h-5 text-emerald-600 mb-2 group-hover:scale-110 transition-transform" />
              <div className="font-bold text-slate-800 dark:text-slate-200">الدليل البيداغوجي</div>
              <div className="text-[10px] text-slate-400">محتوى تربوي ثري</div>
            </button>

            <button
              type="button"
              onClick={() => setActiveScreen('privacy')}
              className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-indigo-500 text-right transition-all group"
            >
              <ShieldCheck className="w-5 h-5 text-indigo-600 mb-2 group-hover:scale-110 transition-transform" />
              <div className="font-bold text-slate-800 dark:text-slate-200">سياسة الخصوصية</div>
              <div className="text-[10px] text-slate-400">شاملة وموافقة لـ GDPR</div>
            </button>

            <button
              type="button"
              onClick={() => setActiveScreen('terms')}
              className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-indigo-500 text-right transition-all group"
            >
              <FileText className="w-5 h-5 text-amber-600 mb-2 group-hover:scale-110 transition-transform" />
              <div className="font-bold text-slate-800 dark:text-slate-200">شروط الاستخدام</div>
              <div className="text-[10px] text-slate-400">الضوابط والالتزامات</div>
            </button>

            <button
              type="button"
              onClick={() => setActiveScreen('about')}
              className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-indigo-500 text-right transition-all group"
            >
              <Info className="w-5 h-5 text-blue-600 mb-2 group-hover:scale-110 transition-transform" />
              <div className="font-bold text-slate-800 dark:text-slate-200">عن المنصة</div>
              <div className="text-[10px] text-slate-400">الرسالة والأهداف</div>
            </button>

            <button
              type="button"
              onClick={() => setActiveScreen('contact')}
              className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-indigo-500 text-right transition-all group"
            >
              <Mail className="w-5 h-5 text-rose-600 mb-2 group-hover:scale-110 transition-transform" />
              <div className="font-bold text-slate-800 dark:text-slate-200">اتصل بنا</div>
              <div className="text-[10px] text-slate-400">نموذج الدعم الفني</div>
            </button>
          </div>
        </div>

        {/* 4. Backup & Data Management */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-5 sm:p-6 border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
          <div className="flex items-center gap-2 pb-3 border-b border-slate-100 dark:border-slate-800">
            <Database className="w-5 h-5 text-emerald-600" />
            <h3 className="font-extrabold text-base text-slate-900 dark:text-white">
              النسخ الاحتياطي وتصدير قاعدة البيانات
            </h3>
          </div>

          <p className="text-xs text-slate-500 dark:text-slate-400">
            يمكنك حفظ نسخة احتياطية كاملة من جميع الأقسام، التلاميذ، العلامات، والحصص المسجلة بتنسيق JSON واسترجاعها في أي وقت.
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleExportBackup}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold cursor-pointer transition-colors shadow-xs"
            >
              <Download className="w-4 h-4" />
              <span>تحميل نسخة احتياطية كاملة (JSON)</span>
            </button>
          </div>
        </div>

      </form>
    </div>
  );
};

