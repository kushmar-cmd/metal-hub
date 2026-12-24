/* METAL HUB: בחירה בין דגם תלת-ממדי לגרסה קלה (איזומטרית).
   בלי בחירה שמורה, דפדפן שמצייר בלי כרטיס מסך מקבל את הגרסה הקלה. */
(function () {
  var me = document.currentScript, cur = me.getAttribute('data-view'), other = me.getAttribute('data-other');
  var KEY = 'mh-view', pref = null, soft = false;
  try { pref = localStorage.getItem(KEY); } catch (e) {}
  var q = /[?&]view=(3d|lite)\b/.exec(location.search);
  if (q) { pref = q[1]; try { localStorage.setItem(KEY, pref); } catch (e) {} }

  function softwareGL() {
    try {
      var g = document.createElement('canvas').getContext('webgl2') || document.createElement('canvas').getContext('webgl');
      if (!g) return true;
      var x = g.getExtension('WEBGL_debug_renderer_info');
      var r = String(g.getParameter(x ? x.UNMASKED_RENDERER_WEBGL : g.RENDERER));
      var l = g.getExtension('WEBGL_lose_context'); if (l) l.loseContext();
      return /swiftshader|llvmpipe|softpipe|software|basic render/i.test(r);
    } catch (e) { return true; }
  }

  /* מנועי חיפוש מציירים בלי כרטיס מסך; הם נשארים בדף הראשי */
  if (cur === '3d' && !pref && !/bot|crawl|spider|lighthouse|inspectiontool/i.test(navigator.userAgent)) soft = softwareGL();
  if (cur === '3d' && (pref === 'lite' || soft)) {
    location.replace(other + (soft ? '?auto=1' : '') + location.hash);
    return;
  }

  function add() {
    var bar = document.querySelector('.cn-bar');
    if (!bar) return;
    var he = document.documentElement.lang !== 'en';
    var box = document.createElement('span');
    box.setAttribute('role', 'group');
    box.setAttribute('aria-label', he ? 'סוג התצוגה' : 'View type');
    box.style.cssText = 'display:inline-flex;gap:4px;margin-inline-end:12px';
    [['3d', he ? 'תלת-ממד' : '3D'], ['lite', he ? 'גרסה קלה' : 'Light']].forEach(function (v) {
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'cn-btn'; b.setAttribute('data-view', v[0]);
      b.setAttribute('aria-pressed', String(v[0] === cur));
      b.innerHTML = '<span class="cn-lamp"></span>' + v[1];
      b.onclick = function () {
        if (v[0] === cur) return;
        try { localStorage.setItem(KEY, v[0]); } catch (e) {}
        location.href = other + '?view=' + v[0];
      };
      box.appendChild(b);
    });
    bar.insertBefore(box, bar.firstChild);
    if (cur === 'lite' && /[?&]auto=1/.test(location.search)) {
      var n = document.createElement('p');
      n.style.cssText = 'margin:4px 0;font-size:13px;opacity:.8;flex-basis:100%';
      n.textContent = he ? 'הדפדפן מצייר בלי כרטיס מסך, ולכן מוצגת הגרסה הקלה. אפשר לעבור לתלת-ממד בכפתור.'
                         : 'This browser draws without a graphics card, so the light version is shown. You can switch to 3D.';
      bar.parentNode.insertBefore(n, bar.nextSibling);
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', add); else add();
})();
