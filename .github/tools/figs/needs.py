#!/usr/bin/env python3
"""Proposal list: which glossary terms need a drawing (D), a worked example (E), both (DE) or neither (-).
Writes /tmp/needs.csv (one row per term) and /tmp/needs-pages.csv (summary per topic page).
The judgement is by term, written out below by category; 'done' marks terms already covered by a drawing on the site.
"""
import json, os, csv, collections

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..', '..'))
s = open(os.path.join(ROOT, 'explore-data.js'), encoding='utf8').read()
G = json.loads(s[s.index('{'):s.rindex('}') + 1])['glos']


def ids(txt):
    return [int(x) for x in txt.replace(',', ' ').split()]


D, E, DE = {}, {}, {}
def mark(kind, txt):
    for i in ids(txt):
        {'D': D, 'E': E, 'DE': DE}[kind][i] = 1

# drawing and dimensioning
mark('D', '0 3 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 21 22 23 64 65 550 551 552 553 554 842 843 844 845 846 849 850 851 852 853 854 1025')
# GD&T
mark('D', '4 20 31 32 33 34 36 37 38 39 40 41 42 43 44 45 46 47 91 92 94 95 96 97 98 481 482 483 484 485 789 801 855 856 857 858 859 860 864 865')
mark('DE', '35 93 861')
# tolerances and fits
mark('D', '24 26 27 28 29 99 100 101 102 103 104 157 866 867 872')
mark('E', '25 156')
mark('DE', '153 154 155 578 868 870')
# surface
mark('D', '49 51 105 106 107 108 158 159 161 409 573 574 575 932 1013')
mark('DE', '48 930')
# threads
mark('D', '52 53 54 55 56 57 109 110 113 114 236 237 238 509 510 512 592 593 594 595 597 598 599 714 933 934 935 936 937')
mark('E', '58 235 572')
mark('DE', '112 511 596')
# welding
mark('D', '59 60 61 62 63 116 117 118 119 120 121 122 124 200 201 202 203 204 205 206 208 210 475 476 477 478 479 480 645 966 967 968 970 971 972')
mark('E', '473 969')
mark('DE', '123')
# drawing management
mark('D', '129 563 564')
# drawing abbreviations
mark('D', '67 68 73 74 75 138 139 140 141 142 143 144 873 874 875')
# materials
mark('D', '76 183 190 191 192 193 194 195 196 197 452 699 506')  # 506 hydrogen embrittlement added 2026-12-21
mark('E', '185 187 700')
mark('DE', '186')  # thermal conductivity added 2026-12-21
mark('DE', '182 184 188 189 451')
# heat treatment
mark('D', '77 80 81 82 83 84 85 212 213 214 215 217 218 219 498 499 500 501 502 953 954')
# coatings
mark('D', '78 225 227 274 767 797 821 822 956 960')
mark('E', '395')
mark('DE', '223 224')
# fasteners
mark('D', '115 325 326 327 328 329 330 331 332 333 334 336 337 673 674 675 676 677 678 683 684 685 686 687 688 697 698 739 740 741 742 746 747 748 749 938 939 940 941 942 943 1005 1006 1007 1009 1010 1011 1012')
mark('E', '335 702 1001 1002 1003')
mark('DE', '701 1004')
# quality
mark('D', '314 316 317 367 543 696 752 753 883 884')
mark('E', '310 362 365 368 544 835 882')
mark('DE', '137 360 361 542')
# metrology
mark('D', '133 134 472 539 540 541 555 631 632 633 634 703 704 706 707 708 709 710 886 887 888 889 890 891 893')
mark('E', '318 364 885 892')
mark('DE', '584 629 630 635 636')
# machining
mark('D', '165 166 167 168 169 170 171 172 173 174 175 176 177 178 181 405 410 411 449 466 468 470 471 580 581 766 773 774 810 819 820 823 824 825 826 827 901 902 903 904 905 909 910 911 912 913 915 917 918 919')
mark('E', '164 463 464 906 907')
mark('DE', '162 163 403 465 914 916')
# CNC
mark('D', '402 469 661 662 663 664 665 666 829 831 832 834 926 927 928 929 1015')
mark('E', '179 1016')
# corrosion
mark('D', '211 276 277 278 279 281 282 524 525 799 961 962 963 964')
mark('E', '280 527 798')
mark('DE', '275')
# bearings
mark('D', '243 244 245 246 247 382 383 486 487 491 782 794 795 977 978 979')
mark('E', '239 240 241 242 488 489 980')
mark('DE', '394')
# tribology
mark('D', '654 655 841')
mark('E', '656')
mark('DE', '653')
# gears
mark('D', '251 252 253 254 255 258 260 566 567 569 791 792 793 981 983')
mark('DE', '249 250 256 257 568 982')
# seals
mark('D', '264 582 583 679 680 681 682 737 738 771 986 987')
mark('DE', '261 262')
# springs
mark('D', '271 272 273 514 515 516 517 518 780 781')
mark('E', '269 270')
mark('DE', '268 984')
# additive
mark('D', '283 284 285 286 287 288 289 290 291 292 534 535 537')
# hydraulics
mark('D', '295 296 297 492 493 494 495 497 616 618 619 620 720 721 722 806 995 996')
mark('E', '294')
mark('DE', '293 617 779')
# strength
mark('D', '308 309 559 561 657 658 659 744 751')
mark('E', '305 560 660')
mark('DE', '300 301 302 303 304 306 307 558 998 999')
# aerospace
mark('D', '389 390 391')
# cutting tools
mark('D', '376 785 828 920 924 925')
mark('DE', '377 380')
# assembly
mark('D', '396 398 399 400 530 533 705 755 756 758 770 944 945')
mark('E', '529 531 532')
mark('DE', '397 757 804 947')
# DFM
mark('D', '415 417 419 420 421 670 671 672 736 745 807')
mark('E', '416 422')
mark('DE', '973')
# NDT and pressure
mark('D', '423 426 429 430 431 538 786 805 894 896 897')
mark('E', '425 427')
# cryogenics and vacuum
mark('D', '435 436 439 440 669 734')
mark('E', '576 735')
# pricing
mark('E', '441 444 445 448 519 520 521 522 523 570 571 976 1021')
mark('DE', '443')
# casting
mark('D', '600 601 602 603 604 605 606 608 609 715 716 717 837 975')
mark('DE', '607')
# processes
mark('D', '610 611 612 613 614 615 637 638 639 640 641 642 643 644 718 719 802 803 811 818 836 838 974')
# piping
mark('D', '624 625 626 627 628 723 724 725 772')
mark('E', '622 997')
# electromechanical
mark('D', '646 647 650 651 840 991 993')

