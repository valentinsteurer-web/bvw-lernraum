(()=>{
'use strict';
const key='bvw-studio-20', data=readLocal(key,{});
const defaults={times:{},bookmarks:[],errors:[],custom:[],tests:[],hide:[],theme:'standard',scene:'alps',ink:'chapter',light:'auto',low:false};
for(const [k,v] of Object.entries(defaults))if(data[k]==null)data[k]=v;
const save=()=>persist(key,data), h=x=>esc(String(x??'')), allQ=(s,el=document)=>[...el.querySelectorAll(s)];
const btn=(action,label,cls='')=>`<button type="button" class="${cls}" data-do="${action}">${label}</button>`;
const pane=(title,body)=>`<section class="unit"><h3>${title}</h3>${body}</section>`;
const actions={}, box=document.createElement('dialog');
box.id='lab';box.setAttribute('aria-labelledby','labTitle');document.body.append(box);
box.innerHTML=`<div class="labHead"><button data-do="back" aria-label="Zurück">←</button><h2 id="labTitle"></h2><button data-do="close" aria-label="Schließen">×</button></div><div id="labBody"></div>`;
const body=$('labBody');
let parent='',page='',ticker,armed=false;
function screen(name,title,content,back=''){
  clearInterval(ticker);page=name;parent=back;
  $('labTitle').textContent=title;box.querySelector('[data-do=back]').hidden=!back;
  body.innerHTML=content;box.dataset.part=String(view==='read'?part:1);
  if(!box.open)box.showModal();
  box.scrollTop=0;
}
actions.back=()=>actions[parent]?.();
actions.close=()=>box.close();
box.addEventListener('close',()=>{clearInterval(ticker);page='';armed=false});
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-do]');if(!b)return;
  const [a,...args]=b.dataset.do.split(':');actions[a]?.(...args);
});
const navItems=[['plan','Lernplan','chart'],['mine','Mein Lernheft','book'],['games','Spielerisch üben','quiz'],['tests','Prüfungsstudio','exam']];
const quiet=()=>data.low||preferences.motionPref==='off'||matchMedia('(prefers-reduced-motion: reduce)').matches;
const percentText=(n,d)=>d?Math.round(n*100/d)+' %':'–';
function celebrate(el,text){
  notifyStudy(text);if(quiet())return;
  const layer=document.createElement('div');layer.className='fest';layer.ariaHidden='true';
  for(let i=0;i<24;i++){
    const dot=document.createElement('i');dot.style.cssText='left:'+Math.random()*100+'%;animation-delay:'+Math.random()*.32+'s';layer.append(dot);
  }
  (el?.closest('dialog[open]')||document.body).append(layer);setTimeout(()=>layer.remove(),1500);
}
function result(e,answer,yes,no){
  const area=$('quiz-solution');
  area.classList.remove('popOk','popNo');void area.offsetWidth;area.classList.add(no.length?'popNo':'popOk');
  if(no.length){
    data.errors=[{q:e.question,a:answer,tip:[...no,...yes].join(' · '),id:e.section.id,time:todayKey()},...data.errors.filter(x=>x.q!==e.question)].slice(0,200);save();
  }
  const today=readLocal('bvw-day',{});
  if(+preferences.goalPref===(today.day===todayKey()?today.count:0)+1)setTimeout(()=>celebrate(area,'Tagesziel erreicht!'),180);
}
function look(){
  const root=document.body;
  root.dataset.palette=data.theme;root.dataset.scene=data.scene;
  const hour=new Date().getHours();
  root.dataset.light=data.light==='auto'?(hour<6||hour>=21?'night':hour<10?'dawn':hour>=17?'dusk':'day'):data.light;
  root.classList.toggle('low',data.low);
  root.classList.toggle('warm',data.warm===true);
  const sky=main.querySelector('.sky');
  if(sky&&sky.dataset.art!==data.scene){
    sky.dataset.art=data.scene;
    sky.querySelector('svg')?.remove();
    if(['pines','lake'].includes(data.scene))sky.insertAdjacentHTML('afterbegin',landscape(data.scene));
  }
}
function landscape(scene){
  const forest=scene==='pines';
  const trees=(n,y,scale,fill)=>Array.from({length:n},(_,i)=>{
    const x=i*1220/n,sz=scale*(.48+.51*Math.abs(Math.sin(i*42.74)));
    return '<path transform="translate('+x+' '+(y+12*Math.sin(i*.3))+') scale('+sz+')" fill="'+fill+'" d="M-5 0v-24h-27l17-28h-11l16-30h-9L0-133l19 51h-9l16 30H15l17 28H5V0Z"/>';
  }).join('');
  return `<svg viewBox="0 0 1200 325" preserveAspectRatio="xMaxYMid slice" aria-hidden="true"><defs>
    <linearGradient id="svSky" x2="0" y2="1"><stop stop-color="#335b84"/><stop offset=".62" stop-color="#ffc696"/><stop offset="1" stop-color="#82bdc8"/></linearGradient>
    <linearGradient id="svLake" x2="0" y2="1"><stop stop-color="#7cbdc3"/><stop offset="1" stop-color="#16375b"/></linearGradient></defs>
    <path d="M0 0H1200V325H0Z" fill="url(#svSky)"/><circle cx="945" cy="117" r="52" fill="#ffebba"/>
    <path fill="#686887" d="M0 232L530 57 640 133 732 41 875 170 973 113 1018 143 1140 69 1200 93V325H0Z"/>
    <path fill="#e1d8d0" d="M672 101L732 41 797 100 743 70 727 86 719 69Z M1100 93L1140 69 1190 89 1140 81 1130 92 1126 85Z"/>
    <path fill="#345573" d="M0 140L540 82 772 152 903 190 1019 145 1200 106V325H0Z"/>
    <path fill="#1e4156" d="M0 130L620 97 875 202 1030 192 1200 114V325H0Z"/>
    ${forest?trees(95,246,.74,'#183b4e')+trees(55,307,1.3,'#112e3b')+trees(34,390,2.4,'#0e2031'):
    '<path d="M0 201H1200V325H0Z" fill="url(#svLake)"/><path d="M0 120L878 227 0 265Z M1200 180L1080 216H1200Z" fill="#153044"/><path d="M976 267l12 10h49l9-10z M1009 212v50h-29Z M1013 218v44h22Z" fill="#ffedce"/><path stroke="#bce9e9" stroke-width="2" d="M880 226h36m11-12h57m-61 20h40m-23 45h32m-122 17h61m110-10h35"/>'}
  </svg>`;
}
function homeUI(){
  const n=$('studioNav');if(!n)return;
  n.innerHTML=navItems.map(([id,label,art])=>btn(id,icon(art,18)+label)).join('')+btn('design',icon('grid',17),'customize');
  n.lastElementChild.title='Startseite anpassen';n.lastElementChild.setAttribute('aria-label','Startseite anpassen');
  const scene=main.querySelector('.landscape');
  if(!scene.querySelector('.sky')){
    scene.insertAdjacentHTML('afterbegin','<div class="sky" aria-hidden="true"><i></i><i></i><i></i></div>');
    if(!quiet()){
      const number=scene.querySelector('.progress-ring b'),target=Number.parseInt(number.textContent);
      const start=performance.now();
      function animate(now){
        if(!number.isConnected)return;
        const t=Math.min(1,(now-start)/650);
        number.firstChild.nodeValue=String(Math.round(target*(1-(1-t)**3)));
        if(t<1)requestAnimationFrame(animate);
      }
      requestAnimationFrame(animate);
    }
  }
  for(const name of ['modules','practice','quick-actions']){
    const el=main.querySelector('.'+name);el.hidden=data.hide.includes(name);
    if(el.previousElementSibling.matches('.section-title'))el.previousElementSibling.hidden=el.hidden;
  }
  if(readLocal('bvw-round20',null)&&!scene.querySelector('[data-do=resume]')&&!currentQuestion)scene.querySelector('.hero-actions').insertAdjacentHTML('afterend',btn('resume','Fragerunde fortsetzen →','restoreRound'));
  look();
}
const due=()=>quizEntries.filter(x=>priority(x)>=3||quizReview.has(reviewKey(x)));
const goTo=(s,id=s.id)=>{box.close();go(s.n,id)};
actions.chapter=id=>goTo(chapter(id));
let lastInput=Date.now(),tick=Date.now(),dirty=false;
for(const event of ['pointerdown','keydown','scroll','touchstart','mousemove'])document.addEventListener(event,()=>lastInput=Date.now(),{passive:true});
function measure(){
  const now=Date.now(),dt=Math.min(now-tick,5500);tick=now;
  if(!document.hidden&&document.hasFocus()&&now-lastInput<65000){
    const id=quiz.open?currentQuestion?.section.id:view==='read'&&!document.querySelector('dialog[open]')?activeId:null;
    if(chapter(id)){data.times[id]=(data.times[id]||0)+dt;dirty=true}
  }
  if(dirty){save();dirty=false}
}
setInterval(measure,5000);
function statsPlan(){
  const practiced=quizEntries.filter(statFor),good=practiced.filter(e=>statFor(e).run>0).length;
  const lastTests=data.tests.slice(0,3),avg=lastTests.reduce((a,t)=>a+t.pct,0)/Math.max(1,lastTests.length);
  const hitRate=100*good/Math.max(1,practiced.length);
  const score=Math.round(lastTests.length&&practiced.length ? 0.7*hitRate+0.3*avg : lastTests.length?avg:hitRate);
  const until=Math.round((Date.parse(preferences.datePref)-Date.parse(todayKey()))/86400000);
  const pending=chapters.filter(c=>!completed.has(c.id)),weak=weakTopics();
  const days=Math.max(1,Math.min(pending.length,until>0?until:5));
  const from=new Date();
  const slots=Array.from({length:days},(_,i)=>{
    const date=new Date(from);date.setDate(date.getDate()+i);
    const group=pending.slice(Math.ceil(i*pending.length/days),Math.ceil((i+1)*pending.length/days));
    return group.length?'<h4>'+(!i?'Heute':date.toLocaleDateString('de-AT',{weekday:'short',day:'numeric',month:'short'}))+'</h4>'+group.map(s=>btn('chapter:'+s.id,h(s.title)+' →')).join(''):'';
  });
  const d=due();
  const times=chapters.map(c=>[c,Math.floor((data.times[c.id]||0)/1000)]).filter(x=>x[1]).sort((a,b)=>b[1]-a[1]);
  screen('plan','Dein Lernplan',
  `<div class="labStats"><div>${progressRing(score,100,'Übungsstand')}</div><div><b>Geschätzte Prüfungsreife</b><p>${practiced.length} von ${quizEntries.length} Fragen geübt · ${good} zuletzt richtig</p></div></div>
  <details><summary>Wie wird das geschätzt?</summary>Bei geübten Fragen zählt der Anteil der zuletzt richtigen Antworten. Liegen auch Prüfungen vor, zählen sie zu 30 % mit dem Schnitt der letzten drei Versuche. Bei nur einer Datenquelle zählt diese allein. Eine kleine Stichprobe ist wenig aussagekräftig. Das ist keine Notenprognose.</details>
  <div class="labRow">${btn('wrong','Fehlerheft · '+data.errors.length)}${btn('flash','Blitzwiederholung')}${btn('history','Notenverlauf')}</div>`+
  pane('Nächster Schritt',d.length?btn('due',d.length+' Fragen wiederholen','primary')+'<p>Fällige, gemerkte und zuletzt falsch beantwortete Fragen.</p>':pending.length?btn('chapter:'+pending[0].id,h(pending[0].title)+' lesen','primary'):'Alles bearbeitet. Probiere eine neue Prüfung.')+
  pane('Deine Schwerpunkte',weak.map(({s,count})=>btn('topic:'+s.id,h(s.title)+' · '+count+' unsicher')).join('')||'Keine offenen Fehler aus den regulären Abfragen.')+
  pane('Offene Kapitel',`<label>Schularbeit am<input id="deadline20" type="date" value="${h(preferences.datePref)}"></label><p>${until>0?'Bis zum Vortag sind '+until+' Lerntage verfügbar.':'Ohne zukünftigen Termin plane ich mit fünf Tagen.'} Freie Tage bleiben für Wiederholungen.</p>`+(slots.join('')||'Alle Kapitel gelernt.'))+
  pane('Aktive Lernzeit',times.map(([c,t])=>`<div class="barItem">${h(c.title)} · ${Math.floor(t/60)} min ${t%60} s<progress max="${times[0][1]}" value="${t}"></progress></div>`).join('')+'<small>Nur Lesen und Abfragen im aktiven Fenster. Pause nach etwa einer Minute ohne Eingabe.</small>'));
  $('deadline20').onchange=e=>{$('datePref').value=e.target.value;storeSettings();homeExtras();statsPlan()};
}
actions.plan=statsPlan;
actions.topic=id=>{box.close();practiceChapter(id)};
function batch(entries){
  if(!entries.length)return;
  if(sprintEnd){notifyStudy('Beende zuerst die Kurzrunde.');return}
  box.close();quizTopic.value='all';currentTopic='all';roundTopics.clear();
  quizHistory=[];quizPosition=-1;pendingQuiz=new Set();quizQueue=shuffle(entries);
  nextQuizQuestion();quiz.showModal();
}
actions.due=()=>batch(due());
actions.wrong=()=>screen('wrong','Fehlerheft',
  '<p>Hier stehen deine zuletzt falsch beantworteten Fragen und die Hinweise aus der Korrektur.</p>'+
  (data.errors.length?btn('retry','Diese Fragen üben','primary'):'Noch keine Fehler seit dem Update.')+
  data.errors.map((e,i)=>pane(h(e.q),`<small>${h(e.time)} · Deine Antwort</small><p>${h(e.a)}</p><b>Zum Vergleichen</b><p>${h(e.tip)}</p>${btn('forget:'+i,'Erledigt')}`)).join(''),'plan');
