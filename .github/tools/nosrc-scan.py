#!/usr/bin/env python3
"""Lists cards on the Hebrew topic pages that show numbers (3 or more values with units) but have no source line.

A card counts as sourced if it, or the section around it, holds a source line (class mh-src or dg-src) or
words such as "מקור", "לפי", "ערך הדגמה", "הערכה", "לא נבדק". Worked-example cards (data-fig) are skipped.
Run from the repository root:  python3 .github/tools/nosrc-scan.py
"""
import re
from bs4 import BeautifulSoup
TOPICS = ['mfgtech', 'machining', 'threads', 'welding', 'heat', 'coatings', 'dfm', 'materials', 'metallurgy', 'corrosion',
          'chem', 'bearings', 'gears', 'powertrans', 'springs', 'seals', 'fasteners', 'inserts', 'hydraulics', 'stress',
          'gdt', 'tol', 'surface', 'inspection', 'pressure', 'fmea', 'changes', 'standards', 'calc', 'pricing', 'glossary']
NUM = re.compile(r'(?<![A-Za-z#\d])\d+(?:[.,]\d+)?\s?(?:%|°C|MPa|GPa|HRC|HB|HV|mm|μm|µm|kW|bar|N|kN|Nm|rpm|m/min|₪|ק"ג|kg|HRB|psi|J|ppm|ksi|nm|mm²|cSt|dB|Hz|kHz|A|V|min|sec|שעות|שנים|מ"מ)(?![A-Za-z])')
SRC = re.compile(r'מקור|לפי <a|לפי\s|ערך הדגמה|ערכי הדגמה|הערכה|לא נבדק|Source|per <a|[Dd]emo value|estimate', re.I)


def scan():
    total = 0
    for t in TOPICS:
        try:
            soup = BeautifulSoup(open(t + '.html', encoding='utf8').read(), 'lxml')
        except FileNotFoundError:
            continue
        rows = []
        for card in soup.select('.card'):
            if card.find_parent(class_='card'):
                continue
            mcs = [c for c in card.select('.machine-card') if not c.find_parent(class_='machine-card') and not c.get('data-fig')]
            rest = str(card)
            for c in mcs:
                rest = rest.replace(str(c), '')
            if 'mh-src' in rest or SRC.search(rest):
                continue
            for c in mcs:
                txt = re.sub(r'https?://\S+', '', c.get_text(' ', strip=True))
                if len(NUM.findall(txt)) < 3 or 'mh-src' in str(c) or 'dg-src' in str(c) or SRC.search(str(c)):
                    continue
                ti = c.select_one('.mc-title')
                rows.append((ti.get_text(strip=True) if ti else txt[:40])[:60])
        if rows:
            total += len(rows)
            print('%-11s %3d  %s' % (t, len(rows), ' ; '.join(rows)))
    print('total', total)


if __name__ == '__main__':
    scan()
