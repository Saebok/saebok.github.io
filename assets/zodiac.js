window.SaebokZodiac=(chart,ko,create,name='')=>{
 const branches='子丑寅卯辰巳午未申酉戌亥';
 const animals=ko?['쥐','소','호랑이','토끼','용','뱀','말','양','원숭이','닭','개','돼지']:['Rat','Ox','Tiger','Rabbit','Dragon','Snake','Horse','Goat','Monkey','Rooster','Dog','Pig'];
 const icons=['🐀','🐂','🐅','🐇','🐉','🐍','🐎','🐐','🐒','🐓','🐕','🐖'];
 const card=create('section',undefined,'sample-highlight zodiac-card');
 card.append(create('p',ko?'명식 속 동물 상징':'YOUR CHART’S ANIMAL SYMBOLS','eyebrow'),create('h3',name||(ko?'나의 동물 상징':'Your symbolic animals')));
 for(const [key,label] of [['year',ko?'년지 · 띠 상징':'Year branch · zodiac symbol'],['day',ko?'일지 · 동물 상징':'Day branch · animal symbol']]){
  const pillar=chart.pillars[key],i=pillar?branches.indexOf(pillar.hanja[1]):-1;
  card.append(create('p',label+' — '+(i<0?(ko?'출생 시간 확인 필요':'Birth time needed'):icons[i]+' '+animals[i]+' · '+pillar.hanja[1])));
 }
 card.append(create('p',ko?'계산된 지지에 대응하는 전통 동물입니다. 수호령이나 운명의 짝을 뜻하지 않으며 성격·궁합을 판정하지 않습니다. 년주는 입춘 기준으로 계산하므로 흔히 아는 음력 띠와 다를 수 있습니다.':'These traditional animals correspond to the calculated branches. They are symbolic associations, not spirit guides or judgments about personality or compatibility. The year pillar uses Start of Spring and can differ from a Lunar New Year zodiac sign.','field-note'));
 const source=create('a',ko?'십이지 동물의 전통적 대응 보기 ↗':'Traditional branch–animal correspondences ↗');source.href='https://en.chinaculture.org/created/2005-10/21/content_74782_3.htm';source.target='_blank';source.rel='noopener noreferrer';card.append(source);return card;
};
