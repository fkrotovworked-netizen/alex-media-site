// Yandex Metrika, counter 114853653 — the code as Metrika gives it (Рома, 2026-12-03).
// Put in by scripts/seo.ts, only into the build for alexmediaagency.ru: not the dev server, not the Pages mirror.
// Fields of the lead forms carry `ym-disable-keys`: Webvisor shows asterisks instead of what is typed.
export const METRIKA_HEAD = `<!-- Yandex.Metrika counter -->
    <script type="text/javascript">
    (function(m,e,t,r,i,k,a){
        m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};
        m[i].l=1*new Date();
        for (var j = 0; j < document.scripts.length; j++) {if (document.scripts[j].src === r) { return; }}
        k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)
    })(window, document,'script','https://mc.yandex.ru/metrika/tag.js?id=114853653', 'ym');

    ym(114853653, 'init', {ssr:true, webvisor:true, clickmap:true, ecommerce:"dataLayer", referrer: document.referrer, url: location.href, accurateTrackBounce:true, trackLinks:true});
    </script>
    <!-- /Yandex.Metrika counter -->`;

// a <div> is not allowed in <head>: this half goes into <body>
export const METRIKA_BODY = `<noscript><div><img src="https://mc.yandex.ru/watch/114853653" style="position:absolute; left:-9999px;" alt="" /></div></noscript>`;
