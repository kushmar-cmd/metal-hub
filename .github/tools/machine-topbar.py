#!/usr/bin/env python3
"""Adds the site's top bar tools to every machine model page (machine-*.html, Hebrew and English):
the smart search box, the "topics" menu (menu.js), and the accessibility button (a11y.js, a11y-fix.js).

The page's own bar (<nav class="cn-site">) is kept: it gets id="topbar", so menu.js and the accessibility
scripts treat it like the top bar of the other pages, and the search box takes the place of its spacer.
The model's own day/night control stays as it is, but the page now starts in the theme the visitor chose
on the rest of the site (localStorage "mh-theme", or the system setting), and a change made with the model's
control is saved there too, so the whole site stays in one theme (script id="mh-theme-sync").

Safe to run again: a page that already has the search box is skipped. Run it from the repository root
after building a new machine page:

    python3 .github/tools/machine-topbar.py
"""
import glob

CSS = ('<style id="mh-tb-css">'
       'body.iso{--surface:#161b22;--card:#1c2128;--border:#30363d;--blue:#58a6ff;--text:#e6edf3;--muted:#8b949e}'
       'body.iso[data-theme="light"]{--surface:#ffffff;--card:#eef1f5;--border:#d0d7de;--blue:#0969da;--text:#1a1a2e;--muted:#57606a}'
       '.cn-site#topbar{gap:12px}'
       '#topbar #gsearch{flex:1;min-width:0;max-width:340px;background:var(--card);border:1px solid var(--border);border-radius:8px;'
       'padding:6px 12px;color:var(--text);font-size:13px;font-family:inherit}'
       '#topbar #gsearch:focus{outline:none;border-color:var(--blue)}'
       '</style>')
SCRIPTS = ('<script src="/menu.js?v=13" defer></script><script src="/gsearch.js?v=4" defer></script>'
           '<script src="/a11y.js?v=6" defer></script><script src="/a11y-fix.js?v=8" defer></script>')
PH = {True: '🔍 חיפוש חכם — חומרים, מונחים, מכונות...', False: '🔍 Smart search — materials, terms, machines...'}


def patch(path, he):
    s = open(path, encoding='utf8').read()
    if 'id="gsearch"' in s:
        return False
    nav = '<nav class="cn-site" dir="ltr"><a class="cn-logo" href="'
    assert s.count(nav) == 1, path
    s = s.replace(nav, '<nav class="cn-site" id="topbar" dir="ltr"><a class="cn-logo logo" href="', 1)
    i = s.index('id="topbar"')
    sp = s.index('<span class="cn-spacer"></span>', i)
    assert sp < s.index('</nav>', i), path
    s = s[:sp] + '<input id="gsearch" type="search" placeholder="%s" autocomplete="off">' % PH[he] + s[sp + len('<span class="cn-spacer"></span>'):]
    h = s.index('</head>')   # the first one is the page's head; the model's code holds more of these strings later
    s = s[:h] + CSS + s[h:]
    b = s.rindex('</body>')  # the last one closes the page
    s = s[:b] + SCRIPTS + s[b:]
    open(path, 'w', encoding='utf8').write(s)
    return True


SYNC = ('<script id="mh-theme-sync">(function(){var b=document.body,L;try{L=localStorage.getItem(\'mh-theme\');}catch(e){}'
        'if(L!==\'light\'&&L!==\'dark\'){L=(window.matchMedia&&window.matchMedia(\'(prefers-color-scheme: light)\').matches)?\'light\':\'dark\';}'
        'b.dataset.theme=L;try{new MutationObserver(function(){var t=b.dataset.theme;if(t===\'light\'||t===\'dark\'){try{localStorage.setItem(\'mh-theme\',t);}catch(e){}}})'
        '.observe(b,{attributes:true,attributeFilter:[\'data-theme\']});}catch(e){}})();</script>')


def theme_sync(path):
    s = open(path, encoding='utf8').read()
    if 'id="mh-theme-sync"' in s:
        return False
    tag = '<body class="iso" data-theme="light">'
    i = s.index(tag)   # the first one is the page's body; the model's code holds a template of it later
    s = s[:i + len(tag)] + SYNC + s[i + len(tag):]
    open(path, 'w', encoding='utf8').write(s)
    return True


def main():
    n = t = 0
    for p in sorted(glob.glob('machine-*.html')):
        n += patch(p, True)
        t += theme_sync(p)
    for p in sorted(glob.glob('en/machine-*.html')):
        n += patch(p, False)
        t += theme_sync(p)
    print('patched', n, 'theme sync', t)


if __name__ == '__main__':
    main()
