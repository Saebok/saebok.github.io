// Presentation only: preserve the reading text and let native details/summary handle input.
window.SaebokReadingAccordion={enhance(root){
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
}};
