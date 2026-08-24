import React from 'react';
import { 
  LayoutDashboard, 
  School, 
  Users, 
  CalendarCheck, 
  Award, 
  AlertCircle, 
  BarChart3, 
  FileText, 
  Settings, 
  CalendarRange, 
  ClipboardList,
  Flame,
  Code2,
  BookOpen,
  ShieldCheck,
  Info,
  Mail
} from 'lucide-react';
import { useApp } from '../context/AppContext';

interface SidebarProps {
  isMobileOpen?: boolean;
  onCloseMobile?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ isMobileOpen, onCloseMobile }) => {
  const { activeScreen, setActiveScreen, getStudentsNeedingSupport, getHonorStudents } = useApp();

  const supportCount = getStudentsNeedingSupport().length;
  const honorsCount = getHonorStudents().length;

  const menuItems = [
    { id: 'dashboard', label: 'لوحة التحكم', icon: LayoutDashboard, badge: null },
    { id: 'classes', label: 'الأقسام والفصول', icon: School, badge: null },
    { id: 'students', label: 'قائمة التلاميذ', icon: Users, badge: null },
    { id: 'attendance', label: 'الحضور والغياب', icon: CalendarCheck, badge: null },
    { id: 'grades', label: 'دفتر العلامات', icon: ClipboardList, badge: null },
    { id: 'evaluations', label: 'التقييم الشامل', icon: Award, badge: null },
    { id: 'honors', label: 'التلاميذ المتفوقون', icon: Flame, badge: honorsCount > 0 ? `${honorsCount}` : null, badgeColor: 'bg-amber-500 text-white' },
    { id: 'needsSupport', label: 'يحتاجون متابعة', icon: AlertCircle, badge: supportCount > 0 ? `${supportCount}` : null, badgeColor: 'bg-rose-500 text-white' },
    { id: 'statistics', label: 'الإحصائيات والرسوم', icon: BarChart3, badge: null },
    { id: 'reports', label: 'التقارير والكشوفات', icon: FileText, badge: null },
    { id: 'guide', label: 'الدليل البيداغوجي', icon: BookOpen, badge: 'جديد', badgeColor: 'bg-emerald-600 text-white' },
    { id: 'academicYears', label: 'السنوات الدراسية', icon: CalendarRange, badge: null },
    { id: 'flutterCode', label: 'كود تطبيق Flutter', icon: Code2, badge: 'AdMob', badgeColor: 'bg-indigo-600 text-white' },
    { id: 'settings', label: 'الإعدادات و AdSense', icon: Settings, badge: null },
  ];

  const policyItems = [
    { id: 'privacy', label: 'سياسة الخصوصية', icon: ShieldCheck },
    { id: 'about', label: 'عن المنصة', icon: Info },
    { id: 'contact', label: 'اتصل بنا', icon: Mail },
  ];

  const handleItemClick = (screenId: string) => {
    setActiveScreen(screenId);
    if (onCloseMobile) onCloseMobile();
  };

  return (
    <aside className="w-64 bg-white dark:bg-slate-900 border-l border-slate-200 dark:border-slate-800 flex flex-col h-[calc(100vh-4rem)] sticky top-16 select-none shrink-0">
      <div className="p-3 flex-1 overflow-y-auto space-y-1">
        <div className="px-3 py-2 text-[11px] font-bold tracking-wider text-slate-400 dark:text-slate-500 uppercase">
          القائمة الرئيسية
        </div>

        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeScreen === item.id;
          return (
            <button
              key={item.id}
              onClick={() => handleItemClick(item.id)}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all duration-150 cursor-pointer ${
                isActive
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-500/20 dark:bg-indigo-500'
                  : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/70'
              }`}
            >
              <div className="flex items-center gap-3">
                <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-slate-500 dark:text-slate-400'}`} />
                <span>{item.label}</span>
              </div>
              {item.badge && (
                <span
                  className={`text-[10px] px-2 py-0.5 rounded-full font-bold shadow-xs ${
                    item.badgeColor || 'bg-slate-200 text-slate-700 dark:bg-slate-700 dark:text-slate-200'
                  }`}
                >
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}

        <div className="pt-3 border-t border-slate-100 dark:border-slate-800">
          <div className="px-3 py-1.5 text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase">
            معلومات المنصة
          </div>
          {policyItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeScreen === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleItemClick(item.id)}
                className={`w-full flex items-center gap-2.5 px-3.5 py-2 rounded-lg text-xs font-medium transition-all ${
                  isActive
                    ? 'bg-slate-100 dark:bg-slate-800 text-indigo-600 dark:text-indigo-400 font-bold'
                    : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Quick Status Footer */}
      <div className="p-3 border-t border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50">
        <div className="p-3 rounded-xl bg-indigo-50 dark:bg-indigo-950/30 border border-indigo-100 dark:border-indigo-900/40 text-xs">
          <div className="flex items-center gap-2 text-indigo-700 dark:text-indigo-300 font-bold mb-1">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            تطبيق مساعد الأستاذ
          </div>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">
            جاهز للاستخدام وموافق لمعايير Google AdSense و AdMob.
          </p>
        </div>
      </div>
    </aside>
  );
};

