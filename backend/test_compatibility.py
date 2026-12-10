import unittest
from compatibility import calculate_compatibility, compare_elements, ProfileInputError, stem_relation, branch_relation
from calculator import calculate, InvalidInput

class CompatibilityTests(unittest.TestCase):
    def person(self, **changes):
        p=dict(birthDate='1990-01-15',birthTime='12:00',gender='male',timezone='Asia/Seoul')
        p.update(changes);return p
    def pair(self, one=None, two=None):
        return dict(people=[one or self.person(),two or self.person(birthDate='1985-12-02',gender='female')],consent=True)
    def test_two_independent_charts_and_comparison(self):
        p=self.pair();r=calculate_compatibility(p)
        for i in range(2):self.assertEqual(r['people'][i],calculate(dict(p['people'][i],consent=True)))
        self.assertEqual(r['comparison']['elements'],['metal','wood'])
        self.assertEqual(r['comparison']['kind'],'first_shapes_second')
        self.assertNotIn('score',r['comparison'])
    def test_swapping_people_reverses_direction(self):
        p=self.pair();p['people'].reverse();r=calculate_compatibility(p)
        self.assertEqual(r['comparison']['kind'],'second_shapes_first')
    def test_all_element_pairs_covered(self):
        for a in ['wood','fire','earth','metal','water']:
            for b in ['wood','fire','earth','metal','water']:
                relation=compare_elements(a,b)
                self.assertIn(relation,['shared_element','first_nourishes_second','second_nourishes_first','first_shapes_second','second_shapes_first'])
        self.assertEqual(compare_elements('wood','fire'),'first_nourishes_second')
        self.assertEqual(compare_elements('metal','metal'),'shared_element')
    def test_unknown_time_and_same_gender_supported(self):
        r=calculate_compatibility(self.pair(self.person(),self.person(birthTime=None)))
        self.assertIsNone(r['people'][1]['pillars']['hour']);self.assertIsNone(r['people'][1]['cycles'])
    def test_identifies_second_profile_dst_error(self):
        p=self.pair(two=self.person(birthDate='2024-11-03',birthTime='01:30',timezone='America/New_York'))
        with self.assertRaises(ProfileInputError) as e:calculate_compatibility(p)
        self.assertEqual((e.exception.person,e.exception.code),(2,'ambiguous_time'))
        p['people'][1]['timeOccurrence']='later';self.assertEqual(len(calculate_compatibility(p)['people']),2)
    def test_requires_two_profiles_and_consent(self):
        for p in [{'people':[], 'consent':True},{'people':[self.person()], 'consent':True},{'people':[self.person(),self.person()], 'consent':False}]:
            with self.assertRaises(InvalidInput):calculate_compatibility(p)
    def test_exact_stem_and_branch_rules(self):
        for first,second in [('甲子','己丑'),('乙丑','庚寅'),('丙子','辛亥'),('丁子','壬戌'),('戊子','癸未')]:
            self.assertEqual(stem_relation(first,second),'combination')
            self.assertEqual(stem_relation(second,first),'combination')
        self.assertEqual(stem_relation('甲子','庚午'),'clash')
        self.assertEqual(stem_relation('戊子','己午'),'none')
        for a,b in [('子','丑'),('寅','亥'),('卯','戌'),('辰','酉'),('巳','申'),('午','未')]:
            self.assertEqual(branch_relation('甲'+a,'乙'+b),'six_harmony')
        for a,b in [('子','午'),('丑','未'),('寅','申'),('卯','酉'),('辰','戌'),('巳','亥')]:
            self.assertEqual(branch_relation('甲'+a,'乙'+b),'clash')
    def test_reference_pair_contains_specific_layers(self):
        p=self.pair();p['people'][1]['birthTime']='07:20'
        r=calculate_compatibility(p)['comparison']
        self.assertEqual(r['version'],2)
        self.assertEqual(r['dayStemRelation'],'combination')
        self.assertEqual(r['dayBranchRelation'],'none')
        self.assertEqual(r['tenGods'],['正财','正官'])
        self.assertEqual(r['crossPairsConsidered'],16)
        self.assertTrue(any(x['firstBranch']=='巳' and x['secondBranch']=='亥' and x['relation']=='clash' for x in r['crossBranchPairs']))
        self.assertEqual(r['symbolCounts'],[8,8])
    def test_same_element_different_polarities_is_not_shaping(self):
        r=calculate_compatibility(self.pair(two=self.person(birthDate='1990-01-16')))['comparison']
        self.assertEqual(r['kind'],'shared_element')
        self.assertEqual(r['dayStemRelation'],'none')
        self.assertEqual(r['polarities'],['yang','yin'])
    def test_missing_hour_is_not_compared_or_invented(self):
        p=self.pair(two=self.person(birthTime=None))
        r=calculate_compatibility(p)['comparison']
        self.assertEqual(r['crossPairsConsidered'],12)
        self.assertIn('hour',r['missingPillars'][1])
        self.assertEqual(r['pillarPairs'][-1]['branchRelation'],'unknown')
    def test_different_timezones_and_leap_day(self):
        r=calculate_compatibility(self.pair(self.person(birthDate='2000-02-29',timezone='Europe/London'),self.person(timezone='America/Los_Angeles')))
        self.assertEqual(r['people'][0]['method']['timezone'],'Europe/London')
        self.assertEqual(r['people'][1]['method']['timezone'],'America/Los_Angeles')

if __name__=='__main__':unittest.main()
