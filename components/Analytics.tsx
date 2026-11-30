import Script from "next/script";
import { site } from "@/lib/site";

/**
 * Google Analytics 4 (property "Nunnari Academy - GA4"). The tag loads only on the live domain, so
 * local runs and Netlify deploy previews never send visits. It loads when the browser is idle, after
 * the page itself. Page views on in-site navigation are counted by GA's enhanced measurement.
 * The tag's origins are allowed in the Content-Security-Policy in next.config.ts.
 */
export default function Analytics() {
  const id = site.gaId;
  if (!id) return null;
  const host = new URL(site.url).hostname;
  return (
    <Script id="ga4" strategy="lazyOnload">
      {`(function(){var h=location.hostname.replace(/^www\\./,'');if(h!=='${host}')return;
window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments);};
gtag('js',new Date());gtag('config','${id}');
var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id=${id}';document.head.appendChild(s);})();`}
    </Script>
  );
}
