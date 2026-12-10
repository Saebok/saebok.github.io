import unittest
from datetime import date,timedelta
from calculator import calculate
from chart_features import ROLE_KEYS
from lunar_python.util import LunarUtil

BASE={'birthDate':'1990-01-16','birthTime':'12:00','gender':'male','timezone':'Asia/Seoul','consent':True}
class WholeChartTests(unittest.TestCase):
 def chart(self,**changes):return calculate(dict(BASE,**changes))
 def test_all_four_positions_and_hidden_stems_are_resolved(self):
  c=self.chart();f=c['interpretation'];self.assertEqual(set(f['knownPillars']),{'year','month','day','hour'})
  for key,p in c['pillars'].items():
   hidden=f['hiddenStems'][key];self.assertEqual([h['stem'] for h in hidden],LunarUtil.ZHI_HIDE_GAN[p['hanja'][1]])
   if key!='day':self.assertEqual(f['visibleRoles'][key],ROLE_KEYS[LunarUtil.SHI_SHEN[c['pillars']['day']['stem']+p['stem']]])
 def test_hour_changes_features_while_day_master_is_unchanged(self):
  a=self.chart(birthTime='00:00');b=self.chart(birthTime='12:00')
  self.assertEqual(a['pillars']['day'],b['pillars']['day']);self.assertNotEqual(a['interpretation']['visibleRoles']['hour'],b['interpretation']['visibleRoles']['hour'])
 def test_month_and_year_changes_preserve_day_but_change_other_features(self):
  a=self.chart()
  for offset in [60,360]:
   b=self.chart(birthDate=(date(1990,1,16)+timedelta(days=offset)).isoformat())
   self.assertEqual(a['pillars']['day'],b['pillars']['day']);self.assertNotEqual(a['interpretation'],b['interpretation'])
 def test_same_pillars_do_not_get_artificial_changes(self):
  self.assertEqual(self.chart(birthTime='12:00')['interpretation'],self.chart(birthTime='12:30')['interpretation'])
  self.assertEqual(self.chart(gender='female')['interpretation'],self.chart(gender='male')['interpretation'])
 def test_unknown_time_has_no_invented_hour(self):
  f=self.chart(birthTime=None)['interpretation'];self.assertIn('hour',f['missingPillars']);self.assertNotIn('hour',f['visibleRoles']);self.assertNotIn('hour',f['hiddenStems'])
 def test_boundary_season_stays_unknown(self):
  c=self.chart(birthDate='1990-02-04',birthTime=None)
  self.assertIsNone(c['pillars']['month']);self.assertEqual(c['interpretation']['season'],'unknown')
