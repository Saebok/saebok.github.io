const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const context={window:{}};vm.runInNewContext(fs.readFileSync('assets/saju-narrative.js','utf8'),context);
const read=context.window.SaebokSajuNarrative.read,fixtures=JSON.parse(fs.readFileSync(process.argv[2],'utf8')).charts;
const roles=['peers','collaboration','craft','expression','opportunity','stewardship','challenge','responsibility','exploration','learning'];
for(const lang of ['en','ko']){
 const reports=fixtures.map(c=>read(c,lang));
 for(const r of reports){assert.equal(r.sections.length,5);assert(r.sections.every(s=>s.length>=2));assert(!/undefined|NaN|가온|다온|Joey|Sena/.test(JSON.stringify(r)));}
 for(let i=1;i<6;i++){assert.equal(fixtures[i].pillars.day.stem,fixtures[0].pillars.day.stem);assert.notEqual(JSON.stringify(reports[i]),JSON.stringify(reports[0]),'Other pillars must affect output');}
 assert(JSON.stringify(reports[6]).includes(lang==='en'?'birth time is unknown':'태어난 시간을 몰라'));
 for(const prop of ['year','month','hour']){const outputs=new Set();for(const role of roles){const c=structuredClone(fixtures[0]);c.interpretation.visibleRoles[prop]=role;if(prop==='month')c.interpretation.focusRole=role;outputs.add(JSON.stringify(read(c,lang)));}assert.equal(outputs.size,10,prop+' sensitivity');}
 for(const key of ['season','hiddenStems','internalLinks']){const c=structuredClone(fixtures[0]);if(key==='season')c.interpretation.season='summer';if(key==='hiddenStems')c.interpretation.hiddenStems.month=[{role:'opportunity'}];if(key==='internalLinks')c.interpretation.internalLinks=[{branch:'clash'}];assert.notEqual(JSON.stringify(read(c,lang)),JSON.stringify(reports[0]),key+' sensitivity');}
 const c=structuredClone(fixtures[0]),snapshot=JSON.stringify(c);read(c,lang);assert.equal(JSON.stringify(c),snapshot,'No chart mutation');
 const narratives=new Set();for(const stem of '甲乙丙丁戊己庚辛壬癸'){const c=structuredClone(fixtures[0]);c.pillars.day.stem=stem;narratives.add(JSON.stringify(read(c,lang).sections[0]));}assert.equal(narratives.size,10);
}
console.log('Passed bilingual Saju: five sections, whole-chart sensitivity, 10 day stems, 10 roles at each position, hidden stems, season, links, unknown time, immutable charts.');
