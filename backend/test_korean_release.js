const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const c={window:{}};for(const f of ['assets/korean-copy.js','assets/korean-reading.js'])vm.runInNewContext(fs.readFileSync(f,'utf8'),c);
const m=c.window.SaebokKoreanReading,fixture=JSON.parse(fs.readFileSync(process.argv[2],'utf8'));
const plain=x=>JSON.stringify(x);const bad=/undefined|NaN|가온|다온|분류됩니다|주제로 읽|편집본/;
const saju=fixture.charts.map(x=>m.saju(x)),wealth=fixture.charts.map(x=>m.fortune(x));
for(let i=0;i<fixture.charts.length;i++){
 assert.equal(saju[i].sections.length,5);assert.equal(wealth[i].main.length,6);assert(!bad.test(plain(saju[i])));assert(!bad.test(plain(wealth[i])));
 if(i>0&&i<6){assert.notEqual(plain(saju[0]),plain(saju[i]),'same Day Master, other pillars affect Korean Saju');assert.notEqual(plain(wealth[0]),plain(wealth[i]),'other pillars affect Korean Fortune');}
 const d=fixture.pairs[i],a=m.couple(d,['_ALPHA_','_BETA_']),b=m.couple({...d,people:[...d.people].reverse()},['_BETA_','_ALPHA_']);
 assert.equal(plain(a),plain(b),'pair order invariance');assert.equal(a.main.length,6);assert(!bad.test(plain(a)));if(i>0&&i<6)assert.notEqual(plain(m.couple(fixture.pairs[0],['_ALPHA_','_BETA_'])),plain(a),'other partner pillars affect Korean couple reading');
}
assert(plain(saju[6]).includes('태어난 시간'));assert(plain(saju[7]).includes('확인하지 못했어요'));
const roles=['peers','collaboration','craft','expression','opportunity','stewardship','challenge','responsibility','exploration','learning'];
const portraits=new Set();for(const role of roles){const x=JSON.parse(plain(fixture.charts[0]));x.interpretation.focusRole=role;x.interpretation.visibleRoles.month=role;portraits.add(plain(m.saju(x)));assert(!bad.test(plain(m.fortune(x))));const period=m.period(x,{role,context:{}});assert.equal(period.length,3);assert(!/undefined|NaN/.test(plain(period)));}assert.equal(portraits.size,10);
const stems='甲乙丙丁戊己庚辛壬癸';let count=0;
for(const first of stems)for(const second of stems){const pair=JSON.parse(plain(fixture.pairs[0]));pair.people[0].pillars.day.stem=first;pair.people[1].pillars.day.stem=second;const a=m.couple(pair,['_ALPHA_','_BETA_']),b=m.couple({...pair,people:[...pair.people].reverse()},['_BETA_','_ALPHA_']);assert.equal(plain(a),plain(b));assert(!bad.test(plain(a)));assert(plain(a).includes('_ALPHA_')&&plain(a).includes('_BETA_'));count++;}
console.log('Korean release passed: whole-chart changes, unknown boundaries, ten role portraits, ten period roles, '+count+' couple variants, reciprocal names and swap invariance.');
