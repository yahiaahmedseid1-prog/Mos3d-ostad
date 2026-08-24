import React from 'react';
import { 
  FileText, 
  CheckCircle2, 
  AlertTriangle, 
  Scale, 
  ArrowRight,
  HelpCircle
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { GoogleAdSenseBanner } from '../components/GoogleAdSenseBanner';

export const TermsScreen: React.FC = () => {
  const { setActiveScreen } = useApp();

  return (
    <div className="space-y-6 max-w-4xl mx-auto pb-12 animate-in fade-in duration-200">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-slate-900 p-5 sm:p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center shrink-0 border border-indigo-100 dark:border-indigo-900/40 shadow-xs">
            <Scale className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight">
              شروط وأحكام الاستخدام
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5">
              الشروط المنظمة لاستخدام منصة مساعد الأستاذ التعليمية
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

      {/* AdSense Banner */}
      <GoogleAdSenseBanner locationLabel="شروط الاستخدام" />

      {/* Content */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-sm space-y-7 text-slate-700 dark:text-slate-300 leading-relaxed text-sm">
        
        <section className="space-y-3">
          <h2 className="text-base sm:text-lg font-black text-slate-900 dark:text-white flex items-center gap-2 pb-2 border-b border-slate-100 dark:border-slate-800">
            <CheckCircle2 className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
            <span>1. قبول الشروط والأحكام</span>
          </h2>
          <p>
            باستخدامك لمنصة وتطبيق <strong>مساعد الأستاذ</strong>، فإنك توافق التزاماً كاملاً بهذه الشروط والأحكام. إذا كنت لا توافق على أي بند منها، فيرجى التوقف عن استخدام المنصة. صُممت هذه الخدمة لتسهيل العمل التربوي والإداري للأساتذة والمعلمين وفق الضوابط الأخلاقية والمهنية.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-base sm:text-lg font-black text-slate-900 dark:text-white flex items-center gap-2 pb-2 border-b border-slate-100 dark:border-slate-800">
            <FileText className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
            <span>2. طبيعة الخدمة والترخيص</span>
          </h2>
          <p>
            تمنح المنصة الأستاذ ترخيصاً شخصياً وغير حصري لاستخدام الأدوات البيداغوجية، حساب المعدلات، تنظيم الدفاتر، وطباعة كشوف النقاط. المنصة مجانية ومدعومة بإعلانات <strong>Google AdSense</strong> الرسمية للحفاظ على استمرارية الخوادم وتطوير المميزات.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-base sm:text-lg font-black text-slate-900 dark:text-white flex items-center gap-2 pb-2 border-b border-slate-100 dark:border-slate-800">
            <AlertTriangle className="w-5 h-5 text-amber-500" />
            <span>3. مسؤولية إدخال البيانات ودقتها</span>
          </h2>
          <p>
            يتحمل الأستاذ أو المستخدم المسؤولية الكاملة عن صحة العلامات، سجلات الغياب، والملاحظات المدخلة في حسابه. توفر المنصة خوارزميات حسابية دقيقة متوافقة مع المناهج الرسمية، ولكن يقع على عاتق الأستاذ مراجعة الكشوف النهائية قبل اعتمادها رسمياً لدى إدارة المؤسسة.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-base sm:text-lg font-black text-slate-900 dark:text-white flex items-center gap-2 pb-2 border-b border-slate-100 dark:border-slate-800">
            <HelpCircle className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
            <span>4. الملكية الفكرية والعلامات التجارية</span>
          </h2>
          <p>
            كافة الأكواد البرمجية، التصاميم البصرية، وشاشات المنصة محمية بموجب قوانين الملكية الفكرية. لا يجوز استنساخ أو إعادة بيع الكود دون إذن خطي مسبق.
          </p>
        </section>

      </div>
    </div>
  );
};