actions.retry=()=>batch(quizEntries.filter(e=>data.errors.some(x=>x.q===e.question)));
actions.forget=i=>{data.errors.splice(+i,1);save();actions.wrong()};
actions.flash=()=>{
  const sorted=[...chapters].sort((a,b)=>due().filter(e=>e.section===b).length-due().filter(e=>e.section===a).length);
  screen('flash','10 Minuten vor der Schularbeit','<p>Deine unsicheren Kapitel zuerst. Versuche die Antwort zu sagen, bevor du aufklappst.</p>'+sorted.map(c=>`<details><summary>${h(c.title)}</summary><p>${h(c.recap||lexRows.find(x=>x.section===c)?.short)}</p>${btn('chapter:'+c.id,'Zum Kapitel')}</details>`).join(''),'plan');
};

let focusMode=false,undoStack=[],talking=false,studyChapter,focusLine;
const inks=[['chapter','Kapitelfarbe'],['gold','Gelb · wichtig'],['red','Rot · unklar'],['green','Grün · verstanden']];
const owner=m=>chapters.find(c=>m.id.startsWith(c.id+'b'));
const options=(list,value)=>list.map(([k,t])=>`<option value="${h(k)}" ${k==value?'selected':''}>${h(t)}</option>`).join('');
function undoable(m){
  undoStack.push(m);
  const el=$('undo20');el.hidden=false;
  clearTimeout(el.timer);el.timer=setTimeout(()=>el.hidden=true,7000);
}
actions.undo=()=>{
  const m=undoStack.pop();if(!m)return;
  if(!reader.highlights.some(x=>x.id===m.id&&x.text===m.text&&x.offset===m.offset))reader.highlights.push(m);
  persist(readerKey,reader);paintMarks();$('undo20').hidden=true;
  if(box.open)actions.mine();
};
function readUI(){
  stopSpeech();
  main.querySelectorAll('.read-tools').forEach(el=>{
    const c=chapter(el.closest('article').id);if(!c)return;
    el.insertAdjacentHTML('beforeend',btn('readTools:'+c.id,icon('book',15)+' Lesewerkzeuge'));
  });
  updateMarkLabels();
}
function updateMarkLabels(){
  for(const stripe of main.querySelectorAll('[data-stripe]')){
    const note=reader.highlights[+stripe.dataset.stripe]?.note;
    stripe.title=note||'Markierung bearbeiten';
    stripe.classList.toggle('noted',!!note);
  }
}
function stopSpeech(){if(talking)window.speechSynthesis?.cancel();talking=false;$('stop20').hidden=true}
actions.stop=stopSpeech;
actions.readTools=id=>{
  studyChapter=chapter(id)||chapter(activeId);if(!studyChapter)return;
  const sub=lessonItems(studyChapter).filter(x=>x.label);
  const marks=reader.highlights.map((m,i)=>owner(m)===studyChapter?btn('editMark:'+i,h(m.text.slice(0,40))):'').join('');
  screen('readTools','Lesewerkzeuge',
    '<p>'+h(studyChapter.title)+'</p><div class="labRow">'+btn('speak','Vorlesen')+btn('line',focusMode?'Zeilenfokus aus':'Zeilenfokus an')+btn('cover','Definitionen abdecken')+btn('pair','Begriffe vergleichen')+btn('mine','Mein Lernheft')+'</div>'+
    pane('Textmarker','<label>Farbe beim Markieren<select id="chooseInk">'+options(inks,data.ink)+'</select></label><p>Tippe auf farbigen Text, um eine Notiz oder Lernkarte anzulegen.</p>'+marks)+
    pane('Lesezeichen setzen',[{id:studyChapter.id,label:'Kapitelanfang'},...sub].map(x=>btn('pin:'+x.id,(data.bookmarks.includes(x.id)?'★ ':'☆ ')+h(x.label))).join('')));
  $('chooseInk').onchange=e=>{data.ink=e.target.value;save()};
};
actions.pin=id=>{
  data.bookmarks=data.bookmarks.includes(id)?data.bookmarks.filter(x=>x!==id):[...data.bookmarks,id];
  save();actions.readTools(studyChapter.id);
};
actions.speak=()=>{
  if(!window.speechSynthesis){notifyStudy('Keine Vorlesestimme in diesem Browser.');return}
  stopSpeech();
  const sentences=($(studyChapter.id)?.innerText||studyChapter.recap||'').split(/\n+|(?<=[.!?])\s+/).filter(t=>t.length>2);
  box.close();talking=true;$('stop20').hidden=false;
  function next(){
    if(!talking||!sentences.length)return stopSpeech();
    const u=new SpeechSynthesisUtterance(sentences.shift());u.lang='de-AT';
    u.voice=speechSynthesis.getVoices().filter(v=>v.lang.startsWith('de')).sort((a,b)=>Number(b.localService)-Number(a.localService))[0]||null;
    u.onend=next;u.onerror=()=>{if(talking)notifyStudy('Die Vorlesestimme ist nicht verfügbar.');stopSpeech()};
    speechSynthesis.speak(u);
  }
  next();
};
actions.line=()=>{
  box.close();focusMode=!focusMode;document.body.classList.toggle('lineMode',focusMode);
  $('endLine').hidden=!focusMode;
  if(focusMode)setLine(innerHeight*.45);
};
function setLine(y){
  if(!focusMode)return;
  focusLine.style.top=Math.max(0,Math.min(innerHeight-44,y-22))+'px';
}
document.addEventListener('pointermove',e=>setLine(e.clientY),{passive:true});
document.addEventListener('pointerdown',e=>setLine(e.clientY),{passive:true});
const pairs=[['Prokura','Handlungsvollmacht'],['OG','KG'],['B2B','B2C'],['Aktie','Anleihe'],['Firma','Unternehmen'],['Angebot','Annahme'],['Rabatt','Skonto'],['ABGB','UGB'],['Garantie','Gewährleistung'],['GmbH','AG'],['KSchG','FAGG'],['Rügepflicht','Mängelrüge']];
const related=document.createElement('div');
related.id='related20';$('ask-answer').after(related);
function relatedTerms(){
  related.replaceChildren();
  if(askResult.hidden||!answerSource)return;
  const term=lexKey(answerSource.heading||savedLabel());
  const idx=pairs.findIndex(set=>set.some(s=>lexKey(s)===term));
  if(idx<0)return;
  const b=document.createElement('button');
  b.textContent=pairs[idx].join(' / ')+' vergleichen';
  b.onclick=()=>{askDialog.close();actions.pair(idx)};
  related.append(b);
}
$('ask-form').addEventListener('submit',relatedTerms);
actions.pair=(index='0')=>{
  screen('pair','Begriffe vergleichen','<div class="labRow">'+pairs.map((p,i)=>btn('pair:'+i,h(p.join(' / ')))).join('')+'</div><div class="pair20">'+[0,1].map(i=>'<div><label>Begriff '+(i+1)+'<input id="term'+i+'" list="vocab" value="'+h(pairs[index][i])+'"></label><div id="showTerm'+i+'"></div></div>').join('')+'</div><datalist id="vocab">'+lexRows.map(r=>'<option>'+h(r.heading)+'</option>').join('')+'</datalist>',studyChapter&&view==='read'?'readTools':'mine');
  for(const i of [0,1]){
    const field=$('term'+i);
    field.oninput=()=>{
      const k=lexKey(field.value),r=lexRows.find(x=>lexKey(x.heading)===k)||lexRows.find(x=>x.aliases.some(a=>lexKey(a)===k));
      const alt=!r&&field.value.length>1?explainConcept('Was bedeutet '+field.value+'?'):null;
      $('showTerm'+i).innerHTML=r?pane(h(r.heading),'<p>'+h(r.short)+'</p><small>'+h(r.detail)+'</small><p>'+btn('chapter:'+r.section.id,'Kapitel öffnen')+'</p>'):alt?.brief?pane(h(alt.heading||field.value),h(alt.brief.join(' '))):'Wähle einen Begriff aus der Liste.';
    };
    field.oninput();
  }
};
actions.cover=()=>{
  const rows=lexRows.filter(x=>x.section===studyChapter);
  screen('cover','Definitionen aufdecken','<p>Was bedeuten diese Begriffe?</p>'+(rows.length?rows:lexRows.filter(x=>x.section.n===studyChapter.n)).map(r=>'<details><summary>'+h(r.heading)+'</summary>'+h(r.short)+'</details>').join(''),'readTools');
};
function printSheet(title,content){
  const area=$('print20');area.innerHTML='<h1>'+h(title)+'</h1>'+content;
  document.body.classList.add('sheet20');window.print();
}
window.addEventListener('afterprint',()=>document.body.classList.remove('sheet20'));
function summary(){
  return chapters.map(c=>{
    const lines=reader.highlights.map((m,i)=>owner(m)===c?`<blockquote data-ink="${m.ink||'chapter'}">${h(m.text)}<p>${h(m.note)}</p>${btn('editMark:'+i,'Bearbeiten')}${btn('findMark:'+i,'Zum Text')}</blockquote>`:'').join('');
    return lines||reader.notes[c.id]?pane(h(c.title),lines+'<p>'+h(reader.notes[c.id])+'</p>'):'';
  }).join('')||'<p>Markiere eine Stelle im Lerntext oder schreibe eine Kapitelnotiz. Hier entsteht daraus deine Zusammenfassung.</p>';
}
actions.mine=()=>{
  const pins=data.bookmarks.map(id=>{
    const c=chapters.find(s=>id===s.id||id.startsWith(s.id+'b'));if(!c)return '';
    return btn('goto:'+id,h(c.title+' · '+(lessonItems(c).find(x=>x.id===id)?.label||'Anfang')))+btn('unpin:'+id,'×');
  }).join('');
  screen('mine','Mein Lernheft','<div class="labRow">'+btn('custom','Eigene Fragen · '+data.custom.length)+btn('pair','Vergleichen')+btn('wrong','Fehlerheft')+btn('pdf','Drucken / PDF')+(undoStack.length?btn('undo','Entfernen rückgängig'):'')+'</div>'+(pins?pane('Lesezeichen',pins):'')+'<h3>Meine Zusammenfassung</h3>'+summary());
};
actions.goto=id=>goTo(chapters.find(c=>id===c.id||id.startsWith(c.id+'b')),id);
actions.unpin=id=>{data.bookmarks=data.bookmarks.filter(x=>x!==id);save();actions.mine()};
actions.pdf=()=>printSheet('Meine BVW-Zusammenfassung',summary());
actions.findMark=i=>{const m=reader.highlights[i];goTo(owner(m),m.id);requestAnimationFrame(()=>main.querySelector('[data-stripe="'+i+'"]')?.scrollIntoView({block:'center'}))};
actions.editMark=i=>{
  const m=reader.highlights[i];if(!m)return;
  screen('editMark','Markierung','<blockquote>'+h(m.text)+'</blockquote><label>Farbe<select id="ink20">'+options(inks,m.ink||'chapter')+'</select></label><label>Notiz zur Stelle<textarea id="memo20" maxlength="1600">'+h(m.note)+'</textarea></label><div class="labRow">'+btn('close','Fertig','primary')+btn('makeCard:'+i,'Karte erstellen')+btn('deleteMark:'+i,'Entfernen')+'</div>','mine');
  $('ink20').onchange=$('memo20').oninput=()=>{
    m.note=$('memo20').value;m.ink=$('ink20').value;persist(readerKey,reader);paintMarks();updateMarkLabels();
  };
};
actions.deleteMark=i=>{undoable(reader.highlights[i]);reader.highlights.splice(i,1);persist(readerKey,reader);paintMarks();actions.mine()};
actions.makeCard=i=>{
  const m=reader.highlights[i];actions.custom();
  $('myQ').value='Was bedeutet „'+m.text+'“?';
  const exact=lexRows.find(x=>lexKey(x.heading)===lexKey(m.text));
  $('myA').value=m.note||exact?.short||'';
  if(!$('myA').value){$('myQ').value='Was weißt du zu „'+owner(m).title+'“?';$('myA').value=m.text}
};
actions.custom=()=>screen('custom','Eigene Fragen und Karten',`<label>Frage<textarea id="myQ" maxlength="600"></textarea></label><label>Antwort<textarea id="myA" maxlength="2000"></textarea></label><div class="labRow">${btn('addCard','Karte speichern','primary')}${data.custom.length?btn('practiceCards','Jetzt üben'):''}</div><div role="status" id="customStatus"></div>${data.custom.map((x,i)=>pane(h(x.q),'<p>'+h(x.a)+'</p>'+btn('delCard:'+i,'Löschen'))).join('')}`,'mine');
actions.addCard=()=>{const q=$('myQ').value.trim(),a=$('myA').value.trim();if(!q||!a){$('customStatus').textContent='Bitte beide Felder ausfüllen.';return}data.custom.unshift({q,a});save();actions.custom();$('customStatus').textContent='Gespeichert.'};
actions.delCard=i=>{if(confirm('Karte löschen?')){data.custom.splice(i,1);save();actions.custom()}};
actions.practiceCards=()=>{box.close();$('card-topic').value='mine';resetCards();showCards()};

