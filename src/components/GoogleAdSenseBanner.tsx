import React, { useEffect, useRef } from 'react';
import { Sparkles, Info } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { AdSenseService } from '../services/adService';

interface GoogleAdSenseBannerProps {
  slotId?: string;
  format?: 'auto' | 'rectangle' | 'horizontal';
  className?: string;
  locationLabel?: string;
}

export const GoogleAdSenseBanner: React.FC<GoogleAdSenseBannerProps> = ({
  slotId,
  format = 'auto',
  className = '',
  locationLabel,
}) => {
  const { adSenseConfig } = useApp();
  const adRef = useRef<HTMLDivElement>(null);
  const pushedRef = useRef<boolean>(false);

  const effectiveSlot = slotId || adSenseConfig.bannerSlotId;

  useEffect(() => {
    if (adSenseConfig.bannerAdsEnabled && !pushedRef.current) {
      AdSenseService.pushAd();
      pushedRef.current = true;
    }
  }, [adSenseConfig.bannerAdsEnabled]);

  if (!adSenseConfig.bannerAdsEnabled) return null;

  return (
    <div
      className={`my-3 overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/60 p-2.5 transition-all text-center ${className}`}
      id="adsense-banner-container"
    >
      {/* Policy Compliant Ad Header */}
      <div className="flex items-center justify-between text-[11px] text-slate-600 dark:text-slate-300 mb-1.5 px-1 border-b border-slate-200/60 dark:border-slate-800/60 pb-1 font-sans">
        <div className="flex items-center gap-1">
          <span className="font-semibold text-slate-700 dark:text-slate-200">إعلان AdSense</span>
          {locationLabel && (
            <span className="text-[10px] text-slate-500 dark:text-slate-400">({locationLabel})</span>
          )}
        </div>
        <span className="text-[10px] text-slate-500 dark:text-slate-400 font-mono">Google Ads</span>
      </div>

      {/* Real Google AdSense Tag */}
      <div className="min-h-[50px] sm:min-h-[70px] flex items-center justify-center relative" ref={adRef}>
        <ins
          className="adsbygoogle"
          style={{ display: 'block', width: '100%', minHeight: '50px' }}
          data-ad-client={adSenseConfig.clientId}
          data-ad-slot={effectiveSlot}
          data-ad-format={format}
          data-full-width-responsive="true"
        />

        {/* Fallback & Visual Sandbox Representation (Disappears if ad iframe loads, conforms to AdSense guidelines) */}
        {adSenseConfig.testMode && (
          <div className="py-2 px-3 w-full flex flex-col sm:flex-row items-center justify-between gap-2 rounded-lg bg-indigo-50/50 dark:bg-indigo-950/20 border border-indigo-100 dark:border-indigo-900/30 text-indigo-900 dark:text-indigo-200 text-xs">
            <div className="flex items-center gap-2 text-right">
              <div className="w-6 h-6 rounded-md bg-indigo-600/10 dark:bg-indigo-400/20 text-indigo-600 dark:text-indigo-400 flex items-center justify-center shrink-0">
                <Sparkles className="w-3.5 h-3.5" />
              </div>
              <div>
                <p className="font-semibold text-[11px] sm:text-xs">
                  مساحة إعلانية مستجيبة مجهزة لقبول Google AdSense
                </p>
                <p className="text-[10px] text-slate-600 dark:text-slate-300">
                  كود الناشر: <code className="font-mono text-indigo-700 dark:text-indigo-300">{adSenseConfig.clientId}</code> | فتحة الإعلان: <code className="font-mono">{effectiveSlot}</code>
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800">
                جاهز للموافقة
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
