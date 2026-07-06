declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export function trackReferralClick(appName: string) {
  if (typeof window === 'undefined' || !window.gtag) return;
  window.gtag('event', 'click_referral', {
    app_name: appName,
  });
}
