"""Auditable chart features for bilingual written interpretations; no personality scoring."""
from itertools import combinations
from lunar_python.util import LunarUtil
STEMS='甲乙丙丁戊己庚辛壬癸'
BRANCHES='子丑寅卯辰巳午未申酉戌亥'
ELEMENTS=['wood','wood','fire','fire','earth','earth','metal','metal','water','water']
ROLE_KEYS={'比肩':'peers','劫财':'collaboration','食神':'craft','伤官':'expression','偏财':'opportunity','正财':'stewardship','七杀':'challenge','正官':'responsibility','偏印':'exploration','正印':'learning'}

def role(day,stem):return ROLE_KEYS[LunarUtil.SHI_SHEN[day+stem]]

def branch_link(a,b):
    if a==b:return 'same'
    i=BRANCHES.index(a)
    if LunarUtil.HE_ZHI_6[i]==b:return 'harmony'
    if LunarUtil.CHONG[i]==b:return 'clash'
    return 'none'

def stem_link(a,b):
    if a==b:return 'same'
    i=STEMS.index(a)
    if LunarUtil.HE_GAN_5[i]==b:return 'combination'
    if LunarUtil.CHONG_GAN_4[i]==b:return 'clash'
    return 'none'

def analyze(pillars):
    day=pillars['day']['stem'];positions=['year','month','day','hour'];known=[k for k in positions if pillars[k]]
    roles={k:role(day,pillars[k]['stem']) for k in known if k!='day'}
    hidden={k:[{'stem':s,'element':ELEMENTS[STEMS.index(s)],'role':role(day,s)} for s in LunarUtil.ZHI_HIDE_GAN[pillars[k]['hanja'][1]]] for k in known}
    counts={r:sum(v==r for v in roles.values()) for r in ROLE_KEYS.values()}
    # Most frequent non-day visible role, with a fixed month/hour/year tie-break.
    preferred=[roles[k] for k in ['month','hour','year'] if k in roles]
    focus=max(preferred,key=lambda r:counts[r]) if preferred else None
    month=pillars['month'];branch=month['hanja'][1] if month else None
    season=next((s for s,bs in {'spring':'寅卯辰','summer':'巳午未','autumn':'申酉戌','winter':'亥子丑'}.items() if branch in bs),'unknown') if branch else 'unknown'
    links=[]
    for a,b in combinations(known,2):
        pa,pb=pillars[a],pillars[b]
        br=branch_link(pa['hanja'][1],pb['hanja'][1]);sr=stem_link(pa['stem'],pb['stem'])
        if br in ('harmony','clash') or sr in ('combination','clash'):links.append({'first':a,'second':b,'branch':br,'stem':sr})
    yin=sum(pillars[k]['stemIndex']%2==1 for k in known)
    return {'version':1,'knownPillars':known,'missingPillars':[k for k in positions if not pillars[k]],
            'season':season,'visibleRoles':roles,'roleCounts':counts,'focusRole':focus,'hiddenStems':hidden,
            'dayElementRoots':[k for k in known if any(x['element']==pillars['day']['stemElement'] for x in hidden[k])],
            'yinStems':yin,'yangStems':len(known)-yin,'internalLinks':links,
            'method':'Ten Gods for non-day visible/hidden stems; month-branch season; visible stem polarity; branch six-harmony/clash and stem combination/four-clash. Not weighted strength or useful-god analysis.'}

def period_context(pillars,period):
    day=pillars['day']['stem'];period_role=role(day,period['stem'])
    return {'roleEchoes':[k for k in ['year','month','hour'] if pillars[k] and role(day,pillars[k]['stem'])==period_role],
            'branchLinks':[{'position':k,'relation':link} for k,p in pillars.items() if p and (link:=branch_link(p['hanja'][1],period['hanja'][1])) in ('harmony','clash')],
            'stemLinks':[{'position':k,'relation':link} for k,p in pillars.items() if p and (link:=stem_link(p['stem'],period['stem'])) in ('combination','clash')]}
