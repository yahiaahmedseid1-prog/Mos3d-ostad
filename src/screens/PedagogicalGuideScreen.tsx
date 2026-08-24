import React, { useState } from 'react';
import { 
  BookOpen, 
  Calculator, 
  GraduationCap, 
  Award, 
  HelpCircle, 
  ArrowRight,
  Layers,
  Sparkles,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { GoogleAdSenseBanner } from '../components/GoogleAdSenseBanner';

export const PedagogicalGuideScreen: React.FC = () => {
  const { setActiveScreen } = useApp();
  const [activeTab, setActiveTab] = useState<'coefficients' | 'gpaRules' | 'remedial' | 'evalGrid'>('coefficients');

  return (
    <div className="space-y-6 max-w-5xl mx-auto pb-12 animate-in fade-in duration-200">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-slate-900 p-5 sm:p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center shrink-0 border border-indigo-100 dark:border-indigo-900/40 shadow-xs">
            <BookOpen className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight">
              الدليل البيداغوجي وسلم التنقيط والمعاملات
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5">
              مرجع تقني وبيداغوجي شامل لحساب المعدلات والتقويم المستمر وبطاقات المعالجة التربوية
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
      <GoogleAdSenseBanner locationLabel="الدليل البيداغوجي" />

      {/* Nav Tabs */}
      <div className="flex flex-wrap items-center gap-2 bg-white dark:bg-slate-900 p-2 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs">
        <button
          onClick={() => setActiveTab('coefficients')}
          className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
            activeTab === 'coefficients'
              ? 'bg-indigo-600 text-white shadow-xs'
              : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
        >
          <Calculator className="w-4 h-4" />
          <span>معاملات الأطوار التعليمية</span>
        </button>

        <button
          onClick={() => setActiveTab('gpaRules')}
          className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
            activeTab === 'gpaRules'
              ? 'bg-indigo-600 text-white shadow-xs'
              : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
        >
          <GraduationCap className="w-4 h-4" />
          <span>قواعد احتساب المعدل الفصلي والسنوي</span>
        </button>

        <button
          onClick={() => setActiveTab('evalGrid')}
          className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
            activeTab === 'evalGrid'
              ? 'bg-indigo-600 text-white shadow-xs'
              : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
        >
          <Layers className="w-4 h-4" />
          <span>شبكة معايير التقويم المستمر (1-5)</span>
        </button>

        <button
          onClick={() => setActiveTab('remedial')}
          className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
            activeTab === 'remedial'
              ? 'bg-indigo-600 text-white shadow-xs'
              : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
        >
          <HelpCircle className="w-4 h-4" />
          <span>بروتوكول المعالجة البيداغوجية والدعم</span>
        </button>
      </div>

      {/* Tab 1: سلم المعاملات */}
      {activeTab === 'coefficients' && (
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-sm space-y-6 text-xs sm:text-sm">
          <div className="border-b border-slate-100 dark:border-slate-800 pb-3">
            <h3 className="text-base font-black text-slate-900 dark:text-white">
              جدول المعاملات المعتمد في التعليم المتوسط والثانوي
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              توزع المعاملات الرسمية للأنشطة والتقويمات والفروض والاختبارات الفردية
            </p>
          </div>

          <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
            <table className="w-full text-right border-collapse">
              <thead className="bg-slate-50 dark:bg-slate-800/60 text-slate-700 dark:text-slate-300 font-bold border-b border-slate-200 dark:border-slate-800">
                <tr>
                  <th className="p-3">نوع التقييم البيداغوجي</th>
                  <th className="p-3">العلامة القصوى</th>
                  <th className="p-3">المعامل الافتراضي</th>
                  <th className="p-3">الوزن في المعدل الفصلي</th>
                  <th className="p-3">التوجيه البيداغوجي</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                <tr className="hover:bg-slate-50/50 dark:hover:bg-slate-800/30">
                  <td className="p-3 font-bold text-slate-900 dark:text-white">التقويم المستمر (المراقبة والمشاركة)</td>
                  <td className="p-3 font-mono">20 / 20</td>
                  <td className="p-3 font-mono">1</td>
                  <td className="p-3 text-indigo-600 dark:text-indigo-400 font-bold">25%</td>
                  <td className="p-3 text-slate-500">يشمل الانضباط، الواجبات، والمشاريع الفردية</td>
                </tr>
                <tr className="hover:bg-slate-50/50 dark:hover:bg-slate-800/30">
                  <td className="p-3 font-bold text-slate-900 dark:text-white">الفرض المحروس الأول</td>
                  <td className="p-3 font-mono">20 / 20</td>
                  <td className="p-3 font-mono">1</td>
                  <td className="p-3 text-indigo-600 dark:text-indigo-400 font-bold">25%</td>
                  <td className="p-3 text-slate-500">يقيس استيعاب الكفاءات الجزئية للمقطع الأول</td>
                </tr>
                <tr className="hover:bg-slate-50/50 dark:hover:bg-slate-800/30">
                  <td className="p-3 font-bold text-slate-900 dark:text-white">الفرض المحروس الثاني (إن وجد)</td>
                  <td className="p-3 font-mono">20 / 20</td>
                  <td className="p-3 font-mono">1</td>
                  <td className="p-3 text-indigo-600 dark:text-indigo-400 font-bold">25%</td>
                  <td className="p-3 text-slate-500">يُحسب متوسط الفرضين في المواد الأساسية</td>
                </tr>
                <tr className="hover:bg-slate-50/50 dark:hover:bg-slate-800/30 bg-indigo-50/20 dark:bg-indigo-950/10">
                  <td className="p-3 font-bold text-indigo-900 dark:text-indigo-200">الاختبار الفصلي الشامل</td>
                  <td className="p-3 font-mono">20 / 20</td>
                  <td className="p-3 font-mono font-bold text-indigo-600 dark:text-indigo-400">2 (مضاعف)</td>
                  <td className="p-3 text-indigo-600 dark:text-indigo-400 font-bold">50%</td>
                  <td className="p-3 text-slate-500">يقيس إدماج المكتسبات الشاملة للفصل الدراسي</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab 2: قواعد المعدل */}
      {activeTab === 'gpaRules' && (
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-sm space-y-6 text-xs sm:text-sm">
          <div className="border-b border-slate-100 dark:border-slate-800 pb-3">
            <h3 className="text-base font-black text-slate-900 dark:text-white">
              الصيغة الرياضية المعتمدة لحساب معدل المادة والفصل
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              كيف تقوم خوارزمية المنصة باحتساب معدل التلميذ تلقائياً
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-4">
            <h4 className="font-bold text-slate-900 dark:text-white text-sm">
              قانون حساب المعدل الفصلي للمادة:
            </h4>
            <div className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 font-mono text-center text-xs sm:text-sm text-indigo-600 dark:text-indigo-400 font-bold">
              معدل المادة = [ (علامة التقويم المستمر + علامة الفرض) / 2 + (علامة الاختبار × 2) ] ÷ 3
            </div>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-xs">
              في حالة وجود فرضين، يتم حساب متوسط الفرضين أولاً قبل جمعه مع التقويم المستمر. يتم تقريب النتيجة النهائية إلى أقرب جزء من مئة (0.01) لضمان أعلى معايير العدالة التربوية.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
            <div className="p-3 rounded-xl border border-emerald-200 dark:border-emerald-800 bg-emerald-50/50 dark:bg-emerald-950/20 text-center">
              <span className="text-[10px] font-bold text-emerald-700 dark:text-emerald-300 block">لوحة الشرف (امتياز)</span>
              <strong className="text-sm font-black text-emerald-800 dark:text-emerald-200">16.00 - 20.00</strong>
            </div>
            <div className="p-3 rounded-xl border border-blue-200 dark:border-blue-800 bg-blue-50/50 dark:bg-blue-950/20 text-center">
              <span className="text-[10px] font-bold text-blue-700 dark:text-blue-300 block">تشجيع (جيد جداً)</span>
              <strong className="text-sm font-black text-blue-800 dark:text-blue-200">14.00 - 15.99</strong>
            </div>
            <div className="p-3 rounded-xl border border-indigo-200 dark:border-indigo-800 bg-indigo-50/50 dark:bg-indigo-950/20 text-center">
              <span className="text-[10px] font-bold text-indigo-700 dark:text-indigo-300 block">تهنئة (جيد)</span>
              <strong className="text-sm font-black text-indigo-800 dark:text-indigo-200">12.00 - 13.99</strong>
            </div>
            <div className="p-3 rounded-xl border border-rose-200 dark:border-rose-800 bg-rose-50/50 dark:bg-rose-950/20 text-center">
              <span className="text-[10px] font-bold text-rose-700 dark:text-rose-300 block">بحاجة إلى دعم ومعالجة</span>
              <strong className="text-sm font-black text-rose-800 dark:text-rose-200">أقل من 10.00</strong>
            </div>
          </div>
        </div>
      )}

      {/* Tab 3: شبكة معايير التقويم */}
      {activeTab === 'evalGrid' && (
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-sm space-y-6 text-xs sm:text-sm">
          <div className="border-b border-slate-100 dark:border-slate-800 pb-3">
            <h3 className="text-base font-black text-slate-900 dark:text-white">
              شبكة المعايير المعتمدة في التقييم الشامل (مقياس 1 إلى 5)
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              كيفية تقدير الدرجات السلوكية والمعرفية في شاشة التقييم الشامل
            </p>
          </div>

          <div className="space-y-3">
            {[
              { score: '5 / 5', title: 'ممتاز / كفاءة تامة', desc: 'أداء منتظم، التزام تام بإحضار الأدوات وإنجاز الواجبات، مشاركة إيجابية فعالة واستيعاب سريع للمفاهيم.' },
              { score: '4 / 5', title: 'جيد جداً / كفاءة مقبولة جداً', desc: 'مستوى متميز مع هفوات نادرة في التركيز، حل معظم الواجبات بدقة والتفاعل الجيد في العمل الفوجي.' },
              { score: '3 / 5', title: 'متوسط / كفاءة في طور الاكتساب', desc: 'مشاركة موسمية، إنجاز جزئي للواجبات، يحتاج إلى تحفيز مستمر لمضاعفة الجهد ومتابعة أدق.' },
              { score: '2 / 5', title: 'دون المتوسط / صعوبات ملحوظة', desc: 'صعوبة في استيعاب التوجيهات، إهمال متكرر للواجبات، تشتت الانتباه داخل الحصة.' },
              { score: '1 / 5', title: 'ضعيف / تعثر حرج', desc: 'غياب شبه تام للمشاركة والانضباط، تراجع حاد في التحصيل يتطلب تدخل الولي الفوري وخطة معالجة خاصة.' },
            ].map((item, idx) => (
              <div key={idx} className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30 flex items-start gap-3">
                <span className="px-2.5 py-1 rounded-lg bg-indigo-100 dark:bg-indigo-900/50 text-indigo-700 dark:text-indigo-300 font-mono font-bold shrink-0">
                  {item.score}
                </span>
                <div>
                  <h4 className="font-bold text-slate-900 dark:text-white">{item.title}</h4>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 4: بروتوكول المعالجة */}
      {activeTab === 'remedial' && (
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-sm space-y-6 text-xs sm:text-sm">
          <div className="border-b border-slate-100 dark:border-slate-800 pb-3">
            <h3 className="text-base font-black text-slate-900 dark:text-white">
              بروتوكول المعالجة البيداغوجية للتلاميذ المتعثرين
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              خطوات تشخيص الخلل وبناء خطة علاجية مخصصة
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30 space-y-2">
              <span className="w-6 h-6 rounded-full bg-indigo-600 text-white font-bold flex items-center justify-center text-xs">1</span>
              <h4 className="font-bold text-slate-900 dark:text-white">التشخيص الدقيق لنوع التعثر</h4>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                التمييز بين التعثر المعرفي (نقص مفاهيمي)، التعثر المنهجي (سوء تنظيم الإجابة)، أو التعثر النفسي والسلوكي (الغياب المتكرر ونقص الدافعية).
              </p>
            </div>

            <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30 space-y-2">
              <span className="w-6 h-6 rounded-full bg-indigo-600 text-white font-bold flex items-center justify-center text-xs">2</span>
              <h4 className="font-bold text-slate-900 dark:text-white">تخصيص أفواج المعالجة المركزة</h4>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                تجميع التلاميذ الذين يشتركون في نفس الصعوبة ضمن ورشات عمل مصغرة لحل وضعيات علاجية متدرجة في الصعوبة.
              </p>
            </div>

            <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30 space-y-2">
              <span className="w-6 h-6 rounded-full bg-indigo-600 text-white font-bold flex items-center justify-center text-xs">3</span>
              <h4 className="font-bold text-slate-900 dark:text-white">إشراك أولياء الأمور</h4>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                إرسال استدعاءات وبطاقات متابعة فردية للأولياء عبر ميزة بطاقة التلميذ المتاحة في التطبيق لمتابعة الواجبات المنزلية.
              </p>
            </div>

            <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30 space-y-2">
              <span className="w-6 h-6 rounded-full bg-indigo-600 text-white font-bold flex items-center justify-center text-xs">4</span>
              <h4 className="font-bold text-slate-900 dark:text-white">إعادة التقويم وقياس الأثر</h4>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                إجراء تقويم بعدي مختصر للتأكد من زوال الصعوبة وتسجيل التحسن المحقق في بطاقة التقييم الفردية.
              </p>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
