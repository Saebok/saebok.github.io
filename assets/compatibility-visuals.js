// Additive views of already-calculated symbols; no invented compatibility percentage.
window.SaebokCompatibilityVisuals={render(data,names,lang,create){
 const ko=lang==='ko',c=data.comparison,root=create('section',undefined,'couple-visuals');
 root.append(create('p',ko?'두 이야기를 한눈에':'TWO STORIES AT A GLANCE','eyebrow'));
 const heading=create('h3',ko?'두 명식은 어떻게 연결될까요?':'How do your charts connect?');root.append(heading);
 const harmony=c.crossBranchPairs.filter(p=>p.relation==='six_harmony').length;
 const tension=c.crossBranchPairs.filter(p=>p.relation==='clash').length;
 const total=c.crossPairsConsidered,other=Math.max(0,total-harmony-tension);
 const connection=create('figure',undefined,'couple-connection');
 const bar=create('div',undefined,'couple-connection-bar');bar.setAttribute('role','img');
 bar.setAttribute('aria-label',ko?'합 '+harmony+'쌍, 충 '+tension+'쌍, 그 외 '+other+'쌍':'Harmony: '+harmony+' pairs; tension: '+tension+' pairs; other: '+other+' pairs');
 const items=[['harmony',harmony,ko?'합으로 연결되는 쌍':'Harmony links'],['tension',tension,ko?'충으로 마주하는 쌍':'Contrasting links'],['other',other,ko?'그 외의 쌍':'Other pairs']];
 for(const [key,count] of items){if(!count)continue;const segment=create('span',undefined,'connection-segment '+key);segment.style.width=(count/total*100)+'%';segment.setAttribute('aria-hidden','true');bar.append(segment);}
 const legend=create('div',undefined,'connection-key');
 for(const [key,count,label] of items){const item=create('div',undefined,'connection-key-item '+key);item.append(create('strong',String(count)),create('span',label));legend.append(item);}
 const caption=create('figcaption',ko?'확인된 지지 조합 '+total+'쌍의 모습을 보여 줍니다. 관계의 점수나 성공 확률이 아닙니다.':'A picture of the '+total+' known branch pairs—not a relationship score or a probability of success.','field-note');connection.append(bar,legend,caption);root.append(connection);
 const explanation=create('details',undefined,'couple-visual-explanation');explanation.append(create('summary',ko?'이 연결은 어떻게 읽으면 좋을까요?':'How should I read these connections?'),create('p',ko?'합은 전통적으로 연결을, 충은 서로 다른 요구를 살펴보는 상징으로 읽습니다. 그 외는 이 두 가지 규칙에 해당하지 않는다는 뜻일 뿐, 관심이나 끌림이 없다는 뜻이 아닙니다. 한 조합을 여러 기둥에서 볼 수 있어 개수만으로 궁합을 판정하지 않습니다.':'Harmony offers an image of connection; a clash invites reflection on different needs. “Other” simply means neither of these two rules applies—it does not mean an absence of interest or attraction. A pattern can recur in several positions, so counts do not decide compatibility.'));root.append(explanation);
 const elements=create('figure',undefined,'couple-element-visual');elements.append(create('h3',ko?'서로의 오행을 나란히':'Your elements, side by side'));
 const people=create('div',undefined,'couple-element-people');
 names.forEach((name,i)=>{const label=create('span',name,'partner-label partner-'+i);people.append(label);});elements.append(people);
 const elementNames=ko?{wood:'목',fire:'화',earth:'토',metal:'금',water:'수'}:{wood:'Wood',fire:'Fire',earth:'Earth',metal:'Metal',water:'Water'};
 const colors={wood:'#91b89a',fire:'#d99c83',earth:'#d2ba83',metal:'#dedbd3',water:'#8bb2c8'};
 const rows=create('div',undefined,'couple-element-rows');
 for(const item of c.elementCounts){const row=create('div',undefined,'couple-element-row'),label=create('span',elementNames[item.element],'couple-element-label');row.append(label);
  [item.first,item.second].forEach((count,i)=>{const track=create('div',undefined,'couple-element-track partner-'+i),fill=create('span');track.setAttribute('role','img');track.setAttribute('aria-label',names[i]+' · '+elementNames[item.element]+' · '+count);fill.style.width=(count/8*100)+'%';fill.style.background=colors[item.element];const number=create('b',String(count));track.append(fill,number);row.append(track);});rows.append(row);
 }
 elements.append(rows,create('figcaption',ko?'두 사람 모두 같은 0–8 눈금으로 표시합니다. 알려진 천간·지지의 개수이며 강약이나 서로의 부족함을 뜻하지 않습니다. 모르는 기둥은 세지 않습니다.':'Both charts use the same 0–8 scale. These are counts of known stems and branches, not weighted strengths or personal deficits. Unknown pillars are left out.','field-note'));root.append(elements);return root;
}};
