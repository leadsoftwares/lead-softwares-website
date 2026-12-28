"use client";

import Script from "next/script";
import { useSyncExternalStore } from "react";

const GOOGLE_TAG = "AW-10816304544";
const CLARITY_PROJECT = "t2t8jrmplm";
const liveHosts = ["leadsoftwares.com", "www.leadsoftwares.com"];

const subscribe = () => () => {};

/** Google Ads and Microsoft Clarity, loaded on the live domain only. */
export function Analytics() {
  const live = useSyncExternalStore(
    subscribe,
    () => liveHosts.includes(window.location.hostname),
    () => false,
  );
  if (!live) return null;

  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${GOOGLE_TAG}`} strategy="afterInteractive" />
      <Script id="google-tag" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GOOGLE_TAG}');`}
      </Script>
      <Script id="clarity" strategy="afterInteractive">
        {`(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script","${CLARITY_PROJECT}");`}
      </Script>
    </>
  );
}
