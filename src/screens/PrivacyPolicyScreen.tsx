import React from 'react';
import { 
  ShieldCheck, 
  Lock, 
  Cookie, 
  Eye, 
  UserCheck, 
  FileText, 
  Mail, 
  ArrowRight,
  Database,
  Globe
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { GoogleAdSenseBanner } from '../components/GoogleAdSenseBanner';

export const PrivacyPolicyScreen: React.FC = () => {
  const { setActiveScreen } = useApp();

  return (
    <div className="space-y-6 max-w-4xl mx-auto pb-12 animate-in fade-in duration-200">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-slate-900 p-5 sm:p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center shrink-0 border border-indigo-100 dark:border-indigo-900/40 shadow-xs">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight">
              سياسة الخصوصية وحماية البيانات
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5">
              تاريخ آخر تحديث: 24 أوت 2026 | متوافقة مع معايير Google AdSense و GDPR
            </p>
          </div>
        </div>

        <button
          onClick={() => setActiveScreen('dashboard')}
          className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-bold transition-colors cursor-pointer"
        >
          <ArrowRight className="w-4 h-4" />
          <span>العودة للرئيسية</span>
        </button>
      </div>

      {/* AdSense Placement */}
      <GoogleAdSenseBanner locationLabel="سياسة الخصوصية" />

      {/* Main Content Card */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-sm space-y-8 text-slate-700 dark:text-slate-300 leading-relaxed text-sm">
        
        {/* Section 1: مقدمة */}
        <section className="space-y-3">
          <h2 className="text-base sm:text-lg font-black text-slate-900 dark:text-white flex items-center gap-2 pb-2 border-b border-slate-100 dark:border-slate-800">
            <Lock className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
            <span>1. التزامنا بالخصوصية والشفافية</span>
          </h2>
          <p>
            نحن في منصة <strong>مساعد الأستاذ (Teacher Assistant)</strong> نولي سرية وخصوصية بيانات الأساتذة، المعلمين، والتلاميذ أهمية بالغة وقصوى. تم تصميم هذه السياسة لتوضيح كيفية جمع واستخدام وحماية المعلومات عند استخدامك لتطبيقنا وموقعنا الإلكتروني، بما يتوافق مع القوانين الدولية لحماية البيانات (GDPR و CCPA) وسياسات ناشري <strong>Google AdSense</strong>.
          </p>
        </section>

        {/* Section 2: بيانات التلاميذ والأساتذة */}
        <section className="space-y-3">
          <h2 className="text-base sm:text-lg font-black text-slate-900 dark:text-white flex items-center gap-2 pb-2 border-b border-slate-100 dark:border-slate-800">
            <Database className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
            <span>2. البيانات التي يتم التعامل معها في المنصة</span>
          </h2>
          <ul className="list-disc list-inside space-y-1.5 text-xs sm:text-sm pl-2">
            <li><strong>بيانات حساب الأستاذ:</strong> الاسم، البريد الإلكتروني، المؤسسة التعليمية، والمادة التدريسية.</li>
            <li><strong>البيانات البيداغوجية:</strong> قوائم الأقسام، أسماء التلاميذ، أرقام التسجيل، سجلات الحضور والغياب، العلامات، والملاحظات التربوية.</li>
            <li><strong>التخزين المشفر والأوفلاين:</strong> يتم تخزين هذه البيانات محلياً على جهازك بواسطة LocalStorage وقواعد بيانات Firebase السحابية الآمنة، ولا يتم مشاركة أي سجلات دراسية أو نتائج تلاميذ مع أي طرف ثالث تجاري.</li>
          </ul>
        </section>

        {/* Section 3: ملفات تعريف الارتباط وإعلانات Google AdSense */}
        <section className="space-y-3 p-4 rounded-xl bg-indigo-50/60 dark:bg-indigo-950/30 border border-indigo-100 dark:border-indigo-900/40">
          <h2 className="text-base sm:text-lg font-black text-indigo-900 dark:text-indigo-200 flex items-center gap-2 pb-2 border-b border-indigo-200/60 dark:border-indigo-800/60">
            <Cookie className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
            <span>3. إعلانات Google AdSense وملفات تعريف الارتباط (Cookies)</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300">
            تستعين منصتنا بشركاء إعلانيين خارجيين، وفي مقدمتهم <strong>Google (برنامج Google AdSense)</strong>، لعرض الإعلانات عند زيارة الموقع:
          </p>
          <ul className="list-disc list-inside space-y-2 text-xs sm:text-sm text-slate-700 dark:text-slate-300 pl-2">
            <li>
              <strong>ملف تعريف الارتباط DART من Google:</strong> تستخدم Google ملفات تعريف الارتباط لعرض الإعلانات للمستخدمين استناداً إلى زياراتهم لمنصتنا ومواقع أخرى على شبكة الإنترنت.
            </li>
            <li>
              <strong>تعطيل الإعلانات المخصصة:</strong> يمكن للمستخدمين اختيار إلغاء استخدام ملف تعريف ارتباط DART بزيارة <a href="https://policies.google.com/technologies/ads" target="_blank" rel="noopener noreferrer" className="text-indigo-600 dark:text-indigo-400 underline font-bold">سياسة خصوصية إعلانات Google وشبكة المحتوى</a>.
            </li>
            <li>
              <strong>شركاء الإعلانات الخارجية:</strong> قد تقوم خوادم الإعلانات أو شبكات الإعلانات التابعة لجهات خارجية باستخدام تقنيات مثل ملفات تعريف الارتباط، جافا سكريبت، أو إشارات الويب في إعلاناتها ورابطها التي تظهر على موقعنا. يتم إرسالها مباشرة إلى متصفحك.
            </li>
          </ul>
        </section>

        {/* Section 4: ملفات السجل Log Files */}
        <section className="space-y-3">
          <h2 className="text-base sm:text-lg font-black text-slate-900 dark:text-white flex items-center gap-2 pb-2 border-b border-slate-100 dark:border-slate-800">
            <FileText className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
            <span>4. ملفات السجل (Log Files)</span>
          </h2>
          <p className="text-xs sm:text-sm">
            شأنها شأن معظم خوادم المواقع الرقمية، تستخدم منصة مساعد الأستاذ ملفات السجل لتحليل الاتجاهات، إدارة النظام، وتتبع حركة التنقل لغرض تحسين الأداء التقني. هذه المعلومات تشمل عناوين بروتوكول الإنترنت (IP)، نوع المتصفح، ومزود خدمة الإنترنت (ISP). هذه البيانات غير مرتبطة بأي معلومات شخصية تحدد هويتك.
          </p>
        </section>

        {/* Section 5: حقوق المستخدم GDPR و CCPA */}
        <section className="space-y-3">
          <h2 className="text-base sm:text-lg font-black text-slate-900 dark:text-white flex items-center gap-2 pb-2 border-b border-slate-100 dark:border-slate-800">
            <UserCheck className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
            <span>5. حقوقك في حماية البيانات (GDPR / CCPA)</span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/80 dark:border-slate-700/60">
              <strong className="text-slate-900 dark:text-white block mb-1">حق الوصول والتصدير:</strong>
              يحق لك في أي وقت تصدير كافة بيانات تلاميذك وعلاماتك بصيغ PDF أو Excel أو JSON.
            </div>
            <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/80 dark:border-slate-700/60">
              <strong className="text-slate-900 dark:text-white block mb-1">حق الحذف النهائي:</strong>
              يمكنك حذف حسابك وسجلات تلاميذك بشكل نهائي وغير قابل للاسترجاع بضغطة زر من صفحة الإعدادات.
            </div>
          </div>
        </section>

        {/* Section 6: تواصل معنا */}
        <section className="space-y-3 pt-4 border-t border-slate-100 dark:border-slate-800">
          <h2 className="text-base sm:text-lg font-black text-slate-900 dark:text-white flex items-center gap-2">
            <Mail className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
            <span>6. الاستفسارات والاتصال بمسؤول الخصوصية</span>
          </h2>
          <p className="text-xs sm:text-sm">
            إذا كانت لديك أية أسئلة بخصوص سياسة الخصوصية أو ممارسات موقعنا، يرجى التواصل معنا مباشرة عبر صفحة <button onClick={() => setActiveScreen('contact')} className="text-indigo-600 dark:text-indigo-400 underline font-bold">اتصل بنا</button> أو عبر البريد الإلكتروني: <code className="font-mono text-indigo-600 dark:text-indigo-400">privacy@teacher-assistant.app</code>.
          </p>
        </section>

      </div>
    </div>
  );
};
