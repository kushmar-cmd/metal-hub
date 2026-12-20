/* METAL HUB - "found a mistake?" link at the bottom of every content page.
   It opens a ready e-mail to the site owner with the page title and address filled in.
   Not shown on pages that are embedded in another page (iframes, ?embed=1) or on pages that opt out with <body data-no-report>. */
(function () {
  'use strict';
  var TO = 'alex@kushmar.com';
  function add() {
    try {
      if (window.top !== window.self) { return; }
      if (/[?&]embed=1\b/.test(location.search)) { return; }
      var body = document.body;
      if (!body || body.hasAttribute('data-no-report') || document.getElementById('mh-report')) { return; }
      var en = (document.documentElement.getAttribute('lang') || '').toLowerCase().indexOf('en') === 0;
      var title = (document.title || '').replace(/\s+/g, ' ').trim();
      var url = location.href.split('#')[0];
      var subject = en ? 'METAL HUB – mistake report: ' + title : 'METAL HUB – דיווח על טעות: ' + title;
      var text = en
        ? 'Page: ' + title + '\n' + url + '\n\nWhat is wrong:\n\n\nWhat it should be (and a source, if you have one):\n\n'
        : 'עמוד: ' + title + '\n' + url + '\n\nמה לא נכון:\n\n\nמה צריך להיות (ומקור, אם יש):\n\n';
      var href = 'mailto:' + TO + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(text);
      var box = document.createElement('div');
      box.id = 'mh-report';
      box.setAttribute('dir', en ? 'ltr' : 'rtl');
      box.style.cssText = 'clear:both;text-align:center;font-size:13px;line-height:1.6;padding:14px 12px 22px';
      var a = document.createElement('a');
      a.href = href;
      a.textContent = en ? 'Found a mistake on this page? Report it' : 'מצאת טעות בעמוד הזה? דווח לנו';
      a.style.cssText = 'color:inherit;text-decoration:underline;text-underline-offset:3px';
      box.appendChild(document.createTextNode('✉️ '));
      box.appendChild(a);
      var foot = document.querySelector('footer');
      if (foot) { foot.appendChild(box); } else { body.appendChild(box); }
    } catch (e) {}
  }
  if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', add); } else { add(); }
})();
