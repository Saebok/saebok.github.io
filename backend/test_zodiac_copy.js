const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const scope={window:{}};vm.runInNewContext(fs.readFileSync('assets/zodiac.js','utf8'),scope);
const node=(tag,text)=>({text:text||'',children:[],append(...els){this.children.push(...els);}});
const text=n=>n.text+' '+n.children.map(text).join(' ');
const branches='子丑寅卯辰巳午未申酉戌亥';
for(const ko of [false,true]){
 const names=new Set();
 for(const b of branches){const chart={pillars:{year:{hanja:'甲'+b},day:{hanja:'乙'+b}}};const rendered=text(scope.window.SaebokZodiac(chart,ko,node,'Sample'));assert(!/undefined|NaN/.test(rendered));assert(rendered.includes(b));names.add(rendered);}
 assert.equal(names.size,12);
 const unknown=text(scope.window.SaebokZodiac({pillars:{year:null,day:{hanja:'甲子'}}},ko,node));assert(unknown.includes(ko?'출생 시간 확인 필요':'Birth time needed'));
}
console.log('Passed all 12 animal mappings and unresolved-year rendering in both languages.');
