// Test the displayed section content, not merely whole-report inequality.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const c={window:{}};for(const file of ['saju-narrative','compatibility-warm','flow-narratives'])vm.runInNewContext(fs.readFileSync('assets/'+file+'.js','utf8'),c);
const input=JSON.parse(fs.readFileSync(process.argv[2],'utf8')),cases=input.cases||input.charts.map((chart,i)=>({id:i,chart,pair:input.pairs[i]})),S=JSON.stringify,summary={cases:cases.length,languages:{}};
const titles={saju:['General characteristics','Talents & career','Love & relationships','Wellbeing (general)','Other reflections'],fortune:['Money','Work','Business','Obstacles','Budget habits','Weekly action'],compatibility:['Attraction','Closeness','Communication','Misunderstandings','Repair','Long-term care']};
for(const lang of ['en','ko']){
 const reports=cases.map(x=>({saju:c.window.SaebokSajuNarrative.read(x.chart,lang),fortune:c.window.SaebokFlowNarrative.fortune(x.chart,lang),compatibility:c.window.SaebokFlowNarrative.pair(x.pair,['Partner A','Partner B'],lang)}));
 for(const [flow,names] of Object.entries(titles)){
  const sections=reports.map(r=>flow==='saju'?r.saju.sections:r[flow].main),counts=[];
  for(let i=0;i<names.length;i++){
   const group=cases.some(x=>x.cohort==='varied')?sections.filter((_,j)=>cases[j].cohort==='varied'):sections;
   counts.push({section:names[i],distinct:new Set(group.map(s=>S(s[i]))).size,kind:flow==='saju'&&i===3?'general':'chart-dependent'});
   if(!(flow==='saju'&&i===3))assert(new Set(group.map(s=>S(s[i]))).size>=Math.min(3,group.length),lang+' '+flow+' '+names[i]+' needs actual section variation');
  }
  for(const report of sections){assert.equal(report.length,names.length);const seen=new Set();for(const section of report){assert(section.length>=2,lang+' '+flow+' empty/thin section');for(const p of section){assert(p.trim().length>40);assert(!/undefined|NaN|\{[a-z]+\}/.test(p));assert(!/wealth-stem|Day Master|용신|십신|통근|표면 천간|SHI_SHEN/.test(p),'No raw derivation in main prose');assert(!seen.has(p),lang+' '+flow+' repeats a paragraph under different headings');seen.add(p);}}}
  summary.languages[lang]??={};summary.languages[lang][flow]=counts;
 }
 for(const x of cases){const snapshot=S(x.chart);c.window.SaebokSajuNarrative.read(x.chart,lang);c.window.SaebokFlowNarrative.fortune(x.chart,lang);assert.equal(S(x.chart),snapshot);const forward=c.window.SaebokFlowNarrative.pair(x.pair,['Partner A','Partner B'],lang),reverse=c.window.SaebokFlowNarrative.pair({...x.pair,people:[...x.pair.people].reverse()},['Partner B','Partner A'],lang);assert.equal(S(forward),S(reverse),'Partner order must not change findings');}
 if(input.cases){const a=cases.find(x=>x.id==='control-2'),b=cases.find(x=>x.id==='control-3');if(a&&b){assert.equal(S(c.window.SaebokSajuNarrative.read(a.chart,lang)),S(c.window.SaebokSajuNarrative.read(b.chart,lang)));assert.equal(S(c.window.SaebokFlowNarrative.fortune(a.chart,lang)),S(c.window.SaebokFlowNarrative.fortune(b.chart,lang)));}}

 const roleKeys=['peers','collaboration','craft','expression','opportunity','stewardship','challenge','responsibility','exploration','learning'];
 const watch=new Set(),actions=new Set(),child=new Set();for(const role of roleKeys){const r=c.window.SaebokFlowNarrative.period(cases[0].chart,{year:2030,role,context:{}},lang);watch.add(r[1]);actions.add(r[2]);child.add(c.window.SaebokFlowNarrative.period(cases[0].chart,{role,context:{}},lang,true)[0]);assert.notEqual(S(r),S(c.window.SaebokFlowNarrative.period(cases[0].chart,{role,context:{}},lang)),'Annual and decade have different editorial purposes');}assert.equal(watch.size,10);assert.equal(actions.size,10);assert.equal(child.size,10);
 for(const x of cases){for(const item of x.chart.fortune.annual){const r=c.window.SaebokFlowNarrative.period(x.chart,item,lang);assert.equal(r.length,3);assert(r.every(p=>p.length>12&&/[.!?。？！…][”"']?$/.test(p))); }for(const [j,item] of x.chart.fortune.cycleThemes.entries()){const r=c.window.SaebokFlowNarrative.period(x.chart,item,lang,x.chart.cycles.items[j].offsetYears<18);assert.equal(r.length,3);assert(r.every(p=>p.length>12&&/[.!?。？！…][”"']?$/.test(p))); }}
 for(const year of [2030,undefined]){const chart=cases[0].chart,item={year,role:'learning',context:{}},base=S(c.window.SaebokFlowNarrative.period(chart,item,lang));for(const context of [{roleEchoes:['month']},{branchLinks:[{relation:'clash'}]},{branchLinks:[{relation:'harmony'}]},{stemLinks:[{relation:'combination'}]}])assert.notEqual(S(c.window.SaebokFlowNarrative.period(chart,{...item,context},lang)),base,'Period context changes annual and decade story');}
 const same=S(reports[0].saju.sections[3]);assert(reports.every(r=>S(r.saju.sections[3])===same),'Wellbeing stays general, without invented diagnosis');
}

// A passing whole-report test cannot hide a section that ignores its declared inputs.
const contracts={saju:{0:['focus','dayStem','season','links'],1:['month','hiddenMonth','hour'],2:['month','year','hour','hiddenDay','hiddenHour','dayBranch','links'],4:['focus','year','hour']},fortune:{0:['dayStem','focus'],1:['month','hiddenMonth','hour'],2:['month','hour'],3:['focus','hiddenMonth'],4:['focus','year'],5:['month','hour']},compatibility:{0:['month','hour','hiddenDay','hiddenHour'],1:['hiddenDay','hour','season'],2:['month','hour'],3:['hiddenMonth','hiddenHour'],4:['hour','dayStem'],5:['year','hiddenHour']}};
const roleKeys=['peers','collaboration','craft','expression','opportunity','stewardship','challenge','responsibility','exploration','learning'];
function change(chart,feature,n){const f=chart.interpretation;if(feature==='dayStem'){chart.pillars.day.stem='甲乙丙丁戊己庚辛壬癸'[n];return;}if(feature==='dayBranch'){chart.pillars.day.hanja=chart.pillars.day.hanja[0]+'子丑寅卯辰巳午未申酉戌亥'[n];return;}if(feature==='season'){f.season=['spring','summer','autumn','winter'][n%4];return;}if(feature==='links'){f.internalLinks=n%2?[{first:'day',second:'month',branch:'clash',stem:'none'}]:[];return;}if(feature==='focus'){f.focusRole=roleKeys[n];return;}const hidden={hiddenDay:'day',hiddenMonth:'month',hiddenHour:'hour'}[feature];if(hidden){f.hiddenStems[hidden][0].role=roleKeys[n];return;}f.visibleRoles[feature]=roleKeys[n];}
function section(x,flow,index,lang){if(flow==='saju')return c.window.SaebokSajuNarrative.read(x.chart,lang).sections[index];if(flow==='fortune')return c.window.SaebokFlowNarrative.fortune(x.chart,lang).main[index];const r=c.window.SaebokFlowNarrative.pair(x.pair,['Partner A','Partner B'],lang);return index===0?[r.main[0],r.subsections[0]]:r.main[index];}
let checked=0;
for(const lang of ['en','ko'])for(const [flow,sections] of Object.entries(contracts))for(const [index,features] of Object.entries(sections))for(const feature of features)for(const person of (flow==='compatibility'?[0,1]:[null])){
 const base=cases.find(x=>!x.chart.unknownTime&&x.chart.interpretation.visibleRoles.hour),before=S(section(base,flow,Number(index),lang));let responsive=false;
 for(let n=0;n<10;n++){const x=JSON.parse(S(base));change(person===null?x.chart:x.pair.people[person],feature,n);if(S(section(x,flow,Number(index),lang))!==before){responsive=true;break;}}
 assert(responsive,lang+' '+flow+' section '+index+' ignores '+feature+' of person '+person);checked++;
}
summary.declaredInputChecks=checked;
console.log(JSON.stringify(summary,null,2));console.log('Passed: all 17 main sections in both languages, no cross-heading duplicate paragraphs, meaningful body content, factual chart immutability, 10 distinct period watchpoints/actions and age-appropriate themes.');
