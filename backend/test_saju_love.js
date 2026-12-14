const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
function load(file){const c={window:{}};vm.runInNewContext(fs.readFileSync(file,'utf8'),c);return c.window.SaebokSajuNarrative;}
const now=load('assets/saju-narrative.js'),old=process.argv[3]?load(process.argv[3]):null,data=JSON.parse(fs.readFileSync(process.argv[2],'utf8')),charts=data.charts||data.cases.map(c=>c.chart),S=JSON.stringify;
for(const lang of ['en','ko']){
 const stories=charts.map(x=>now.read(x,lang));
 for(let i=0;i<charts.length;i++){
  const chart=charts[i],report=stories[i],love=report.sections[2];assert(love.length>=3);assert.equal(new Set(love).size,love.length);assert(!/undefined|NaN/.test(S(love)));
  if(chart.unknownTime)assert(S(love).includes(lang==='en'?'birth time is unknown':'태어난 시간을 몰라'));
  const snapshot=S(chart);now.read(chart,lang);assert.equal(S(chart),snapshot);
  if(old){const before=old.read(chart,lang);for(const section of [0,1,3,4])assert.equal(S(report.sections[section]),S(before.sections[section]));for(const key of ['intro','strengths','challenges'])assert.equal(S(report[key]),S(before[key]));assert.equal(S(now.profile(chart,lang)),S(old.profile(chart,lang)),'Shared Fortune/Compatibility profile unchanged');}
 }
 for(const feature of ['month','year','hour','hiddenDay','hiddenHour','dayBranch','dayLink']){
  const c=structuredClone(charts[0]),f=c.interpretation,baseline=S(now.read(c,lang).sections[2]);let found=false;
  for(const role of ['peers','collaboration','craft','expression','opportunity','stewardship','challenge','responsibility','exploration','learning']){
   const x=structuredClone(c),v=x.interpretation;
   if(feature==='hiddenDay')v.hiddenStems.day[0].role=role;else if(feature==='hiddenHour')v.hiddenStems.hour[0].role=role;else if(feature==='dayBranch')x.pillars.day.hanja=x.pillars.day.hanja[0]+(role==='peers'?'子':'酉');else if(feature==='dayLink')v.internalLinks=[{first:'day',second:'month',branch:role==='peers'?'clash':'none'}];else v.visibleRoles[feature]=role;
   if(S(now.read(x,lang).sections[2])!==baseline)found=true;
  }assert(found,feature+' must contribute to love section');
 }
 const controls=data.cases;if(controls){const a=controls.find(x=>x.id==='control-2'),b=controls.find(x=>x.id==='control-3');assert.equal(S(now.read(a.chart,lang)),S(now.read(b.chart,lang)),'No random minute-based changes');for(const cohort of ['varied','time-only']){const group=controls.filter(x=>x.cohort===cohort),count=new Set(group.map(x=>S(now.read(x.chart,lang).sections[2]))).size,oldCount=old?new Set(group.map(x=>S(old.read(x.chart,lang).sections[2]))).size:null;console.log(lang+' '+cohort+': '+oldCount+' -> '+count+' distinct love sections from '+group.length+' real calculated charts');assert.equal(count,group.length);}}
}
console.log('Saju love passed: whole-chart sensitivity, unknown time, unchanged charts and other sections, duplicate-paragraph checks.');
