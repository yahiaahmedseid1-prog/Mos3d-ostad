import React from 'react';
import { 
  X, 
  LayoutDashboard, 
  Users, 
  UserSquare2, 
  UserCheck, 
  GraduationCap, 
  Award, 
  HelpCircle, 
  BarChart3, 
  FileSpreadsheet, 
  BookOpen, 
  ShieldCheck, 
  FileText, 
  Info, 
  Mail, 
  Settings, 
  Moon, 
  Sun, 
  Sparkles,
  Calendar,
  Layers
} from 'lucide-react';
import { useApp } from '../context/AppContext';

interface MobileDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export const MobileDrawer: React.FC<MobileDrawerProps> = ({ isOpen, onClose }) => {
  const { 
    activeScreen, 
    setActiveScreen, 
    user, 
    academicYears, 
    activeYearId, 
    setActiveYearId, 
    darkMode, 
    setDarkMode,
    classes
  } = useApp();

  if (!isOpen) return null;

  const navigateTo = (screen: string) => {
    setActiveScreen(screen);
    onClose();
  };

  const navSections = [
    {
      title: 'العمليات التعليمية',
      items: [
        { id: 'dashboard', label: 'لوحة التحكم والمؤشرات', icon: LayoutDashboard, badge: null },
        { id: 'classes', label: 'الأقسام والتفويج', icon: Users, badge: `${classes.length} أقسام` },
        { id: 'students', label: 'سجل التلاميذ والبطاقات', icon: UserSquare2, badge: null },
        { id: 'attendance', label: 'الحضور والغياب اليومي', icon: UserCheck, badge: null },
        { id: 'grades', label: 'دفتر التنقيط والفروض', icon: GraduationCap, badge: null },
        { id: 'evaluations', label: 'التقييم الشامل والملاحظات', icon: Layers, badge: null },
      ],
    },
    {
      title: 'المتابعة والتقارير',
      items: [
        { id: 'honors', label: 'لوحة الشرف والمتفوقين', icon: Award, badge: null },
        { id: 'needsSupport', label: 'التلاميذ بحاجة إلى دعم', icon: HelpCircle, badge: null },
        { id: 'statistics', label: 'الإحصائيات والرسوم البيانية', icon: BarChart3, badge: null },
        { id: 'reports', label: 'كشوف النقاط والتقارير (PDF/Excel)', icon: FileSpreadsheet, badge: null },
      ],
    },
    {
      title: 'المحتوى البيداغوجي والتوثيق',
      items: [
        { id: 'guide', label: 'الدليل البيداغوجي وسلم المعاملات', icon: BookOpen, badge: 'هام' },
        { id: 'academicYears', label: 'المواسم والسنوات الدراسية', icon: Calendar, badge: null },
      ],
    },
    {
      title: 'السياسات والمعلومات القانونية (AdSense)',
      items: [
        { id: 'privacy', label: 'سياسة الخصوصية وملفات الكوكيز', icon: ShieldCheck, badge: null },
        { id: 'terms', label: 'شروط وأحكام الاستخدام', icon: FileText, badge: null },
        { id: 'about', label: 'عن التطبيق والرسالة التربوية', icon: Info, badge: null },
        { id: 'contact', label: 'اتصل بنا والدعم الفني', icon: Mail, badge: null },
      ],
    },
    {
      title: 'النظام',
      items: [
        { id: 'settings', label: 'إعدادات المنصة وإعلانات AdSense', icon: Settings, badge: null },
      ],
    },
  ];

  return (
    <div className="fixed inset-0 z-50 md:hidden animate-in fade-in duration-200">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs transition-opacity" 
        onClick={onClose} 
      />

      {/* Drawer Panel */}
      <div className="fixed inset-y-0 right-0 w-[85%] max-w-sm bg-white dark:bg-slate-900 shadow-2xl flex flex-col z-10 border-l border-slate-200 dark:border-slate-800">
        
        {/* Header */}
        <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-gradient-to-r from-indigo-50/50 to-transparent dark:from-indigo-950/20">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center text-white font-bold shadow-md shadow-indigo-600/20">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 dark:text-white text-sm">
                مساعد الأستاذ
              </h3>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                {user ? `${user.name} - ${user.subject}` : 'المنصة التربوية'}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Academic Year Switcher for Mobile */}
        <div className="px-4 py-2.5 bg-slate-50 dark:bg-slate-800/50 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
          <span className="text-slate-500 dark:text-slate-400 font-medium">الموسم الدراسي:</span>
          <select
            value={activeYearId}
            onChange={(e) => setActiveYearId(e.target.value)}
            className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg px-2 py-1 text-xs font-semibold text-slate-800 dark:text-slate-200 focus:ring-1 focus:ring-indigo-500"
          >
            {academicYears.map((year) => (
              <option key={year.id} value={year.id}>
                {year.name} {year.isCurrent ? '(الحالي)' : ''}
              </option>
            ))}
          </select>
        </div>

        {/* Navigation List */}
        <div className="flex-1 overflow-y-auto p-3 space-y-4">
          {navSections.map((section, idx) => (
            <div key={idx} className="space-y-1">
              <h4 className="text-[11px] font-bold text-slate-600 dark:text-slate-400 px-3 uppercase tracking-wider">
                {section.title}
              </h4>
              <div className="space-y-0.5">
                {section.items.map((item) => {
                  const Icon = item.icon;
                  const isActive = activeScreen === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => navigateTo(item.id)}
                      className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs transition-all ${
                        isActive
                          ? 'bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 font-bold'
                          : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/60 font-medium'
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <Icon className={`w-4 h-4 ${isActive ? 'text-indigo-600 dark:text-indigo-400' : 'text-slate-400'}`} />
                        <span>{item.label}</span>
                      </div>
                      {item.badge && (
                        <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-indigo-100 dark:bg-indigo-900/50 text-indigo-700 dark:text-indigo-300">
                          {item.badge}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Footer Actions (Dark mode toggle + app version) */}
        <div className="p-3 border-t border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50 flex items-center justify-between">
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="flex items-center gap-2 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            {darkMode ? (
              <>
                <Sun className="w-4 h-4 text-amber-500" />
                <span>الوضع المضيء</span>
              </>
            ) : (
              <>
                <Moon className="w-4 h-4 text-indigo-500" />
                <span>الوضع الليلي</span>
              </>
            )}
          </button>

          <span className="text-[10px] text-slate-400">
            الإصدار 2.4.0 (AdSense Ready)
          </span>
        </div>

      </div>
    </div>
  );
};