const modes=[
 ['match','Zuordnen','Ziehen oder antippen'],['gap','Lückentext','Fehlenden Begriff einsetzen'],['order','Reihenfolge','Vom ersten Kontakt zum Kauf'],['bug','Fehlersuche','Kaufvertrag kontrollieren'],['bill','Belegtraining','Rechnung und Lieferschein'],['guess','Begriff erraten','Welche Definition passt?'],['speed','60 Sekunden','So viele Fragen wie möglich'],['hotel','Hotelleitung','Im Betrieb entscheiden'],['multi','Mehrfachauswahl','Alle richtigen Antworten'],['duel','Lernduell','Zu zweit an einem Gerät']];
const choose=list=>list[Math.floor(Math.random()*list.length)];
actions.games=()=>screen('games','Spielerisch üben','<div class="gameGrid">'+modes.map(([id,label,desc],i)=>btn('play:'+id,'<small>'+String(i+1).padStart(2,'0')+'</small><b>'+label+'</b><span>'+desc+'</span>')).join('')+'</div>');
let checkGame,gameId;
const tradeExercises=()=>quizEntries.filter(x=>x.type==='match');
const picks=()=>quizEntries.filter(x=>x.type==='pick');
function receipt(model,interactive=false){
  const {count,price,qty,unit,code,day}=model;
  const cell=(id,text)=>interactive?btn('cell:'+id,h(text),'invCell'):h(text);
  return `<div class="receipt"><small>Übungsbelege · Beträge netto in Euro</small><header class="receiptHead"><b>Alpenwäsche GmbH</b><span>an Hotel Sonnleitn</span></header>
   <h4>Lieferschein LS-${code} · ${day}. Mai</h4>
   <small>Bestellung B-${code} · Preise laut Bestellung</small>
   <table><thead><tr><th>Artikel</th><th>Bestellt</th><th>Geliefert</th><th>Preis</th></tr></thead>
   <tbody><tr><td>Saunatücher</td><td>${count}</td><td>${count}</td><td>${price}</td></tr>
   <tr><td>Bademäntel</td><td>10</td><td>10</td><td>35</td></tr></tbody></table>
   <small>Vollständig übernommen · Rezeption</small>
   <h4>Rechnung RE-${code} · ${day+1}. Mai</h4>
   <table><thead><tr><th>Pos. / Artikel</th><th>Menge</th><th>Preis</th><th>Summe</th></tr></thead><tbody>
   <tr><td>1 · Tücher</td><td>${cell('qty',qty)}</td><td>${cell('unit',unit)}</td><td>${qty*unit}</td></tr>
   <tr><td>2 · Mäntel</td><td>${cell('bqty',10)}</td><td>${cell('bunit',35)}</td><td>350</td></tr></tbody></table>
   <strong>Nettosumme ${qty*unit+350} €</strong></div>`;
}
function invoice(){
  const price=choose([14,18,22]),count=choose([12,18,24,32]),wrong=choose(['unit','qty']);
  return {price,count,qty:count+(wrong==='qty'?3:0),unit:price+(wrong==='unit'?2:0),wrong,code:Math.floor(100+Math.random()*899),day:choose([3,5,7,9])};
}
function verdict(m){
  return 'RE-'+m.code+', Pos. 1 · Sachlicher Fehler. '+(m.wrong==='qty'?m.qty+' statt '+m.count+' Stück.':m.unit+' € statt '+m.price+' € pro Stück.')+' Bitte auf '+(m.count*m.price+350)+' € netto korrigieren.';
}
actions.cell=id=>{for(const b of allQ('.invCell',body))b.setAttribute('aria-pressed',String(b.dataset.do==='cell:'+id))};
function game(q,content,check){
  checkGame=check;
  screen('play',modes.find(x=>x[0]===gameId)[1],pane(h(q),content)+'<div id="gameFeedback" role="status"></div><div class="labRow">'+btn('judge','Prüfen','primary')+btn('play:'+gameId,'Neue Aufgabe')+'</div>','games');
}
actions.judge=()=>{
  const [ok,msg]=checkGame();
  $('gameFeedback').className=ok?'right20':'miss20';
  $('gameFeedback').textContent=(ok?'✓ Richtig. ':'Zum Vergleichen · ')+msg;
  $('gameFeedback').scrollIntoView({block:'nearest'});
};
actions.play=id=>{
  gameId=id;
  if(id==='match'){
    const e=choose(tradeExercises()),list=shuffle(e.pairs.map(x=>x[1]));let selected;
    game(e.question,'<p>Ziehe eine Antwort zum passenden Text. Du kannst auch erst die Antwort und dann das Ziel antippen.</p><div class="labRow">'+list.map((x,i)=>'<button draggable="true" data-choice="'+i+'">'+h(x)+'</button>').join('')+'</div>'+e.pairs.map(([a],i)=>'<p>'+h(a)+'<button class="drop20">Hier zuordnen</button></p>').join(''),()=>{
      const wrong=e.pairs.filter(([a,b],i)=>list[allQ('.drop20',body)[i].dataset.val]!==b);
      return [!wrong.length,wrong.map(x=>x.join(' → ')).join(' · ')||'Alle Paare stimmen.'];
    });
    for(const b of allQ('[data-choice]',body)){
      b.onclick=()=>{selected=b.dataset.choice;allQ('[data-choice]',body).forEach(n=>n.setAttribute('aria-pressed',String(n===b)))};
      b.ondragstart=e=>{b.click();e.dataTransfer.setData('text/plain',selected)};
    }
    for(const b of allQ('.drop20',body)){
      b.ondragover=e=>e.preventDefault();
      b.ondrop=e=>{e.preventDefault();b.click()};
      b.onclick=()=>{if(selected!=null){b.dataset.val=selected;b.textContent=list[selected]}};
    }
  }else if(id==='gap'||id==='guess'){
    const r=choose(lexRows.filter(x=>x.heading.length>2&&x.heading.length<28&&(id==='guess'||lower(x.short).includes(lower(x.heading)))));
    const text=[r.heading,...r.aliases].filter(x=>x.length>1).sort((a,b)=>b.length-a.length).reduce((t,w)=>t.replace(new RegExp(w.replace(/[.*+?^\$\{\}()|[\]\\]/g,'\\$&'),'gi'),'_____'),r.short);
    game(id==='gap'?'Fülle die Lücke.':'Welcher Begriff ist gemeint?','<p>'+h(text)+'</p><input id="guess20" aria-label="Begriff" autocomplete="off">',()=>[[r.heading,...r.aliases].some(x=>lexKey(x)===lexKey($('guess20').value)&&!!lexKey(x)),r.heading+' · '+r.short]);
    $('guess20').onkeydown=e=>{if(e.key==='Enter')actions.judge()};
  }else if(id==='order'){
    const order=['Anpreisung','Anfrage','Angebot','Annahme'],values=shuffle([...order]),chosen=[];
    game('Ein Gast sieht Werbung, fragt nach dem Preis, erhält ein verbindliches Angebot und stimmt zu. Wähle die Schritte der Reihe nach.',values.map((x,i)=>'<button data-order="'+i+'">'+x+'</button>').join('')+'<p id="sort20"></p><button id="restartOrder">Zurücksetzen</button>',()=>[order.join()===chosen.join(),order.join(' → ')]);
    const buttons=allQ('[data-order]',body);
    buttons.forEach(b=>b.onclick=()=>{b.disabled=true;chosen.push(b.textContent);$('sort20').textContent=chosen.join(' → ')});
    $('restartOrder').onclick=()=>{chosen.length=0;buttons.forEach(b=>b.disabled=false);$('sort20').textContent=''};
  }else if(id==='bill'){
    const m=invoice();
    game('Markiere die falsche Menge oder den falschen Einzelpreis. Schreibe einen Prüfvermerk.',receipt(m,true)+'<textarea aria-label="Prüfvermerk" placeholder="Rechnungsnummer, Position, Ist, Soll, Bitte um Korrektur"></textarea>',()=>[body.querySelector('.invCell[aria-pressed=true]')?.dataset.do==='cell:'+m.wrong,'Deinen Vermerk vergleichst du selbst. '+verdict(m)]);
  }else if(id==='bug'||id==='multi'){
    const bad=id==='bug',set=bad?choose([
      ['Vereinbart sind 15 weiße Handtücher zu je 20 € bis 5. Juni. Was weicht im Vertragsentwurf ab?',['Farbe blau','Lieferung am 9. Juni'],['15 Stück','Einzelpreis 20 €']],
      ['Eine Pension will 12 Stühle aus Eiche zu je 80 € kaufen. Markiere alle Abweichungen im Entwurf.',['Holzart Buche','Einzelpreis 90 €'],['12 Stück','Artikel Stuhl']]
    ]):choose([
      ['Was gehört zum magischen Dreieck der Geldanlage?',['Sicherheit','Verfügbarkeit','Ertrag'],['Firmenbuch','Prokura']],
      ['Welche Situationen sind B2B?',['Hotel kauft bei Großhändler','Café bestellt beim Bäcker für den Betrieb'],['Gast kauft privat im Hotelshop','Privatverkauf unter Freunden']],
      ['Welche Belege kannst du zur Kontrolle einer Warenrechnung heranziehen?',['Bestellung','Lieferschein'],['Privater Kontoauszug des Gastes','Speisekarte']]
    ]);
    const [q,right,wrong]=set,opts=shuffle([...right,...wrong]);
    game(q,opts.map((x,i)=>'<label class="check20"><input type="checkbox" value="'+i+'">'+x+'</label>').join(''),()=>{
      const chosen=allQ('input:checked',body).map(x=>opts[x.value]);
      return [chosen.length===right.length&&right.every(x=>chosen.includes(x)),right.join(' · ')];
    });
  }else if(id==='hotel'){
    const c=choose(examCases),task=choose(c.tasks);
    game('Du leitest den Betrieb. Wie entscheidest du?',`<p>${h(c.scenario)}</p><b>${h(task.question)}</b><textarea id="case20" aria-label="Deine Entscheidung"></textarea>`,()=>[false,task.solution]);
    body.querySelector('[data-do=judge]').textContent='Mit Lösung vergleichen';
  }else startRun(id);
};
let run;
function startRun(mode){
  run={mode,deck:shuffle(picks()),scores:[0,0],n:0,end:Date.now()+60000};runQuestion();
}
function endRun(){
  const [a,b]=run.scores;
  screen('finished',run.mode==='duel'?'Duell beendet':'Zeit vorbei',pane(run.mode==='duel'?(a===b?'Unentschieden':'Person '+(a>b?1:2)+' gewinnt'):'Runde geschafft',run.mode==='duel'?'Person 1 · '+a+' Punkte<br>Person 2 · '+b+' Punkte':a+' von '+run.n+' richtig')+btn('play:'+run.mode,'Noch einmal','primary'),'games');
}
function runQuestion(){
  const duel=run.mode==='duel',e=run.deck[run.n];
  if(!e||duel&&run.n>=10||!duel&&Date.now()>=run.end)return endRun();
  run.current=e;run.turn=duel?run.n%2:0;run.opts=shuffle([...e.options]);run.lock=false;
  screen('play',duel?'Lernduell':'60 Sekunden',`<p id="seconds20">${duel?'Person '+(run.turn+1)+' · Frage '+(run.n+1)+' von 10':'Noch '+Math.ceil((run.end-Date.now())/1000)+' Sekunden'}</p>`+pane(h(e.question),run.opts.map((o,i)=>btn('pick20:'+i,h(o),'pick20')).join(''))+'<div id="runFeedback"></div>','games');
  if(!duel)ticker=setInterval(()=>{if(Date.now()>=run.end)endRun();else $('seconds20').textContent='Noch '+Math.ceil((run.end-Date.now())/1000)+' Sekunden · '+run.scores[0]+' richtig'},200);
}
actions.pick20=i=>{
  if(run.lock)return;
  if(run.mode==='speed'&&Date.now()>=run.end)return endRun();
  run.lock=true;const ok=run.opts[i]===run.current.options[0];if(ok)run.scores[run.turn]++;
  run.n++;allQ('.pick20',body).forEach(b=>b.disabled=true);
  $('runFeedback').innerHTML='<p class="'+(ok?'right20':'miss20')+'">'+(ok?'✓ Richtig':'Richtig wäre · '+h(run.current.options[0]))+'</p>'+btn('advance','Weiter →','primary');
  $('runFeedback').scrollIntoView({block:'nearest'});
};
actions.advance=runQuestion;


