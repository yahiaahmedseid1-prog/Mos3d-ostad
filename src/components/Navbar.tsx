import React, { useState } from 'react';
import { 
  GraduationCap, 
  Moon, 
  Sun, 
  Bell, 
  Wifi, 
  WifiOff, 
  RefreshCw, 
  User, 
  LogOut, 
  Calendar,
  CheckCircle,
  AlertTriangle,
  Info,
  ChevronDown,
  Sparkles
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export const Navbar: React.FC = () => {
  const { 
    user, 
    logout, 
    darkMode, 
    setDarkMode, 
    isOffline, 
    isSyncing,
    academicYears,
    activeYearId,
    setActiveYearId,
    notifications,
    markNotificationRead,
    clearAllNotifications,
    setActiveScreen
  } = useApp();

  const [showNotifications, setShowNotifications] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);

  const unreadCount = notifications.filter((n) => !n.read).length;
  const currentYear = academicYears.find((y) => y.id === activeYearId) || academicYears[0];

  return (
    <header className="sticky top-0 z-40 bg-white/95 dark:bg-slate-900/95 backdrop-blur border-b border-slate-200 dark:border-slate-800 transition-colors shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        
        {/* Brand & Logo */}
        <div className="flex items-center gap-3">
          <div 
            onClick={() => setActiveScreen('dashboard')}
            className="flex items-center gap-2.5 cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 to-indigo-500 flex items-center justify-center text-white shadow-md shadow-indigo-500/20 group-hover:scale-105 transition-transform">
              <GraduationCap className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-extrabold text-lg sm:text-xl text-slate-900 dark:text-white tracking-tight">
                  مساعد الأستاذ
                </span>
                <span className="text-[10px] px-1.5 py-0.5 rounded-md bg-indigo-50 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300 font-bold border border-indigo-200 dark:border-indigo-800">
                  v2.5
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 hidden sm:block">
                Teacher Assistant Pro
              </p>
            </div>
          </div>
        </div>

        {/* Middle: Academic Year Selector & Status */}
        <div className="flex items-center gap-3">
          {/* Academic Year Picker */}
          <div className="relative flex items-center bg-slate-100 dark:bg-slate-800 rounded-xl px-2.5 py-1.5 border border-slate-200 dark:border-slate-700 text-xs sm:text-sm">
            <Calendar className="w-3.5 h-3.5 text-indigo-500 ml-1.5" />
            <span className="text-slate-500 dark:text-slate-400 ml-1 hidden md:inline">السنة:</span>
            <select
              value={activeYearId}
              onChange={(e) => setActiveYearId(e.target.value)}
              aria-label="السنة الدراسية"
              className="bg-transparent text-slate-800 dark:text-slate-200 font-bold focus:outline-none cursor-pointer pr-1"
            >
              {academicYears.map((year) => (
                <option key={year.id} value={year.id} className="dark:bg-slate-800">
                  {year.name} {year.isCurrent ? '(الحالية)' : ''}
                </option>
              ))}
            </select>
          </div>

          {/* Sync / Offline Pill */}
          <div className="hidden lg:flex items-center">
            {isOffline ? (
              <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-amber-50 text-amber-700 border border-amber-200 dark:bg-amber-950/50 dark:text-amber-300 dark:border-amber-800">
                <WifiOff className="w-3.5 h-3.5" />
                وضع غير متصل (Offline)
              </span>
            ) : isSyncing ? (
              <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-200 dark:bg-blue-950/50 dark:text-blue-300 dark:border-blue-800 animate-pulse">
                <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                مزامنة Firebase...
              </span>
            ) : (
              <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200 dark:bg-emerald-950/50 dark:text-emerald-300 dark:border-emerald-800">
                <Wifi className="w-3.5 h-3.5" />
                متصل بـ Firebase
              </span>
            )}
          </div>
        </div>

        {/* Right Actions: Notifications, Theme, User */}
        <div className="flex items-center gap-2">
          
          {/* Notifications Trigger */}
          <div className="relative">
            <button
              onClick={() => setShowNotifications(!showNotifications)}
              className="p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors relative cursor-pointer"
              title="التنبيهات"
            >
              <Bell className="w-5 h-5" />
              {unreadCount > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-rose-500 text-white text-[10px] font-bold flex items-center justify-center ring-2 ring-white dark:ring-slate-900">
                  {unreadCount}
                </span>
              )}
            </button>

            {/* Notifications Dropdown */}
            {showNotifications && (
              <div className="absolute left-0 mt-2 w-80 sm:w-96 rounded-2xl bg-white dark:bg-slate-900 shadow-xl border border-slate-200 dark:border-slate-800 p-3 z-50 animate-in fade-in zoom-in-95">
                <div className="flex items-center justify-between pb-2 border-b border-slate-100 dark:border-slate-800 mb-2">
                  <span className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-1.5">
                    <Bell className="w-4 h-4 text-indigo-500" />
                    التنبيهات والإشعارات ({notifications.length})
                  </span>
                  {notifications.length > 0 && (
                    <button
                      onClick={clearAllNotifications}
                      className="text-[11px] text-slate-500 hover:text-rose-500 dark:text-slate-400"
                    >
                      مسح الكل
                    </button>
                  )}
                </div>

                <div className="max-h-72 overflow-y-auto space-y-2">
                  {notifications.length === 0 ? (
                    <p className="text-xs text-slate-400 text-center py-6">
                      لا توجد تنبيهات جديدة حالياً.
                    </p>
                  ) : (
                    notifications.map((notif) => (
                      <div
                        key={notif.id}
                        onClick={() => {
                          markNotificationRead(notif.id);
                          if (notif.actionScreen) setActiveScreen(notif.actionScreen);
                          setShowNotifications(false);
                        }}
                        className={`p-2.5 rounded-xl border text-xs cursor-pointer transition-colors ${
                          notif.read
                            ? 'bg-slate-50 dark:bg-slate-800/40 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400'
                            : 'bg-indigo-50/50 dark:bg-indigo-950/30 border-indigo-200 dark:border-indigo-800/50 text-slate-800 dark:text-slate-200'
                        }`}
                      >
                        <div className="flex items-start gap-2">
                          {notif.type === 'warning' && <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />}
                          {notif.type === 'info' && <Info className="w-4 h-4 text-blue-500 shrink-0 mt-0.5" />}
                          {notif.type === 'success' && <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />}
                          <div className="flex-1">
                            <h4 className="font-bold text-xs">{notif.title}</h4>
                            <p className="mt-0.5 text-slate-600 dark:text-slate-300 line-clamp-2">
                              {notif.message}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Dark Mode Toggle */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
            title={darkMode ? 'الوضع الفاتح' : 'الوضع الليلي'}
          >
            {darkMode ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5 text-slate-700" />}
          </button>

          {/* User Profile Trigger */}
          <div className="relative">
            <button
              onClick={() => setShowUserMenu(!showUserMenu)}
              className="flex items-center gap-2 p-1.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
            >
              <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-600 text-white font-bold flex items-center justify-center text-xs shadow-xs">
                {user?.name ? user.name.slice(0, 1) : <User className="w-4 h-4" />}
              </div>
              <div className="hidden md:block text-right">
                <span className="block text-xs font-bold text-slate-900 dark:text-white leading-tight">
                  {user?.name || 'الأستاذ'}
                </span>
                <span className="block text-[10px] text-slate-500 dark:text-slate-400">
                  {user?.subject || 'مدرس'}
                </span>
              </div>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
            </button>

            {/* User Dropdown */}
            {showUserMenu && (
              <div className="absolute left-0 mt-2 w-56 rounded-2xl bg-white dark:bg-slate-900 shadow-xl border border-slate-200 dark:border-slate-800 p-2 z-50 animate-in fade-in">
                <div className="px-3 py-2 border-b border-slate-100 dark:border-slate-800">
                  <p className="text-xs font-bold text-slate-900 dark:text-white">{user?.name}</p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">{user?.email}</p>
                  <p className="text-[11px] text-indigo-600 dark:text-indigo-400 mt-0.5">{user?.school}</p>
                </div>
                
                <button
                  onClick={() => {
                    setActiveScreen('settings');
                    setShowUserMenu(false);
                  }}
                  className="w-full text-right px-3 py-2 text-xs font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-colors flex items-center gap-2 mt-1"
                >
                  <User className="w-4 h-4 text-slate-400" />
                  الملف الشخصي والإعدادات
                </button>

                <button
                  onClick={() => {
                    setActiveScreen('flutterCode');
                    setShowUserMenu(false);
                  }}
                  className="w-full text-right px-3 py-2 text-xs font-medium text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-950/40 rounded-xl transition-colors flex items-center gap-2"
                >
                  <Sparkles className="w-4 h-4 text-indigo-500" />
                  كود مشروع Flutter
                </button>

                <div className="my-1 border-t border-slate-100 dark:border-slate-800" />

                <button
                  onClick={() => {
                    setShowUserMenu(false);
                    logout();
                  }}
                  className="w-full text-right px-3 py-2 text-xs font-medium text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 rounded-xl transition-colors flex items-center gap-2"
                >
                  <LogOut className="w-4 h-4 text-rose-500" />
                  تسجيل الخروج
                </button>
              </div>
            )}
          </div>

        </div>
      </div>
    </header>
  );
};
