// Presentation only: preserve the reading text and let native details/summary handle input.
(() => {
const bindings=new WeakMap();
let scrollRun=0,originalAnchor;
const primary='.meaning-card:not(.reading-static),details.sample-provenance,details.compatibility-chart-details';
const defaults={accept:d=>d.classList.contains('reading-disclosure'),group:(d,root)=>d.classList.contains('wealth-year')||d.classList.contains('wealth-cycle')?d.parentElement:d.parentElement.closest('details')||root};
function bind(root,options){
 let state=bindings.get(root);
 if(state){if(options)state.options=options;return;}
 state={options:options||defaults};bindings.set(root,state);
 const siblings=selected=>[...root.querySelectorAll('details')].filter(d=>d!==selected&&state.options.accept(d)&&state.options.group(d,root)===state.options.group(selected,root));
 function change(selected,opening,preserve){
  const summary=[...selected.children].find(e=>e.tagName==='SUMMARY');
  const top=summary?.getBoundingClientRect().top;
  const html=document.documentElement,token=preserve?++scrollRun:0;
  if(preserve){if(originalAnchor===undefined)originalAnchor=html.style.overflowAnchor;html.style.overflowAnchor='none';}
  if(opening)for(const other of siblings(selected))other.open=false;
  selected.open=opening;
  if(preserve&&summary){
   // Keep the clicked heading at the same viewport coordinate after its sibling collapses.
   const adjust=()=>{if(token!==scrollRun)return;const delta=summary.getBoundingClientRect().top-top;if(Math.abs(delta)>.5)window.scrollBy({top:delta,left:0,behavior:'instant'});};
   adjust();requestAnimationFrame(()=>{if(token!==scrollRun)return;adjust();html.style.overflowAnchor=originalAnchor;originalAnchor=undefined;});
  }
 }
 root.addEventListener('click',event=>{
  if(event.defaultPrevented||event.button!==0)return;
  const summary=event.target.closest('summary');
  if(!summary||!root.contains(summary)||event.target.closest('a,button,input,select,textarea'))return;
  const selected=summary.parentElement;
  if(selected.tagName!=='DETAILS'||!state.options.accept(selected))return;
  event.preventDefault();summary.focus({preventScroll:true});change(selected,!selected.open,true);
 });
 root.addEventListener('toggle',event=>{
  const selected=event.target;
  if(selected.tagName==='DETAILS'&&selected.open&&state.options.accept(selected)&&siblings(selected).some(d=>d.open))change(selected,true,false);
 },true);
}
window.SaebokReadingAccordion={configure(root,options){bind(root,options);},enhance(root){
 bind(root);
 let firstNarrative=true;
 const cards=[...root.querySelectorAll('.meaning-card:not(.reading-static),details.sample-provenance,details.compatibility-chart-details')];
 for(const original of cards){
  if(original.classList.contains('reading-disclosure'))continue;
  let card=original;
  if(card.tagName!=='DETAILS'){
   const heading=[...card.children].find(el=>/^H[2-6]$/.test(el.tagName));if(!heading)continue;
   const replacement=document.createElement('details');
   for(const attr of card.attributes)replacement.setAttribute(attr.name,attr.value);
   const summary=document.createElement('summary');summary.append(heading);replacement.append(summary);
   while(card.firstChild)replacement.append(card.firstChild);
   replacement.open=firstNarrative;firstNarrative=false;
   card.replaceWith(replacement);card=replacement;
  }
  const summary=[...card.children].find(el=>el.tagName==='SUMMARY');if(!summary)continue;
  // Replace only the old decorative plus, retaining the accessible title and content.
  for(const span of [...summary.querySelectorAll('span')])if(['＋','+'].includes(span.textContent.trim()))span.remove();
  const label=document.createElement('span');label.className='reading-summary-label';
  while(summary.firstChild)label.append(summary.firstChild);
  const icon=document.createElement('span');icon.className='reading-toggle';icon.setAttribute('aria-hidden','true');
  summary.append(label,icon);card.classList.add('reading-disclosure');
 }
 // Native nested/chart/decade disclosures use the same label and plus/minus treatment.
 for(const card of root.querySelectorAll('details:not(.reading-disclosure)')){
  const summary=[...card.children].find(el=>el.tagName==='SUMMARY');if(!summary)continue;
  const label=document.createElement('span');label.className='reading-summary-label';
  while(summary.firstChild)label.append(summary.firstChild);
  const icon=document.createElement('span');icon.className='reading-toggle';icon.setAttribute('aria-hidden','true');
  summary.append(label,icon);card.classList.add('reading-disclosure');
 }
}};

})();
