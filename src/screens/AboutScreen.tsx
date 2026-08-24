import React from 'react';
import { 
  Info, 
  Sparkles, 
  Target, 
  Heart, 
  CheckCircle2, 
  ArrowRight,
  BookOpen,
  Award,
  GraduationCap
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { GoogleAdSenseBanner } from '../components/GoogleAdSenseBanner';

export const AboutScreen: React.FC = () => {
  const { setActiveScreen } = useApp();

  return (
    <div className="space-y-6 max-w-4xl mx-auto pb-12 animate-in fade-in duration-200">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-slate-900 p-5 sm:p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center shrink-0 border border-indigo-100 dark:border-indigo-900/40 shadow-xs">
            <Info className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight">
              عن تطبيق مساعد الأستاذ
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5">
              رؤيتنا التربوية ورسالتنا في خدمة الأسرة التعليمية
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
      <GoogleAdSenseBanner locationLabel="عن التطبيق" />

      {/* Main Content */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-sm space-y-8 text-slate-700 dark:text-slate-300 leading-relaxed text-sm">
        
        {/* Mission Statement */}
        <div className="p-6 rounded-2xl bg-gradient-to-br from-indigo-50 via-white to-purple-50 dark:from-slate-800 dark:via-slate-800/80 dark:to-indigo-950/30 border border-indigo-100 dark:border-indigo-900/30">
          <h2 className="text-lg font-black text-indigo-900 dark:text-indigo-200 flex items-center gap-2 mb-3">
            <Target className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
            <span>رسالتنا وأهدافنا البيداغوجية</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
            تم تطوير <strong>مساعد الأستاذ (Teacher Assistant)</strong> كمنصة متخصصة مستقلة تهدف إلى تمكين المعلمين والأساتذة من التفرغ لمهمتهم التربوية النبيلة، عبر رقمنة وتبسيط كافة المهام الروتينية الشاقة: إدارة كشوف النقاط، متابعة الغيابات، كشف التلاميذ المتعثرين وتقديم خطط دعم بيداغوجي فردية وجماعية، وتوليد تقارير إحصائية دقيقة بضغطة زر.
          </p>
        </div>

        {/* Core Pillars Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30 space-y-2">
            <div className="w-9 h-9 rounded-lg bg-indigo-100 dark:bg-indigo-900/40 text-indigo-600 dark:text-indigo-400 flex items-center justify-center font-bold">
              <GraduationCap className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-slate-900 dark:text-white text-sm">
              توافق مع المنظومة التربوية
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              تطبيق دقيق لمعايير التنقيط والمعاملات والفصول المعتمدة في قطاع التربية والتعليم.
            </p>
          </div>

          <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30 space-y-2">
            <div className="w-9 h-9 rounded-lg bg-emerald-100 dark:bg-emerald-900/40 text-emerald-600 dark:text-emerald-400 flex items-center justify-center font-bold">
              <Sparkles className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-slate-900 dark:text-white text-sm">
              العمل أوفلاين وسحابياً
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              إمكانية تسجيل العلامات وحضور الحصص دون الحاجة للإنترنت، مع مزامنة سحابية آمنة.
            </p>
          </div>

          <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30 space-y-2">
            <div className="w-9 h-9 rounded-lg bg-purple-100 dark:bg-purple-900/40 text-purple-600 dark:text-purple-400 flex items-center justify-center font-bold">
              <Award className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-slate-900 dark:text-white text-sm">
              تحليلات بيداغوجية فورية
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              لوحة شرف تلقائية، واكتشاف فوري للتلاميذ المحتاجين للدعم مع توصيات مخصصة.
            </p>
          </div>
        </div>

        {/* Quality Standards */}
        <section className="space-y-3 pt-2">
          <h2 className="text-base sm:text-lg font-black text-slate-900 dark:text-white flex items-center gap-2 pb-2 border-b border-slate-100 dark:border-slate-800">
            <CheckCircle2 className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
            <span>معايير الجودة والمحتوى في المنصة</span>
          </h2>
          <p className="text-xs sm:text-sm leading-relaxed">
            تحرص المنصة على تقديم قيمة تعليمية حقيقية وتحديث مستمر للمحتوى وفق التوجيهات الرسمية الصادرة عن المفتشيات البيداغوجية، مع التزام تام بسياسات النزاهة والمحتوى عالي القيمة لبرنامج <strong>Google AdSense</strong>.
          </p>
        </section>

      </div>
    </div>
  );
};