const testPool=examCases.flatMap((c,i)=>c.tasks.map(t=>({n:i+1,q:t.question,a:t.solution,context:c.scenario,kind:'Fall'}))).concat(quizEntries.map(e=>({
  q:e.question+(e.type==='match'?' · '+e.pairs.map(x=>x[0]).join(' / '):''),n:e.section.n,
  a:e.type==='pick'?e.options[0]+' · '+e.hint:e.type==='match'?e.pairs.map(x=>x.join(' → ')).join(' · '):e.criteria.map(x=>x[1]).join(' '),
  kind:e.type==='pick'?'Auswahl':e.type==='match'?'Zuordnung':'Wissen',options:e.type==='pick'?e.options:e.type==='match'?e.pairs.map(x=>x[1]):null
})));
let attempt,variant,examTicker;
const draftKey='bvw-test20';
attempt=readLocal(draftKey,null);
function saveTest(){persist(draftKey,attempt)}
function buildVariant(){
  const per=+$('per20').value;
  variant=[];
  for(const n of parts){
    const pool=testPool.filter(x=>x.n===n);
    const types=['Fall','Auswahl','Wissen','Zuordnung','Auswahl','Wissen'];
    for(const kind of types.slice(0,per)){
      const choices=pool.filter(x=>x.kind===kind&&!variant.includes(x));
      variant.push(choose(choices.length?choices:pool.filter(x=>!variant.includes(x))));
    }
  }
  showVariant();
}
function showVariant(){
  $('testList').innerHTML=variant.map((x,i)=>`<div class="qPreview"><small>Teil ${x.n} · ${x.kind}</small><p>${h(x.q)}</p>${btn('swap:'+i,'Tauschen')}${btn('omit:'+i,'Entfernen')}</div>`).join('');
  const count=variant.length+Number($('invoice20').checked);
  $('testCount').textContent=count+' Aufgaben · '+count*2+' Punkte';
}
actions.swap=i=>{
  const x=variant[i],list=testPool.filter(q=>q.kind===x.kind&&q.n===x.n&&!variant.includes(q));
  if(!list.length){notifyStudy('Keine weitere passende Aufgabe verfügbar.');return}
  variant[i]=choose(list);showVariant();
};
actions.omit=i=>{variant.splice(+i,1);showVariant()};
actions.addTest=()=>{
  const question=testPool[+$('manual20').value];if(!variant.includes(question))variant.push(question);
  showVariant();
};
actions.tests=()=>{
  screen('tests','Prüfungsstudio',`<div class="labRow">${attempt?btn('continueTest',attempt.done?'Zur Auswertung':'Prüfung fortsetzen','primary'):''}${btn('history','Notenverlauf')}${btn('classic','Originale Praxisfälle')}</div>
  <h3>Neue Probe-Schularbeit</h3><p>Jede Variante mischt pro Lernteil dieselben Aufgabentypen. Du kannst einzelne Fragen austauschen. Die tatsächliche Schwierigkeit kann variieren.</p>
  <div class="pair20"><label>Aufgaben je Teil<select id="per20">${options([[2,'2 · kurz'],[4,'4 · normal'],[6,'6 · intensiv']],4)}</select></label><label>Minuten · 0 ohne Limit<input type="number" min="0" max="240" id="duration20" value="50"></label></div>
  <details><summary>Notenschlüssel anpassen</summary><p>Mindestanteil pro Note in Prozent</p><div class="grades20">${(data.scale||[90,80,65,50]).map((v,i)=>'<label>Note '+(i+1)+'<input type="number" min="1" max="100" value="'+v+'"></label>').join('')}</div></details>
  <details><summary>Aufgaben auswählen und tauschen</summary><label>Aus dem Fragenpool<select id="manual20">${options(testPool.map((x,i)=>[i,'Teil '+x.n+' · '+x.q]),0)}</select></label>${btn('addTest','Hinzufügen')}<div id="testList"></div></details>
  <label class="check20"><input id="invoice20" type="checkbox">Zusätzliche Belegaufgabe</label>
  <b id="testCount"></b><div class="labRow">${btn('begin','Starten','primary')}${btn('randomTest','Neu mischen')}${btn('printTest','Als PDF drucken')}</div><p role="status" id="bad20"></p>`);
  $('per20').onchange=buildVariant;
  $('invoice20').onchange=showVariant;
  buildVariant();
};
actions.classic=()=>{box.close();$('exam-launch').click()};
actions.randomTest=buildVariant;
function selectedTasks(){
  const list=variant.map(x=>({...x,options:x.options?shuffle([...x.options]):null}));
  if($('invoice20').checked){const m=invoice();list.push({n:1,kind:'Beleg',q:'Finde den sachlichen Fehler und schreibe einen Prüfvermerk.',m,a:verdict(m)})}
  return list;
}
function taskHTML(x,i){
  return `<article class="exam20"><small>Aufgabe ${i+1} · Teil ${x.n} · 2 Punkte</small>${x.context?'<p>'+h(x.context)+'</p>':''}${x.m?receipt(x.m):''}<h3>${h(x.q)}</h3>${x.options?'<p>'+x.options.map(h).join(' · ')+'</p>':''}</article>`;
}
actions.printTest=()=>printSheet('BVW · Probe-Schularbeit','Name _____________________  Datum _____________'+selectedTasks().map((x,i)=>'<section>'+taskHTML(x,i)+'<div class="formLines"></div></section>').join(''));
actions.begin=()=>{
  const scale=allQ('.grades20 input',body).map(x=>+x.value),minutes=+$('duration20').value,tasks=selectedTasks();
  if(!tasks.length||minutes<0||minutes>240||!Number.isInteger(minutes)||scale.some((v,i)=>v<1||v>100||(i&&v>=scale[i-1]))){$('bad20').textContent='Prüfe die Aufgaben, das Zeitlimit und die absteigenden Prozentgrenzen.';return}
  if(attempt&&!attempt.saved&&!confirm('Die bisherige Probe durch diese neue Prüfung ersetzen?'))return;
  data.scale=scale;save();beginTasks(tasks,minutes,scale);
};
function beginTasks(tasks,minutes,scale){
  attempt={tasks,minutes,scale,end:minutes?Date.now()+minutes*60000:0,answers:tasks.map(()=>''),ratings:tasks.map(()=>null),flags:[],done:false};
  saveTest();actions.continueTest();
}
function clockTest(){
  if(!attempt||attempt.done||!attempt.end)return;
  if(Date.now()>=attempt.end){attempt.done=true;saveTest();if(page==='taking')actions.continueTest();return}
  if(page==='taking')$('remaining20').textContent=fmtTime(attempt.end-Date.now());
}
setInterval(clockTest,1000);
actions.continueTest=()=>{
  if(attempt.end&&attempt.end<=Date.now())attempt.done=true;
  const t=attempt;
  if(t.done){
    screen('rating','Antworten vergleichen','<p>Vergib je Aufgabe 0, 1 oder 2 Punkte. Leere Antworten zählen als 0.</p><div id="assessment"></div>'+t.tasks.map((x,i)=>pane('Aufgabe '+(i+1)+' · '+h(x.q),'<small>Deine Antwort</small><p>'+h(t.answers[i]||'Offen')+'</p><b>Lösung</b><p>'+h(x.a)+'</p><label>Punkte<select data-rate="'+i+'" '+(t.saved||!t.answers[i].trim()?'disabled':'')+'>'+options([['','Bitte wählen'],[0,'0 · falsch'],[1,'1 · teilweise'],[2,'2 · richtig']],t.answers[i].trim()?String(t.ratings[i]??''):'0')+'</select></label>')).join('')+btn('grade','Auswertung speichern','primary'),'tests');
    allQ('[data-rate]',body).forEach((el,i)=>{
      if(!t.answers[i].trim())t.ratings[i]=0;
      el.onchange=()=>{t.ratings[i]=el.value===''?null:+el.value;saveTest();estimate()};
    });
    if(t.saved)body.querySelector('[data-do=grade]').hidden=true;
    estimate();saveTest();return;
  }
  screen('taking','Probe-Schularbeit',`<div id="examBar20"><b id="remaining20">Ohne Zeitlimit</b><div id="numbers20"></div></div>`+t.tasks.map((x,i)=>'<section class="task20">'+taskHTML(x,i)+btn('flag20:'+i,'☆ Später prüfen')+'<textarea id="solution20-'+i+'" aria-label="Antwort '+(i+1)+'" maxlength="4000">'+h(t.answers[i])+'</textarea></section>').join('')+btn('submitTest','Abgeben','primary'),'tests');
  allQ('textarea',body).forEach((el,i)=>el.oninput=()=>{t.answers[i]=el.value;saveTest();testMap()});
  clockTest();testMap();
};
function testMap(){
  $('numbers20').innerHTML=attempt.tasks.map((_,i)=>{
    const flag=attempt.flags.includes(i);
    box.querySelector('[data-do="flag20:'+i+'"]').textContent=flag?'★ Markiert':'☆ Später prüfen';
    return btn('seeTask:'+i,(i+1)+(flag?' ★':attempt.answers[i].trim()?' ✓':''));
  }).join('');
}
actions.seeTask=i=>{const el=$('solution20-'+i);el.focus();el.scrollIntoView({block:'center'})};
actions.flag20=i=>{i=+i;attempt.flags=attempt.flags.includes(i)?attempt.flags.filter(v=>v!==i):[...attempt.flags,i];saveTest();testMap()};
actions.submitTest=()=>{
  const gaps=attempt.answers.filter(x=>!x.trim()).length;
  if(!confirm('Noch offen · '+gaps+'   Markiert · '+attempt.flags.length+'\nJetzt verbindlich abgeben?'))return;
  attempt.done=true;saveTest();actions.continueTest();
};
function estimate(){
  const t=attempt,pending=t.ratings.filter(x=>x===null).length;
  const points=t.ratings.reduce((a,b)=>a+(b||0),0),pct=points*50/t.tasks.length;
  const grade=t.scale.filter(x=>pct<x).length+1;
  $('assessment').textContent=pending?'Noch '+pending+' Bewertungen offen':points+' / '+(2*t.tasks.length)+' Punkte · '+Math.round(pct)+' % · Übungsnote '+grade;
  return {pending,pct,grade};
}
actions.grade=()=>{
  const {pending,pct,grade}=estimate();if(pending){notifyStudy('Bitte alle Aufgaben bewerten.');body.querySelector('[data-rate]:not(:disabled)')?.focus();return}
  if(!attempt.saved){
    data.tests.unshift({date:todayKey(),grade,pct:Math.round(pct),total:attempt.tasks.length,wrong:attempt.tasks.filter((_,i)=>attempt.ratings[i]<2)});
    data.tests.length=Math.min(data.tests.length,40);save();attempt.saved=true;saveTest();
  }
  actions.history();
};
actions.history=()=>{
  const list=data.tests;
  screen('history','Notenverlauf',list.length?'<p>Gespeicherte Selbstbewertungen aus dem Prüfungsstudio · neueste zuerst</p><div class="plot">'+list.slice(0,10).map(x=>'<div><b>'+x.grade+'</b><i style="height:'+(6-x.grade)*20+'px"></i><small>'+x.pct+'%</small></div>').join('')+'</div>'+list.map((x,i)=>pane(x.date+' · Note '+x.grade,'<p>'+x.pct+' % · '+x.total+' Aufgaben</p>'+(x.wrong.length?btn('retest:'+i,'Nachprüfung · '+x.wrong.length+' Aufgaben'):'Alle Aufgaben richtig'))).join(''):'<p>Schließe im Prüfungsstudio eine Probe ab und speichere die Auswertung.</p>','tests');
};
actions.retest=i=>{if(attempt&&!attempt.saved&&!confirm('Aktuelle Prüfung durch Nachprüfung ersetzen?'))return;beginTasks(data.tests[i].wrong,0,data.scale||[90,80,65,50])};