DONE = set(ids('80 81 82 212 213 214 215 218 219 165 166 911 912 913 906 907 463 464 570 521 500'))
# 2026-12-20, batches 2-4 (drawing or worked example on the page, or a linked interactive machine model)
DONE |= set(ids('52 53 54 55 58 109 110 112 113 114 235 237 238 509 512 592 593 598 599 933 935 936'))          # threads
DONE |= set(ids('24 26 27 28 29 99 100 101 102 154 155 578 866 867 868'))                                     # tol
DONE |= set(ids('48 49 51 105 106 108 161 930'))                                                                # surface
DONE |= set(ids('325 327 328 673 674 675 676 677 678 683 684 685 686 687 697 698 701 702 739 740 741 746 747 '
                '938 939 940 941 943 1001 1002 1004 1012'))                                                     # fasteners
DONE |= set(ids('4 31 32 33 35 36 37 38 39 40 41 42 43 44 45 46 47 91 92 93 94 95 96 856 857 864'))  # gdt
DONE |= set(ids('133 134 541 584 629 630 635 704 709 893'))                                                     # inspection
DONE |= set(ids('162 163 167 168 169 170 171 172 173 174 175 176 177 178 181 377 449 465 580 581 766 823 824 '
                '825 826 827 901 902 903 909 910 914 918 919'))                                                 # machining
DONE |= set(ids('283 285 286 287 288 534 535 600 601 602 604 605 606 609 610 611 613 637 638 639 640 641 642 '
                '643 716 719 838 975'))                                                                         # mfgtech
