import unittest
from fortune import calculate_fortune,SHAPES
from calculator import InvalidInput
class FortuneTests(unittest.TestCase):
    def sample(self,**updates):
        return dict(birthDate='1990-01-15',birthTime='12:00',gender='male',timezone='Asia/Seoul',consent=True,**updates)
    def test_wealth_rule_and_annual_pillars(self):
        data=calculate_fortune(self.sample());f=data['fortune']
        self.assertEqual(f['wealthElement'],SHAPES[data['pillars']['day']['stemElement']])
        self.assertEqual(len(f['annual']),6)
        for y in f['annual']:
            self.assertEqual(y['wealthTheme'],y['pillar']['stemElement']==f['wealthElement'])
            self.assertEqual(y['wealthKind'] is not None,y['wealthTheme'])
        self.assertEqual(len(f['cycleThemes']),len(data['cycles']['items']))
    def test_unknown_time_omits_cycles(self):
        p=self.sample();p['birthTime']=None;data=calculate_fortune(p)
        self.assertIsNone(data['cycles']);self.assertEqual(data['fortune']['cycleThemes'],[])
    def test_consent_required(self):
        p=self.sample();p['consent']=False
        with self.assertRaises(InvalidInput):calculate_fortune(p)

class CalendarTests(unittest.TestCase):
    def test_candidates_follow_almanac_and_exclude_personal_clashes(self):
        from datetime import date
        from fortune import calendar_dates
        from calculator import calculate,BRANCHES
        from lunar_python import Solar
        from lunar_python.util import LunarUtil
        p={'birthDate':'1990-01-15','birthTime':'12:00','gender':'male','timezone':'Asia/Seoul','consent':True}
        chart=calculate(p);c=calendar_dates(chart,p['timezone'],date(2026,12,11))
        self.assertEqual(c['through'],'2027-01-24')
        activity={'documents':'立券','opening':'开市','business':'交易'}
        for key,items in c['groups'].items():
            self.assertLessEqual(len(items),3)
            self.assertEqual([i['date'] for i in items],sorted(i['date'] for i in items))
            for item in items:
                d=date.fromisoformat(item['date']);self.assertGreaterEqual(d,date(2026,12,11));self.assertLessEqual(d,date(2027,1,24))
                lunar=Solar.fromYmd(d.year,d.month,d.day).getLunar()
                self.assertIn(activity[key],lunar.getDayYi());self.assertNotIn(activity[key],lunar.getDayJi())
                for pillar in [chart['pillars']['year'],chart['pillars']['day']]:
                    self.assertNotEqual(lunar.getDayZhi(),LunarUtil.CHONG[BRANCHES.index(pillar['hanja'][1])])
        self.assertTrue(any(c['groups'].values()))
    def test_all_ten_stems_produce_valid_role_keys(self):
        from calculator import STEMS
        from fortune import ROLE_KEYS
        found=set()
        for day in range(15,25):
            result=calculate_fortune({'birthDate':f'1990-01-{day}','birthTime':'12:00','gender':'male','timezone':'Asia/Seoul','consent':True})
            self.assertIn(result['pillars']['day']['stem'],STEMS)
            found.update(y['role'] for y in result['fortune']['annual'])
        self.assertEqual(found,set(ROLE_KEYS.values()))

if __name__=='__main__':unittest.main()
