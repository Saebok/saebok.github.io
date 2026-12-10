"""Print disposable, fictional whole-chart test fixtures; no real user inputs."""
import json
from fortune import calculate_fortune
from compatibility import calculate_compatibility

def build():
    base={'birthDate':'1990-01-16','birthTime':'12:00','gender':'male','timezone':'Asia/Seoul','consent':True}
    variants=[base,dict(base,birthTime='00:00'),dict(base,birthTime='04:00'),dict(base,birthTime='16:00'),
              dict(base,birthDate='1990-03-17'),dict(base,birthDate='1991-01-11'),dict(base,birthTime=None),
              dict(base,birthDate='1990-02-04',birthTime=None)]
    return {'charts':[calculate_fortune(p) for p in variants],
            'pairs':[calculate_compatibility({'people':[base,p],'consent':True}) for p in variants]}
if __name__=='__main__':print(json.dumps(build(),ensure_ascii=False))