let installation,offlineState='Offline-Datei · lokal geöffnet';
const switcher=(label,field,arr)=>`<label>${label}<select data-option="${field}">${options(arr,data[field])}</select></label>`;
const tickBox=(id,label,state)=>`<label class="check20"><input id="${id}" type="checkbox" ${state?'checked':''}>${label}</label>`;
actions.design=()=>{
  screen('design','Darstellung & App',`<div class="pair20">
  ${switcher('Hintergrund','scene',[['alps','Alpen'],['lake','Bergsee'],['pines','Wald'],['plain','Minimalistisch']])}
  ${switcher('Licht','light',[['auto','Nach Uhrzeit'],['dawn','Morgen'],['day','Tag'],['dusk','Abend'],['night','Nacht']])}
  ${switcher('Farbpalette','theme',[['standard','Klassisch'],['ocean','Küste'],['berry','Beeren']])}
  ${switcher('Textmarker','ink',inks)}</div>
  ${tickBox('night20','Wärmere dunkle Lernseiten',data.warm)}
  ${tickBox('eco20','Leistungsmodus · weniger Effekte und Bewegung',data.low)}
  ${tickBox('animations20','Animationen zulassen',preferences.motionPref!=='off')}
  <details><summary>Startseite anpassen</summary>${[['modules','Lernteile'],['practice','Üben und wiederholen'],['quick-actions','Schnellzugriffe']].map(([name,label])=>tickBox('show-'+name,label,!data.hide.includes(name))).join('')}</details>
  <div class="labRow">${btn('tour:0','Rundgang')}${btn('keys','Tastenkürzel')}${btn('updates','Was ist neu?')}</div>
  ${pane('App & Offline-Modus','<p id="offline20">'+h(offlineState)+'</p>'+btn('install','Installation')+'<p id="installHelp"></p>')}
  ${pane('Fortschritt übertragen','<p>Speichere Lernstand, Notizen, Markierungen, eigene Fragen und Ergebnisse als Datei. Die Datei enthält deine Antworten im Klartext. Eigene hochgeladene Dokumente und laufende Prüfungen bleiben auf diesem Gerät.</p>'+btn('export','Datei speichern')+btn('import','Datei einlesen')+'<input type="file" id="import20" accept=".json" hidden><div id="importMessage" role="status"></div>')}`);
  for(const s of allQ('[data-option]',body))s.onchange=()=>{data[s.dataset.option]=s.value;save();look()};
  $('night20').onchange=e=>{data.warm=e.target.checked;if(data.warm){$('paperPref').value='night';storeSettings()}save();look()};
  $('eco20').onchange=e=>{data.low=e.target.checked;save();look()};
  $('animations20').onchange=e=>{$('motionPref').value=e.target.checked?'auto':'off';storeSettings()};
  for(const b of allQ('[id^=show-]',body))b.onchange=()=>{data.hide=allQ('[id^=show-]:not(:checked)',body).map(x=>x.id.slice(5));save();homeUI()};
  $('import20').onchange=importFile;
};
const transferKeys=[progressStore,skillKey,readerKey,reviewStorage,'bvw-cards','bvw-saved-terms',key];
actions.export=()=>{
  const bundle={format:'BVW20',content:Object.fromEntries(transferKeys.map(k=>[k,readLocal(k,null)]))};
  const link=document.createElement('a');link.download='BVW-Lernstand-'+todayKey()+'.json';
  link.href=URL.createObjectURL(new Blob([JSON.stringify(bundle)],{type:'application/json'}));link.click();setTimeout(()=>URL.revokeObjectURL(link.href),4000);
};
actions.import=()=>$('import20').click();
function validateFile(bundle){
  const assert=x=>{if(!x)throw Error('Ungültige Lernstand-Datei.')};
  assert(bundle.format==='BVW20'&&bundle.content);
  const c=bundle.content,txt=x=>typeof x==='string',arr=(x,f)=>Array.isArray(x)&&x.every(f),num=x=>typeof x==='number'&&Number.isFinite(x);
  for(const k of [reviewStorage,'bvw-cards','bvw-saved-terms'])if(c[k]!=null)assert(arr(c[k],txt));
  if(c[progressStore])assert(arr(c[progressStore].done,id=>chapter(id)));
  if(c[skillKey])assert(Object.values(c[skillKey]).every(x=>num(x.tries)&&num(x.hits)&&num(x.run)&&num(x.next)));
  const r=c[readerKey];
  if(r)assert(num(r.size)&&num(r.spacing)&&Object.values(r.notes).every(txt)&&arr(r.highlights,x=>/^s\d+b[\w-]+$/.test(x.id)&&num(x.offset)&&txt(x.text)&&(!x.ink||inks.some(([k])=>x.ink===k))));
  const s=c[key];
  if(s){
    assert(arr(s.custom,x=>txt(x.q)&&txt(x.a))&&arr(s.errors,x=>txt(x.q)&&txt(x.a))&&arr(s.hide,txt)&&arr(s.bookmarks,x=>/^s\d+[\w-]*$/.test(x)));
    assert(arr(s.tests,x=>num(x.pct)&&num(x.grade)&&num(x.total)&&/^\d{4}-\d\d-\d\d$/.test(x.date)&&arr(x.wrong,t=>txt(t.q)&&txt(t.a)&&num(t.n)&&(!t.options||arr(t.options,txt))&&(!t.m||['price','count','qty','unit','code','day'].every(k=>num(t.m[k]))))));
    assert(s.times&&Object.values(s.times).every(num)&&(!s.scale||arr(s.scale,num)));
  }
  return c;
}
async function importFile(e){
  try{
    const f=e.target.files[0];if(!f||f.size>5000000)throw Error();
    const c=validateFile(JSON.parse(await f.text()));
    if(!confirm('Den Lernstand auf diesem Gerät mit der Sicherung ersetzen? Speichere den aktuellen Stand vorher, wenn du ihn behalten möchtest.'))return;
    const original=transferKeys.map(k=>localStorage.getItem(k));
    try{for(const k of transferKeys)if(c[k]!=null)localStorage.setItem(k,JSON.stringify(c[k]));else localStorage.removeItem(k)}
    catch(err){transferKeys.forEach((k,i)=>original[i]===null?localStorage.removeItem(k):localStorage.setItem(k,original[i]));throw err}
    importing=true;localStorage.removeItem('bvw-round20');location.reload();
  }catch{$('importMessage').textContent='Import nicht möglich. Prüfe die BVW-Datei und den verfügbaren Speicher.'}
}
actions.keys=()=>screen('keys','Tastenkürzel',[
  ['/','Lernstoff suchen'],['← / →','Kapitel oder Frage wechseln'],['Alt + Enter','Ausgewählten Begriff erklären'],['1 bis 4','Antwort auswählen'],['Strg + Enter','Antwort prüfen oder weiter'],['Esc','Fenster schließen oder Fokus beenden'],['Wischen','Kapitel oder Karte wechseln']
].map(([k,t])=>'<p><kbd>'+k+'</kbd> '+t+'</p>').join(''),'design');
actions.updates=()=>screen('updates','Neu im Lernraum',pane('Version 20 · Lernen und Üben','Lernplan und Fehlerheft, eigene Lernkarten, Textmarker mit Notizen, zehn Übungsformen und ein Prüfungsstudio mit Varianten und Notenverlauf.')+pane('Version 19 · Einstieg','Interaktiver Lerntipp zum Erklären und Markieren.')+pane('Version 18 · Leser','Lesemodi, Tabellenvergleich, Fragerunden und Tagesziel.'),'design');
const tour=[['plan','Lernplan','Stelle den Prüfungstermin ein. Die offenen Kapitel werden auf die Lerntage verteilt.'],['mine','Mein Lernheft','Markiere im Lerntext eine Stelle und tippe sie danach an. Ergänze eine Notiz oder erstelle eine Lernkarte.'],['games','Spielerisch üben','Ordne Begriffe zu, prüfe einen Beleg oder spiele zu zweit ein Duell.'],['tests','Prüfungsstudio','Wähle die Länge und das Zeitlimit. Nach der Abgabe vergleichst du deine Antworten und speicherst die Note.'],['design','Darstellung','Hier änderst du Farben und Bewegung, sicherst deinen Stand und prüfst den Offline-Status.']];
actions.tour=n=>{
  n=+n;const [action,title,desc]=tour[n];
  screen('tour','Rundgang · '+(n+1)+' / '+tour.length,'<progress max="5" value="'+(n+1)+'"></progress>'+pane(title,h(desc))+'<div class="labRow">'+btn(action,'Öffnen')+(n?btn('tour:'+(n-1),'Zurück'):'')+btn(n===4?'close':'tour:'+(n+1),n===4?'Fertig':'Weiter →','primary')+'</div>');
};
function offline(msg){offlineState=msg;if($('offline20'))$('offline20').textContent=msg}
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();installation=e});
actions.install=async()=>{
  if(installation){const p=installation;installation=null;await p.prompt();return}
  $('installHelp').textContent=location.protocol==='file:'?'Öffne dafür die öffentliche Website.':'Öffne das Browsermenü und wähle „App installieren“ oder „Zum Home-Bildschirm“. Am iPhone findest du die Option unter „Teilen“. Fehlt sie, probiere einen anderen Browser oder prüfe, ob die App schon installiert ist.';
};
if(location.protocol!=='file:'){
  offline('Offline-Kopie wird vorbereitet. Beim ersten Besuch werden rund 45 MB geladen.');
  if('serviceWorker' in navigator){
    navigator.serviceWorker.register('./sw.js').then(reg=>{
      const check=()=>{const worker=reg.installing||reg.waiting||reg.active;
        if(!worker)return;
        const state=()=>{if(worker.state==='activated')offline('Für dieses Gerät offline verfügbar.');if(worker.state==='redundant')offline('Offline-Kopie nicht vollständig. Bitte später online neu laden.')};
        worker.addEventListener('statechange',state);state();
      };
      reg.addEventListener('updatefound',check);check();
    }).catch(()=>offline('Offline-Speicherung ist hier blockiert.'));
  }else offline('Dieser Browser unterstützt die Offline-App nicht.');
}
let importing=false;
function saveRound(){
  if(importing||!quizHistory.length||sprintEnd||!quiz.open)return;
  saveQuizAnswer();
  if(quizHistory.at(-1).ended){persist('bvw-round20',null);return}
  const index=e=>quizEntries.indexOf(e);
  persist('bvw-round20',{topic:quizTopic.value,size:roundSize.value,level:$('level').value,pos:quizPosition,queue:quizQueue.map(index),pages:quizHistory.map(({entry,...rest})=>({...rest,index:index(entry),question:entry.question}))});
}
function resumeRound(){
  const d=readLocal('bvw-round20',null);
  if(!d||currentQuestion||!d.pages?.every(p=>quizEntries[p.index]?.question===p.question))return false;
  quizQueue=d.queue.map(i=>quizEntries[i]);quizPosition=d.pos;
  quizHistory=d.pages.map(({index,question,...rest})=>({...rest,entry:quizEntries[index]}));
  pendingQuiz=new Set(quizHistory.map(p=>p.entry).filter(e=>quizReview.has(reviewKey(e))));
  currentTopic=quizTopic.value=d.topic;roundSize.value=d.size;$('level').value=d.level;
  previousQuestion=quizHistory.at(-1).entry;showQuizQuestion();return true;
}
actions.resume=()=>{resumeRound();$('quiz-launch').click()};
$('quiz-launch').addEventListener('click',resumeRound,true);
quiz.addEventListener('input',()=>queueMicrotask(saveRound));
quiz.addEventListener('change',()=>queueMicrotask(saveRound));
quiz.addEventListener('click',()=>queueMicrotask(saveRound));
quiz.addEventListener('cancel',saveRound);
quiz.querySelector('form').addEventListener('submit',saveRound);
window.addEventListener('pagehide',saveRound);
document.addEventListener('visibilitychange',saveRound);

