const AGRIVISTA_ANDROID_REFERRER = "android-app://app.agrivista.android";

export function shouldShowAndroidAppDownload({
  isMobileViewport,
  hasNativeBridge,
  referrer,
}: {
  isMobileViewport: boolean;
  hasNativeBridge: boolean;
  referrer: string;
}) {
  const launchedFromAgriVistaTwa =
    referrer === AGRIVISTA_ANDROID_REFERRER ||
    referrer.startsWith(`${AGRIVISTA_ANDROID_REFERRER}/`);

  return isMobileViewport && !hasNativeBridge && !launchedFromAgriVistaTwa;
}
