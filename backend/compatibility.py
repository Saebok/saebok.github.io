"""Two independently calculated charts plus an explicit five-element reflection model."""
from calculator import calculate, InvalidInput, STEMS, BRANCHES
from lunar_python.util import LunarUtil

GENERATES = {'wood':'fire', 'fire':'earth', 'earth':'metal', 'metal':'water', 'water':'wood'}
SHAPES = {'wood':'earth', 'earth':'water', 'water':'fire', 'fire':'metal', 'metal':'wood'}

class ProfileInputError(InvalidInput):
    def __init__(self, code, person):
        super().__init__(code)
        self.person = person

def compare_elements(first, second):
    if first == second:return 'shared_element'
    if GENERATES[first] == second:return 'first_nourishes_second'
    if GENERATES[second] == first:return 'second_nourishes_first'
    if SHAPES[first] == second:return 'first_shapes_second'
    return 'second_shapes_first'

def calculate_compatibility(payload):
    if not isinstance(payload, dict) or payload.get('consent') is not True:
        raise InvalidInput('consent_required')
    people = payload.get('people')
    if not isinstance(people, list) or len(people) != 2:
        raise InvalidInput('two_profiles_required')
    charts = []
    for index, person in enumerate(people, 1):
        if not isinstance(person, dict):raise ProfileInputError('invalid_profile', index)
        try:
            # A top-level affirmative consent covers both charts. Names/places are not needed.
            charts.append(calculate(dict(person, consent=True)))
        except InvalidInput as error:
            raise ProfileInputError(error.code, index) from None
    return {'people': charts, 'comparison': analyze_charts(charts)}


def stem_relation(first, second):
    if first is None or second is None:return 'unknown'
    a, b = first[0], second[0]
    if a == b:return 'same'
    index = STEMS.index(a)
    if LunarUtil.HE_GAN_5[index] == b:return 'combination'
    if LunarUtil.CHONG_GAN_4[index] == b:return 'clash'
    return 'none'


def branch_relation(first, second):
    if first is None or second is None:return 'unknown'
    a, b = first[1], second[1]
    if a == b:return 'same'
    index = BRANCHES.index(a)
    if LunarUtil.HE_ZHI_6[index] == b:return 'six_harmony'
    if LunarUtil.CHONG[index] == b:return 'clash'
    return 'none'


def analyze_charts(charts):
    days = [c['pillars']['day'] for c in charts]
    elements = [d['stemElement'] for d in days]
    stems = [d['stem'] for d in days]
    positions = ['day','month','year','hour']
    pairs = []
    for key in positions:
        symbols = [c['pillars'][key]['hanja'] if c['pillars'][key] else None for c in charts]
        pairs.append({'position': key, 'symbols': symbols,
                      'stemRelation': stem_relation(*symbols), 'branchRelation': branch_relation(*symbols)})
    cross = []
    considered = 0
    for first in positions:
        for second in positions:
            a, b = charts[0]['pillars'][first], charts[1]['pillars'][second]
            if not a or not b:continue
            considered += 1
            relation = branch_relation(a['hanja'], b['hanja'])
            if relation in ('six_harmony','clash'):
                cross.append({'firstPosition':first,'secondPosition':second,'firstBranch':a['hanja'][1],
                              'secondBranch':b['hanja'][1],'relation':relation})
    counts = [{'element':e,'first':charts[0]['elements'][e],'second':charts[1]['elements'][e]}
              for e in ['wood','fire','earth','metal','water']]
    return {'version':2,'elements':elements,'kind':compare_elements(*elements),
            'dayStemRelation':stem_relation(*[d['hanja'] for d in days]),
            'dayBranchRelation':branch_relation(*[d['hanja'] for d in days]),
            'polarities':['yang' if d['stemIndex'] % 2 == 0 else 'yin' for d in days],
            'tenGods':[LunarUtil.SHI_SHEN[stems[0]+stems[1]],LunarUtil.SHI_SHEN[stems[1]+stems[0]]],
            'pillarPairs':pairs,'crossBranchPairs':cross,'crossPairsConsidered':considered,
            'elementCounts':counts,'symbolCounts':[c['symbolCount'] for c in charts],
            'missingPillars':[[key for key in positions if c['pillars'][key] is None] for c in charts],
            'method':'Explicit stem combinations/four clashes, branch six harmonies/six clashes, directional Ten Gods and unweighted visible elements; no compatibility score or transformation claim'}
