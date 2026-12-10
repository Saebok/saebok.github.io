import unittest
from calculator import calculate, InvalidInput

class CalculatorTests(unittest.TestCase):
    def payload(self, **changes):
        p=dict(birthDate='1990-01-15', birthTime='12:00', gender='female', timezone='Asia/Seoul', consent=True)
        p.update(changes);return p
    def test_reference_chart_and_gender_direction(self):
        # Independently observed in the free SajuPlus sample, before implementing the engine.
        female=calculate(self.payload());male=calculate(self.payload(gender='male'))
        self.assertEqual([female['pillars'][k]['hanja'] for k in ['year','month','day','hour']],['己巳','丁丑','庚辰','壬午'])
        self.assertEqual(female['elements'],dict(wood=0,fire=3,earth=3,metal=1,water=1))
        self.assertTrue(female['cycles']['forward']);self.assertFalse(male['cycles']['forward'])
        self.assertEqual(female['cycles']['items'][0]['pillar']['hanja'],'戊寅')
        self.assertEqual(male['cycles']['items'][0]['pillar']['hanja'],'丙子')
    def test_solar_year_boundary_uses_instant_not_local_utc8_assumption(self):
        before=calculate(self.payload(birthDate='2024-02-04',birthTime='17:00'))
        after=calculate(self.payload(birthDate='2024-02-04',birthTime='18:00'))
        self.assertEqual(before['pillars']['year']['hanja'],'癸卯')
        self.assertEqual(after['pillars']['year']['hanja'],'甲辰')
        self.assertEqual(before['pillars']['month']['hanja'],'乙丑')
        self.assertEqual(after['pillars']['month']['hanja'],'丙寅')
        # 08:00 UTC and 17:00 Seoul represent the same solar-term instant.
        utc=calculate(self.payload(birthDate='2024-02-04',birthTime='08:00',timezone='UTC'))
        self.assertEqual(utc['pillars']['year'],before['pillars']['year'])
        self.assertEqual(utc['pillars']['month'],before['pillars']['month'])
    def test_unknown_time_omits_hour_and_cycles(self):
        r=calculate(self.payload(birthTime=None));self.assertIsNone(r['pillars']['hour']);self.assertIsNone(r['cycles']);self.assertEqual(r['symbolCount'],6)
        boundary=calculate(self.payload(birthDate='2024-02-04',birthTime=None))
        self.assertIsNone(boundary['pillars']['year']);self.assertIsNone(boundary['pillars']['month'])
    def test_dst_gap_and_fold(self):
        for fields,code in [({'birthDate':'2024-03-10','birthTime':'02:30'},'nonexistent_time'),({'birthDate':'2024-11-03','birthTime':'01:30'},'ambiguous_time')]:
            with self.assertRaises(InvalidInput) as e:calculate(self.payload(timezone='America/New_York',**fields))
            self.assertEqual(e.exception.code,code)
        early=calculate(self.payload(birthDate='2024-11-03',birthTime='01:30',timezone='America/New_York',timeOccurrence='earlier'))
        late=calculate(self.payload(birthDate='2024-11-03',birthTime='01:30',timezone='America/New_York',timeOccurrence='later'))
        self.assertEqual(early['method']['utcOffset'],'-0400');self.assertEqual(late['method']['utcOffset'],'-0500')
    def test_invalid_inputs_and_consent(self):
        cases=[({'birthDate':'2023-02-29'},'invalid_date'),({'birthDate':'1899-01-01'},'invalid_date'),({'birthDate':'2999-01-01'},'invalid_date'),({'birthTime':'25:00'},'invalid_time'),({'gender':''},'invalid_gender'),({'timezone':'not/a/timezone'},'invalid_timezone'),({'consent':False},'consent_required')]
        for fields,code in cases:
            with self.subTest(fields=fields):
                with self.assertRaises(InvalidInput) as e:calculate(self.payload(**fields))
                self.assertEqual(e.exception.code,code)
    def test_arbitrary_dates_change_day_master(self):
        a=calculate(self.payload());b=calculate(self.payload(birthDate='1985-12-02',birthTime='07:20'))
        self.assertNotEqual(a['pillars']['day']['stemElement'],b['pillars']['day']['stemElement'])
    def test_unknown_time_on_midnight_dst_jump(self):
        r=calculate(self.payload(birthDate='2018-11-04',birthTime=None,timezone='America/Sao_Paulo'))
        self.assertIsNone(r['pillars']['hour'])
        self.assertIsNone(r['cycles'])
    def test_leap_day_valid(self):
        r=calculate(self.payload(birthDate='2000-02-29',timezone='Europe/London'))
        self.assertEqual(r['symbolCount'],8)

if __name__=='__main__':unittest.main()