DONE |= set(ids('59 60 61 62 63 120 121 122 123 124 201 205 206 473 645 966 967'))                              # welding
DONE |= set(ids('239 240 241 242 243 244 245 246 247 382 383 394 486 487 488 489 491 653 654 655 656 782 794 795 841 977 978 979 980'))  # bearings
DONE |= set(ids('293 294 295 296 297 492 493 494 495 497 616 617 618 619 620 720 721 722 779 806 995 996'))  # hydraulics
DONE |= set(ids('300 301 302 303 304 305 306 307 308 309 558 559 560 561 657 658 659 660 744 751 998 999'))  # stress
DONE |= set(ids('137 310 314 316 317 360 361 362 365 367 368 542 543 544 696 752 753 835 882 883 884'))  # fmea + SPC (batch 6)
DONE |= set(ids('77 83 84 85 217 498 499 501 502 953 954'))  # heat (batch 6)
DONE |= set(ids('78 223 224 225 227 274 395 767 797 821 822 956 960'))  # coatings (batch 6)
DONE |= set(ids('211 275 276 277 278 279 280 281 282 524 525 527 798 799 961 962 963 964'))  # corrosion (batch 6)
DONE |= set(ids('318 364 472 539 540 555 631 632 633 634 636 703 706 707 708 710 885 886 887 888 889 890 891 892'))  # metrology (batch 7)
DONE |= set(ids('423 425 426 427 429 430 431 538 786 805 894 896 897'))  # pressure tests and NDT (batch 7)
DONE |= set(ids('396 397 398 399 400 529 530 531 532 533 688 705 742 748 749 755 756 757 758 770 804 942 944 945 947 1003 1005 1006 1007 1009 1010 1011'))  # fasteners and assembly (batch 8; 397 529 944 were already in batch 3)
DONE |= set(ids('115 326 329 330 331 332 333 334 335 336 337'))  # inserts (batch 8)
DONE |= set(ids('249 250 251 252 253 254 255 256 257 258 260 566 567 568 569 791 792 793 981 982 983'))  # gears (batch 9)
DONE |= set(ids('268 269 270 271 272 273 514 515 516 517 518 780 781 984'))  # springs (batch 9)
DONE |= set(ids('261 262 264 582 583 679 680 681 682 737 738 771 986 987'))  # seals (batch 10)
DONE |= set(ids('0 3 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 21 22 23 64 65 550 551 552 553 554 842 843 844 845 846 849 850 852 853 854 1025 67 68 73 74 75 138 139 140 141 142 143 144 873 874 875'))  # drawing and abbreviations (batch 11)
DONE |= set(ids('851'))  # welding symbol: already on the welding page (batch 4)
DONE |= set(ids('116 117 118 119 200 202 203 204 208 210 475 476 477 478 479 480 968 969 970 971 972'))  # welding (batch 12)
DONE |= set(ids('76 182 183 184 185 186 187 188 189 190 191 192 193 194 195 196 197 451 452 506 699'))  # materials (batch 13)
DONE |= set(ids('700'))  # weldability/CE: worked example already on the welding page (batch 4), linked from the metallurgy tab
DONE |= set(ids('164 403 405 410 411 466 468 470 471 773 810 819 820 904 905 915 916 917 179 402 469 661 662 663 664 665 666 829 831 832 834 926 927 928 929 1015 1016'))  # machining and CNC (batch 14)
DONE |= set(ids('774'))  # tap: drawing already on the threads page (batch 3), linked by kw
DONE |= set(ids('20 481 482 483 484 485 789 801 855 858 859 860 861 865'))  # GD&T (batch 15)
DONE |= set(ids('415 416 417 419 420 421 422 670 671 672 736 745 807 973'))  # DFM (batch 16)
DONE |= set(ids('56 57 236 510 511 572 594 595 596 597 714 934 937'))  # threads (batch 17)
DONE |= set(ids('441 443 444 445 448 519 520 522 523 571 976 1021'))  # costing (batch 18)
DONE |= set(ids('612 614 615 644 718 802 803 811 818 836 974'))  # processes (batch 19)
DONE |= set(ids('284 289 290 291 292 537 603 607 608 715 717 837'))  # casting and AM (batch 20)
DONE |= set(ids('622 624 625 626 627 628 723 724 725 772 997'))  # piping (batch 21)
DONE |= set(ids('25 103 104 153 156 157 870 872'))  # tolerances (batch 22)
DONE |= set(ids('107 158 159 409 573 574 575 932 1013'))  # surface (batch 23)
DONE |= set(ids('435 436 439 440 576 669 734 735'))  # cryogenics and vacuum (batch 24)
DONE |= set(ids('376 380 785 828 920 924 925'))  # cutting tools (batch 25)
DONE |= set(ids('646 647 650 651 840 991 993'))  # electromechanical (batch 26)
DONE |= set(ids('129 563 564'))  # drawing management (batch 27)
DONE |= set(ids('389 390 391'))  # aerospace (batch 28)
DONE |= set(ids('34 97 98'))  # GD&T RFS, unilateral, bilateral (batch 29)
PAGE = {'שרטוט ומימוד': 'מילון בלבד', 'GD&T': 'gdt', 'סובלנויות וכוננויות': 'tol', 'טיב פני שטח': 'surface', 'הברגות': 'threads',
        'ריתוך והלחמה': 'welding', 'ניהול שרטוטים ושינויים': 'changes', 'קיצורים בשרטוט': 'מילון בלבד', 'חומרים': 'materials / metallurgy',
        'טיפולי חום': 'heat', 'ציפויים וטיפולי שטח': 'coatings', 'ברגים וחיבורים': 'fasteners / inserts', 'בקרת איכות': 'inspection / fmea',
        'מדידה ומטרולוגיה': 'inspection', 'עיבוד שבבי': 'machining', 'CNC': 'machining', 'קורוזיה': 'corrosion', 'מסבים': 'bearings',
        'טריבולוגיה וסיכה': 'bearings', 'גלגלי שיניים': 'gears', 'אטמים': 'seals', 'קפיצים': 'springs', 'ייצור תוספתי (AM)': 'mfgtech',
        'הידראוליקה ופניאומטיקה': 'hydraulics', 'ניתוח חוזק וסימולציה': 'stress', 'תעופה וביטחון': 'standards', 'תקנים': 'standards',
        'כלי חיתוך': 'machining', 'הרכבה': 'fasteners', 'תכן לייצור (DFM)': 'dfm', 'בדיקות לא הרסניות ובדיקות לחץ': 'pressure / inspection',
        'קריוגניקה וואקום': 'מילון בלבד', 'תמחיר וניהול ייצור': 'pricing', 'יציקה': 'mfgtech', 'תהליכי ייצור': 'mfgtech', 'צנרת': 'מילון בלבד',
        'אלקטרומכני': 'powertrans'}
