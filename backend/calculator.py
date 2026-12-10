"""Local civil-time Four Pillars adapter; no external requests or persistence."""
from datetime import date, datetime, timezone
from zoneinfo import ZoneInfo, ZoneInfoNotFoundError
from lunar_python import Solar
from chart_features import analyze

STEMS = '甲乙丙丁戊己庚辛壬癸'
BRANCHES = '子丑寅卯辰巳午未申酉戌亥'
STEM_KO = ['갑','을','병','정','무','기','경','신','임','계']
BRANCH_KO = ['자','축','인','묘','진','사','오','미','신','유','술','해']
STEM_ELEMENTS = ['wood','wood','fire','fire','earth','earth','metal','metal','water','water']
BRANCH_ELEMENTS = ['water','earth','wood','wood','earth','fire','fire','earth','metal','metal','earth','water']
from datetime import timedelta
CHINA = timezone(timedelta(hours=8))

class InvalidInput(ValueError):
    def __init__(self, code):
        self.code = code
        super().__init__(code)

def resolve_wall(wall, zone, choice='reject'):
    valid = {}
    for fold in (0, 1):
        aware = wall.replace(tzinfo=zone, fold=fold)
        utc = aware.astimezone(timezone.utc)
        if utc.astimezone(zone).replace(tzinfo=None) == wall:
            valid[utc] = aware
    ordered = sorted(valid)
    if not ordered:
        raise InvalidInput('nonexistent_time')
    if len(ordered) > 1 and choice not in ('earlier', 'later'):
        raise InvalidInput('ambiguous_time')
    return valid[ordered[-1] if choice == 'later' else ordered[0]]

def eight(dt):
    e = Solar.fromYmdHms(dt.year, dt.month, dt.day, dt.hour, dt.minute, dt.second).getLunar().getEightChar()
    e.setSect(2)  # day changes at civil midnight; library's late-Zi hour convention
    return e

def pillar(symbols):
    if symbols is None:
        return None
    s, b = STEMS.index(symbols[0]), BRANCHES.index(symbols[1])
    return {'hanja': symbols, 'korean': STEM_KO[s] + BRANCH_KO[b], 'stem': symbols[0],
            'stemIndex': s, 'stemElement': STEM_ELEMENTS[s], 'branchElement': BRANCH_ELEMENTS[b]}

def calculate(payload):
    if not isinstance(payload, dict) or payload.get('consent') is not True:
        raise InvalidInput('consent_required')
    try:
        raw_date = payload['birthDate']
        if not isinstance(raw_date, str) or len(raw_date) != 10:
            raise ValueError()
        birth = date.fromisoformat(raw_date)
        if birth.year < 1900 or birth > datetime.now(timezone.utc).date():
            raise ValueError()
    except (ValueError, KeyError, TypeError):
        raise InvalidInput('invalid_date')
    gender = payload.get('gender')
    if gender not in ('male', 'female'):
        raise InvalidInput('invalid_gender')
    zone_name = payload.get('timezone')
    try:
        if not isinstance(zone_name, str) or len(zone_name) > 80:
            raise ValueError()
        zone = ZoneInfo(zone_name)
    except (ZoneInfoNotFoundError, ValueError):
        raise InvalidInput('invalid_timezone')
    raw_time = payload.get('birthTime')
    unknown = raw_time is None
    try:
        if not unknown and (not isinstance(raw_time, str) or len(raw_time) != 5):
            raise ValueError()
        wall = datetime.strptime(raw_date + ' ' + ('12:00' if unknown else raw_time), '%Y-%m-%d %H:%M')
    except (ValueError, TypeError):
        raise InvalidInput('invalid_time')
    choice = payload.get('timeOccurrence', 'reject')
    if choice not in ('reject', 'earlier', 'later'):
        raise InvalidInput('invalid_occurrence')
    aware = resolve_wall(wall, zone, choice)
    local = eight(wall)
    reference = eight(aware.astimezone(CHINA))
    year, month = reference.getYear(), reference.getMonth()
    uncertain = []
    if unknown:
        # Do not present a single year/month pillar on a local solar-term boundary day.
        def day_edge(reverse=False):
            # Some historical zones jump at midnight. Find the first/last existing minute.
            indexes = range(1439, -1, -1) if reverse else range(1440)
            for minute in indexes:
                try:
                    edge = wall.replace(hour=minute // 60, minute=minute % 60)
                    return eight(resolve_wall(edge, zone, 'later' if reverse else 'earlier').astimezone(CHINA))
                except InvalidInput as error:
                    if error.code != 'nonexistent_time':
                        raise
            raise InvalidInput('nonexistent_time')
        ends = [day_edge(), day_edge(True)]
        if ends[0].getYear() != ends[1].getYear():
            year = None; uncertain.append('year')
        if ends[0].getMonth() != ends[1].getMonth():
            month = None; uncertain.append('month')
    pillars = {'hour': pillar(None if unknown else local.getTime()), 'day': pillar(local.getDay()),
               'month': pillar(month), 'year': pillar(year)}
    counts = dict.fromkeys(['wood','fire','earth','metal','water'], 0)
    for p in pillars.values():
        if p:
            counts[p['stemElement']] += 1
            counts[p['branchElement']] += 1
    cycles = None
    if not unknown:
        yun = reference.getYun(1 if gender == 'male' else 0, 2)
        cycles = {'forward': yun.isForward(), 'start': {'years': yun.getStartYear(), 'months': yun.getStartMonth(), 'days': yun.getStartDay()},
                  'items': [{'offsetYears': yun.getStartYear() + 10*i, 'pillar': pillar(item.getGanZhi())}
                            for i, item in enumerate(yun.getDaYun(11)[1:])]}
    return {'interpretation': analyze(pillars), 'pillars': pillars, 'elements': counts, 'symbolCount': sum(counts.values()), 'cycles': cycles,
            'unknownTime': unknown, 'uncertainPillars': uncertain,
            'method': {'engine': 'lunar-python 1.5.0', 'timezone': zone_name,
                       'utcOffset': aware.strftime('%z'), 'calendar': 'Gregorian',
                       'dayBoundary': 'midnight (sect 2); late Zi hour follows library convention',
                       'solarTerms': 'fixed UTC+08 reference, converted from birth instant',
                       'solarTimeCorrection': False, 'cycleMethod': 'sect 2 minute-based elapsed time; not Korean rounded age'}}
