const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const scope={window:{},document:{getElementById(id){return {value:id==='reading-name'?'Fictional Guest':'1990-01-15'};}},Date,Intl};
vm.runInNewContext(fs.readFileSync('assets/wealth-copy.js','utf8'),scope);vm.runInNewContext(fs.readFileSync('assets/wealth.js','utf8'),scope);
const copy=scope.window.SaebokWealthCopy;
const make=(tag,text,cls)=>({tag,text:text||'',className:cls||'',children:[],dataset:{},setAttribute(key,value){this[key]=value;},classList:{add(){}},append(...v){this.children.push(...v);},focus(){},scrollIntoView(){}});
const text=n=>n.text+' '+n.children.map(text).join(' ');
for(const lang of ['en','ko']){
 assert.equal(Object.keys(copy.profiles).length,10);assert.equal(Object.keys(copy.roles).length,10);
 const moneyStories=new Set();
 for(const [stem,profile] of Object.entries(copy.profiles)){
  assert.equal(profile[lang].length,7);moneyStories.add(profile[lang][1]);
  const chart={pillars:{year:{hanja:'己巳'},month:{hanja:'丁丑'},day:{stem,hanja:stem+'子',stemElement:'metal'},hour:null},cycles:null,fortune:{visibleWealthStems:0,annual:Object.keys(copy.roles).map((role,i)=>({role,year:2026+i,pillar:{hanja:'丙午'},tenGod:'test'})),cycleThemes:[],calendar:{from:'2026-12-11',through:'2027-01-24',timezone:'Asia/Seoul',groups:{documents:[],opening:[],business:[]}}}};
  const result=make('section');scope.window.SaebokWealth.render(chart,result,make,lang==='ko');const rendered=text(result);
  assert(!/undefined|NaN|No wealth-stem marker|Your chosen focus/.test(rendered));
  for(const role of Object.values(copy.roles))for(const part of role[lang])assert(rendered.includes(part));
  assert(rendered.includes(lang==='ko'?'사업을 생각한다면':'If you are considering a business'));
  assert(rendered.includes(lang==='ko'?'돈을 남기는 일상':'Everyday habits'));
 }
 assert.equal(moneyStories.size,10);
}
console.log('Passed 20 bilingual complete wealth renders, all ten distinct portraits and ten period stories, all topics and empty-calendar handling.');
