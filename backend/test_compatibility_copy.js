// Pure view-model checks. No browser, requests, real birth details or paid services.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),path=require('node:path');
class Part{constructor(tag,text='',cls=''){this.tag=tag;this.text=text??'';this.className=cls;this.children=[];}append(...nodes){this.children.push(...nodes);}flatten(){return this.text+'\n'+this.children.map(x=>x instanceof Part?x.flatten():String(x)).join('\n');}find(tag){return [...(this.tag===tag?[this]:[]),...this.children.flatMap(x=>x instanceof Part?x.find(tag):[])];}}
const context={window:{},document:{createDocumentFragment:()=>new Part('fragment')}};
vm.runInNewContext(fs.readFileSync(path.join(__dirname,'../assets/compatibility-warm.js'),'utf8'),context);
const stems='甲乙丙丁戊己庚辛壬癸',elements=['wood','wood','fire','fire','earth','earth','metal','metal','water','water'],generates={wood:'fire',fire:'earth',earth:'metal',metal:'water',water:'wood'};
const combinations=['甲己','乙庚','丙辛','丁壬','戊癸'],clashes=['甲庚','乙辛','丙壬','丁癸'];
function fixture(a,b,branch='none'){
 const pair=[a,b].sort().join(''),matches=table=>table.some(x=>[...x].sort().join('')===pair);
 const e=elements[stems.indexOf(a)],f=elements[stems.indexOf(b)];
 return {people:[{pillars:{day:{stem:a}}},{pillars:{day:{stem:b}}}],comparison:{dayStemRelation:a===b?'same':matches(combinations)?'combination':matches(clashes)?'clash':'none',kind:e===f?'shared_element':generates[e]===f?'first_nourishes_second':generates[f]===e?'second_nourishes_first':'first_shapes_second',dayBranchRelation:branch}};
}
const names=['_ALPHA_PARTNER_','_BETA_PARTNER_'];
const render=(data,names,lang)=>context.window.SaebokCompatibilityReading({data,names,lang,create:(tag,text,cls)=>new Part(tag,text,cls)});
let count=0;
for(const lang of ['en','ko'])for(const a of stems){const partnerVariants=new Set();for(const b of stems){
 const data=fixture(a,b),tree=render(data,names,lang),text=tree.flatten();
 assert.equal(tree.find('h3').length,6,'six relationship sections');
 assert(!/undefined|NaN|\{[ab]\}/.test(text),'no missing profile or unreplaced role');
 assert(Math.abs(text.split(names[0]).length-text.split(names[1]).length)<=2,'balanced named participation: '+lang+' '+a+b);
 const reversed=render(fixture(b,a),[...names].reverse(),lang).flatten();
 assert.equal(text,reversed,'switching form order must not change the couple narrative');
 const model=context.window.SaebokCoupleModel(data,names,lang);
 assert(model.loop.includes(names[0])&&model.loop.includes(names[1]),'misunderstanding is a two-way interaction');
 assert(model.agreement.includes(names[0])&&model.agreement.includes(names[1]),'both partners contribute to repair');
 partnerVariants.add(text);count++;
 }assert.equal(partnerVariants.size,10,'changing the partner changes the story for every first profile');}
for(const lang of ['en','ko'])for(const branch of ['six_harmony','clash','same','unknown'])assert.equal(render(fixture('辛','乙',branch),names,lang).find('h3').length,6);
console.log('Passed '+count+' bilingual pair renders, partner-order invariance, balanced participation, distinct partner stories and branch variants.');
