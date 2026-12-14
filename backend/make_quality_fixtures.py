"""Disposable fictional cases for section-level copy regression, never real user entries."""
import json
from fortune import calculate_fortune
from compatibility import analyze_charts

def build():
    base={'birthDate':'1990-01-16','birthTime':'12:00','gender':'male','timezone':'Asia/Seoul','consent':True}
    specs=[]
    for i in range(36):
        p=dict(base,birthDate=f'{1970+(i*3)%50:04d}-{1+(i*5)%12:02d}-{1+(i*7)%27:02d}',birthTime=f'{(i*5)%24:02d}:{(i*11)%60:02d}',gender='female' if i%2 else 'male')
        specs.append((f'varied-{i:02d}','varied',p))
    for hour in range(0,24,2):specs.append((f'hour-{hour:02d}','time-only',dict(base,birthTime=f'{hour:02d}:00')))
    controls=[dict(base,birthTime=None),dict(base,birthDate='1990-02-04',birthTime=None),dict(base,birthTime='12:05'),dict(base,birthTime='12:40'),dict(base,gender='female')]
    for i,p in enumerate(controls):specs.append((f'control-{i}','control',p))
    anchor=calculate_fortune(dict(base,birthDate='1985-12-02',birthTime='07:20',gender='female'))
    cases=[]
    for label,cohort,p in specs:
        chart=calculate_fortune(p)
        cases.append({'id':label,'cohort':cohort,'input':p,'chart':chart,'pair':{'people':[anchor,chart],'comparison':analyze_charts([anchor,chart])}})
    return {'cases':cases}
if __name__=='__main__':print(json.dumps(build(),ensure_ascii=False))
