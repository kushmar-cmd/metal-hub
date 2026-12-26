#!/usr/bin/env python3
"""Writes "Last updated" (עודכן לאחרונה) into the footer of every topic page, in Hebrew and English.

The date is the last change to the page's content: the newest commit (or uncommitted change) that changed
a line beyond version numbers (?v=...) and this date itself. So a script version bump does not count as an update.

Run from the repository root, after content changes to topic pages and before the commit:

    python3 .github/tools/updated.py

The topic pages are the CATS list in explore.js (the same list as the smart search and the topics menu).
"""
import json, re, subprocess, datetime

VER = re.compile(r'\?v=[0-9A-Za-z]+')
CSS = re.compile(r'^\s*[.#][\w .,#:>-]+\{[^{}]*\}\s*$')  # a line that is only a style rule is not content
SPAN = re.compile(r'<span class="mh-updated">.*?</span> · ')


def topics():
    s = open('explore.js', encoding='utf8').read()
    i = s.index('var CATS = [') + len('var CATS = [')
    j = s.index('].map(', i)
    return [json.loads(l.strip().rstrip(',').replace("'", '"'))[0] for l in s[i:j].strip().splitlines() if l.strip()]


ORIGIN = re.compile(r'https://(metal\.kushmar\.com|metal-hub\.net)')   # a domain change is not a content change


def clean(line):
    return ORIGIN.sub('', SPAN.sub('', VER.sub('?v=', line)))


def meaningful(diff):
    rem, add = [], []
    for l in diff.splitlines():
        if l.startswith('---') or l.startswith('+++'):
            continue
        if CSS.match(l[1:]):
            continue
        if l.startswith('-'):
            rem.append(clean(l[1:]))
        elif l.startswith('+'):
            add.append(clean(l[1:]))
    return sorted(rem) != sorted(add)


def git(*a):
    return subprocess.run(['git'] + list(a), capture_output=True, text=True, encoding='utf8').stdout


def last_change(path):
    if meaningful(git('diff', '-U0', 'HEAD', '--', path)):
        return datetime.date.today()
    for line in git('log', '--format=%H %as', '--', path).splitlines():
        h, d = line.split()
        if meaningful(git('show', '--format=', '-U0', h, '--', path)):
            return datetime.date.fromisoformat(d)
    return None


def main():
    n = 0
    for k in topics():
        for path, he in ((k + '.html', True), ('en/' + k + '.html', False)):
            d = last_change(path)
            if not d:
                continue
            s = open(path, encoding='utf8').read()
            txt = ('עודכן לאחרונה: \u2066%d.%d.%d\u2069' % (d.day, d.month, d.year)) if he else ('Last updated: %d %s %d' % (d.day, d.strftime('%B'), d.year))
            span = '<span class="mh-updated">' + txt + '</span> · '
            new = SPAN.sub('', s)
            i = new.find('<footer>')
            if i < 0:
                print('no footer', path)
                continue
            j = new.find('<a class="home-link"', i)
            if j < 0 or j > new.find('</footer>', i):
                j = new.find('</footer>', i)
            new = new[:j] + span + new[j:]
            if new != s:
                open(path, 'w', encoding='utf8').write(new)
                n += 1
            print(path, d)
    print('changed', n)


if __name__ == '__main__':
    main()
