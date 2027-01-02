(() => {
  const fix = (a) => {
    const h = a.getAttribute('href');
    if (!h) return;
    for (const base of ['https://sieblyio.github.io/docs/', 'https://docs.siebly.com/']) {
      if (h.startsWith(base)) {
        a.setAttribute('href', '/docs/' + h.slice(base.length));
        break;
      }
    }
  };
  const start = () => {
    const obs = new MutationObserver((records) => {
      for (const r of records) {
        if (r.type === 'attributes') {
          if (r.target.tagName === 'A') fix(r.target);
        } else {
          for (const n of r.addedNodes) {
            if (n.nodeType !== 1) continue;
            if (n.tagName === 'A') fix(n);
            if (n.querySelectorAll) n.querySelectorAll('a[href]').forEach(fix);
          }
        }
      }
    });
    obs.observe(document.documentElement, {childList:true,subtree:true,attributes:true,attributeFilter:['href']});
    document.addEventListener('DOMContentLoaded', () => document.querySelectorAll('a[href]').forEach(fix));
  };
  start();
  const click = (e) => {
    const a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
    if (a) fix(a);
  };
  for (const name of ['click','auxclick','contextmenu']) document.addEventListener(name,click,true);
})();