NAME = {'D': 'שרטוט', 'E': 'דוגמה פתורה', 'DE': 'שרטוט ודוגמה', '-': 'אין צורך'}

rows, summ = [], collections.OrderedDict()
for i, g in enumerate(G):
    k = 'DE' if i in DE else 'D' if i in D else 'E' if i in E else '-'
    cat = g.get('cat', '')
    page = PAGE.get(cat, 'מילון בלבד')
    st = 'קיים באתר' if i in DONE else ('לבנות' if k != '-' else '')
    rows.append([i, g.get('he', ''), g.get('en', ''), cat, page, NAME[k], st])
    sm = summ.setdefault(cat, [page, 0, 0, 0, 0, 0])
    sm[1] += 1
    if k in ('D', 'DE'): sm[2] += 1
    if k in ('E', 'DE'): sm[3] += 1
    if k == '-': sm[4] += 1
    if i in DONE: sm[5] += 1
with open('/tmp/needs.csv', 'w', encoding='utf8', newline='') as fh:
    w = csv.writer(fh); w.writerow(['#', 'מונח', 'English', 'קטגוריה', 'דף באתר', 'מה צריך', 'מצב']); w.writerows(rows)
with open('/tmp/needs-pages.csv', 'w', encoding='utf8', newline='') as fh:
    w = csv.writer(fh); w.writerow(['קטגוריה', 'דף באתר', 'מונחים', 'צריכים שרטוט', 'צריכים דוגמה', 'אין צורך', 'כבר קיים'])
    for cat, v in summ.items(): w.writerow([cat] + v)
c = collections.Counter(r[5] for r in rows)
print(len(rows), dict(c), 'done', len(DONE))
bad = [i for i in set(D) | set(E) | set(DE) if i >= len(G)]
print('bad ids', bad, 'overlaps', [i for i in D if i in E])
