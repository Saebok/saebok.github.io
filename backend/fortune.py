"""Transparent traditional wealth/calendar symbolism; no outcome or return predictions."""
from datetime import datetime, timezone, timedelta
from zoneinfo import ZoneInfo
from lunar_python import Solar
from lunar_python.util import LunarUtil
from calculator import calculate, eight, pillar, BRANCHES
from chart_features import period_context, ROLE_KEYS
SHAPES={'wood':'earth','fire':'metal','earth':'water','metal':'wood','water':'fire'}


def calendar_dates(chart, zone_name, today=None):
    start=today or datetime.now(ZoneInfo(zone_name)).date()
    # A small, explicit almanac filter, not a full professional date-election system.
    categories={'documents':{'立券'},'opening':{'开市'},'business':{'交易'}}
    groups={key:[] for key in categories}
    natal=[p['hanja'][1] for p in chart['pillars'].values() if p]
    for offset in range(45):
        date=start+timedelta(days=offset)
        lunar=Solar.fromYmd(date.year,date.month,date.day).getLunar()
        branch=lunar.getDayZhi()
        clash=any(LunarUtil.CHONG[BRANCHES.index(b)]==branch for b in natal)
        if clash:continue
        yi,ji=set(lunar.getDayYi()),set(lunar.getDayJi())
        for key,activities in categories.items():
            matches=activities & yi
            if matches and not activities & ji and len(groups[key])<3:
                groups[key].append({'date':date.isoformat(),'pillar':lunar.getDayInGanZhi(),
                                    'activities':sorted(matches),'avoided':sorted(ji),
                                    'harmony':any(LunarUtil.HE_ZHI_6[BRANCHES.index(b)]==branch for b in natal)})
    return {'timezone':zone_name,'from':start.isoformat(),'through':(start+timedelta(days=44)).isoformat(),
            'groups':groups,'method':'lunar-python day Yi/Ji; exclude all known natal branch clashes; chronological first three per activity; no investment timing'}

def calculate_fortune(payload):
    chart=calculate(payload)
    day=chart['pillars']['day'];wealth=SHAPES[day['stemElement']]
    def relation(p):
        if p is None:return None
        ten=LunarUtil.SHI_SHEN[day['stem']+p['stem']]
        return {'element':p['stemElement'],'wealthTheme':p['stemElement']==wealth,'tenGod':ten,'role':ROLE_KEYS[ten],
                'context':period_context(chart['pillars'],p),'wealthKind':('direct' if p['stemIndex']%2 != day['stemIndex']%2 else 'indirect') if p['stemElement']==wealth else None}
    year=datetime.now(ZoneInfo(payload['timezone'])).year
    annual=[]
    for y in range(year,year+6):
        p=pillar(eight(datetime(y,7,1,12)).getYear())
        annual.append({'year':y,'pillar':p,**relation(p)})
    chart['fortune']={'wealthElement':wealth,'visibleWealthStems':sum(p is not None and p['stemElement']==wealth for p in chart['pillars'].values()),
                      'annual':annual,'cycleThemes':[relation(c['pillar']) for c in chart['cycles']['items']] if chart['cycles'] else [],
                      'calendar':calendar_dates(chart,payload['timezone'])}
    return chart
