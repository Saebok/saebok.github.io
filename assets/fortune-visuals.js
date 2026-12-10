// Additive chart overview: the existing reading sections and prose are left intact.
window.SaebokFortuneVisuals={render(data,result,create,ko){
 const names=ko?{wood:'목',fire:'화',earth:'토',metal:'금',water:'수'}:{wood:'Wood',fire:'Fire',earth:'Earth',metal:'Metal',water:'Water'};
 const colors={wood:'#91b89a',fire:'#d99c83',earth:'#d2ba83',metal:'#dedbd3',water:'#8bb2c8'};
 const overview=create('section',undefined,'fortune-visual-overview');
 overview.append(create('p',ko?'명식의 모습을 한눈에':'YOUR CHART AT A GLANCE','eyebrow'));
 const pillars=create('div',undefined,'pillars fortune-pillars');
 for(const [key,label] of [['year',ko?'년주':'Year'],['month',ko?'월주':'Month'],['day',ko?'일주':'Day'],['hour',ko?'시주':'Hour']]){
  const p=data.pillars[key],card=create('article',undefined,'pillar');if(key==='day')card.classList.add('fortune-day-pillar');
  card.append(create('p',label),create('strong',p?p.hanja:'—'),create('h3',p?p.korean:(ko?'미정':'Unknown')),create('small',p?names[p.stemElement]+' / '+names[p.branchElement]:(ko?'출생 시간 확인 필요':'Birth time needed')));pillars.append(card);
 }
 overview.append(pillars);
 const figure=create('figure',undefined,'fortune-elements');
 const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 220 220');svg.setAttribute('role','img');svg.setAttribute('aria-label',ko?'확인된 명식 글자의 오행별 개수':'Element counts among the known chart symbols');
 const ring=(color)=>{const c=document.createElementNS(ns,'circle');c.setAttribute('cx','110');c.setAttribute('cy','110');c.setAttribute('r','78');c.setAttribute('fill','none');c.setAttribute('stroke',color);c.setAttribute('stroke-width','19');return c;};
 svg.append(ring('#ffffff0b'));const total=data.symbolCount,circumference=2*Math.PI*78;let offset=0;
 for(const [key,count] of Object.entries(data.elements)){
  if(count<=0)continue;const c=ring(colors[key]),length=count/total*circumference;
  c.setAttribute('stroke-dasharray',length+' '+(circumference-length));c.setAttribute('stroke-dashoffset',String(-offset));c.setAttribute('transform','rotate(-90 110 110)');svg.append(c);offset+=length;
 }
 for(const [value,y,size,color] of [[String(total),110,40,'#ede5d2'],[ko?'개의 글자':'symbols',140,14,'#acb6aa']]){
  const t=document.createElementNS(ns,'text');t.setAttribute('x','110');t.setAttribute('y',String(y));t.setAttribute('text-anchor','middle');t.setAttribute('font-size',String(size));t.setAttribute('fill',color);t.textContent=value;svg.append(t);
 }
 const caption=create('figcaption');caption.append(create('h3',ko?'오행의 모습':'Your five-element picture'));
 const legend=create('ul',undefined,'fortune-element-legend');
 for(const [key,count] of Object.entries(data.elements)){const li=create('li'),dot=create('i');dot.style.background=colors[key];dot.setAttribute('aria-hidden','true');li.append(dot,create('span',names[key]),create('strong',String(count)));legend.append(li);}
 caption.append(legend,create('p',ko?'확인된 천간·지지의 단순 개수입니다. 오행의 강약이나 재물 점수가 아닙니다.':'Simple counts of the known stems and branches—not element strength or a wealth score.','field-note'));figure.append(svg,caption);overview.append(figure);result.append(overview);
}};
