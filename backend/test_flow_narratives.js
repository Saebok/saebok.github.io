const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const c={window:{}};for(const f of ['saju-narrative','compatibility-warm','flow-narratives'])vm.runInNewContext(fs.readFileSync('assets/'+f+'.js','utf8'),c);
const m=c.window.SaebokFlowNarrative,fixture=JSON.parse(fs.readFileSync(process.argv[2],'utf8')),serialize=JSON.stringify;
const roles=['peers','collaboration','craft','expression','opportunity','stewardship','challenge','responsibility','exploration','learning'];
for(const lang of ['en','ko']){
 const fortune=fixture.charts.map(x=>m.fortune(x,lang)),pairs=fixture.pairs.map(d=>m.pair(d,['_ALPHA_','_BETA_'],lang));
 for(let i=0;i<fixture.charts.length;i++){
  assert.equal(fortune[i].main.length,6);assert.equal(pairs[i].main.length,6);
  assert(!/undefined|NaN|Joey|Sena|가온|다온/.test(serialize([fortune[i],pairs[i]])));
  for(const s of pairs[i].main){assert(s.some(p=>p.includes('_ALPHA_'))&&s.some(p=>p.includes('_BETA_')),'Both partners in every section');}
  if(i>0&&i<6){assert.notEqual(serialize(fortune[i]),serialize(fortune[0]));assert.notEqual(serialize(pairs[i]),serialize(pairs[0]));}
  const data=fixture.pairs[i];assert.equal(serialize(pairs[i]),serialize(m.pair({...data,people:[...data.people].reverse()},['_BETA_','_ALPHA_'],lang)),'Pair swap invariance');
 }
 for(const position of ['year','month','hour']){
  const fw=new Set(),cp=new Set();for(const role of roles){const x=structuredClone(fixture.charts[0]);x.interpretation.visibleRoles[position]=role;if(position==='month')x.interpretation.focusRole=role;fw.add(serialize(m.fortune(x,lang)));const pair=structuredClone(fixture.pairs[0]);pair.people[1]=x;cp.add(serialize(m.pair(pair,['_ALPHA_','_BETA_'],lang)));}assert.equal(fw.size,10);assert.equal(cp.size,10);
 }
 for(const role of roles){const period=m.period(fixture.charts[0],{role,context:{}},lang);assert.equal(period.length,3);assert(!/undefined|NaN/.test(serialize(period)));}
 const chart=fixture.charts[0],item=chart.fortune.annual[0],base=m.period(chart,{...item,context:{}},lang);
 for(const context of [{roleEchoes:['month']},{branchLinks:[{relation:'clash'}]},{branchLinks:[{relation:'harmony'}]},{stemLinks:[{relation:'combination'}]}])assert.notEqual(serialize(m.period(chart,{...item,context},lang)),serialize(base));
 assert(serialize(m.fortune(fixture.charts[6],lang)).includes(lang==='en'?'birth time is unknown':'태어난 시간을 몰라'));
 assert(serialize(m.pair(fixture.pairs[6],['_ALPHA_','_BETA_'],lang)).includes(lang==='en'?'unknown':'모르는'));
 const snapshot=serialize(fixture);m.fortune(chart,lang);m.pair(fixture.pairs[0],['_ALPHA_','_BETA_'],lang);assert.equal(serialize(fixture),snapshot);
 const p=structuredClone(fixture.pairs[0]);p.people[1].interpretation.season='summer';assert.notEqual(serialize(m.pair(p,['_ALPHA_','_BETA_'],lang)),serialize(pairs[0]));
}
console.log('Bilingual Fortune/Compatibility passed: six sections, ten roles per position, fixed-day-stem variation, reciprocal/swap-stable couples, unknown time, period context, season, immutable inputs.');
