import React, { useState, useEffect } from 'react';
import { ShieldCheck, Cookie, Settings, Check, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { AdSenseService } from '../services/adService';
import { CookiePreferences } from '../types';

export const CookieConsentBanner: React.FC = () => {
  const { setActiveScreen } = useApp();
  const [isOpen, setIsOpen] = useState(false);
  const [showCustomize, setShowCustomize] = useState(false);
  const [prefs, setPrefs] = useState<CookiePreferences>({
    essential: true,
    analytics: true,
    advertising: true,
  });

  useEffect(() => {
    const existing = AdSenseService.getCookiePreferences();
    if (!existing) {
      // Delay opening slightly for smooth UX
      const timer = setTimeout(() => setIsOpen(true), 800);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAcceptAll = () => {
    const p: CookiePreferences = { essential: true, analytics: true, advertising: true };
    AdSenseService.saveCookiePreferences(p);
    setIsOpen(false);
  };

  const handleNecessaryOnly = () => {
    const p: CookiePreferences = { essential: true, analytics: false, advertising: false };
    AdSenseService.saveCookiePreferences(p);
    setIsOpen(false);
  };

  const handleSaveCustom = () => {
    AdSenseService.saveCookiePreferences(prefs);
    setIsOpen(false);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed bottom-16 sm:bottom-4 left-4 right-4 sm:left-auto sm:right-4 sm:max-w-md z-50 animate-in fade-in slide-in-from-bottom-4 duration-300">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 sm:p-5 shadow-2xl backdrop-blur-md">
        
        {/* Header */}
        <div className="flex items-start gap-3 mb-3">
          <div className="w-9 h-9 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center shrink-0 border border-indigo-100 dark:border-indigo-900/40">
            <Cookie className="w-5 h-5" />
          </div>
          <div className="flex-1">
            <h4 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
              <span>إشعار الخصوصية وملفات تعريف الارتباط</span>
              <ShieldCheck className="w-4 h-4 text-emerald-500" />
            </h4>
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">
              نستخدم ملفات تعريف الارتباط (Cookies) لتحسين تجربة استخدام المنصة، وتخصيص الإعلانات عبر شبكة Google AdSense وفق معايير الخصوصية المعتمدة.
            </p>
          </div>
        </div>

        {/* Customization Panel */}
        {showCustomize && (
          <div className="my-3 space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800 text-xs">
            <label className="flex items-center justify-between p-2 rounded-lg bg-slate-50 dark:bg-slate-800/40">
              <span className="text-slate-700 dark:text-slate-300 font-medium">ملفات أساسية (ضرورية للتشغيل)</span>
              <input type="checkbox" checked disabled className="rounded text-indigo-600 cursor-not-allowed" />
            </label>
            <label className="flex items-center justify-between p-2 rounded-lg bg-slate-50 dark:bg-slate-800/40 cursor-pointer">
              <span className="text-slate-700 dark:text-slate-300 font-medium">تحسين الأداء والإحصائيات</span>
              <input
                type="checkbox"
                checked={prefs.analytics}
                onChange={(e) => setPrefs({ ...prefs, analytics: e.target.checked })}
                className="rounded text-indigo-600 focus:ring-indigo-500"
              />
            </label>
            <label className="flex items-center justify-between p-2 rounded-lg bg-slate-50 dark:bg-slate-800/40 cursor-pointer">
              <span className="text-slate-700 dark:text-slate-300 font-medium">إعلانات Google AdSense المخصصة</span>
              <input
                type="checkbox"
                checked={prefs.advertising}
                onChange={(e) => setPrefs({ ...prefs, advertising: e.target.checked })}
                className="rounded text-indigo-600 focus:ring-indigo-500"
              />
            </label>
          </div>
        )}

        {/* Links & Action buttons */}
        <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
          <button
            onClick={() => {
              setActiveScreen('privacy');
              setIsOpen(false);
            }}
            className="text-[11px] text-indigo-600 dark:text-indigo-400 hover:underline font-semibold"
          >
            سياسة الخصوصية
          </button>

          <div className="flex items-center gap-2">
            {!showCustomize ? (
              <>
                <button
                  onClick={() => setShowCustomize(true)}
                  className="px-2.5 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 text-xs font-semibold hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                >
                  تخصيص
                </button>
                <button
                  onClick={handleNecessaryOnly}
                  className="px-2.5 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 text-xs font-semibold hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                >
                  الضرورية فقط
                </button>
                <button
                  onClick={handleAcceptAll}
                  className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold transition-all shadow-xs"
                >
                  موافق للكل
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={() => setShowCustomize(false)}
                  className="px-2.5 py-1.5 rounded-lg text-slate-500 hover:text-slate-700 dark:hover:text-slate-300 text-xs"
                >
                  إلغاء
                </button>
                <button
                  onClick={handleSaveCustom}
                  className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold"
                >
                  حفظ الخيارات
                </button>
              </>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};