document.body.insertAdjacentHTML('beforeend',`<aside id="print20"></aside><div id="focus20"></div><div id="tools20"><button id="undo20" data-do="undo" hidden>Markierung zurückholen</button><button id="stop20" data-do="stop" hidden>Vorlesen stoppen</button><button id="endLine" data-do="line" hidden>Zeilenfokus beenden</button></div>`.replaceAll('aside','section'));
focusLine=$('focus20');
const toolButton=btn('design','Darstellung, App & Sicherung');
$('introAgain').insertAdjacentHTML('afterend',toolButton);
$('exam-progress').insertAdjacentHTML('beforebegin',btn('tests','Prüfungsstudio · Eigene Variante'));
$('card-topic').add(new Option('Meine Lernkarten','mine'));
$('card-flip').addEventListener('click',()=>{
  if(quiet())return;
  $('card-term').closest('section').animate([{transform:'perspective(900px) rotateY(-80deg)'},{transform:'perspective(900px) rotateY(0deg)'}],{duration:320,easing:'ease-out'});
});
document.addEventListener('click',e=>{
  const stripe=e.target.closest('[data-stripe]');
  if(stripe&&!getSelection().toString())actions.editMark(stripe.dataset.stripe);
});
let touch;
document.addEventListener('touchstart',e=>{
  touch=null;
  if(e.touches.length!==1||e.target.closest('.scroll,input,textarea,button,select,figure,summary'))return;
  touch={x:e.touches[0].clientX,y:e.touches[0].clientY,t:Date.now()};
},{passive:true});
document.addEventListener('touchend',e=>{
  if(!touch)return;
  const dx=e.changedTouches[0].clientX-touch.x,dy=e.changedTouches[0].clientY-touch.y;
  if(Math.abs(dx)>95&&Math.abs(dy)<40&&Date.now()-touch.t<500&&!getSelection().toString()){
    if($('cards').open)$(dx<0?'card-next':'card-prev').click();
    else if(view==='read'&&!document.querySelector('dialog[open]')&&!nav.classList.contains('open'))$(dx<0?'step-next':'step-back').click();
  }
  touch=null;
},{passive:true});
new MutationObserver(()=>{
  if(view!=='read'){
    stopSpeech();focusMode=false;document.body.classList.remove('lineMode');$('endLine').hidden=true;
  }
}).observe(document.body,{attributes:true,attributeFilter:['data-view']});
window.studio={home:homeUI,read:readUI,ink:()=>data.ink,undoable,celebrate,result,cards:()=>shuffle(data.custom.map(x=>({heading:x.q,short:x.a,detail:'Eigene Lernkarte',section:{title:'Eigene Karten'}})))};
look();setInterval(look,300000);
if(view==='home')homeUI();else if(view==='read')readUI();

})();
