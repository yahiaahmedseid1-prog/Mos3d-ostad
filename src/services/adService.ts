import { AdSenseConfig, CookiePreferences } from '../types';

export class AdSenseService {
  private static readonly STORAGE_KEY = 'teacher_assistant_adsense_cfg';
  private static readonly COOKIE_KEY = 'teacher_assistant_cookie_consent';

  private static config: AdSenseConfig = {
    clientId: 'ca-pub-0000000000000000',
    bannerSlotId: '1234567890',
    inFeedSlotId: '0987654321',
    autoAdsEnabled: true,
    bannerAdsEnabled: true,
    inFeedAdsEnabled: true,
    testMode: true,
  };

  public static initialize(): AdSenseConfig {
    try {
      const saved = localStorage.getItem(this.STORAGE_KEY);
      if (saved) {
        this.config = { ...this.config, ...JSON.parse(saved) };
      }
    } catch (e) {
      console.warn('Error reading AdSense config from storage:', e);
    }
    return this.getConfig();
  }

  public static getConfig(): AdSenseConfig {
    return { ...this.config };
  }

  public static updateConfig(newConfig: Partial<AdSenseConfig>): AdSenseConfig {
    this.config = { ...this.config, ...newConfig };
    try {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(this.config));
    } catch (e) {
      console.warn('Error saving AdSense config:', e);
    }
    return this.getConfig();
  }

  public static getCookiePreferences(): CookiePreferences | null {
    try {
      const saved = localStorage.getItem(this.COOKIE_KEY);
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.warn('Error reading cookie consent:', e);
    }
    return null;
  }

  public static saveCookiePreferences(prefs: CookiePreferences): void {
    try {
      localStorage.setItem(this.COOKIE_KEY, JSON.stringify({
        ...prefs,
        consentedAt: new Date().toISOString(),
      }));
    } catch (e) {
      console.warn('Error saving cookie consent:', e);
    }
  }

  public static pushAd(): void {
    if (typeof window !== 'undefined') {
      try {
        const win = window as any;
        win.adsbygoogle = win.adsbygoogle || [];
        win.adsbygoogle.push({});
      } catch (e) {
        // Silently catch adblock or preview errors
      }
    }
  }
}
