'use strict';
const symbols={
  focus:'M9 4H4v5m11-5h5v5M4 15v5h5m6 0h5v-5M9 12h6',
  unfocus:'M4 9h5V4m6 0v5h5M4 15h5v5m6 0v-5h5',
  scales:'M12 3v18m-5 0h10M4 7l16-2M5 7l-4 8h8L5 7m14-2-4 8h8l-4-8M1 15q4 5 8 0m6-2q4 5 8 0',
  pen:'M4 16 16 4q2-2 4 0t0 4L8 20l-5 1zM14 6l4 4M4 16l4 4',
  parcel:'M3 7l9-5 9 5v10l-9 5-9-5zM3 7l9 5 9-5M12 12v10M7 5l9 5',
  warning:'M10 4a2.3 2.3 0 0 1 4 0l8 14a2 2 0 0 1-2 3H4a2 2 0 0 1-2-3zM12 9v4m0 4h.01',
  cart:'M2 3h3l3 13h11l3-9H6M10 20a1 1 0 1 1-2 0 1 1 0 1 1 2 0m10 0a1 1 0 1 1-2 0 1 1 0 1 1 2 0',
  shield:'M12 2c2 2 6 3 9 3v6q0 7-9 11Q3 18 3 11V5q5-1 9-3M8 12l3 3 5-6',
  key:'M21 7a5 5 0 0 1-7 5L5 21H2v-4l9-9a5 5 0 1 1 10-1M17 7h.01M7 13l3 3',
  people:'M14 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0M3 21v-2q0-4 7-4t7 4v2M17 4q6 4 0 8m2 3q3 1 3 6',
  grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
  calculator:'M5 2h14v20H5zM9 6h6M9 11h.1m3 0h.1m3 0h.1M9 15h.1m3 0h.1m3 0v3M9 18h.1m3 0h.1',
  triangle:'M12 3 2 20h20zM12 3v11L2 20m10-6 10 6',
  chart:'M3 3v18h18M7 15l4-5 4 2 6-7m-5 0h5v5',
  menu:'M3 5h18M3 12h18M3 19h18',
  search:'M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0Zm-2 6 6 6',
  ask:'M20 16a3 3 0 0 1-3 3H8l-5 3V6a3 3 0 0 1 3-3h11a3 3 0 0 1 3 3z M9 9a2.6 2.6 0 1 1 4 2.2q-1.3.8-1.3 1.8m0 2.6h.01',
  plus:'M12 5v14M5 12h14',
  file:'M14 2H5a1 1 0 0 0-1 1v18a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1V8zM14 2v6h6M8 11h8M8 15h4M8 19l2-2 1 2 2-1 2 1',
  firm:'M2 22h20M4 22V4l11-2v20M15 9h5v13M8 7h.5M11.5 7h.5M8 11h.5M11.5 11h.5M8 15h.5M11.5 15h.5M9 22v-3h2v3',
  bank:'M2 8l10-6 10 6v1H2zM5 12v6M10 12v6M14 12v6M19 12v6M2 21h20',
  quiz:'M8 5h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Zm8-3H4a2 2 0 0 0-2 2v12M10 13l3 3 5-6',
  exam:'M8 5H5a1 1 0 0 0-1 1v15a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1V6a1 1 0 0 0-1-1h-3M8 3h8v4H8zM8 14l3 3 5-6',
  star:'M6 3h12a1 1 0 0 1 1 1v18l-7-5-7 5V4a1 1 0 0 1 1-1z',
  check:'M4 12l5 5L20 6',
  arrow:'M4 12h16M13 5l7 7-7 7',
  back:'M20 12H4M11 5l-7 7 7 7',
  more:'M9 5l7 7-7 7',
  list:'M4 6h1m4 0h11M4 12h1m4 0h11M4 18h1m4 0h11',
  book:'M12 6Q7 3 2 5V20Q7 18 12 21Q17 18 22 20V5Q17 3 12 6V21',
  cap:'M1 9l11-6 11 6-11 6zM5 12v5q7 6 14 0v-5M22 10v7',
  up:'M5 19 19 5M6 5h13v13',
  timer:'M20 12a8 8 0 1 1-16 0 8 8 0 0 1 16 0M12 7v5l3 2'
};
const icon=(key,size=20)=>'<svg aria-hidden="true" width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+symbols[key]+'"/></svg>';
document.querySelectorAll('[data-icon]').forEach(el=>el.insertAdjacentHTML('afterbegin',icon(el.dataset.icon)));
const chapters=parts.flatMap(topics);
const chapter=id=>chapters.find(s=>s.id===id);
const shortTitles=['','Kaufvertrag','Unternehmensgründung und Recht','Kreditinstitute und Geldanlage'];
const icons=['','file','firm','bank'];
const quizCount=n=>quizEntries.filter(x=>x.section.n===n).length;
const progressStore='bvw-progress-v1';
function readLocal(key,fallback){
  try{return JSON.parse(localStorage.getItem(key))??fallback}catch{return fallback}
}
let progress=readLocal(progressStore,{});
let completed=new Set(Array.isArray(progress.done)?progress.done.filter(chapter):[]);
let last=chapter(progress.last);
let view='home',activeId,searchOrigin,searchLimit=30,searchFilter=0;
let memoryOnly=false;
function saveProgress(){
  try{localStorage.setItem(progressStore,JSON.stringify({done:[...completed],last:last?.id}))}
  catch{memoryOnly=true}
}
const countDone=list=>list.filter(s=>completed.has(s.id)).length;
const percent=(done,total)=>Math.round(100*done/total);
const meter=(num,total)=>'<span class=meter aria-hidden="true"><i style="width:'+percent(num,total)+'%"></i></span>';
const headerLink=()=>'<button class=back onclick="home()">'+icon('back',17)+' Übersicht</button>';
function closeMenu(){
  nav.classList.remove('open');
  syncReaderChrome();
  $('scrim').hidden=true;
}
$('menu').onclick=()=>{
  if(wideScreen.matches){
    keepReadingPosition(()=>{
      railHidden=!railHidden;
      $('railPref').value=railHidden?'off':'normal';storeSettings();
      persist('bvw-menu-hidden',railHidden);
    });
    if(!railHidden)navigation(activeId);
    return;
  }
  if(nav.classList.contains('open'))return closeMenu();
  nav.classList.add('open');
  navigation(activeId);
  syncReaderChrome();
  $('scrim').hidden=false;
};
$('scrim').onclick=closeMenu;
function setView(name){
  dismissSelection();
  view=name;
  if(name!=='read')focusReading=false;
  document.body.dataset.view=name;
  closeMenu();
  if(name!=='search'){q.value='';searchOrigin=null}
  document.title=({home:'BVW · Lernraum',recaps:'Kurzfassungen · BVW',search:'Suche · BVW',read:title(part)+' · BVW'})[name];
}
function route(hash,replace=false){
  if(location.hash===hash)return;
  try{history[replace?'replaceState':'pushState'](null,'',location.pathname+location.search+hash)}catch{}
}
function home(){
  setView('home');
  route('');
  nav.replaceChildren();
  dashboard();
  scrollTo(0,0);
}
function continueAt(){
  if(!last)return chapters[0];
  if(!completed.has(last.id)||completed.size===chapters.length)return last;
  const i=chapters.indexOf(last)+1;
  return chapters.slice(i).concat(chapters.slice(0,i)).find(s=>!completed.has(s.id));
}
function moduleArt(n){
  const paths=[
    '',
    'M49 10h45l12 12v44H49zM94 10v13h12M59 23h21m-21 9h30m-30 9h20M16 48l19-10 18 10v18l-18 9-19-9zm0 0 19 9 18-9M35 57v18M96 48l22-22 6 6-22 22-10 4zM70 58h14',
    'M5 67h127M14 67V37l23-9v39M44 67V17h47v50M55 17V9h25v8M98 67V29l23 8v30M60 67V52h15v15M22 43v4m7-4v4m-7 7v4m7-4v4m77-15v4m7-4v4m-7 7v4m7-4v4M54 26h6v6h-6zM65 26h6v6h-6zM76 26h6v6h-6zM54 39h6v6h-6zM65 39h6v6h-6zM76 39h6v6h-6z',
    'M8 68h121M23 68V52h14v16M49 68V41h14v27M75 68V50h14v18M101 68V31h14v37M11 45l41-24 28 11 38-25m-19 1 19-1-6 18'
  ];
  return '<svg class="module-art" viewBox="0 0 138 80" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[n]+'"/></svg>';
}

function dashboard(){
  queueMicrotask(homeExtras);
  const target=continueAt();
  const amount=completed.size,total=chapters.length;
  const reviewCount=quizEntries.filter(e=>quizReview.has(reviewKey(e))).length;
  const learned=amount===total;
  const modules=parts.map(n=>{
    const list=topics(n),num=countDone(list);
    return `<section class="subject tone${n}">
    <div class="module">
      ${moduleArt(n)}<span class=module-head><span class=tile>${icon(icons[n],26)}</span><span class=tag>Lernteil 0${n}</span></span>
      <span class=module-title>${shortTitles[n]}</span>
      <span class=module-meta>${num} von ${list.length} Kapiteln gelernt</span><span class="meter chapter-strip" aria-hidden="true">${list.map(s=>`<i class="${completed.has(s.id)?'filled':''}"></i>`).join('')}</span>
    </div>
    <div class="subject-buttons"><button aria-label="${shortTitles[n]} lesen" onclick="go(${n})">${icon('book',16)} Lesen</button>
    <button aria-label="${shortTitles[n]} üben" onclick="practiceChapter('part-${n}')" title="${esc(quizStats(n))}">${icon('quiz',16)} Üben · ${quizCount(n)}</button></div></section>`;
  }).join('');
  main.innerHTML=`
    <section class=landscape>
      <div class=overview>
        <div class=kicker>${icon('cap',19)} Prüfungsvorbereitung</div>
        <h1>${learned?'Alle Kapitel gelernt!':'BVW-Schularbeit'}</h1>
        <div class="journey-status">${progressRing(amount,total,'Kapitel gelernt')}<div><b>${amount} von ${total} Kapiteln gelernt</b>
          ${last?`<button onclick="go(${last.n},'${last.id}')">Zuletzt · ${esc(last.title)}</button>`:`<span>3 Lernteile · ${quizEntries.length} Übungsfragen</span>`}
        </div></div>
        <div class=hero-actions>
          <div class=resume><button class=primary onclick="go(${target.n},'${target.id}')">${learned?'Wiederholen':last?'Weiterlernen':'Lernen starten'} ${icon('arrow',18)}</button></div>
          <button class="quick-five" onclick="quickFive()">${icon('quiz',18)} ${sprintEnd?'Kurzrunde':'5 Fragen üben'}</button>
        </div>

      </div>
    </section>

    <nav id=studioNav aria-label="Lernwerkzeuge"></nav>
    <section id="homeRead" class="homePane">
    <div class="section-title row"><h2>Deine Lernteile</h2><div class="section-links"><button class="highlight" onclick="openDirectory()">${icon('grid',16)} Alle Kapitel</button></div></div>
    <div class=modules>${modules}</div>
    </section>
    <section id="homePractice" class="homePane" hidden>
    <div class="section-title row"><h2>Üben und wiederholen</h2><button class="highlight open-insights" onclick="showInsights()">${icon('chart',18)} Lernstand</button></div>
    <div id="playLinks" class="paneLinks"></div>
    ${recommendation()}
    <div class=practice>
      <button onclick="$('quiz-launch').click()" class=tone2><span class=tile>${icon('quiz',23)}</span><span>Abfragen<small>${quizEntries.length} Fragen · 3 Formate</small></span>${icon('more',18)}</button>
      <button onclick="$('exam-launch').click()" class="tone3 featured"><span class=tile>${icon('exam',23)}</span><span>Probe-Schularbeit<small>${examCases.length} Praxisfälle · ${examCases.flatMap(e=>e.tasks).length} Aufgaben</small></span>${icon('more',18)}</button>
      <button onclick="openReview()" class=tone1><span class=tile>${icon('star',23)}</span><span>Merkliste<small>${reviewCount===1?'1 gemerkte Frage':reviewCount+' gemerkte Fragen'}</small></span>${icon('more',18)}</button>
    </div>
    <div class="quick-actions">
      <button onclick="startSprint()">${icon('timer',18)} ${sprintEnd?'Kurzrunde fortsetzen':'10 Minuten üben'}</button>
      <button onclick="openWordReview()">${icon('file',18)} 40 Fragen aus BVW SA</button>
    </div>
    </section>
    <section id="homeTerms" class="homePane" hidden>
      <div class="section-title row"><h2>Begriffe & Kurzfassungen</h2></div>
      <div class="paneLinks">
        <button onclick="showCards()">${icon('book',21)}<b>Karteikarten</b>${icon('arrow',17)}</button>
        <button data-do="cover">${icon('quiz',21)}<b>Definitionen abdecken</b>${icon('arrow',17)}</button>
        <button data-do="pair">${icon('grid',21)}<b>Begriffe vergleichen</b>${icon('arrow',17)}</button>
        <button data-do="briefs">${icon('file',21)}<b>Kurzfassungen</b>${icon('arrow',17)}</button>
      </div>
      <div class="quick-actions">
        <button onclick="showGlossary('',false)">${icon('search',18)} Begriffe nachschlagen</button>
        <button onclick="showGlossary()">${icon('list',18)} Abkürzungen</button>
        <button onclick="savedSearches()">${icon('star',18)} Meine Begriffe</button>
      </div>
    </section>
    <section id="homePersonal" class="homePane" hidden>
      <div class="section-title row"><h2>Mein Bereich</h2><button class="highlight" onclick="showInsights()">Lernstand</button></div>
      <div id="studyPlan"></div><div id="personalLinks" class="paneLinks"></div>
    </section>
    <footer class="row home-footer"><small>${memoryOnly?'Fortschritt nur in dieser Sitzung verfügbar.':'Dein Fortschritt bleibt in diesem Browser.'}</small><button class=add-btn onclick="add.showModal()">${icon('plus',17)} Stoff hinzufügen${extra.length?' ('+extra.length+')':''}</button></footer>`;
}
function refreshDashboard(){
  if(view==='home')dashboard();
}
function openReview(){
  if(!$('quiz-repeat').disabled){
    $('quiz-repeat').click();
    quiz.showModal();
  }else{
    $('quiz-launch').click();
    $('quiz-status').textContent='Deine Merkliste ist leer. Mit „Für später merken“ sammelst du hier schwierige Fragen.';
  }
}
function recaps(){
  setView('recaps');
  route('#kurz');
  main.innerHTML=headerLink()+'<h1>Kurzfassungen</h1>'+parts.map(n=>
    '<h2 class=recap-heading id="kurz'+n+'">'+esc(title(n))+'</h2>'+topics(n).map(s=>
      `<article class=paper data-part="${n}" data-chapter="${s.id}"><h3>${esc(s.title)}</h3><p>${esc(s.recap)}</p><button class=recap-link onclick="go(${s.n},'${s.id}')">Zum Kapitel ${icon('arrow',16)}</button></article>`
    ).join('')
  ).join('');
  scrollTo(0,0);
}
function moveChapter(delta){
  const position=chapters.indexOf(chapter(activeId));
  if(position<0)return;
  const target=chapters[position+delta];
  if(target)go(target.n,target.id);
}
function openDirectory(){
  closeMenu();
  const dialog=$('directory'),filter=$('dir-filter'),list=$('dir-list');
  filter.value='';
  const render=()=>{
    const terms=askNormalize(filter.value.trim()).split(/\s+/);
    list.innerHTML=parts.map(n=>{
      const rows=topics(n).filter(s=>{
        const words=lexRows.filter(row=>row.section===s).flatMap(row=>row.aliases);
        const text=askNormalize([s.title,shortTitles[n],sourceSections[s.id],...lessonItems(s).map(x=>x.label),...words].join(' '));
        return terms.every(t=>text.includes(t));
      });
      if(!rows.length)return '';
      return '<section class="tone'+n+'"><h3>'+icon(icons[n],18)+' '+esc(shortTitles[n])+'</h3>'+rows.map(s=>
        '<button data-chapter-id="'+s.id+'" '+(view==='read'&&activeId===s.id?'aria-current="location"':'')+'><span>'+sourceSections[s.id]+'</span><b>'+esc(s.title)+'</b>'+
        (completed.has(s.id)?'<span aria-label="Gelernt">✓</span>':icon('more',16))+'</button>').join('')+'</section>';
    }).join('')||'<p>Kein Kapitel gefunden. Probiere einen kürzeren Begriff.</p>';
  };
  filter.oninput=render;
  filter.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();list.querySelector('button')?.click()}};
  list.onclick=e=>{
    const item=chapter(e.target.closest('button')?.dataset.chapterId);
    if(item){dialog.close();go(item.n,item.id)}
  };
  render();dialog.showModal();filter.focus();list.scrollTop=0;
  list.querySelector('[aria-current]')?.scrollIntoView({block:'nearest'});
}

const sectionState=new Map();
function chapterRow(s,active){
  const sections=lessonItems(s).filter(x=>x.label);
  const expanded=sectionState.get(s.id)??active;
  const pos=topics(s.n).indexOf(s);
  const num=completed.has(s.id)?'✓':pos<0?'+':String(pos+1).padStart(2,'0');
  const glossary=lexRows.some(row=>row.section===s);
  const children=sections.length||glossary;
  return `<div class="nav-unit${active?' current':''}">
    <button class="sub chapter-link ${active?'chosen':''}" data-key="${s.id}" ${active?'aria-current="location"':''}><span class="chapter-index">${num}</span><span>${esc(s.title)}</span></button>
    ${children?`<button class="disclose" aria-label="Unterkapitel von ${esc(s.title)}" aria-controls="outline-${s.id}" aria-expanded="${expanded}" data-disclose="${s.id}">${icon('more',16)}</button>`:''}
    </div>
    <div class="outline" id="outline-${s.id}" ${expanded?'':'hidden'}>
    ${glossary?`<button class="sub subdetail navterms" onclick="closeMenu();showGlossary('${s.id}')">Begriffe nachschlagen</button>`:''}
    ${sections.map(entry=>`<button class="sub subdetail" data-key="${entry.id}">${esc(entry.label)}</button>`).join('')}</div>`;
}
function navigation(id){
  const pos=nav.scrollTop;
  nav.dataset.part=part;
  nav.innerHTML='<div class="rail-top">'+headerLink()+'<button onclick="openDirectory()" aria-label="Alle Kapitel" title="Alle Kapitel">'+icon('grid',18)+'</button></div><div class=eyebrow>Lernteile</div>'+parts.map(n=>
    `<button class="group tone${n} ${part===n?'active':''}" onclick="go(${n})">${icon(icons[n],20)}<span>${shortTitles[n]}</span>${icon('more',15)}</button>`+
    (part!==n?'':all(n).filter(s=>s.blocks.length&&s.kind!=='Title').map(s=>chapterRow(s,s.id===id)).join(''))
  ).join('')+`<footer><button onclick="recaps()">${icon('list',18)} Kurzfassungen</button>
    <button onclick="closeMenu();openWordReview(part)">${icon('file',17)} Fragen aus BVW SA</button>
    <button class=gold onclick="$('exam-launch').click()">${icon('exam',18)} Probe-Schularbeit</button>
    <button onclick="add.showModal()">${icon('plus',18)} Stoff hinzufügen</button></footer>`;
  nav.scrollTop=pos;
  const selected=nav.querySelector('.chosen');
  if(selected&&nav.clientHeight){
    if(selected.offsetTop<nav.scrollTop||selected.offsetTop+selected.offsetHeight>nav.scrollTop+nav.clientHeight)
      nav.scrollTop=selected.offsetTop-100;
  }
}
nav.onclick=e=>{
  const toggle=e.target.closest('[data-disclose]');
  if(toggle){
    const id=toggle.dataset.disclose,open=toggle.getAttribute('aria-expanded')!=='true';
    sectionState.set(id,open);
    toggle.setAttribute('aria-expanded',String(open));
    $('outline-'+id).hidden=!open;
    return;
  }
  const key=e.target.closest('[data-key]')?.dataset.key;if(key)go(part,key)};
function learnedButton(s){
  const done=completed.has(s.id);
  return `<button class=done data-complete="${s.id}" aria-pressed="${done}">${icon('check',16)} ${done?'Gelernt':'Als gelernt markieren'}</button>`;
}
function article(s){
  if(s.kind==='Title')return '<details id="'+s.id+'"><summary>'+esc(s.title)+'</summary>'+block(s.blocks[0],s.id+'b0')+sectionReferences(s)+'</details>';
  const actions=s.src?`<button onclick="removeEntry('${s.id}')">Ergänzung entfernen</button>`:
    `<div class="chapter-tools row">${learnedButton(s)}
    ${quizBank[s.id]?`<button onclick="practiceChapter('${s.id}')">${icon('quiz',17)} Kapitel üben</button>`:''}
    </div>`;
  return `<article class=paper data-part="${s.n}" id="${s.id}">${s.src?'':`<div class="chapter-number">${chapterIcon(s)} BVW SA · Abschnitt ${sourceSections[s.id]}</div>`}<h2>${esc(s.title)}</h2>${readerMenu(s)}${s.src?'<small>'+esc(s.src)+'</small>':''}
    ${lessonItems(s).map(x=>x.render()).join('')}${sectionExtras(s)}${actions}</article>`;
}
function practiceChapter(id){
  if(id==='weak'||id==='unseen'||quizTopic.value!==id||!currentQuestion){quizTopic.value=id;quizTopic.onchange()}
  quiz.showModal();
}
function remember(id){
  const section=chapter(id);
  if(section&&last!==section){last=section;saveProgress()}
}
function go(n,id,term='',type=''){
  part=n;
  setView('read');
  const list=all(n),a=list.find(s=>s.title.startsWith('Lernteil ')),h=list.find(s=>s.kind==='Heading 1');
  activeId=list.find(s=>s.blocks.length&&s.kind!=='Title'&&(s.id===id||id?.startsWith(s.id+'b')))?.id||topics(n)[0].id;
  remember(activeId);
  requestAnimationFrame(updateReadMeter);
  route('#'+(id||'teil'+n));
  navigation(activeId);
  main.innerHTML=`<section class="reader-title tone${n}"><div class=kicker id="${a.id}">Lernteil 0${n} · ${topics(n).length} Kapitel</div>
    <h1 id="${h.id}">${esc(title(n))}</h1><div class=row><button onclick="practiceChapter('part-${n}')">${icon('quiz',17)} ${quizCount(n)} Fragen üben</button><button onclick="recaps();$('kurz${n}').scrollIntoView()">${icon('list',17)} Kurzfassungen</button></div></section>`+
    list.filter(s=>s.blocks.length).map(article).join('')+
    '<footer class=row>'+headerLink()+parts.map(i=>'<button class="'+(n===i?'chosen':'')+'" onclick="go('+i+')">Lernteil '+i+'</button>').join('')+'</footer>';
  main.querySelectorAll('article.paper > p.target, article.paper > .study-note > p:not(.source-note)').forEach(p=>{
    if(p.childElementCount)return;
    const match=p.textContent.match(/^(?:Der |Die |Das |Ein |Eine )?(Kaufvertrag|Firmenbuch|Prokura|Handlungsvollmacht|Gewährleistung|Eigentumsvorbehalt|Anleihe|Aktie|Verkäufer|Käufer|Firma|Verpackung|Vollmacht|Rechtsform|Bank|Fonds|GmbH|AG|AGB|Angebot|Skonto|Rabatt)(?= )/);
    if(!match)return;
    const start=match[0].length-match[1].length;
    const range=document.createRange();
    range.setStart(p.firstChild,start);range.setEnd(p.firstChild,match[0].length);
    range.surroundContents(document.createElement('strong'));
  });
  paintMarks();
  enhanceReading();
  const el=id&&main.contains($(id))&&$(id);
  if(!el)return scrollTo(0,0);
  showTarget(el);
  if(type==='Bildtext')el.querySelector('details')?.setAttribute('open','');
  if(term){
    const scope=el.matches('article')?el.querySelector('h2'):el;
    const w=document.createTreeWalker(scope,NodeFilter.SHOW_TEXT),nodes=[];
    while(w.nextNode())nodes.push(w.currentNode);
    for(const t of nodes)if(lower(t.data).includes(lower(term))){
      const z=document.createElement('span');z.innerHTML=mark(t.data,term);t.replaceWith(z)
    }
  }
  requestAnimationFrame(()=>{
    if(!el.isConnected)return;
    el.scrollIntoView({block:el.matches('td,figure')?'center':'start',inline:'center'});
    if(term){(el.querySelector('mark')||$(id+'-example')?.querySelector('mark'))?.scrollIntoView({block:'center',inline:'center'});el.classList.add('flash');setTimeout(()=>el.classList.remove('flash'),1700)}
  });
}
main.addEventListener('click',e=>{
  const btn=e.target.closest('[data-complete]');
  if(!btn)return;
  const id=btn.dataset.complete;
  if(completed.has(id))completed.delete(id);else completed.add(id);
  if(completed.has(id))window.studio?.celebrate(btn,'Kapitel geschafft');
  last=chapter(id);
  saveProgress();
  btn.outerHTML=learnedButton(last);
  document.querySelector('[data-complete="'+id+'"]').focus({preventScroll:true});
  navigation(activeId);
});
let ticking=false;
window.addEventListener('scroll',()=>{
  if(ticking||view!=='read')return;
  ticking=true;
  requestAnimationFrame(()=>{
    ticking=false;
    if(view!=='read')return;
    updateReadMeter();
    const visible=[...main.querySelectorAll('article')].filter(el=>el.getBoundingClientRect().top<=Math.max(164,innerHeight*.28)).at(-1);
    if(visible&&visible.id!==activeId){
      activeId=visible.id;
      remember(activeId);
      navigation(activeId);
      updateReadMeter();
    }
  });
},{passive:true});

function restoreRoute(){
  const raw=location.hash.slice(1).replace(/-kurz$/,'');
  const hash=({s5b2:'s9b1',s5b3:'s9b2',s5ba2:'s9ba0'})[raw]||raw;
  if(hash==='kurz')return recaps();
  if(/^teil[123]$/.test(hash))return go(+hash.at(-1));
  const owner=parts.flatMap(all).find(s=>s.id===hash||hash.startsWith(s.id+'b'));
  if(owner)return go(owner.n,hash);
  home();
}
window.addEventListener('popstate',restoreRoute);
function leaveSearch(){
  if(!searchOrigin)return;
  const y=searchOrigin.y;
  restoreRoute();
  requestAnimationFrame(()=>scrollTo(0,y));
}
function search(){
  const k=q.value.trim();
  if(!k)return leaveSearch();
  if(view!=='search')searchOrigin={y:scrollY};
  setView('search');
  const needle=lower(k),headingTypes=new Set(['Überschrift','Unterabschnitt']);
  const sourceItems=items;
  hits=sourceItems.filter(x=>lower(x.t).includes(needle)&&(!searchFilter||x.s.n===searchFilter));
  const rank=x=>headingTypes.has(x.type)?(lower(x.t).startsWith(needle)?0:1):x.source?4:x.type==='Bildtext'?3:2;
  hits.sort((a,b)=>a.s.n-b.s.n||rank(a)-rank(b));
  main.innerHTML='<div class=row><h2>'+hits.length+' Treffer</h2><button onclick="leaveSearch()">Suche schließen ×</button></div>'+
    '<div class=filters>'+[0,...parts].map(i=>'<button aria-pressed="'+(i===searchFilter)+'" onclick="searchFilter='+i+';search()">'+(i?'Lernteil '+i:'Alle')+'</button>').join('')+'</div>'+
    (!hits.length?'<p>Versuch ein kürzeres Wort oder wähle alle Lernteile.</p>':'')+'<div id=results></div><button id=loadMore>Weitere Treffer anzeigen</button>';
  searchAssist(k);searchLimit=0;
  $('loadMore').onclick=moreResults;
  moreResults();
  scrollTo(0,0);
}
function moreResults(){
  const k=q.value.trim();
  const next=hits.slice(searchLimit,searchLimit+30);
  $('results').insertAdjacentHTML('beforeend',next.map(({s,t,type,source,extra},i)=>{
    const position=lower(t).indexOf(lower(k));
    const start=Math.max(0,position-57),end=position+k.length+90;
    return ((hits[i+searchLimit-1]?.s.n!==s.n)?'<h3 class="tone'+s.n+'" style="color:var(--tone)">Lernteil '+s.n+' · '+esc(shortTitles[s.n])+'</h3>':'')+'<button class=hit onclick="jump('+(i+searchLimit)+')"><small>Lernteil '+s.n+' · '+esc(title(s.n))+
      (extra?' · Zusatzwissen':'')+(type?' · '+esc(type):'')+'</small><strong>'+mark(s.title,k)+'</strong>'+
      (source?'<small class="hit-source">'+esc(source)+'</small>':'')+
      (start?'…':'')+mark(t.slice(start,end),k)+(end<t.length?'…':'')+'</button>';
  }).join(''));
  searchLimit+=next.length;
  $('loadMore').hidden=searchLimit>=hits.length;
}
function jump(i){const x=hits[i];q.blur();go(x.s.n,x.id,q.value.trim(),x.type)}
q.oninput=()=>{searchFilter=0;search()};
q.onkeydown=e=>{if(e.key==='Enter'&&hits.length&&q.value.trim())jump(0)};

// Keep the native selection available for copying until the reader chooses to ask.
const explainButton=$('selection-tools');
let markedTerm, selectionFrame, selectingWithMouse=false, pressingExplain=false;
function dismissSelection(){
  cancelAnimationFrame(selectionFrame);
  markedTerm=null;
  explainButton.hidden=true;
}
function positionSelection(){
  if(pressingExplain)return;
  const selection=window.getSelection();
  if(!selection||selection.rangeCount!==1||selection.isCollapsed||selectingWithMouse||
      !['read','recaps'].includes(view)||nav.classList.contains('open')||document.querySelector('dialog[open]')){
    return dismissSelection();
  }
  const range=selection.getRangeAt(0);
  const element=node=>node.nodeType===Node.ELEMENT_NODE?node:node.parentElement;
  const start=element(range.startContainer),end=element(range.endContainer);
  const paper=start?.closest('article.paper,.reader-title,main > details,.recap-heading');
  if(!paper||!main.contains(paper)||!paper.contains(end)||
      start.closest('button,input,textarea,select')||end.closest('button,input,textarea,select'))return dismissSelection();
  const term=selection.toString().replace(/\s+/g,' ').trim()
    .replace(/^[„“«"(']+|[.,!?:;“”»"')]+$/g,'').trim();
  if(!/[a-zäöüß]/i.test(term)||term.length>280)return dismissSelection();
  const viewport=window.visualViewport;
  const left=viewport?.offsetLeft||0, top=viewport?.offsetTop||0;
  const right=left+(viewport?.width||innerWidth),bottom=top+(viewport?.height||innerHeight);
  const ceiling=Math.max(top,document.querySelector('header').getBoundingClientRect().bottom);
  const clip=start.closest('.scroll')?.getBoundingClientRect();
  const visible=[...range.getClientRects()].filter(r=>r.width>0&&r.height>0&&
    r.bottom>ceiling&&r.top<bottom&&r.right>left&&r.left<right&&
    (!clip||r.right>clip.left&&r.left<clip.right&&r.bottom>clip.top&&r.top<clip.bottom));
  if(!visible.length)return dismissSelection();
  markedTerm={term,section:chapter(paper.dataset.chapter||paper.id)};
  explainButton.dataset.part=paper.dataset.part;
  const passage=selectedPassage(range,start,end);
  markedTerm.passage=passage;
  $('mark-selection').hidden=!passage;
  $('mark-selection').textContent=passage&&reader.highlights.some(x=>x.id===passage.id&&x.text===passage.text&&x.offset===passage.offset)?'Entfernen':'Markieren';
  explainButton.hidden=false;
  const w=explainButton.offsetWidth,h=explainButton.offsetHeight;
  const first=visible[0],last=visible.at(-1);
  // Touch selection handles and the system copy menu need extra space.
  const touch=matchMedia('(pointer:coarse)').matches;
  const gap=touch?32:10;
  const above=first.top-gap-h,below=last.bottom+gap;
  const useAbove=above>=ceiling+6&&(!touch||below+h>bottom-6);
  const anchor=useAbove?first:last;
  const x=(Math.max(left,anchor.left)+Math.min(right,anchor.right)-w)/2;
  explainButton.style.left=Math.max(left+8,Math.min(x,right-w-8))+'px';
  explainButton.style.top=Math.max(ceiling+4,Math.min(useAbove?above:below,bottom-h-6))+'px';
}
function scheduleSelection(){
  cancelAnimationFrame(selectionFrame);
  selectionFrame=requestAnimationFrame(positionSelection);
}
document.addEventListener('selectionchange',scheduleSelection);
document.addEventListener('pointerdown',event=>{
  pressingExplain=explainButton.contains(event.target);
  if(pressingExplain)return;
  selectingWithMouse=event.pointerType==='mouse'&&event.button===0;
  dismissSelection();
});
document.addEventListener('pointerup',()=>{
  selectingWithMouse=false;
  if(!pressingExplain)scheduleSelection();
  pressingExplain=false;
});
document.addEventListener('pointercancel',()=>{
  selectingWithMouse=pressingExplain=false;
  scheduleSelection();
});
explainButton.addEventListener('mousedown',event=>event.preventDefault());
$('explain-selection').onclick=()=>{
  if(!markedTerm)return;
  const {term,section}=markedTerm;
  dismissSelection();
  window.getSelection()?.removeAllRanges();
  openAsk(section,term);
};
document.addEventListener('scroll',()=>{if(markedTerm)scheduleSelection()},true);
window.addEventListener('resize',()=>{if(markedTerm)scheduleSelection()});
window.visualViewport?.addEventListener('resize',()=>{if(markedTerm)scheduleSelection()});
window.visualViewport?.addEventListener('scroll',()=>{if(markedTerm)scheduleSelection()});
document.addEventListener('keydown',e=>{
  if(e.key==='Enter'&&e.target.matches('figure img'))e.target.click();
  if(document.querySelector('dialog[open]'))return;
  if(markedTerm&&e.key==='Enter'&&e.altKey){e.preventDefault();$('explain-selection').click();return}
  if(markedTerm&&e.key==='Escape'){e.preventDefault();dismissSelection();return}
  if(focusReading&&e.key==='Escape'){e.preventDefault();toggleFocus();return}
  if(e.key==='/'&&focusReading&&!e.ctrlKey&&!e.metaKey)toggleFocus();
  if(e.key==='/'&&e.target!==q&&!e.ctrlKey&&!e.metaKey){e.preventDefault();q.focus()}
  if(e.key==='Escape'){
    if(view==='search'){e.preventDefault();leaveSearch();q.blur()}
    else if(nav.classList.contains('open')){closeMenu();$('menu').focus()}else closeMenu();
  }
});
function examKey(){return 'bvw-exam-draft-v2-'+examMode.value}
function examProgress(){
  const filled=activeExamTasks.filter(t=>t.response.value.trim()).length;
  $('exam-progress').firstElementChild.textContent=filled+' von '+activeExamTasks.length+' beantwortet';
}
function restoreExam(){
  let answers=[];
  try{answers=JSON.parse(sessionStorage.getItem(examKey())||'[]')}catch{}
  activeExamTasks.forEach(({response},i)=>response.value=answers?.[i]||'');
  examProgress();
}
examTasks.addEventListener('input',()=>{
  examResult.replaceChildren();
  examProgress();
  try{sessionStorage.setItem(examKey(),JSON.stringify(activeExamTasks.map(t=>t.response.value)))}catch{}
});
quizResponse.addEventListener('input',()=>{
  quizSolution.hidden=true;
  $('quiz-status').textContent='';
});
'use strict';
// Die erste Option ist der Schlüssel. Die Reihenfolge wird pro Durchgang gemischt.
const exercises = `
3|Zwei Privatpersonen handeln mit einem gebrauchten Koffer. Welche Geschäftsart ist das?|C2C|B2C|B2B|B2G|Beide handeln privat.
3|Welches Gesetz schützt Verbraucher bei Geschäften mit Unternehmen allgemein?|KSchG|UGB|ECG|PHG|KSchG steht für Konsumentenschutzgesetz.
3|Ein Restaurant kauft beim Großhändler ein. Welches Gesetz regelt die kaufmännische Rügepflicht?|UGB|FAGG|VKrG|KSchG|Das UGB enthält Regeln für Geschäfte zwischen Unternehmen.
3|Zwingende Schutzregeln gelten auch dann, wenn der Händler sie in den AGB zum Nachteil des Verbrauchers ausschließt.|Richtig|Falsch|Solche Vereinbarungen können unwirksam sein.
4|Das Hotel fragt nur nach dem Preis für 30 Handtücher. Was liegt vor?|Eine Anfrage|Eine Annahme|Ein Rücktritt|Eine Anpreisung|Das Hotel holt erst Informationen ein.
4|Ein Rad kostet laut Angebot 500 €. Du antwortest „Ich nehme es für 450 €“. Was machst du damit?|Ein neues Angebot|Eine Annahme zum angebotenen Preis|Ein Fixgeschäft|Eine Anfrage|Du schlägst einen anderen Preis vor. Der Verkäufer muss erst zustimmen.
4|Du antwortest gar nicht auf ein Angebot. Damit stimmst du dem Kauf grundsätzlich zu.|Falsch|Richtig|Schweigen allein bedeutet normalerweise keine Zustimmung.
4|Ein Händler macht dir am Telefon ein Angebot und nennt keine Frist. Wann musst du zusagen, wenn du es annehmen willst?|Im selben Gespräch|Binnen 14 Tagen|Bis Monatsende|Bis zum nächsten Werktag|Ohne eigene Frist musst du am Telefon grundsätzlich gleich zusagen.
5|Was legt eine Vereinbarung über die Qualität fest?|Eigenschaften der Ware|Transportkosten|Zahlungsfrist|Anzahl der Stücke|Qualität beschreibt, wie die Ware beschaffen sein soll.
5|Welche Angabe ist eine zusätzliche kaufmännische Vereinbarung?|Zahlungsziel von 30 Tagen|Art der Ware|Kaufpreis|Vereinbarte Menge|Die Parteien können die Zahlung auf einen späteren Termin verschieben.
5|Ein Hotel bestellt circa 50 Handtücher. Vereinbart sind 48 bis 52 Stück. Welche Lieferung passt zur Vereinbarung?|51 Stück|47 Stück|53 Stück|60 Stück|Eine Circa-Menge erlaubt nur vereinbarte oder übliche Abweichungen. 51 liegt zwischen 48 und 52.
9|Was wird bei der üblichen Bezugskalkulation zuletzt zum Bareinkaufspreis addiert?|Bezugskosten|Rabatt|Skonto|Mengenrabatt|Transportkosten erhöhen den Einstandspreis.
6|Im Vertrag steht, dass du gegen Zahlung von 100 € vom Kauf zurücktreten darfst. Wie heißt dieser Betrag?|Reugeld|Pönale|Skonto|Anzahlung|Mit Reugeld darfst du wie vereinbart vom Kauf zurücktreten.
6|Für jeden Tag Verspätung sind 50 € Strafe vereinbart. Was ist das?|Pönale|Reugeld|Rabatt|Verzugszins|Die Pönale ist eine vereinbarte Vertragsstrafe.
6|Eine fehlerfreie Tasche gefällt dir nach dem Ladenkauf nicht. Du hast immer ein gesetzliches Umtauschrecht.|Falsch|Richtig|Ein Umtausch hängt hier von der Vereinbarung oder der Kulanz des Händlers ab.
6|Welche Aufgabe hat eine Verpackung neben dem Schutz der Ware?|Transport und Lagerung erleichtern|Gewährleistung ersetzen|Kaufpreis festlegen|Liefertermin festlegen|Verpackungen können auch informieren und werben.
7|Was bedeutet eine vereinbarte prompte Lieferung?|Sofort liefern|Liefern nach einer Mahnung|Immer am Monatsende liefern|Liefern nach einer Nachfrist|Prompt bedeutet sofort.
7|Ein Gast holt seinen Einkauf selbst ab. Wer trägt das Transportrisiko nach der Übernahme?|Der Käufer|Der Verkäufer|Immer die Spedition|Immer die Versicherung|Der Käufer übernimmt die Ware und transportiert sie selbst.
7|Das Hotel bestellt Stühle für Montag. Es kann sie auch noch am Dienstag verwenden. Welche Lieferart passt?|Gewöhnliches Termingeschäft|Fixgeschäft|Promptgeschäft|Kauf auf Probe|Montag ist vereinbart. Auch bei einer Verspätung kann das Hotel die Stühle verwenden.
7|Die Übergabe eines Lagerschlüssels kann eine symbolische Übergabe sein.|Richtig|Falsch|Der Schlüssel ermöglicht den Zugriff auf die Ware.
8|Die Einzelpreise und Mengen stimmen, aber der Händler hat falsch addiert. Was ist der Fehler?|Die Rechnung ist rechnerisch falsch|Die Menge ist sachlich falsch|Die falsche Ware wurde geliefert|Eine Pflichtangabe fehlt|Eine falsche Summe ist ein Rechenfehler.
8|Auf dem Beleg fehlt das Rechnungsdatum. Welche Fehlerart liegt vor?|Formal|Sachlich|Rechnerisch|Es liegt kein Fehler vor|Eine Pflichtangabe fehlt.
8|Der Verkäufer muss vor dem Zahlungsverzug in jedem Fall dreimal mahnen.|Falsch|Richtig|Eine allgemeine Pflicht zu drei Mahnungen gibt es nicht.
8|Ein Defekt im Motor zeigt sich erst nach Wochen und war bei der normalen Kontrolle nicht erkennbar. Was ist das?|Verborgener Mangel|Offener Mangel|Annahmeverzug|Lieferverzug|Ein verborgener Mangel fällt bei der üblichen Prüfung zunächst nicht auf.
8|Im B2B-Einkauf fällt dir beim Prüfen ein Riss auf. Was tust du?|Dem Verkäufer den Mangel rechtzeitig melden|Erst nach einem Jahr reklamieren|Die Originalrechnung selbst ändern|Nur die Rechnung ablegen|Beschreibe den Fehler und melde ihn innerhalb angemessener Frist.
8|Ein bloß geringfügiger Mangel reicht für die Auflösung des Kaufvertrags bei der Gewährleistung.|Falsch|Richtig|Bei einem bloß geringfügigen Mangel ist eine Vertragsauflösung ausgeschlossen.
10|HTTPS allein beweist, dass der Webshop seriös ist.|Falsch|Richtig|HTTPS verschlüsselt die Verbindung. Prüfe auch das Impressum.
10|Wo findest du Angaben zum Betreiber eines Webshops?|Im Impressum|Nur im Warenkorb|Im Passwortfeld|Nur in der Produktbeschreibung|Das Impressum hilft dir, den Anbieter zu prüfen.
10|Was sollte vor dem Absenden einer Bestellung möglich sein?|Eingabefehler korrigieren|Eine Rechnung umschreiben|Eine fremde Bestellung lesen|Den Lieferanten wechseln|Prüfe Warenkorb, Adresse und Preis.
10|Die Onlinebestellung eines Hotels für den Betrieb zählt zum E-Commerce.|Richtig|Falsch|Auch B2B-Geschäfte können elektronisch stattfinden.
11|Für ein online gebuchtes Hotelzimmer zu einem festen Termin gilt eine Ausnahme vom allgemeinen FAGG-Rücktrittsrecht.|Richtig|Falsch|Für Beherbergung zu einem festen Termin gilt eine Ausnahme.
11|Wann beginnt die Frist für die Rücksendung nach einem FAGG-Rücktritt?|Mit der Rücktrittserklärung|Bei Bestellung|Nach der Rückzahlung|Beim Versand der Ware durch den Händler|Nach der Erklärung hast du grundsätzlich 14 Tage für die Rücksendung.
11|Eine einheitliche Warenbestellung kommt in mehreren Paketen. Wann startet grundsätzlich die Rücktrittsfrist?|Bei Erhalt der letzten Ware|Bei Erhalt der ersten Ware|Am Bestelltag|Beim Versand des letzten Pakets|Bei getrennter Lieferung zählt grundsätzlich die letzte Ware.
11|Bloßes Zurückschicken ohne eindeutige Rücktrittserklärung genügt immer.|Falsch|Richtig|Erkläre eindeutig, dass du vom Vertrag zurücktrittst.
14|Wie heißt der im Firmenbuch eingetragene Name eines Unternehmers?|Firma|Betriebsstätte|Sitz|Rechtsform|Unter der Firma betreibt der Unternehmer seine Geschäfte und unterschreibt.
14|Was nutzt ein Franchisenehmer gegen Gebühr?|Ein bestehendes Geschäftskonzept|Eine Prokura|Eine Aktie|Einen Gesellschaftsanteil|Er nutzt ein vereinbartes Konzept des Franchisegebers.
14|Wo suchst du einen hinterlegten Gesellschaftsvertrag?|Urkundensammlung|Warenliste|Kassabuch|Hauptbuch|Das Hauptbuch zeigt Registerdaten, die Urkundensammlung enthält die Dokumente.
14|Bei einem reglementierten Gewerbe brauchst du grundsätzlich einen Befähigungsnachweis.|Richtig|Falsch|Bei einem freien Gewerbe entfällt dieser Nachweis.
15|Ein Prokurist kann einer Kollegin allein aufgrund seiner Prokura selbst Prokura erteilen.|Falsch|Richtig|Prokura erteilt der eingetragene Unternehmer oder sein gesetzlicher Vertreter.
15|Zwei Prokuristen dürfen nur gemeinsam handeln. Welche Form ist das?|Gesamtprokura|Einzelprokura|Spezialhandlungsvollmacht|Filialprokura|Die festgelegten Personen müssen gemeinsam handeln.
15|Die Vollmacht gilt für genau einen bestimmten Maschinenkauf. Was passt?|Spezialhandlungsvollmacht|Generalhandlungsvollmacht|Einzelprokura|Arthandlungsvollmacht|Sie umfasst ein einzelnes Geschäft.
15|Anders als die Handlungsvollmacht wird die Prokura ins Firmenbuch eingetragen.|Richtig|Falsch|Die Prokura wird eingetragen, die Handlungsvollmacht nicht.
16|Wer führt bei der KG grundsätzlich die Geschäfte?|Komplementär|Kommanditist|Aufsichtsrat|Hauptversammlung|Der Komplementär führt grundsätzlich die Geschäfte und haftet unbeschränkt.
16|Beim Einzelunternehmen ist die Haftung grundsätzlich auf das Betriebsvermögen beschränkt.|Falsch|Richtig|Auch das Privatvermögen kann betroffen sein.
16|Wo siehst du bei der OG zuerst nach, wie der Gewinn verteilt wird?|Gesellschaftsvertrag|Lieferschein|Kaufvertrag mit dem Gast|Dienstvertrag|Die Gesellschafter können die Verteilung vereinbaren.
16|Welche Rechtsform teilt ihr Grundkapital in Aktien auf?|AG|OG|KG|GmbH|Aktionäre halten Anteile an der Aktiengesellschaft.
17|Welche Form kann eine Person allein und ohne gesetzliches Mindestkapital gründen?|Einzelunternehmen|OG|AG|GmbH|Die OG braucht mindestens zwei Personen, die AG Grundkapital.
17|Welche Kombination umfasst nur Personengesellschaften?|OG und KG|GmbH und AG|KG und GmbH|AG und OG|OG und KG haben persönlich haftende Gesellschafter.
17|Welche Rechtsform hat Komplementäre und Kommanditisten?|KG|OG|AG|GmbH|Sie unterscheiden sich unter anderem bei Haftung und Leitung.
17|Bei einer GmbH ist eine Gewinnausschüttung jedes Jahr garantiert.|Falsch|Richtig|Eine Beteiligung garantiert keine jährliche Ausschüttung.
20|Wofür steht BWG?|Bankwesengesetz|Börsenwertgesetz|Betriebswirtschaftsgesetz|Bankwirtschaftsgesetz|Das BWG regelt wichtige Pflichten von Banken.
20|Eine Bank kauft Aktien auf eigene Rechnung. Was ist das?|Eigengeschäft|Passivgeschäft|Konsumentenkredit|Dienstleistungsgeschäft|Die Bank handelt für sich selbst.
20|Wofür werden beim Lombardkredit etwa Wertpapiere eingesetzt?|Als Pfand|Als Zinszahlung|Als Kontogebühr|Als Tilgungsrate|Sie sichern den Kredit ab.
20|Gesetzliche Ausnahmen können das Bankgeheimnis einschränken.|Richtig|Falsch|Es gibt gesetzliche Ausnahmen, etwa zur Bekämpfung von Geldwäsche.
21|Welcher Zinssatz berücksichtigt auch die einzurechnenden Zusatzkosten?|Effektiver Jahreszins|Nur der Sollzins|Nur der Referenzzins|Nur der Fixzins|Der effektive Jahreszins hilft beim Kreditvergleich.
21|Was bedeutet Tilgung?|Rückzahlung des geliehenen Geldes|Kreditprüfung|Zinsaufschlag|Kreditgebühr|Zur Tilgung kommen Zinsen und mögliche Gebühren.
21|Welche Unterlage hilft bei der Bonitätsprüfung eines Hotels?|Jahresabschluss|Speisekarte|Zimmerplan|Grundriss des Hotels|Er gibt Auskunft über die wirtschaftliche Lage.
21|Ein variabler Sollzins bleibt bei einer Änderung des Referenzzinses immer gleich.|Falsch|Richtig|Der variable Zins kann sich nach der vereinbarten Regel ändern.
22|Was bedeutet hohe Liquidität bei einer Anlage?|Rasch ohne großen Verlust ans Geld kommen|Garantierter Gewinn|Lange Bindung|Hohe Verzinsung|Bei einer Reserve ist schneller Zugriff wichtig.
22|Die Preise steigen schneller als dein Sparguthaben. Wie verändert sich die Kaufkraft deiner Ersparnisse?|Sie sinkt|Sie steigt|Sie bleibt gleich|Sie hängt nur von der Laufzeit ab|Du kannst mit dem Ersparten weniger kaufen als zuvor.
22|Was entsteht, wenn mitangelegte Zinsen selbst wieder Zinsen bringen?|Zinseszins|Skonto|Dividende|Tilgung|Auch die gutgeschriebenen Zinsen werden mitverzinst.
22|Risikostufe 1 von 7 bedeutet völlige Risikofreiheit.|Falsch|Richtig|Auch die niedrigste Stufe schließt Verluste nicht aus.
23|Welcher Markt dient der Ausgabe neuer Wertpapiere?|Primärmarkt|Sekundärmarkt|Warenmarkt|Devisenmarkt|Bei der ersten Ausgabe fließt dem Herausgeber Kapital zu.
23|Wie heißt eine Gewinnausschüttung an Aktionäre?|Dividende|Kupon|Tilgung|Marge|Die Dividende ist nicht garantiert.
23|Die Zinsen am Markt steigen. Was passiert bei sonst gleichen Bedingungen meist mit bestehenden Festzinsanleihen?|Der Kurs sinkt|Der Kurs steigt|Der Kupon steigt|Der Nennwert steigt|Neue Anleihen mit höheren Zinsen werden attraktiver.
23|Wodurch bildet sich ein Aktienkurs an der Börse?|Angebot und Nachfrage|Nur durch den Nennwert|Nur durch den letzten Gewinn|Nur durch die Dividende|Auch Zinsen und Nachrichten beeinflussen die Kaufentscheidungen.
23|Ein ETF kann an der Börse gehandelt werden.|Richtig|Falsch|Viele ETFs bilden einen Index nach.
23|Wie heißt die Person, die eine Anleihe kauft, gegenüber dem Herausgeber?|Gläubiger|Gesellschafter|Geschäftsführer|Bürge|Sie hat Anspruch auf die vereinbarten Zahlungen.
`;
const pairs=`
3|Gesetze|Allgemeines Vertragsrecht=ABGB|Regeln für Unternehmer=UGB|Konsumentenschutz=KSchG|FAGG|PHG
3|Geschäftsarten|Hotel kauft vom Großhändler=B2B|Gast kauft privat im Laden=B2C|Privatverkauf an Nachbarin=C2C|B2G|C2B
4|Weg zum Vertrag|Bitte um Preisauskunft=Anfrage|Verbindlicher Vertragsvorschlag=Angebot|Rechtzeitig zu genau diesen Bedingungen zusagen=Annahme|Anpreisung|Rücktritt
9|Rabatt, Skonto und Bezugskosten|Preisnachlass für große Mengen=Mengenrabatt|Nachlass für rasche Zahlung=Skonto|Transportkosten zum Käufer=Bezugskosten|Listenpreis|Einstandspreis
6|Besondere Vereinbarungen|Strafe bei Vertragsverletzung=Pönale|Betrag für erlaubten Rücktritt=Reugeld|Eigentum erst bei voller Zahlung=Eigentumsvorbehalt|Garantie|Gewährleistung
7|Lieferzeit|Sofort liefern=Promptgeschäft|Liefertermin vereinbart, Ware später noch nutzbar=Termingeschäft|Nach dem Fest nutzlos=Fixgeschäft|Zielkauf|Kauf auf Probe
8|Belegprüfung|Rechnungsdatum fehlt=Formal|Andere Artikel als geliefert verrechnet=Sachlich|Summe falsch addiert=Rechnerisch|Lieferverzug|Zahlungsverzug
8|Verzug|Zu späte Lieferung=Lieferverzug|Korrekte Ware grundlos abgelehnt=Annahmeverzug|Fällige Rechnung zu spät bezahlt=Zahlungsverzug|Mängelrüge|Rücktritt
10|Online einkaufen|Angaben zum Händler=Impressum|Verschlüsselte Verbindung=HTTPS|Meldung über Bestelleingang=Empfangsbestätigung|Vertragsannahme|AGB
11|Fristbeginn beim FAGG im Regelfall|Rücktritt bei einzelner Ware=Erhalt der Ware|Rücktritt bei Dienstleistung=Vertragsabschluss|Rücksendung=Rücktrittserklärung|Rechnungsdatum|Bestelldatum
14|Unternehmensbegriffe|Eingetragener Name=Firma|Öffentliches Register=Firmenbuch|Betreibt das Unternehmen=Unternehmer|Unternehmen|Urkundensammlung
15|Handlungsvollmachten|Ein bestimmter Kauf=Spezialhandlungsvollmacht|Alle üblichen Einkäufe=Arthandlungsvollmacht|Übliche Geschäfte des ganzen Betriebs=Generalhandlungsvollmacht|Einzelprokura|Gesamtprokura
16|Organe der AG|Leitet die Gesellschaft=Vorstand|Überwacht die Leitung=Aufsichtsrat|Versammlung der Aktionäre=Hauptversammlung|Geschäftsführung|Generalversammlung
17|Rechtsformen|Offene Gesellschaft=OG|Kommanditgesellschaft=KG|Gesellschaft mit beschränkter Haftung=GmbH|AG|GesbR
20|Bankgeschäfte|Bank vergibt einen Kredit=Aktivgeschäft|Bank nimmt Spargeld an=Passivgeschäft|Bank kauft Aktien für sich=Eigengeschäft|Dienstleistungsgeschäft|Devisenhandel
21|Kreditbegriffe|Darf ich den Vertrag abschließen?=Kreditfähigkeit|Kann und will ich zurückzahlen?=Kreditwürdigkeit|Einschätzung des Ausfallrisikos=Rating|Tilgung|Bürgschaft
22|Magisches Dreieck|Verluste vermeiden=Sicherheit|Ertrag erzielen=Rentabilität|Schnell ans Geld kommen=Liquidität|Inflation|Laufzeit
23|Wertpapiere|Anteil an einer AG=Aktie|Geld an Herausgeber verleihen=Anleihe|Anteil an einem Fonds=Investmentzertifikat|Option|Hypothek
`;
function shuffle(list){
  for(let i=list.length-1;i>0;i--){
    const j=Math.floor(Math.random()*(i+1));
    [list[i],list[j]]=[list[j],list[i]];
  }
  return list;
}
function addExercise(id,question,spec){
  const section=base.find(s=>s.id==='s'+id);
  quizEntries.push({section,question,...spec});
}
for(const line of exercises.trim().split('\n')){
  const [id,question,...options]=line.split('|');
  const hint=options.pop();
  addExercise(id,question,{type:'pick',options,hint});
}
for(const line of pairs.trim().split('\n')){
  const [id,topic,...matches]=line.split('|');
  addExercise(id,'Ordne zu – '+topic,{type:'match',pairs:matches.filter(m=>m.includes('=')).map(m=>m.split('=')),distractors:matches.filter(m=>!m.includes('='))});
}
// Zusätzliche Aufgaben. Die erste Angabe verweist auf den Abschnitt oder die Tabelle.
const moreExercises=`
3a0|Zwei Betriebe dürfen eine gesetzliche Regel durch eine eigene Vereinbarung ersetzen. Wie heißt so eine Regel?|Nachgiebiges Recht|Zwingendes Recht|Rücktrittsrecht|Eigentumsvorbehalt|Nachgiebige Regeln gelten, wenn die Vertragspartner nichts anderes vereinbaren.
3b6|Eine Hotelchefin kauft im Sportgeschäft Ski für ihren privaten Urlaub. Welche Geschäftsart liegt vor?|B2C|B2B|C2C|C2B|Für diesen Kauf handelt die Hotelchefin als Privatperson. Entscheidend ist der Zweck des Kaufs.
3a1|Die Bank erklärt dir vor dem Abschluss eines privaten Kredits die Kosten. Welches Gesetz passt dazu?|VKrG|PHG|ECG|UGB|Das Verbraucherkreditgesetz regelt unter anderem die Informationen vor der Kreditvergabe.
3b4|Weitere Gesetze|Schäden durch fehlerhafte Produkte=PHG|Elektronischer Geschäftsverkehr=ECG|Verbraucherkredite=VKrG|ABGB|UGB
4b6|Eine Pension bestellt nach einem unverbindlichen Prospekt. Der Händler liefert die bestellten Gläser ohne weitere Nachricht. Worin liegt die Annahme?|In der passenden Lieferung|Im Prospekt|In der Bestellung der Pension|Im Lesen des Prospekts|Die Pension macht das Angebot mit ihrer Bestellung. Der Händler nimmt es hier durch die Lieferung an.
4b7|Die Ware und der Preis stehen fest. Der Händler schreibt aber „freibleibend“. Was fehlt für ein verbindliches Angebot?|Der Bindungswille|Die Geschäftsfähigkeit|Die Warenart|Die Zahlungsfrist|Mit „freibleibend“ behält sich der Händler die Entscheidung vor.
4b8|Du legst ein Getränk auf die Kassa und bezahlst wortlos. Wie zeigst du deine Zustimmung?|Durch schlüssiges Handeln|Allein durch Schweigen|Durch eine Anfrage|Durch eine Anpreisung|Am Bezahlen erkennt man deine Zustimmung auch ohne Worte.
4b3|Jemand zwingt einen Lieferanten durch eine Drohung zur Unterschrift. Welche Voraussetzung ist betroffen?|Freiwilligkeit|Mengenangabe|Lieferfähigkeit|Vertragsform|Eine Unterschrift unter Zwang ist keine freie Entscheidung.
4b3|Voraussetzungen für einen Kaufvertrag|Beide wollen dasselbe=Übereinstimmende Willenserklärungen|Beide dürfen den Vertrag selbst schließen=Geschäftsfähigkeit|Der Kauf ist gesetzlich zulässig=Erlaubtheit|Freiwilligkeit|Bindungsdauer
5b1|Im Vertrag steht „am Montag bis 9 Uhr, Hintereingang der Hotelküche“. Was bezeichnet der Hintereingang?|Lieferort|Lieferzeit|Zahlungsort|Warenart|Der Lieferort bestimmt, wohin die Ware gebracht werden muss.
5b0|Auf welche beiden Angaben bezieht sich die gesetzliche Grundregel zu Ware und Gegenleistung?|Kaufgegenstand und Kaufpreis|Lieferort und Zahlungsfrist|Verpackung und Herkunft|Lieferzeit und Zahlungsform|Ware und Preis müssen feststehen oder sich bestimmen lassen.
5b1|Im Angebot steht „20 kg Äpfel aus Österreich“. Welche Angabe beschreibt die Menge?|20 kg|Äpfel|Österreich|Die Herkunft|Die Menge sagt, wie viel bestellt wird. Die Warenart sagt, was bestellt wird.
5b1|„Zahlbar innerhalb von 14 Tagen per Überweisung“ – welche Angabe beschreibt die Zahlungsform?|Per Überweisung|Innerhalb von 14 Tagen|Bei Rechnungserhalt|Am Lieferort|Die Zahlungsform sagt, wie bezahlt wird. Die Frist sagt, bis wann.
5b1|Du vergleichst zwei Bestellungen. Nur „Baumwolle“ wurde durch „Leinen“ ersetzt. Welche Angabe ändert sich bei den Tischdecken?|Material und damit Qualität|Bestellmenge|Lieferfrist|Kaufpreis|Das Material ist eine vereinbarte Eigenschaft der Tischdecken.
5b1|Bestellung für die Hotelküche|Rindfleisch=Warenart|Frisch aus Österreich=Qualität|15 € pro kg=Preis pro Einheit|Menge|Lieferzeit
6b3|Ein defekter Wasserkocher beschädigt die Küchenzeile. Welcher Begriff passt zum Schaden an der Küchenzeile?|Produkthaftung|Eigentumsvorbehalt|Reugeld|Umtauschrecht|Hier geht es um den Folgeschaden an einer anderen Sache.
6b2|Ein Lieferant muss wegen einer Verspätung die vereinbarte Pönale zahlen. Was gilt grundsätzlich für seine Lieferpflicht?|Sie besteht weiter|Sie geht auf den Käufer über|Sie entfällt automatisch|Sie wird zu einem Reugeld|Die vereinbarte Strafe für die Verspätung befreit ihn grundsätzlich nicht von der Lieferung.
6b0|Ein Gastwirt soll die AGB beim Bestellen akzeptieren. Der Link dazu funktioniert nicht. Was fehlt ihm?|Die Möglichkeit, die Regeln vorher zu lesen|Eine amtliche Beglaubigung|Die Rechnung im Original|Eine Bestätigung seiner Bank|Er muss die Bedingungen vor dem Vertragsabschluss einsehen können.
6a2|Aufgaben der Verpackung|Polsterung gegen Bruch=Schutz|Hinweis zur Kühlung=Information|Stapelbare Kisten=Lagerung und Transport|Werbung|Zahlung
7a2|Du erhältst nach dem Kauf einen Download für ein digitales Kochbuch. Welche Art der Übergabe ist das?|Elektronische Übergabe|Körperliche Übergabe|Symbolische Übergabe|Selbstabholung|Du erhältst die Datei auf digitalem Weg.
7b0|Ein Lieferant bringt die richtige Ware pünktlich, stellt aber eine Rechnung für ein anderes Hotel aus. Was hat er versäumt?|Eine richtige Rechnung auszustellen|Die Lieferzeit einzuhalten|Die Qualität zu prüfen|Die Bestellmenge festzulegen|Auch die korrekte Rechnung gehört zu den Pflichten des Verkäufers.
7a3|Auf dem Lieferschein stehen 30 Tassen. Wie prüfst du, ob diese Menge tatsächlich angekommen ist?|Tassen zählen und mit dem Lieferschein vergleichen|Nur das Rechnungsdatum lesen|Nur die Bestellung unterschreiben|Den Gesamtpreis prüfen|Der Lieferschein zeigt die angegebene Menge. Die tatsächliche Menge prüfst du an der Ware.
7a2|Übergabe im Hotel|Der Kurier reicht dir das Paket=Körperlich|Du bekommst den Schlüssel zum Warenlager=Symbolisch|Du lädst die gekaufte Datei herunter=Elektronisch|Fixgeschäft|Zielkauf
8a5|In Position 2 der Rechnung für die Bar stehen 15 Flaschen. Bestellt und geliefert wurden 12. Welcher Prüfvermerk auf der Kopie ist am genauesten?|Pos. 2 · sachlich · verrechnet 15, richtig 12|Pos. 2 · formal · Menge falsch|Pos. 2 · rechnerisch · Preis prüfen|Pos. 2 · sachlich · Ware prüfen|Der Vermerk nennt die Position, die Fehlerart, den verrechneten und den richtigen Wert.
8a7|Eine Hotelküche entdeckt erst bei der ersten Nutzung einen zuvor nicht erkennbaren Defekt. Wann soll sie ihn dem Lieferanten melden?|Innerhalb angemessener Frist ab Entdeckung|Erst bei der nächsten Bestellung|Erst nach Ablauf der Gewährleistung|Nur wenn der Lieferant nachfragt|Beim versteckten Mangel beginnt die Frist für die Rüge mit der Entdeckung.
8b7|Der Verkäufer weiß von einem Riss und deckt ihn vor dem Verkauf absichtlich ab. Welche Bezeichnung trifft das Verhalten am besten?|Arglistiges Verschweigen|Annahmeverzug|Zahlungsverzug|Gewöhnliche Abnutzung|Der Verkäufer kennt den Mangel und verbirgt ihn bewusst.
8b0|Die bestellten Sessel sind auch nach dem vereinbarten Termin noch brauchbar. Was ist bei einem gewöhnlichen Termingeschäft für den Rücktritt typisch?|Eine angemessene Nachfrist setzen|Die Ware sofort entsorgen|Auf die Rechnung warten|Dem Verkäufer Reugeld überweisen|Der Käufer kann den Rücktritt für den Fall erklären, dass die Nachfrist erfolglos verstreicht.
8a4|Ein Restaurant zahlt seine Rechnungen immer wieder zu spät. Wie kann der Lieferant das Risiko bei der nächsten Bestellung senken?|Vorauszahlung vereinbaren|Ein längeres Zahlungsziel geben|Auf die Bonitätsprüfung verzichten|Die Rechnung erst Monate später schicken|Bei Vorauszahlung erhält der Lieferant das Geld vor der Lieferung.
8b1|Mängel richtig einteilen|Schon beim Auspacken erkennbar=Offener Mangel|Lässt sich reparieren=Behebbarer Mangel|Beeinträchtigt die Funktion kaum=Geringfügiger Mangel|Geheimer Mangel|Unbehebbarer Mangel
9b0|Ein Hotel zahlt vor der Lieferung einen Teil des Kaufpreises. Der Rest wird bei Übergabe fällig. Was ist die erste Zahlung?|Anzahlung|Vorauszahlung des Gesamtpreises|Promptzahlung des Gesamtpreises|Skonto|Die Anzahlung deckt nur einen Teil des Kaufpreises ab.
9b0|Die Ware kommt heute. Das Hotel darf die gesamte Rechnung erst in einem Monat bezahlen. Was ist vereinbart?|Zielkauf|Anzahlung|Vorauszahlung|Promptzahlung|Beim Zielkauf erhält der Käufer die Ware vor der Zahlung und hat eine Zahlungsfrist.
9b0|Ein Restaurant bezahlt die Kühlanlage in gleich hohen monatlichen Teilbeträgen. Welche Vereinbarung trifft es am genauesten?|Ratenkauf|Zielkauf mit einer Zahlung|Vorauszahlung|Mengenrabatt|Beim Ratenkauf sind mehrere Zahlungen zu festen Terminen vereinbart.
9b1|Was bedeutet „30 Tage netto“ auf einer Rechnung für die Zahlung?|Innerhalb von 30 Tagen ohne Abzug zahlen|Nach 30 Tagen automatisch Skonto abziehen|Nur den Preis ohne Umsatzsteuer zahlen|In 30 Raten zahlen|„Netto“ bedeutet bei dieser Zahlungsbedingung, dass der gesamte Rechnungsbetrag fällig ist.
9b2|Wie heißt der Preis nach Abzug des Lieferantenrabatts und vor dem Skonto?|Zieleinkaufspreis|Einstandspreis|Bareinkaufspreis|Listeneinkaufspreis|Vom Listeneinkaufspreis ziehst du zuerst den Lieferantenrabatt ab.
9b1|Ein Hotel zahlt die Rechnung sofort. Darf es auch ohne Skontovereinbarung einfach weniger überweisen?|Nein, dafür braucht es eine entsprechende Vereinbarung|Ja, bei jeder Überweisung|Ja, wenn die Rechnung per E-Mail kam|Ja, bei jeder B2B-Bestellung|Schnelles Zahlen allein gibt dem Käufer kein Recht auf einen Preisabzug.
9b0|Zeitpunkt der Zahlung|Alles vor der Lieferung=Vorauszahlung|Gleich bei der Übergabe=Promptzahlung|Gesamtbetrag erst später=Zielkauf|Anzahlung|Ratenkauf
10b0|Eine Kundin kauft über die telefonische Bestellhotline eines Versandhauses. Sie trifft den Verkäufer nie. Welcher Begriff passt?|Fernabsatz|Ladenkauf|Selbstbedienung im Geschäft|Haustürgeschäft|Ein organisierter Verkauf aus der Ferne kann auch telefonisch stattfinden.
10a0|Ein Shop nennt den Warenpreis. Die Versandkosten stehen schon fest. Welche Information brauchst du für den Preisvergleich noch?|Den Gesamtpreis inklusive Steuern und Versand|Nur das Gründungsjahr|Nur den Lagerort|Nur das Versanddatum|Erst der Gesamtpreis zeigt, wie viel dich der Kauf wirklich kostet.
10b2|Eine Manufaktur verkauft online direkt an Hotels in ganz Europa. Welchen Vorteil nutzt sie besonders?|Größere Reichweite|Wegfall aller Transportkosten|Kein Risiko für Kundendaten|Keine Lieferfristen mehr|Mit dem Onlineshop erreicht der Verkäufer Kunden über Ländergrenzen hinweg.
10b3|Onlinehandel aus Käufersicht|Mehrere Angebote nebeneinander öffnen=Preisvergleich|Kein Weg zum Laden=Fahrtkosten sparen|Material vor dem Kauf nicht angreifen können=Eingeschränkte Warenprüfung|Verkäuferprovision|Lagerkosten
11b0|Eine Privatperson verkauft einer anderen privat einen gebrauchten Koffer über eine Plattform. Gilt dafür das FAGG?|Nein, es ist ein C2C-Geschäft|Ja, weil eine Plattform beteiligt ist|Ja, weil der Koffer gebraucht ist|Ja, wenn der Käufer privat handelt|Beim Kaufvertrag zwischen zwei Privatpersonen fehlt der Unternehmer als Verkäufer.
11b1|Du trittst rechtzeitig von einem gewöhnlichen Onlinekauf beim Händler zurück. Welche Begründung musst du beim gesetzlichen FAGG-Rücktritt angeben?|Keine|Einen nachgewiesenen Mangel|Ein günstigeres Angebot|Einen Lieferverzug|Innerhalb der Rücktrittsfrist musst du beim regulären FAGG-Rücktritt keinen Grund nennen.
11b2|Du hast den Rücktritt per E-Mail erklärt. Was machst du mit der bereits erhaltenen Ware im Regelfall?|Binnen 14 Tagen zurückschicken|Bis zur nächsten Bestellung behalten|Erst nach einer Mahnung zurückschicken|Auf einen Defekt warten|Die Rücksendefrist läuft ab der Rücktrittserklärung.
11b1|Rücktritt oder Umtausch|Normale Jacke online privat beim Händler gekauft=Grundsätzlich 14 Tage Rücktritt|Zimmer online für ein bestimmtes Wochenende gebucht=Ausnahme für festen Termin|Fehlerfreie Jacke im Laden gekauft und später bereut=Umtausch aus Kulanz|Gewährleistungsfall|Zahlungsverzug
14b6|Bei „Bergblick GmbH“ wird der Firmenname zerlegt. Welcher Teil nennt die Rechtsform?|GmbH|Bergblick|Der gesamte Name|Der Firmensitz|„Bergblick“ ist der Firmenkern, „GmbH“ der Rechtsformzusatz.
14b1|Die „Huber Reiseberatung GmbH“ verbindet einen Familiennamen mit der Tätigkeit. Welche Firmenart ist das?|Gemischte Firma|Reine Sachfirma|Reine Personenfirma|Fantasiefirma|Name und Tätigkeit sind in der Firma kombiniert.
14a1|Im Firmenbuch steht, dass zwei Geschäftsführer gemeinsam vertreten. Wer muss für das Hotel unterschreiben, wenn nur diese beiden vertretungsberechtigt sind?|Beide gemeinsam|Der dienstältere allein|Einer mit dem Firmenstempel|Jeder Abteilungsleiter allein|Bei Gesamtvertretung handeln die eingetragenen Personen gemeinsam.
14b2|Du willst vor einem Liefervertrag prüfen, wer die andere Firma vertreten darf. Wo findest du die aktuellen Vertretungsrechte?|Im Hauptbuch des Firmenbuchs|Im Preisverzeichnis|Im Liefervertrag eines anderen Kunden|Auf der Speisekarte|Das Hauptbuch zeigt, wer das Unternehmen rechtswirksam vertreten kann.
14b1|Firmenarten|Berger GmbH=Personenfirma|Hotelberatung GmbH=Sachfirma|Wolke 7 GmbH=Fantasiefirma|Gemischte Firma|Firmenbuch
15b3|Die Chefin lässt ihre Mitarbeiterin seit Monaten für das Hotel bestellen und bezahlt die Lieferungen. Worauf deutet dieses Verhalten hin?|Schlüssig erteilte Handlungsvollmacht|Schlüssig erteilte Prokura|Automatische Gesamtprokura|Ein Firmenbucheintrag|Eine Handlungsvollmacht kann durch Verhalten entstehen. Prokura muss ausdrücklich erteilt werden.
15b7|Ein Mitarbeiter mit gewöhnlicher Handlungsvollmacht möchte für das Hotel einen Kredit aufnehmen. Was braucht er zusätzlich?|Eine besondere Ermächtigung|Nur das Firmenlogo|Die letzte Rechnung|Eine Unterschrift mit „i. V.“ allein|Ein Kredit geht über die gewöhnliche Handlungsvollmacht hinaus.
15b2|Die Prokura von Anna gilt nur für die Niederlassung in Linz. Welche Bezeichnung passt zum örtlichen Umfang?|Filialprokura|Gesamtprokura|Einzelprokura|Arthandlungsvollmacht|Die Filialprokura bezieht sich auf eine bestimmte Niederlassung.
15b1|Ein Vertrag ist mit „ppa.“ unterzeichnet. In welcher Funktion unterschreibt die Person?|Als Prokuristin oder Prokurist|Als Kommanditist allein aufgrund seiner Beteiligung|Als Aufsichtsrat|Als einfacher Bote|„ppa.“ weist darauf hin, dass die Person mit Prokura handelt.
15b2|Arten der Prokura|Eine Person kann allein handeln=Einzelprokura|Nur gemeinsam unterschreiben=Gesamtprokura|Nur für eine bestimmte Niederlassung=Filialprokura|Spezialhandlungsvollmacht|Generalhandlungsvollmacht
16b4|Bei einer Hotel-GmbH steht eine Grundsatzentscheidung der Gesellschafter an. Welches Organ fasst den Beschluss?|Generalversammlung|Hauptversammlung|Vorstand|Betriebsrat|Die Gesellschafter der GmbH entscheiden in der Generalversammlung.
16b3|Ein Kommanditist hat seine eingetragene Haftsumme vollständig durch seine Einlage gedeckt. Was gilt grundsätzlich gegenüber Gläubigern?|Seine persönliche Haftung aus dieser Stellung entfällt|Er haftet doppelt|Er wird zum Komplementär|Er haftet wie ein OG-Gesellschafter|Die geleistete und im Unternehmen belassene Einlage deckt die Haftsumme.
16b6|Muss eine Hotel-AG ihre Aktien zwingend an der Börse handeln lassen?|Nein, es gibt auch nicht börsennotierte AGs|Ja, ab der ersten Aktie|Ja, bei mehr als einem Aktionär|Ja, sobald ein Vorstand bestellt ist|Die Rechtsform AG setzt keine Börsennotierung voraus.
16b4|Organe der GmbH|Leitet und vertritt die GmbH=Geschäftsführung|Gesellschafter entscheiden über Grundsatzfragen=Generalversammlung|Kontrollorgan, nur in bestimmten Fällen Pflicht=Aufsichtsrat|Vorstand|Hauptversammlung
17b0|Welches Paar braucht laut Rechtsformenvergleich kein gesetzliches Mindestkapital?|OG und KG|GmbH und AG|KG und GmbH|AG und Einzelunternehmen|Für OG und KG gibt es kein gesetzlich festgelegtes Mindestkapital.
17b0|Eine Person möchte allein gründen und grundsätzlich nur das Gesellschaftsvermögen haften lassen. Welche dieser Formen passt?|GmbH|Einzelunternehmen|OG|KG|Eine GmbH kann eine einzelne Person gründen. Die Gesellschaft haftet grundsätzlich mit ihrem Vermögen.
17b0|Wer trägt bei einem Einzelunternehmen den gesamten Verlust?|Der Inhaber|Die Generalversammlung|Die Kommanditisten|Der Aufsichtsrat|Gewinn und Verlust liegen beim alleinigen Inhaber.
17b0|Leitung im Rechtsformenvergleich|Leitet die AG=Vorstand|Leitet die GmbH=Geschäftsführung|Führt grundsätzlich die Geschäfte der KG=Komplementär|Kommanditist|Aufsichtsrat
20b3|Ein Hotel wechselt US-Dollar-Banknoten in Euro. Um welches Geschäft geht es?|Valutenhandel|Devisenhandel mit Buchgeld|Aktienhandel|Kreditgeschäft|Valuten sind ausländische Banknoten und Münzen.
20b3|Eine Bank kauft im Auftrag eines Gastes Aktien für sein Depot. Wie ordnet die Bank das Geschäft ein?|Dienstleistungsgeschäft|Eigengeschäft|Passivgeschäft|Einlagengeschäft|Die Bank führt den Auftrag für den Gast aus. Beim Eigengeschäft handelt sie für sich.
20b1|Ein Betrieb hat einen Bankkredit erhalten. Warum steht der Kredit auf der Aktivseite der Bankbilanz?|Die Bank hat eine Forderung an den Betrieb|Die Bank schuldet dem Betrieb die Kreditsumme nach der Auszahlung|Der Betrieb hat ein Sparguthaben|Der Kredit ist eine Spareinlage|Der Kreditnehmer muss der Bank das geliehene Geld zurückzahlen.
20a3|Ein Anrufer möchte den Kontostand eines Hotelgastes wissen. Welche Regel schützt die vertraulichen Finanzdaten grundsätzlich?|Bankgeheimnis|Bezugsrecht|Eigentumsvorbehalt|Annahmefrist|Die Bank darf Kundendaten grundsätzlich nicht an Unbefugte weitergeben.
20b0|Arten von Banken|Geldpolitik und Banknoten=Zentralbank|Breites Angebot von Einlagen bis Krediten=Universalbank|Schwerpunkt auf einem bestimmten Bereich=Spezialbank|Börse|Investmentfonds
21a0|Ein Hotel hat den Kredit schon erhalten. Die Bank prüft laufend, ob die Raten pünktlich kommen. Welche Phase ist das?|Kreditüberwachung|Kreditantrag|Vertragsabschluss|Erste Kreditprüfung|Die Kreditüberwachung läuft nach der Vergabe weiter.
21a3|Ein Hotel überträgt seiner Bank zur Sicherheit eine Forderung gegen einen Reiseveranstalter. Wie heißt das?|Zession|Bürgschaft|Hypothek|Tilgung|Bei einer Zession geht die Forderung auf einen anderen Gläubiger über.
21a1|Zwei Hotels wollen vergleichbare Kredite. Bei einem schätzt die Bank die Rückzahlung als unsicherer ein. Welcher Teil des Zinssatzes steigt deshalb am ehesten?|Risikoaufschlag|Refinanzierungssatz|Tilgungsbetrag|Kontoführungsgebühr|Mit dem Aufschlag berücksichtigt die Bank das höhere Ausfallrisiko.
21a2|Bei der Kreditprüfung wird gefragt, ob der Betrieb seine Raten zum jeweiligen Termin bezahlen kann. Was wird geprüft?|Liquidität|Rechtsformzusatz|Geschäftsfähigkeit|Dividendenhöhe|Liquidität bedeutet hier, dass bei Fälligkeit genug Geld vorhanden ist.
21a3|Sicherheiten für einen Kredit|Eine andere Person steht für die Schuld ein=Bürgschaft|Grundstück sichert die Rückzahlung=Hypothek|Wertgegenstand dient als Pfand=Verpfändung|Tilgung|Zession
22b5|Eine Anlegerin würde ein hohes Risiko eingehen, braucht das Geld aber bald für die Miete. Was ist trotz ihrer Bereitschaft gering?|Verlusttragfähigkeit|Risikobereitschaft|Anlageberatung|Verzinsung|Ein Verlust würde ihre notwendigen Ausgaben gefährden. Deshalb kann sie finanziell wenig Verlust verkraften.
22b0|Ein Hotel braucht sein Guthaben täglich für Zahlungen. Welche Einlage passt am besten?|Sichteinlage am Girokonto|Festgeld für ein Jahr|Gebundene Termineinlage|Sparguthaben mit langer Bindung|Auf eine Sichteinlage kann der Betrieb täglich zugreifen.
22b2|Eine Anlegerin achtet zusätzlich auf die Umweltwirkung ihrer Anlage. Welches vierte Ziel ergänzt das magische Dreieck?|Nachhaltigkeit|Liquidität|Rentabilität|Sicherheit|Die drei klassischen Ziele können um Nachhaltigkeit ergänzt werden.
22b0|Einlagen bei der Bank|Guthaben auf dem Girokonto=Sichteinlage|Festgeld mit vereinbartem Endtermin=Termineinlage|Guthaben auf dem Sparbuch=Spareinlage|Investmentzertifikat|Aktie
23b2|Ein Unternehmen gibt Anleihen aus, um einen Umbau zu finanzieren. Welche Pflicht ergibt sich daraus?|Das geliehene Kapital vereinbarungsgemäß zurückzahlen|Allen Anlegern Stimmrechte geben|Aktien an die Gläubiger verteilen|Jedes Jahr eine Dividende beschließen|Bei einer Anleihe nimmt das Unternehmen Geld auf und schuldet die vereinbarten Zahlungen.
23b5|Dein Fonds hält Aktien vieler Hotels. Eine einzelne Hotelaktie fällt stark. Warum kann der Verlust im Fonds kleiner ausfallen?|Andere Anlagen können den Verlust teilweise ausgleichen|Die Bank garantiert den Kurs|Fonds können nie verlieren|Jede Aktie zahlt sicher eine Dividende|Der Fonds verteilt das Geld auf mehrere Anlagen. Risiken bleiben bestehen.
23b10|Begriffe rund um die Anleihe|Gibt das Wertpapier aus=Emittent|Betrag, auf den sich der Kupon bezieht=Nennwert|Zeit bis zur vereinbarten Rückzahlung=Laufzeit|Börsenkurs|Dividende
`;
for(const line of moreExercises.trim().split('\n')){
  const [key,title,...fields]=line.split('|');
  const [,id,kind,index]=key.match(/^(\d+)([ab])(\d+)$/);
  const target='s'+id+'b'+(kind==='a'?'a':'')+index;
  const meta={target,added:true};
  if(fields[0].includes('=')){
    const pairs=fields.slice(0,3).map(item=>item.split('='));
    addExercise(id,'Ordne zu – '+title,{...meta,type:'match',pairs,distractors:fields.slice(3)});
  }else{
    const hint=fields.pop();
    addExercise(id,title,{...meta,type:'pick',options:fields,hint});
  }
}
// Etappe 3 – offene Fragen, ausschließlich aus den angegebenen Lernabschnitten.
const freeBank32=[
["3", "e", "s3b1-title", "Wofür stehen ABGB, UGB und KSchG? Schreibe die drei Namen aus.", [["Allgemeines Bürgerliches Gesetzbuch.", "allgemein\\w* burgerlich\\w* gesetz\\s*buch"], ["Unternehmensgesetzbuch.", "unternehmens?\\s*gesetz\\s*buch"], ["Konsumentenschutzgesetz.", "konsumenten\\s*schutz\\s*gesetz"]], "Rechtliche Grundlagen · Wichtige Gesetze"],
["3", "h", "s3b1-title", "Beschreibe für ABGB, UGB und KSchG je eine Aufgabe beim Kauf. Nenne vor jeder Erklärung das Kürzel.", [["Das ABGB regelt zum Beispiel Verträge und Gewährleistung.", "@abgb&vertrag|gewahrleist|kaufrecht|vertra"], ["Das UGB regelt beim Warenkauf zwischen Unternehmen etwa die Untersuchungs- und Rügepflicht.", "@ugb&untersuch|rug|mangelmeld|ware.*pruf"], ["Das KSchG schützt Verbraucher bei Geschäften mit Unternehmen.", "@kschg&schutz&verbrauch|konsument|privat"]], "Rechtliche Grundlagen · Wichtige Gesetze"],
["3", "m", "s3ba0", "Erkläre mit den Begriffen „nachgiebig“ und „zwingend“, wann Parteien eine Rechtsregel durch eine eigene Vereinbarung ersetzen können.", [["Von nachgiebigem Recht dürfen die Parteien abweichen.", "@nachgieb|dispositiv&abweich|ander|ersetz|anpass|vereinbar"], ["Zwingendes Recht müssen sie einhalten.", "@zwingend&einhalten|befolg|verbindlich|muss|nicht.*abweich|unabander|kein.*abweich|halt.*ein|festgeschrieben"]], "Rechtliche Grundlagen · Vertragsfreiheit"],
["3", "m", "s3b4", "Ein fehlerhaftes Produkt verursacht einen Schaden. Wie heißt das dafür im Kapitel genannte Gesetz und wie wird es abgekürzt?", [["Das Produkthaftungsgesetz betrifft Schäden durch fehlerhafte Produkte.", "produkt\\s*haftungs?\\s*gesetz"], ["Die Abkürzung lautet PHG.", "\\bphg\\b"]], "Rechtliche Grundlagen"],
["4", "e", "s4b5-title", "Nenne die vier Schritte der Vertragsanbahnung aus der Fahrradtabelle.", [["Anpreisung.", "anpreis|werbung"], ["Anfrage.", "anfrage|nachfrage"], ["Angebot.", "angebot|antrag"], ["Annahme.", "annahme|zustimmung"]], "Zustandekommen eines Kaufvertrags · Die vier Schritte der Vertragsanbahnung"],
["4", "m", "s4b7-title", "Welche fünf Angaben müssen für ein verbindliches Angebot klar sein?", [["Käufer.", "\\bkauf(er|ende)|kunde|besteller"], ["Verkäufer.", "verkauf(er|ende)|anbieter|lieferant"], ["Ware.", "ware|produkt|gegenstand|artikel"], ["Menge.", "menge|stuckzahl|anzahl|quantitat"], ["Preis.", "preis|entgelt"]], "Zustandekommen eines Kaufvertrags · Verbindliches Angebot"],
["4", "h", "s4b3-title", "Nenne die fünf Voraussetzungen für den Kaufvertrag aus dem Abschnitt „Voraussetzungen“.", [["Mindestens zwei Beteiligte.", "zwei|2&beteiligt|partei|person|partner"], ["Übereinstimmende Willenserklärungen.", "ubereinstimm|deckungsgleich|einig|angebot&willen|annahme|einig"], ["Freiwilligkeit.", "freiwillig|ohne zwang|zwangsfrei"], ["Geschäftsfähigkeit.", "geschaftsfahig"], ["Erlaubtheit und Möglichkeit des Kaufs.", "erlaub|legal|gesetzmass|zulass&moglich|machbar|durchfuhrbar|erlaubtheit"]], "Zustandekommen eines Kaufvertrags · Voraussetzungen"],
["4", "m", "s4b6-title", "Du bestellst ein Fahrrad nach einer unverbindlichen Werbung. Wer macht das Angebot? Nenne zwei Wege, wie die andere Seite es annehmen kann.", [["Der Käufer macht mit der Bestellung das Angebot.", "\\bkaufer|\\bich\\b|besteller|kunde"], ["Der Verkäufer kann ausdrücklich zusagen.", "zusage|zusag|sagt zu|bestatig|einverstand|zustimm|nimmt an"], ["Er kann das Angebot durch Lieferung annehmen.", "liefer|versend|schick"]], "Zustandekommen eines Kaufvertrags · Wer macht das Angebot? · Beispiel mit einem Fahrrad"],
["5", "e", "s5b0", "Welche beiden gesetzlichen Bestandteile müssen feststehen oder bestimmbar sein?", [["Die Ware.", "ware|produkt|kaufgegenstand|kaufsache|gegenstand"], ["Der Kaufpreis.", "preis|entgelt"]], "Gesetzliche und kaufmännische Bestandteile"],
["5", "m", "s5b1-title", "Nenne aus der Tabelle die vier zusätzlichen Vereinbarungen zu Lieferung und Zahlung.", [["Lieferzeit.", "liefer\\w*(zeit|termin|frist)|wann.*liefer"], ["Lieferort.", "liefer\\w*ort|lieferadresse|wohin"], ["Zahlungsfrist.", "zahl\\w*(frist|termin|ziel|zeit)|wann.*zahl"], ["Zahlungsform.", "zahl\\w*(form|art|weise|methode)|wie.*zahl"]], "Gesetzliche und kaufmännische Bestandteile · Bestandteile und zusätzliche Vereinbarungen"],
["5", "h", "s5b1-title", "Das Restaurant bestellt frisches Rindfleisch aus Österreich. Welche beiden Qualitätsmerkmale stehen darin und welche Angabe bezeichnet die Warenart?", [["Die Warenart ist Rindfleisch.", "rindfleisch"], ["Das Fleisch soll frisch sein.", "frisch"], ["Die Herkunft ist Österreich.", "osterreich|austria"]], "Gesetzliche und kaufmännische Bestandteile · Bestandteile und zusätzliche Vereinbarungen · Beispiel aus dem Restaurant"],
["6", "e", "s6ba2", "Nenne fünf Aufgaben der Verpackung. Zähle Transport und Lagerung getrennt.", [["Sie schützt die Ware.", "schutz|sicher"], ["Sie erleichtert den Transport.", "transport|beforder"], ["Sie erleichtert die Lagerung.", "lager"], ["Sie informiert.", "inform|hinweis"], ["Sie wirbt.", "werb|wirbt|reklame|marketing|verkaufsforder"]], "Besondere Bestandteile · Aufgaben der Verpackung"],
["6", "m", "s6b1-title", "Das Restaurant erhält den Kühlschrank mit vereinbartem Eigentumsvorbehalt. Nenne zum Nutzer und zum Eigentümer vor vollständiger Bezahlung jeweils die passende Vertragspartei.", [["Nutzer ist das Restaurant als Käufer.", "@nutz|benutz|verwend|gebrauch&restaurant|\\bkaufer|kunde"], ["Eigentümer bleibt bis zur vollständigen Bezahlung der Verkäufer.", "@eigentum|gehort&verkaufer|lieferant|handler"]], "Besondere Bestandteile · Eigentumsvorbehalt · Kühlschrank auf Ziel"],
["6", "h", "s6b2-title", "Erkläre den Unterschied zwischen Pönale und Reugeld. Verwende beide Begriffe und gehe auf die Lieferpflicht bei Verspätung ein.", [["Die Pönale ist eine vereinbarte Strafe für eine Pflichtverletzung.", "@ponale&strafe|pflichtverletz"], ["Der Verkäufer muss trotz Pönale grundsätzlich noch liefern.", "trotz|dennoch|weiterhin|weiter|bleibt|noch|muss&liefer|erfull"], ["Reugeld ermöglicht den vereinbarten Rücktritt gegen Zahlung.", "@reugeld&rucktritt|zurucktret|ausstieg|vom vertrag los"]], "Besondere Bestandteile · Pönale und Reugeld"],
["7", "e", "s7ba2", "Welche drei Formen der Übergabe nennt der Lernraum?", [["Körperliche Übergabe.", "korperlich|direkt|physisch"], ["Symbolische Übergabe.", "symbolisch"], ["Elektronische Übergabe.", "elektronisch|digital"]], "Ordnungsgemäße Erfüllung · Übergabe"],
["7", "m", "s7b0-title", "Was muss ein Verkäufer zusätzlich zu Warenart, Menge und Qualität bei der Erfüllung beachten? Nenne drei Punkte.", [["Er liefert zum vereinbarten Zeitpunkt.", "zeit|termin|punktlich|frist"], ["Er liefert am vereinbarten Ort.", "\\bort|lieferort|erfullungsort|adresse"], ["Er stellt eine richtige Rechnung aus.", "rechnung"]], "Ordnungsgemäße Erfüllung · Pflichten des Verkäufers"],
["7", "h", "s7ba2", "Ordne diesen Fällen jeweils die Übergabeform zu. Schreibe pro Fall ein Stichwort mit der Form. Ein Kunde bekommt die Ware direkt, erhält einen Lagerschlüssel oder lädt ein E-Book herunter.", [["Ware direkt übergeben bedeutet körperliche Übergabe.", "@direkt|ware|kunde&korperlich|physisch"], ["Der Lagerschlüssel steht für die symbolische Übergabe.", "@schlussel&symbolisch"], ["Der Download des E-Books ist eine elektronische Übergabe.", "@download|buch|e book|herunter&elektronisch|digital"]], "Ordnungsgemäße Erfüllung · Übergabe"],
["8", "e", "s8b4-title", "Ordne beiden Rechnungsfehlern die Fehlerart zu. Das Datum fehlt und die verrechnete Menge stimmt nicht. Schreibe jeweils Merkmal und Fehlerart zusammen.", [["Ein fehlendes Datum ist ein formaler Fehler.", "@datum&formal|formell"], ["Eine falsch verrechnete Menge ist ein sachlicher Fehler.", "@menge|anzahl|stuckzahl&sachlich|inhaltlich"]], "Fehler bei Lieferung, Rechnung und Zahlung · Fehler auf der Rechnung erkennen"],
["8", "m", "s8ba5", "Welche fünf Angaben gehören laut Kapitel in den Vermerk über einen Rechnungsfehler?", [["Rechnungsnummer.", "rechnungs?\\s*(nummer|nr)|belegnummer"], ["Position.", "position|zeile|posten"], ["Fehlerart.", "fehlerart|art des fehlers|fehlertyp"], ["Istwert.", "istwert|\\bist\\b|verrechnet|berechnet"], ["Sollwert.", "sollwert|\\bsoll\\b|korrekt|richtig"]], "Fehler bei Lieferung, Rechnung und Zahlung · Fehler kennzeichnen"],
["8", "h", "s8ba7", "Ein Hotel entdeckt bei der Warenkontrolle einen offenen Mangel. Beschreibe die beiden Pflichten des Hotels gegenüber dem Lieferanten und wann es den Mangel melden soll.", [["Das Hotel muss die Ware untersuchen.", "pruf|kontroll|untersuch"], ["Es meldet den Mangel dem Verkäufer oder Lieferanten.", "meld|rug|beanstand|anzeig|inform&lieferant|verkaufer|handler"], ["Die Meldung erfolgt innerhalb angemessener Frist.", "angemessen|unverzuglich|sofort|zeitnah"]], "Fehler bei Lieferung, Rechnung und Zahlung · Untersuchungs- und Rügepflicht"],
["8", "m", "s8ba5", "Eine falsche Stückzahl steht auf einer Rechnung. Was machst du mit dem Original, wo markierst du den Fehler und was verlangst du vom Lieferanten?", [["Das Original bleibt unverändert erhalten.", "original&aufbewahr|behalt|unverandert|sicher|archivier|nicht verand"], ["Den Fehler auf einer Kopie markieren.", "kopie|abschrift"], ["Eine korrigierte Rechnung anfordern.", "korrig|berichtig|neu(?:e|en)? rechnung|neu ausstell|fehlerfrei|korrektur"]], "Fehler bei Lieferung, Rechnung und Zahlung · Fehler kennzeichnen · Beispiel für einen Prüfvermerk"],
["9", "e", "s9b0-title", "Wie heißen die zwei Vereinbarungen, bei denen du vor der Lieferung entweder alles oder nur einen Teil bezahlst?", [["Vorauszahlung für den gesamten Betrag.", "vorauszahlung|vorkasse"], ["Anzahlung für einen Teil.", "anzahlung"]], "Zahlungsvereinbarungen, Rabatt und Skonto · Zahlungsvereinbarungen – Wann wird bezahlt?"],
["9", "m", "s9b0-title", "Erkläre Promptzahlung und Zielkauf. Verwende beide Begriffe und nenne jeweils den Zahlungszeitpunkt.", [["Bei Promptzahlung zahlt man gleich bei Lieferung oder Rechnungserhalt.", "@prompt&sofort|gleich|lieferung|rechnungserhalt|direkt"], ["Beim Zielkauf bezahlt man später innerhalb der vereinbarten Frist.", "@ziel&spater|frist|nachtraglich|tage|zeitversetzt"]], "Zahlungsvereinbarungen, Rabatt und Skonto · Zahlungsvereinbarungen – Wann wird bezahlt?"],
["9", "h", "s9b1-title", "Ein Lieferant gewährt einen Nachlass wegen einer großen Bestellung und einen weiteren für schnelles Bezahlen. Benenne und begründe beide Nachlässe.", [["Den Mengenrabatt gibt es für die große Bestellmenge.", "@rabatt&menge|gross|viel|stuck|quantitat"], ["Skonto erhält man für rasche Zahlung.", "@skonto&schnell|rasch|fruh|innerhalb|sofort|zeitig"]], "Zahlungsvereinbarungen, Rabatt und Skonto · Rabatt und Skonto"],
["10", "e", "s10b1-title", "Nenne die vier Beispiele für Fernabsatz aus dem Kapitel.", [["Onlineshop.", "online|webshop|internetshop"], ["E-Mail.", "e ?mail"], ["Telefon.", "telefon|anruf"], ["Katalogbestellung.", "katalog"]], "E-Commerce · Beispiele für Fernabsatz"],
["10", "m", "s10ba3", "Welche vier Vorteile bietet E-Commerce den Käufern laut Lernraum?", [["Angebote weltweit finden.", "weltweit|global|international|aus aller welt|auf der welt|grenzuberschreit"], ["Preise einfach vergleichen.", "vergleich&preis|angebot"], ["Fahrtkosten sparen.", "fahrt|fahrkosten|sprit|benzin|treibstoff|fahrkarte|anfahrtskosten|fahrgeld|parkgebuhr|dieselkosten|tankkosten|anfahren|reiseaufwand|fahrgeld|fahrweg|weg zum|anreise|wegkosten|hinfahren|fahrzeit"], ["Unabhängig von Öffnungszeiten bestellen.", "offnungszeit|ladenschluss|geschaftszeit|uhrzeit|zeitunabhangig|jederzeit|24|rund um die uhr"]], "E-Commerce · Vorteile für Käufer"],
["10", "h", "s10b3-title", "Du willst in einem ausländischen Webshop bestellen. Welche Risiken nennt der Lernraum bei der Bezahlung und den Daten, der Warenprüfung und den Rechtsvorschriften?", [["Es drohen Betrug oder Datenmissbrauch.", "betrug|datenmissbrauch|datendiebstahl"], ["Du kannst die Ware vorher nicht direkt prüfen.", "nicht|kein&pruf|anseh|test|besichtig|begutacht|kontroll"], ["Im Ausland können andere Rechtsvorschriften gelten.", "recht|gesetz|vorschrift&ausland|ander|ungewohnt|fremd"]], "E-Commerce · Risiken"],
["11", "e", "s11b1-title", "Welche zwei Ausnahmen vom Rücktrittsrecht stehen im Abschnitt „Rücktrittsrecht“?", [["Maßanfertigungen.", "massanfertig|sonderanfertig|individuell|nach mass"], ["Hotelzimmer für feste Termine.", "hotel|zimmer&fest|fix|bestimmt|termin|datum"]], "Konsumentenschutz (KSchG, FAGG) · Rücktrittsrecht"],
["11", "m", "s11b1-title", "Vergleiche den Beginn der Rücktrittsfrist bei Waren und Dienstleistungen. Benenne beide Fälle ausdrücklich.", [["Bei Waren zählt der Erhalt der Ware.", "@ware&erhalt|liefer|empfang|ubergabe|bekomm"], ["Bei Dienstleistungen zählt der Vertragsabschluss.", "@dienstleist|service&vertragsabschluss|abschluss|vertragsbeginn|vertrag.*schlies"]], "Konsumentenschutz (KSchG, FAGG) · Rücktrittsrecht"],
["11", "h", "s11b4", "Eine Onlinebestellung kommt in mehreren Teillieferungen. Was ist für die Rücktrittsfrist maßgeblich und wie lange bleibt nach der Rücktrittserklärung grundsätzlich für die Rücksendung?", [["Für die Rücktrittsfrist zählt grundsätzlich der Erhalt der letzten Ware.", "letzt&ware|liefer|paket|teil"], ["Für die Rücksendung bleiben grundsätzlich 14 Tage ab der Erklärung.", "\\b14\\b|vierzehn|zwei wochen|2 wochen"]], "Konsumentenschutz (KSchG, FAGG) · Rücksendung"],
["14", "e", "s14b6-title", "Zerlege „Wolke 7 GmbH“ in Firmenkern und Rechtsformzusatz. Ordne beide Teile ausdrücklich zu.", [["Der Firmenkern lautet Wolke 7.", "@kern&wolke 7|wolke sieben"], ["Der Rechtsformzusatz lautet GmbH.", "@zusatz|rechtsform&gmbh"]], "Firma und Firmenbuch · Firmenname"],
["14", "m", "s14b2-title", "Aus welchen zwei Teilen besteht das Firmenbuch und wo findest du den Gesellschaftsvertrag? Verwende die Namen der beiden Teile.", [["Das Hauptbuch enthält die eingetragenen Daten.", "hauptbuch"], ["Die Urkundensammlung enthält beispielsweise den Gesellschaftsvertrag.", "@urkundensammlung&gesellschaftsvertrag|vertrag"]], "Firma und Firmenbuch · Firmenbuch"],
["14", "h", "s14b1-title", "Ordne Huber GmbH, Tourismusberatung GmbH und Wolke 7 GmbH den Firmenarten zu. Schreibe jeweils Name und Firmenart zusammen.", [["Huber GmbH ist eine Personenfirma.", "@huber&personenfirma|personenname"], ["Tourismusberatung GmbH ist eine Sachfirma.", "@tourismusberatung&sachfirma"], ["Wolke 7 GmbH ist eine Fantasiefirma.", "@wolke&fantasiefirma|phantasiefirma"]], "Firma und Firmenbuch · Firmenarten"],
["15", "e", "s15b6-title", "Wie heißen die drei Arten der Handlungsvollmacht laut Tabelle?", [["Generalhandlungsvollmacht.", "general"], ["Arthandlungsvollmacht.", "\\bart(?:handlungsvollmacht|vollmacht|en? der vollmacht)?\\b"], ["Spezialhandlungsvollmacht.", "spezial|einzelvollmacht"]], "Vollmachten · Arten der Handlungsvollmacht"],
["15", "m", "s15b1-title", "Woran erkennst du Prokura und Handlungsvollmacht bei der Unterschrift? Nenne die Vollmachten mit ihren jeweiligen Kürzeln.", [["Bei Prokura unterschreibt man mit „ppa.“.", "@prokur&\\bp\\s*p\\s*a\\b"], ["Bei Handlungsvollmacht unterschreibt man etwa mit „i. V.“.", "@handlungsvollmacht&\\bi\\s*v\\b|in vertretung"]], "Vollmachten · Prokura · Handlungsvollmacht"],
["15", "h", "s15b2-title", "Anna unterschreibt einmal mit Max als zweitem Prokuristen und einmal mit dem Geschäftsführer. Benenne die beiden Formen und ordne sie den Personen zu.", [["Mit Max als zweitem Prokuristen handelt Anna in Gesamtprokura.", "@max|zweite\\w* prokurist&gesamtprokura"], ["Mit dem Geschäftsführer liegt gemischte Prokura vor.", "@geschaftsfuhrer&gemischt"]], "Vollmachten · Arten der Prokura"],
["16", "e", "s16b0", "Welche fünf Bereiche regelt die Rechtsform laut Einleitung des Kapitels?", [["Eigentum.", "eigent|besitz"], ["Leitung.", "leitung|fuhrung"], ["Haftung.", "haft"], ["Kapital.", "kapital"], ["Gewinnverteilung.", "gewinn|ergebnisverteilung"]], "Rechtsformen und Haftung"],
["16", "m", "s16b2-title", "Nenne die vier Merkmale der Haftung eines OG-Gesellschafters.", [["Persönlich.", "personlich|privatvermogen"], ["Unbeschränkt.", "unbeschrank|unbegrenz"], ["Unmittelbar.", "unmittelbar|direkt"], ["Solidarisch.", "solidarisch|gesamtschuldnerisch"]], "Rechtsformen und Haftung · OG – Offene Gesellschaft"],
["16", "h", "s16b3-title", "Vergleiche Komplementär und Kommanditist nach Leitung und Haftung. Beginne jeden Abschnitt mit der jeweiligen Rolle.", [["Der Komplementär führt grundsätzlich das Unternehmen.", "@komplementar&fuhr|leit"], ["Der Komplementär haftet persönlich und unbeschränkt.", "@komplementar&personlich|privat&unbeschrank|unbegrenz"], ["Der Kommanditist hat Kontrollrechte.", "@kommanditist&kontroll"], ["Der Kommanditist haftet bis zur Haftsumme, soweit diese noch nicht durch die Einlage gedeckt ist.", "@kommanditist&haftsumme&einlage|gedeckt|offen|ausstehend"]], "Rechtsformen und Haftung · KG – Kommanditgesellschaft ohne gesetzliches Mindestkapital"],
["16", "m", "s16b6-title", "Welches Organ der AG leitet den Betrieb, welches kontrolliert die Leitung und wo stimmen die Aktionäre ab? Nenne jeweils Organ und Aufgabe.", [["Der Vorstand leitet die AG.", "@vorstand&leit|fuhr"], ["Der Aufsichtsrat kontrolliert die Leitung.", "@aufsichtsrat&kontroll|uberwach"], ["In der Hauptversammlung stimmen die Aktionäre ab.", "@hauptversammlung&stimm|beschliess|beschluss"]], "Rechtsformen und Haftung · AG – Aktiengesellschaft"],
["17", "e", "s17b0", "Welche drei Rechtsformen in der Vergleichstabelle haben kein gesetzlich vorgeschriebenes Mindestkapital?", [["Einzelunternehmen.", "einzelunternehm|\\beu\\b"], ["OG.", "\\bog\\b|offene gesellschaft"], ["KG.", "\\bkg\\b|kommanditgesellschaft"]], "Rechtsformen im Überblick"],
["17", "m", "s17b0", "Wie heißen die Kapitalarten bei GmbH und AG? Schreibe jeweils die Rechtsform dazu.", [["Bei der GmbH spricht man vom Stammkapital.", "@gmbh&stammkapital"], ["Bei der AG heißt es Grundkapital.", "@\\bag\\b|aktiengesellschaft&grundkapital"]], "Rechtsformen im Überblick"],
["17", "h", "s17b0", "Zwei Personen gründen eine KG. Welche zwei Rollen müssen besetzt sein und wer hat grundsätzlich die Leitung? Nenne die Rolle direkt bei der Aufgabe.", [["Ein Komplementär übernimmt grundsätzlich die Leitung.", "@komplementar&leit|fuhr|entscheid"], ["Ein Kommanditist ist ebenfalls erforderlich.", "kommanditist"]], "Rechtsformen im Überblick"],
["20", "e", "s20b1-title", "Wie heißen die vier Arten von Bankgeschäften im Lernraum?", [["Aktivgeschäft.", "aktiv"], ["Passivgeschäft.", "passiv"], ["Dienstleistungsgeschäft.", "dienstleistung"], ["Eigengeschäft.", "eigengeschaft|eigenhandel"]], "Finanzmarkt und Bankgeschäfte · 1. Aktivgeschäft · 2. Passivgeschäft · 3. Dienstleistungsgeschäft · 4. Eigengeschäft"],
["20", "m", "s20b5-title", "Worin unterscheiden sich Geldmarkt und Kapitalmarkt bei der Laufzeit? Benenne beide Märkte in deiner Antwort.", [["Am Geldmarkt geht es um kurzfristiges Geld.", "@geldmarkt&kurz"], ["Am Kapitalmarkt geht es um mittel- oder langfristige Finanzierung.", "@kapitalmarkt&mittel&lang"]], "Finanzmarkt und Bankgeschäfte · Geldmarkt und Kapitalmarkt"],
["20", "h", "s20b3-title", "Ein Gast tauscht ausländisches Bargeld. Ein anderer handelt mit Fremdwährungsguthaben auf einem Konto. Nenne und erkläre die beiden Fachbegriffe.", [["Valutenhandel betrifft ausländisches Bargeld.", "@valut&bargeld|bar|banknot|munz"], ["Devisenhandel betrifft Fremdwährungsguthaben auf Konten.", "@devis&guthaben|konto|konten|buchgeld"]], "Finanzmarkt und Bankgeschäfte · 3. Dienstleistungsgeschäft"],
["21", "e", "s21ba0", "Welche drei Angaben nennt der Lernraum für den Kreditantrag?", [["Kreditbetrag.", "betrag|summe|hohe"], ["Verwendungszweck.", "zweck|verwendung|wofur"], ["Sicherheiten.", "sicherheit|besicherung"]], "Kreditprüfung, Bonität und Kreditkosten · Vier Schritte zum Kredit"],
["21", "m", "s21ba2", "Welche fünf Punkte prüft die Bank bei der Bonitätsprüfung laut Lernraum?", [["Einkommen.", "einkomm|gehalt|lohn"], ["Vermögen.", "vermogen|besitz|ersparnis|rucklagen"], ["Schulden.", "schuld|verbindlichkeit|laufende kredite|offene kredite"], ["Zahlungszuverlässigkeit.", "zuverlassig|zahlungsmoral|zahlungsverhalten|zahlungsfahig|kreditgeschichte|zahlungsdisziplin"], ["Sicherheiten.", "sicherheit|besicherung"]], "Kreditprüfung, Bonität und Kreditkosten · Bonitätsprüfung"],
["21", "h", "s21ba3", "Stelle Bürgschaft, Hypothek und Zession gegenüber. Nenne jeweils die Sicherheit und was der Bank dabei als Absicherung dient.", [["Bei der Bürgschaft steht eine andere Person für die Schuld ein.", "@burgschaft&person|burge|dritter|jemand"], ["Bei der Hypothek dient eine Immobilie als Sicherheit.", "@hypothek&immobil|grundstuck|haus|liegenschaft"], ["Bei der Zession wird eine Forderung an die Bank übertragen.", "@zession&forderung|kundengeld|recht auf zahlung|anspruch"]], "Kreditprüfung, Bonität und Kreditkosten · Sicherheiten für die Bank"],
["21", "m", "s21ba0", "Der Kreditvertrag ist bereits unterschrieben. Wie heißt der nächste Schritt und welche drei Dinge kontrolliert die Bank dabei?", [["Der nächste Schritt ist die Kreditüberwachung.", "uberwach|kreditkontrolle|kontrolle des kredits|nachkontrolle"], ["Die Bank prüft die Rückzahlung.", "ruckzahl|tilgung|raten|zuruckzahl|zuruck zahl|kredit.*beglich"], ["Sie prüft die Bonität.", "bonitat|kreditwurdig"], ["Sie kontrolliert die Sicherheiten.", "sicherheit|besicherung"]], "Kreditprüfung, Bonität und Kreditkosten · Vier Schritte zum Kredit"],
["22", "e", "s22b5-title", "Welche vier Angaben erfragt die Bank laut Kapitel vor einer Anlageempfehlung zusätzlich zur Risikobereitschaft und Verlusttragfähigkeit?", [["Anlageziel.", "\\bziel|anlageziel|sparziel|zweck"], ["Anlagedauer.", "horizont|laufzeit|zeitraum|dauer"], ["Bisherige Erfahrung.", "erfahrung|kenntnis"], ["Finanzielle Lage.", "finanziell|finanzen|vermogen|einkommen"]], "Einlagen und Anlageberatung · Anlageberatung"],
["22", "m", "s22b5-title", "Erkläre den Unterschied zwischen Risikobereitschaft und Verlusttragfähigkeit mit beiden Begriffen.", [["Risikobereitschaft beschreibt, welche Verluste man hinnehmen möchte.", "@risikobereitschaft&will|woll|mocht|\\bbereit|akzeptier"], ["Verlusttragfähigkeit beschreibt, welche Verluste man finanziell verkraften kann.", "@verlusttragfahigkeit&kann|konn|verkraft|leist|finanziell"]], "Einlagen und Anlageberatung · Anlageberatung"],
["22", "h", "s22b2-title", "Du willst dein Geld vor Verlust schützen und jederzeit darauf zugreifen. Welche zwei Anlageziele sind dir wichtig und bei welchem dritten Ziel musst du oft Abstriche machen?", [["Sicherheit schützt vor Verlust.", "sicherheit|kapitalschutz"], ["Verfügbarkeit oder Liquidität ermöglicht schnellen Zugriff.", "verfugbarkeit|liquiditat"], ["Abstriche betreffen die Rentabilität, also den Ertrag.", "rentabilitat|rendite|ertrag|verzinsung"]], "Einlagen und Anlageberatung · Das magische Dreieck der Geldanlage · Beispiele zum magischen Dreieck"],
["23", "e", "s23b0-title", "An welcher Börse werden Getreide und an welcher Aktien gehandelt? Nenne jeweils das Handelsgut mit dem Handelsplatz.", [["Getreide wird an der Warenbörse gehandelt.", "@getreide&warenborse"], ["Aktien werden an der Wertpapierbörse gehandelt.", "@aktien?&wertpapierborse|effektenborse"]], "Wertpapiere und Börse · Wo wird gehandelt?"],
["23", "m", "s23b10-title", "Erkläre Emittent, Anleger und Kupon bei einer Anleihe. Verwende alle drei Fachbegriffe.", [["Der Emittent gibt die Anleihe aus.", "@emittent&ausgibt|gibt.*aus|herausgeber|ausgeber|begibt|herausgibt|gibt.*heraus"], ["Der Anleger kauft die Anleihe.", "@anleger&kauf|erwirbt|erwerb"], ["Der Kupon ist der vereinbarte Zinssatz.", "@kupon&zins"]], "Wertpapiere und Börse · Wichtige Begriffe zur Anleihe"],
["23", "h", "s23b5-title", "Ein Fonds verteilt das Geld auf verschiedene Anlagen. Wie heißt dieser Effekt, wie kann er Verluste abfedern und welches Risiko bleibt?", [["Der Effekt heißt Risikostreuung oder Diversifikation.", "risikostreuung|diversifi"], ["Andere Anlagen können einzelne Verluste ausgleichen.", "ausgleich|ausgeglichen|kompensier|abfedern|auffangen"], ["Auch beim Fonds sind Verluste möglich.", "verlust|verlieren&moglich|bleib|weiterhin|trotzdem|nach wie vor|nicht ausgeschlossen|kann.{0,30}verlieren|konn.{0,24}auftreten"]], "Wertpapiere und Börse · Investmentzertifikate"],
["23", "m", "s23b11-title", "Welche fünf Faktoren nennt der Lernraum zusätzlich zu Angebot und Nachfrage als Einflüsse auf den Aktienkurs?", [["Gewinne oder Geschäftszahlen.", "gewinn|geschaftszahl|unternehmensergebnis"], ["Zinsen.", "zins"], ["Wirtschaftslage.", "wirtschaft|konjunktur|krise"], ["Nachrichten.", "nachricht|meldung|news|schlagzeil"], ["Politik.", "politik|politisch|gesetz|wahl"]], "Wertpapiere und Börse · Was beeinflusst den Aktienkurs?"],
["24", "e", "s24b0", "Welche vier Themenblöcke nennt die Lern-Checkliste? Nenne jeweils den Oberbegriff.", [["Kaufvertrag.", "kaufvertrag"], ["Unternehmensgründung.", "unternehmensgrundung|grundung"], ["Kreditinstitute.", "kreditinstitut|bank"], ["Wertpapiere.", "wertpapier"]], "Lern-Checkliste"],
["24", "m", "s24ba0", "Ein Hotel bestellt Handtücher online für den Betrieb. Welche Geschäftsart ist das und gilt das FAGG? Begründe mit den Vertragspartnern.", [["Das ist B2B, weil zwei Unternehmen miteinander handeln.", "b2b|business to business&unternehmen|betrieb|firma&zwei|beide|2 unternehmen|betrieb.*lieferant|hotel.*handler|zwischen unternehmen|betrieb.*unternehmen|unternehmen.*betrieb|unternehmen.*unternehmen|firma.*firma"], ["Das FAGG gilt hier nicht.", "nicht|kein|nein|ausgeschlossen|entfall"]], "Lern-Checkliste · Zwei Fälle zum Üben"],
["24", "h", "s24ba1", "Beantworte die drei Fragen der Checkliste in Stichworten. Was ermöglicht den vereinbarten Rücktritt gegen Zahlung? Was braucht der Handlungsbevollmächtigte für einen Kredit? Was bestimmt den Aktienkurs am Markt?", [["Reugeld ermöglicht den vereinbarten Rücktritt.", "reugeld"], ["Für einen Kredit ist eine besondere Ermächtigung nötig.", "besonder|extra|speziell|gesondert&erlaubnis|ermachtigung|vollmacht|zustimmung|genehmigung"], ["Angebot und Nachfrage bestimmen den Kurs.", "angebot&nachfrage"]], "Lern-Checkliste · Drei typische Prüfungsfragen"]
];
const clean32=s=>askNormalize(s).replace(/\b(p\s*\.\s*p\s*\.\s*a|i\s*\.\s*v)\b/g,x=>x.replace(/[.\s]/g,'')).replace(/ae/g,'a').replace(/oe/g,'o').replace(/(?<![ae])ue/g,'u').replace(/[-–—:/]/g,' ').replace(/\s+/g,' ').trim();
const rule32=s=>new RegExp(s,'u');
function compile32([answer,rule]){
 const pieces=rule.split('&'),anchor=rule.startsWith('@')?rule32(pieces.shift().slice(1)):null;
 return [rule32(pieces[0]),answer,{anchor,tests:pieces.map(rule32)}];
}
const short38={"6": "Nenne drei der fünf Angaben, die für ein verbindliches Angebot klar sein müssen.", "7": "Nenne drei der fünf Voraussetzungen für einen Kaufvertrag.", "10": "Nenne drei der vier zusätzlichen Vereinbarungen zu Lieferung und Zahlung.", "12": "Nenne drei der fünf Aufgaben der Verpackung. Transport und Lagerung zählen getrennt.", "19": "Nenne drei der fünf Angaben für einen Vermerk über einen Rechnungsfehler.", "25": "Nenne drei der vier Beispiele für Fernabsatz aus dem Kapitel.", "26": "Nenne drei der vier Vorteile von E-Commerce für Käufer.", "37": "Nenne drei der fünf Bereiche, die die Rechtsform regelt.", "38": "Nenne drei der vier Merkmale der Haftung eines OG-Gesellschafters.", "44": "Nenne drei der vier Arten von Bankgeschäften aus dem Lernraum.", "48": "Nenne drei der fünf Punkte, die die Bank bei der Bonitätsprüfung prüft.", "51": "Nenne drei der vier Angaben, die die Bank vor einer Anlageempfehlung zusätzlich zur Risikobereitschaft und Verlusttragfähigkeit erfragt.", "57": "Nenne drei der fünf Einflüsse auf den Aktienkurs, die der Lernraum zusätzlich zu Angebot und Nachfrage nennt.", "58": "Nenne drei der vier Themenblöcke der Lern-Checkliste."};
for(const [index,[id,difficulty,target,question,points,source]] of freeBank32.entries()){
 addExercise(id,question,{auto32:true,prompt38:short38[index+1],difficulty,target,criteria:points.map(compile32),source32:source});
}
quizTopic.add(new Option('60 neue offene Fragen','open32'),1);
for(const c of chapters){
 if(!quizTopic.querySelector('[value="'+c.id+'"]')){
  const group=quizTopic.querySelector('[value="part-'+c.n+'"]').parentElement;
  group.append(new Option(c.title,c.id));
 }
}
function check32(response,e){
 const yes=[],no=[];
 const norm=clean32(response);
 const full=norm.replace(/[.,!?;()\n]/g,' ').replace(/\s+/g,' ').trim();
 const chunks=response.split(/[\n;!?]+|[.]\s+(?![pva]\.)/i).map(clean32).filter(Boolean);
 const anchors=[...new Map(e.criteria.map(x=>x[2].anchor).filter(Boolean).map(r=>[r.source,r])).values()];
 function matches({anchor,tests}){
   const ok=text=>tests.every(t=>t.test(text));
   if(!/nicht|kein|nein/.test(tests.map(t=>t.source).join(' '))&&tests.some(t=>{
     const x=full.search(t);
     return x>0&&/\b(nicht|kein[ehrsnom]*)\s+(?:der |die |das |den |ein |eine )?\w*$/.test(full.slice(0,x));
   }))return false;
   if(!anchor)return ok(full);
   return chunks.some(text=>{
     if(!anchor.test(text))return false;
     const hits=anchors.map(re=>({re,index:text.search(re)})).filter(a=>a.index>=0).sort((a,b)=>a.index-b.index);
     const i=hits.findIndex(a=>a.re.source===anchor.source);
     if(hits.length===1)return ok(text);
     const part=text.slice(hits[i].index,hits[i+1]?.index);
     if(ok(part))return true;
     return text.split(/,| und | aber | dagegen | wahrend /).some(x=>anchor.test(x)&&hits.every(h=>h.re.source===anchor.source||!h.re.test(x))&&ok(x));
   });
 }
 const copied=full===clean32(e.question).replace(/[.,!?;()]/g,' ').replace(/\s+/g,' ').trim();
 for(const [,label,rule] of e.criteria)(!copied&&matches(rule)?yes:no).push(label);
 return {yes,no,ok:no.length===0};
}
function feedback32(e,yes){
 const enough=e.prompt38&&yes.length>=3;
 const score=e.prompt38?yes.length+' erkannt · 3 nötig':yes.length+' von '+e.criteria.length+' Punkten erkannt';
 return '<div class="model32"><b>Musterlösung · '+score+'</b><ul>'+
 e.criteria.map(([,text])=>{
   const recognized=yes.includes(text);
   return '<li class="'+(recognized?'good32':enough?'extra38':'miss32')+'"><span>'+(recognized?'✓ Erkannt':enough?'Optional':'– Offen')+'</span>'+esc(text)+'</li>';
 }).join('')+'</ul><small>'+esc(e.source32)+'</small></div>';
}
const skillKey='bvw-uebungen-v2';
const skill=readLocal(skillKey,{});
// Bei umformulierten Fragen die vorhandene Merkliste und den Lernstand übernehmen.
const previousKeys={
  "s4 Ein Rad kostet laut Angebot 500 €. Du antwortest „Ich nehme es für 450 €“. Was machst du damit?": "s4 Der Lieferant bietet 50 € an. Du antwortest „Ich nehme es für 45 €“. Was ist das?",
  "s4 Du antwortest gar nicht auf ein Angebot. Damit stimmst du dem Kauf grundsätzlich zu.": "s4 Schweigen gilt grundsätzlich als Zustimmung zu einem Angebot.",
  "s4 Ein Händler macht dir am Telefon ein Angebot und nennt keine Frist. Wann musst du zusagen, wenn du es annehmen willst?": "s4 Wie lange bindet ein telefonisches Angebot im direkten Gespräch ohne eigene Frist grundsätzlich?",
  "s5 Ein Hotel bestellt circa 50 Handtücher. Vereinbart sind 48 bis 52 Stück. Welche Lieferung passt zur Vereinbarung?": "s5 Ein Hotel vereinbart eine Circa-Menge. Jede beliebige Abweichung ist erlaubt.",
  "s9 Was wird bei der üblichen Bezugskalkulation zuletzt zum Bareinkaufspreis addiert?": "s5 Was wird bei der üblichen Bezugskalkulation zuletzt zum Bareinkaufspreis addiert?",
  "s6 Im Vertrag steht, dass du gegen Zahlung von 100 € vom Kauf zurücktreten darfst. Wie heißt dieser Betrag?": "s6 Der Wirt darf gegen 100 € vom Vertrag zurücktreten. Wie heißt der Betrag?",
  "s7 Das Hotel bestellt Stühle für Montag. Es kann sie auch noch am Dienstag verwenden. Welche Lieferart passt?": "s7 Spätere Lieferung ist für den Käufer noch sinnvoll. Nur ein Datum ist vereinbart. Was liegt typischerweise vor?",
  "s22 Die Preise steigen schneller als dein Sparguthaben. Wie verändert sich die Kaufkraft deiner Ersparnisse?": "s22 Deine Anlage bringt 2 %, die Preise steigen um 4 %. Wie verändert sich die Kaufkraft?",
  "s9 Was ist der Unterschied zwischen Rabatt und Skonto?": "s5 Was ist der Unterschied zwischen Rabatt und Skonto?",
  "s8 Eine Maschine ist schon bei der Übergabe kaputt. Welche zwei Lösungen kannst du zuerst vom Verkäufer verlangen?": "s8 Eine gelieferte Maschine hat schon bei der Übergabe einen Mangel. Welche Lösungen kommen normalerweise zuerst infrage?",
  "s11 Eine Privatperson erhält eine gewöhnliche Ware aus einem Webshop. Wie lange kann sie grundsätzlich zurücktreten und wann beginnt die Frist?": "s11 Eine Privatperson erhält eine gewöhnliche Ware aus einem Webshop. Wie lange kann sie grundsätzlich zurücktreten?",
  "s20 Ein Kunde legt Geld auf ein Sparkonto. Ist das für die Bank ein Aktiv- oder Passivgeschäft? Begründe deine Antwort.": "s20 Ein Kunde legt Geld auf ein Sparkonto. Ist das für die Bank ein Aktiv- oder Passivgeschäft?",
  "s9 Ordne zu – Rabatt, Skonto und Bezugskosten": "s5 Ordne zu – Preis und Menge",
  "s15 Reicht die Prokura allein, um ein Grundstück des Unternehmens zu verkaufen?": "s15 Darf eine Prokuristin allein ein Unternehmensgrundstück verkaufen?"
};
for(const [current,old] of Object.entries(previousKeys)){
  if(quizReview.delete(old))quizReview.add(current);
  if(!skill[current]&&skill[old])skill[current]=skill[old];
}
syncQuizReview();
function persist(key,value){
  try{localStorage.setItem(key,JSON.stringify(value))}
  catch{memoryOnly=true}
}
const statFor=e=>skill[reviewKey(e)];
function logResult(e,ok){
  const k=reviewKey(e),s=skill[k]||{tries:0,hits:0,run:0};
  s.tries++; if(ok)s.hits++;
  s.run=ok?s.run+1:0;
  s.next=Date.now()+(ok?Math.min(14,2**(s.run-1))*86400000:0);
  skill[k]=s;window.studio?.track(ok);recordDaily();
  persist(skillKey,skill);
  refreshDashboard();
}
function priority(e){
  const s=statFor(e);
  return !s?2:!s.run?4+Math.min(10,s.tries-s.hits)/20:s.next<=Date.now()?3:1;
}
function quizStats(n){
  const seen=quizEntries.filter(e=>e.section.n===n&&statFor(e));
  const ok=seen.filter(e=>statFor(e).run>0).length;
  return seen.length?'Zuletzt richtig · '+ok+' von '+seen.length+' geübten Fragen':quizCount(n)+' Übungsfragen';
}
function weakTopics(){
  return chapters.map(s=>({s,count:quizEntries.filter(e=>e.section===s&&statFor(e)?.run===0).length}))
    .filter(x=>x.count).sort((a,b)=>b.count-a.count);
}
function recommendation(){
  const weak=weakTopics(),due=quizEntries.filter(e=>priority(e)===3).length;
  if(!weak.length&&!due)return '';
  const count=weak.reduce((sum,w)=>sum+w.count,0);
  return '<section class="focus-box"><div><strong>'+ (count?'Noch unsicher · '+count+(count===1?' Frage':' Fragen'):'Zeit zum Auffrischen')+'</strong><small>'+
    (count?weak.map(w=>esc(w.s.title)+' ('+w.count+')').join(' · '):due+' Fragen wiederholen')+
    '</small></div><button class=primary onclick="practiceChapter(\'weak\')">Gezielt üben '+icon('arrow',16)+'</button></section>';
}
const quizKinds={pick:'Auswahl',match:'Zuordnung'};
function buildPage(entry){
  return {entry,response:'',feedbackVisible:false,options:entry.options?.length===2?(entry.options.includes('Ja')?['Ja','Nein']:['Richtig','Falsch']):shuffle([...(entry.options||entry.pairs?.map(x=>x[1]).concat(entry.distractors)||[])])};
}
function questionInputs(page){
  quiz.classList.toggle('auto32',!!page.entry.auto32);
  const e=page.entry,area=$('answer-options');
  area.onchange=null;area.replaceChildren();
  area.className=e.type==='pick'?'choices':'';
  quizResponse.hidden=!!e.type;
  $('free-label').hidden=!!e.type;
  if(e.type==='pick'){
    area.innerHTML=page.options.map((opt,i)=>'<label class="pick-option"><input type=radio name=pick value="'+i+'" '+(page.response===opt?'checked':'')+'><span class="letter" aria-hidden="true">'+(i+1)+'</span><span>'+esc(opt)+'</span></label>').join('');
    area.onchange=ev=>{quizResponse.value=page.options[Number(ev.target.value)];answerChanged()};
  }else if(e.type==='match'){
    const saved=page.response.split('|');
    area.innerHTML=e.pairs.map(([clue],i)=>'<label class=match-option>'+esc(clue)+'<select><option value="">Auswählen …</option>'+page.options.map(opt=>'<option '+(saved[i]===opt?'selected':'')+'>'+esc(opt)+'</option>').join('')+'</select></label>').join('');
    area.onchange=()=>{quizResponse.value=[...area.querySelectorAll('select')].map(x=>x.value).join('|');answerChanged()};
  }
  $('quiz-chapter').textContent='Teil '+e.section.n+' · '+e.section.title;
  $('format-tag').textContent=e.options?.length===2?'Richtig / Falsch':quizKinds[e.type]||'Freitext';
  $('key-tip').hidden=false;
  $('key-tip').textContent=(e.type==='pick'?'1–'+page.options.length+' auswählen   ·   ':'')+'Strg + Enter zum Prüfen oder Weitergehen';
  $('quiz-question').textContent=e.prompt38||e.question;
  function answerChanged(){clearChoiceFeedback();quizSolution.hidden=true;$('quiz-status').textContent=''}
}
// Korrigiere ausschließlich längere Fachwörter, ohne die sichtbare Eingabe zu verändern.
const quizWords=('allgemeines burgerliches gesetzbuch vertrag vertragsabschluss gewahrleistung mangel unternehmen lieferung geliefert liefern kaufer verkaufer bezahlen bezahlt kaufpreis anfrage angebot annahme annehmen zustimmung zustimmen vereinbart ublich ublichen vereinbarten preisnachlass rabatt skonto rechtzeitig schnell frist handler hochzeit bestellung lieferschein rechnung sachlich position markieren reparatur reparieren repariert verbesserung austausch austauschen ersatzlieferung umtauschen ersetzen lieferverzug annahmeverzug zahlungsverzug zahlungspflicht eingang eingegangen erhalten personalisiert organisation betrieb firmenbuch hauptbuch gesellschaftsvertrag urkundensammlung gewohnlich eingeschrankt aufgabenbereich erlaubnis ermachtigung solidarisch unbeschrankt beschrankt haftsumme einlage vorstand aufsichtsrat gesellschaft gesellschaftsvermogen passivgeschaft verbindlichkeit schuldet kurzfristig langfristig rechtlich geschaftsfahig zuruckzahlen sicherheit rentabilitat rendite verfugbarkeit liquiditat ertrag gebunden laufzeit taglich glaubiger eigentumer miteigentumer anteil zinssatz mehrere verschiedene verteilt').split(' ');
function typoDistance(a,b){
  let row=Array.from({length:b.length+1},(_,i)=>i),older;
  for(let i=1;i<=a.length;i++){
    const next=[i];
    for(let j=1;j<=b.length;j++){
      next[j]=Math.min(next[j-1]+1,row[j]+1,row[j-1]+(a[i-1]===b[j-1]?0:1));
      if(i>1&&j>1&&a[i-1]===b[j-2]&&a[i-2]===b[j-1])next[j]=Math.min(next[j],older[j-2]+1);
    }
    older=row;row=next;
  }
  return row[b.length];
}
function quizText(response){
  const clean=askNormalize(response).replace(/ue/g,'u').replace(/ae/g,'a').replace(/oe/g,'o').replace(/[\s,./-]+/g,' ').replace(/gesetz\s+buch/g,'gesetzbuch');
  const corrected=clean.replace(/\b[a-z]{5,22}\b/g,word=>{
    if(quizWords.includes(word))return word;
    const limit=word.length>=10?2:1;
    let best=word,distance=limit+1;
    for(const term of quizWords){
      if(Math.abs(word.length-term.length)>limit)continue;
      const d=typoDistance(word,term);
      if(d<distance){best=term;distance=d}
      else if(d===distance)best=word;
    }
    return best;
  });
  return [askNormalize(response),clean,corrected];
}
// Freitext: Begriffe, sinngleiche Ausdrücke und Zuordnung innerhalb eines Satzes.
// Die Regeln sind an die Frage gebunden. Die Eingabe selbst bleibt unverändert.
const language33=(()=>{
 const rules=new Map([
["Wofür steht ABGB, und was regelt es?", ["o1", ["allgemein\\w* burgerlich\\w* gesetzbuch", "vertrag|gewahrleist|mangel|privatrecht|burgerlich\\w* recht|zivilrecht|kaufrecht|vertra"]]],
["Ein Hotel bestellt Handtücher für den Betrieb. Ist das B2B oder B2C? Gilt das FAGG?", ["o2", ["\\bb2b\\b|(?:zwei|beide|zwischen|2) (?:unternehmen|firmen|betriebe)|unternehmen.*unternehmen|firma.*firma", "\\bnein\\b|nicht|kein|ausgeschlossen|entfall|greift hier nie"]]],
["Was müssen Verkäufer und Käufer bei einem Kaufvertrag tun?", ["o3", ["@verkaufer|handler|lieferant|anbieter|shop&liefer|ubergab|ubergeben|gibt|ubergibt|aushandig|schick|bring|versend|uberlasse|eigentum.*ubertrag|ware.*geben", "@\\bkaufer|kunde|besteller|konsument&zahl|kaufpreis|geld (?:her)?geben|geld.*hergeben|gibt.*geld|geld.*gibt|begleich|geld.*uberweis|preis.*entricht"]]],
["Welche zwei Erklärungen braucht es für einen Kaufvertrag?", ["o4", ["angebot|antrag|offert|bietet.*an", "annahm|annehm|zustimm|nimmt.{0,30}an\\b|einverstand|bestatig|zusag|sagt.*ja|akzeptier|einwillig|stimmt.*zu"]]],
["Du siehst ein Fahrrad um 500 Euro in einer Werbung. Ist dadurch schon ein Kaufvertrag entstanden?", ["o5", ["unverbind|anpreis|\\bnein\\b|noch kein|kein vertrag", "angebot|antrag|offert|bietet.*an&annahm|annehm|stimmt.*zu|nimmt.*an\\b|zustimm|akzeptier|zusag"]]],
["Welche Abweichungen sind bei einer Circa-Menge erlaubt?", ["o6", ["vereinbart|ublich|abgemacht|ausgemacht|festgelegt|abgesprochen|geeinigt|ausgehandelt|vertraglich|branchenstandard|branche.*normal|gepflogenheit"]]],
["Die AGB stehen zum ersten Mal auf der Rechnung. Sind sie dadurch Teil des Kaufvertrags?", ["o7", ["nein|zu spat|vor.{0,25}abschluss|vor.{0,25}vertrag|vorher|vor dem kauf|nicht (?:mehr )?(?:wirksam|gultig|bestandteil)"]]],
["Ein Restaurant hat einen Kühlschrank schon erhalten, aber noch nicht vollständig bezahlt. Wem gehört er bei einem wirksamen Eigentumsvorbehalt?", ["o8", ["verkaufer|handler|lieferant|verkaufenden|der.*verkauft|verkaufende|dem geschaft"]]],
["Warum ist eine Hochzeitstorte ein typisches Beispiel für ein Fixgeschäft?", ["o9", ["hochzeit|anlass|zweck|termin|zu spat|punktlich|nutzlos|datum|danach.*(?:sinn|nutz|bring|brauch|wert)|zeitpunkt|tag.*entscheid|sonst.*(?:brauch|bring|sinn)|spater.*(?:sinn|nutz|brauch|bring)"]]],
["Welche Unterlagen vergleichst du, wenn du eine Lieferung und ihre Rechnung prüfst?", ["o10", ["bestell|vertrag|auftrag|order", "lieferschein|lieferung|lieferbeleg|warenbegleitschein|geliefert", "rechnung|faktura|fakturierung"]]],
["Auf der Rechnung stehen 12 Stück zu je 20 Euro. Bestellt und geliefert wurden 10 Stück. Welcher Fehler liegt vor und wie kennzeichnest du ihn?", ["o11", ["sachlich|mengenfehler|falsch.{0,12}menge|menge.*(?:stimmt nicht|falsch)|inhaltlich|stuckzahl.*falsch", "position|rechnungsnummer|istwert|sollwert|markier|anstreichen|einkreis|vermerk|kennzeich|notier|kopie|schreibe|vermerk"]]],
["Eine Maschine ist schon bei der Übergabe kaputt. Welche zwei Lösungen kannst du zuerst vom Verkäufer verlangen?", ["o12", ["verbesser|repar|instand|richten|beheb|fixen|heil mach|wieder (?:ganz|funktionsfahig|in ordnung)|in ordnung (?:bringen|mach)|nachbesser", "tausch|ersatzliefer|ersatzgerat|ersatzmaschine|\\bersatz\\b|ersetz|(?:neue|andere|funktionierende|intakte|fehlerfreie)\\w*.{0,30}(?:maschine|ware|gerat)|neu liefer|neue bekommen|auswechsel"]]],
["Wie unterscheidest du Lieferverzug, Annahmeverzug und Zahlungsverzug?", ["o13", ["@lieferverzug&spat|nicht (?:rechtzeitig|zeitgerecht|punktlich)|verspat|frist.*verpass|bleibt aus|nicht.*liefer|liefer.*nicht", "@annahmeverzug&verweiger|lehnt.*ab|nimmt.*nicht|nicht.*(?:nimmt|annimm|abhol|annehm|angenomm)|abgelehnt", "@zahlungsverzug&spat|nicht|verspat|ausbleib|aussteh|bleibt aus|frist.*verpass"]]],
["Was ist der Unterschied zwischen Rabatt und Skonto?", ["o14", ["@rabatt|preisnachlass&menge|nachlass|gunstig|billig|senkt|preisredu|vergunstig|preis.{0,9}runter|viel|gross|stammkund|aktion|preis.*weniger", "@skonto&fruh|frist|schnell|rechtzeitig|rasch|sofort|gleich|zeitnah|prompt|zeitig|bald|kurz.*(?:zahl|uberweis)|innerhalb"]]],
["Worauf muss der Bestellbutton in einem B2C-Webshop eindeutig hinweisen?", ["o15", ["zahlungspflicht|kostenpflicht|zahl(?:en|t)|zahlung hinweis|kostet|kosten entstehen|geld.*fallig|zahlung.*verpflicht|verpflicht.*zahlung"]]],
["Worin unterscheiden sich eine Empfangsbestätigung für die Bestellung und eine Vertragsannahme?", ["o16", ["@empfang|eingangsbestatig&angekommen|eingang|erhalten|eingegangen|bestellung da|bestellung.*bekomm|bestellung.*erreicht", "@vertragsannahme|\\bannahme|wir nehmen&zustimm|annehm|nimmt|akzeptier|zusag|vertrag.{0,20}zustande|sagt.*zu|stimmt.*zu|vertrag.*geschlossen|wir nehmen.*an"]]],
["Eine Privatperson erhält eine gewöhnliche Ware aus einem Webshop. Wie lange kann sie grundsätzlich zurücktreten und wann beginnt die Frist?", ["o17", ["\\b14\\b|vierzehn|(?:2|zwei) wochen", "erhalt|liefer|ankomm|bekomm|ubergabe|angekommen|erhalten|paket da|ware da|kriege|empfang|zugestellt|paket.*da ist|ware.*da ist|(?:paket|ware).{0,15}hab"]]],
["Im Webshop bestellst du ein Handtuch mit deinem eingestickten Namen. Warum ist der Rücktritt hier besonders zu prüfen?", ["o18", ["personalisier|sonderanfertig|massanfertig|name|bestick|individuell|angefertigt|eigens|sonderwunsch|extra fur|speziell fur|auf wunsch|fur mich gemacht|zugeschnitten|nach kundenwunsch"]]],
["Was ist der Unterschied zwischen einem Unternehmen und seiner Firma?", ["o19", ["@unternehmen\\b&organisation|wirtschaftlich|betrieb|geschaft|laden|hotel|wirtschaftet|tatigkeit", "@\\bfirma\\b&name|firmenbuch|bezeichnung|heisst|eingetragen"]]],
["Was findest du im Hauptbuch und was in der Urkundensammlung?", ["o20", ["@hauptbuch&register|firma|sitz|vertret|daten|anschrift|adresse", "@urkundensammlung&dokument|vertrag|urkunden\\b|unterlag|vertra|beleg|schriftstuck"]]],
["Was unterscheidet Prokura von Handlungsvollmacht?", ["o21", ["@prokur&weitreich|umfangreich|weiter|mehr|firmenbuch|alles|umfassend|nahezu alle|weitgehend", "@handlungsvollmacht&gewohnlich|aufgabenbereich|eingeschrank|alltag|ublich|weniger|begrenzt|bestimmte|nur fur|normal|laufend|nur.*geschaft"]]],
["Reicht die Prokura allein, um ein Grundstück des Unternehmens zu verkaufen?", ["o22", ["besonder|extra|ermachtig|erlaubnis|zustimm|genehmig|\\bnein\\b|spezialvollmacht|gesondert|nicht aus|nicht allein"]]],
["Was bedeutet solidarische Haftung bei der OG?", ["o23", ["ganz|gesamt|voll|alles|komplett|alle schulden|alle verbindlichkeit&ein(?:e[rmns]?)?\\b|jed|allein|jede[nrms]? einzeln"]]],
["Wie unterscheidet sich die Haftung in einer KG zwischen Komplementär und Kommanditist?", ["o24", ["@komplementar&unbeschrank|vollhaft|privat|unbegrenzt|voll haft|haftet voll|ohne (?:limit|grenze)|personlich", "@kommanditist&haftsumme|einlage|\\bbeschrank|\\bbegrenzt|nur bis|limitier"]]],
["Wer leitet eine AG und wer überwacht die Leitung?", ["o25", ["@vorstand&leit|fuhr|manag|vert(?:ritt|ret)|geschaftsfuhr", "@aufsichtsrat&kontroll|uberwach|bestell|pruf|beaufsichtig|passt.*auf"]]],
["Welche Rechtsform hat ein Mindeststammkapital von 10.000 Euro, und wer haftet dort grundsätzlich?", ["o26", ["\\bgmbh\\b|gesellschaft mit beschrankter haftung", "gesellschaftsvermogen|(?:gesellschaft\\b|gmbh).{0,32}(?:haftet|vermogen)|haftet.{0,24}(?:gesellschaft\\b|gmbh)|vermogen.{0,20}gesellschaft\\b|haftet selbst|betriebsvermogen|firmenvermogen|eigenem vermogen|eigenen vermogen"]]],
["Ein Kunde legt Geld auf ein Sparkonto. Ist das für die Bank ein Aktiv- oder Passivgeschäft? Begründe deine Antwort.", ["o27", ["passiv", "verbindlichkeit|schuld|zuruck(?:ge|be)?zahlen|zuruckgeben|wiedergeben|zuruck.*geben|zuruck.*zahl|zuruckbekomm|zuruck erstatten|zuruckzahl|auszahlen|gibt.*zuruck"]]],
["Was unterscheidet Geldmarkt und Kapitalmarkt?", ["o28", ["@geldmarkt&kurz|unter einem jahr|bis (?:zu )?(?:einem|1) jahr", "@kapitalmarkt&lang|mittel|mehr als ein jahr|uber ein jahr"]]],
["Was ist der Unterschied zwischen Kreditfähigkeit und Kreditwürdigkeit?", ["o29", ["@kreditfahig&rechtlich|gesetz|darf|durfen|geschaftsfahig|mundig", "@kreditwurdig|bonitat&zuruckzahl|ruckzahl|zahlen kann|kann.{0,30}zahl|tilg|leist|zahlungsfahig|zuverlassig|raten.*zahl|zahl.*zuruck|begleich"]]],
["Was ist der Unterschied zwischen einem Fixzins und einem variablen Zinssatz?", ["o30", ["@fixzins|\\bfix\\b|fester zins&gleich|fest|unverandert|konstant|andert sich nicht|nicht andern|bleibt|stabil", "@variab|veranderlich&ander|schwank|steigen|sinken|anpass|wechsel|rauf|runter|hoher|niedriger|beweg"]]],
["Welche drei Ziele gehören zum magischen Dreieck der Geldanlage?", ["o31", ["sicher|kapitalerhalt|schutz|nichts verlieren|kein.*verlust|geld.*erhalten", "rendite|rentabil|ertrag|gewinn|profit|verdien|verzins|mehr geld", "liquid|verfug|zugriff|ans geld|an mein geld|jederzeit|zugreifen"]]],
["Warum ist Festgeld weniger verfügbar als ein normales Giroguthaben?", ["o32", ["@festgeld&gebund|laufzeit|bindung|fixe zeit|gesperrt|warten|erst (?:am|nach)|festgelegt|blockiert|komm.*nicht", "@giro&taglich|jederzeit|sofort|immer|wann ich will|direkt|frei verfug"]]],
["Worin unterscheidet sich eine Anleihe von einer Aktie?", ["o33", ["@anleihe&glaubiger|forderung|leih|fremdkapital|geld.*zeit|borg|kredit|schuldner", "@aktie&beteilig|eigent|eigenkapital|anteil|teilhaber|gehort|teil.*firma|teil.*unternehmen"]]],
["Was bedeutet Kupon bei einer Anleihe?", ["o34", ["zins|verzins|couponzahlung"]]],
["Warum kann ein Aktienfonds das Risiko gegenüber einer einzelnen Aktie streuen?", ["o35", ["mehrere|verschieden|viel|verteil|diversif|streu|unterschiedlich|breit.*anleg|nicht.*eine.*aktie|nicht alles.*eine"]]],
["Wofür stehen ABGB, UGB und KSchG? Schreibe die drei Namen aus.", ["n1", ["allgemein\\w* burgerlich\\w* gesetz\\s*buch", "unternehmens?\\s*gesetz\\s*buch", "konsumenten\\s*schutz\\s*gesetz"]]],
["Beschreibe für ABGB, UGB und KSchG je eine Aufgabe beim Kauf. Nenne vor jeder Erklärung das Kürzel.", ["n2", ["@abgb&vertrag|gewahrleist|kaufrecht|vertra|mangel", "@ugb&untersuch|rug|mangel.*meld|ware.*pruf|pruf.*ware|lieferung.*kontroll|mangel.*anzeig", "@kschg&schutz|bewahr&verbrauch|konsument|privat|kunde"]]],
["Erkläre mit den Begriffen „nachgiebig“ und „zwingend“, wann Parteien eine Rechtsregel durch eine eigene Vereinbarung ersetzen können.", ["n3", ["@nachgieb|dispositiv&abweich|ander|ersetz|anpass|vereinbar|ausmach|abmach|selbst bestimm", "@zwingend&einhalten|befolg|verbindlich|muss|nicht.*(?:abweich|ander|ersetz)|unabander|kein.*abweich|halt.*ein|festgeschrieben|pflicht"]]],
["Ein fehlerhaftes Produkt verursacht einen Schaden. Wie heißt das dafür im Kapitel genannte Gesetz und wie wird es abgekürzt?", ["n4", ["produkt\\s*haftungs?\\s*gesetz", "\\bphg\\b"]]],
["Nenne die vier Schritte der Vertragsanbahnung aus der Fahrradtabelle.", ["n5", ["anpreis|werbung|reklame", "anfrage|nachfrage|nachfragen", "angebot|antrag|offerte", "annahme|zustimmung|annahm|zusage"]]],
["Welche fünf Angaben müssen für ein verbindliches Angebot klar sein?", ["n6", ["\\bkauf(er|ende)|kunde|besteller|\\bwem\\b|wer kauft", "verkauf|anbieter|lieferant|handler", "ware|produkt|gegenstand|artikel|\\bwas\\b", "menge|stuckzahl|anzahl|quantitat|wie ?viel(?! geld)", "preis|entgelt|kostet|wie ?viel geld|um wie ?viel"]]],
["Nenne die fünf Voraussetzungen für den Kaufvertrag aus dem Abschnitt „Voraussetzungen“.", ["n7", ["zwei|2&beteiligt|partei|person|partner|leute", "ubereinstimm|deckungsgleich|einig|angebot&willen|annahme|einig", "freiwillig|ohne zwang|zwangsfrei|kein zwang|nicht gezwungen", "geschaftsfahig|geschaftsfaehig", "erlaub|legal|gesetzmass|zulass&moglich|machbar|durchfuhrbar|erlaubtheit"]]],
["Du bestellst ein Fahrrad nach einer unverbindlichen Werbung. Wer macht das Angebot? Nenne zwei Wege, wie die andere Seite es annehmen kann.", ["n8", ["\\bkaufer|\\bich\\b|besteller|kunde", "zusag|sagt zu|bestatig|einverstand|zustimm|nimmt an|ja sagen|ja sagt|sagt ja|anerkenn|akzeptier", "liefer|versend|schick|versand|zustell"]]],
["Welche beiden gesetzlichen Bestandteile müssen feststehen oder bestimmbar sein?", ["n9", ["ware|produkt|kaufgegenstand|kaufsache|gegenstand|was.*(?:kauf|verkauf)|was.*gehandelt", "preis|entgelt|kosten|kostet|wie ?viel.*zahl|geldbetrag"]]],
["Nenne aus der Tabelle die vier zusätzlichen Vereinbarungen zu Lieferung und Zahlung.", ["n10", ["liefer\\w*(zeit|termin|frist)|wann.*liefer", "liefer\\w*ort|lieferadresse|wohin|wo.*liefer", "zahl\\w*(frist|termin|ziel|zeit)|wann.*zahl", "zahl\\w*(form|art|weise|methode)|\\bwie\\b.*zahl"]]],
["Das Restaurant bestellt frisches Rindfleisch aus Österreich. Welche beiden Qualitätsmerkmale stehen darin und welche Angabe bezeichnet die Warenart?", ["n11", ["rindfleisch", "frisch", "osterreich|austria"]]],
["Nenne fünf Aufgaben der Verpackung. Zähle Transport und Lagerung getrennt.", ["n12", ["schutz|sicher|schutzt|beschadigung|bewahrt|schonen", "transport|beforder|versand|verschick|leichter trag", "lager|aufbewahr|verstau", "inform|hinweis|infos\\b|auskunft", "werb|wirbt|reklame|marketing|verkaufsforder"]]],
["Das Restaurant erhält den Kühlschrank mit vereinbartem Eigentumsvorbehalt. Nenne zum Nutzer und zum Eigentümer vor vollständiger Bezahlung jeweils die passende Vertragspartei.", ["n13", ["@nutz|benutz|verwend|gebrauch|nutzen|verwenden&restaurant|\\bkaufer|kunde", "@eigentum|gehor(?:t|en)&verkaufer|lieferant|handler"]]],
["Erkläre den Unterschied zwischen Pönale und Reugeld. Verwende beide Begriffe und gehe auf die Lieferpflicht bei Verspätung ein.", ["n14", ["@ponale&strafe|pflichtverletz", "trotz|dennoch|weiterhin|weiter|bleibt|noch|muss&liefer|erfull", "@reugeld&rucktritt|zurucktret|ausstieg|aussteig|vom vertrag los|vertrag.*losen|zuruck.*treten"]]],
["Welche drei Formen der Übergabe nennt der Lernraum?", ["n15", ["korperlich|direkt|physisch|personlich", "symbolisch|zeichen|sinnbildlich", "elektronisch|digital|online"]]],
["Was muss ein Verkäufer zusätzlich zu Warenart, Menge und Qualität bei der Erfüllung beachten? Nenne drei Punkte.", ["n16", ["zeit|termin|punktlich|frist", "\\bort|lieferort|erfullungsort|adresse|lieferstelle", "rechnung|faktura"]]],
["Ordne diesen Fällen jeweils die Übergabeform zu. Schreibe pro Fall ein Stichwort mit der Form. Ein Kunde bekommt die Ware direkt, erhält einen Lagerschlüssel oder lädt ein E-Book herunter.", ["n17", ["@direkt|ware|kunde&korperlich|physisch|personlich", "@schlussel&symbolisch|zeichen", "@download|buch|e book|herunter&elektronisch|digital|online"]]],
["Ordne beiden Rechnungsfehlern die Fehlerart zu. Das Datum fehlt und die verrechnete Menge stimmt nicht. Schreibe jeweils Merkmal und Fehlerart zusammen.", ["n18", ["@datum&formal|formell|formfehler", "@menge|anzahl|stuckzahl&sachlich|inhaltlich|sachfehler"]]],
["Welche fünf Angaben gehören laut Kapitel in den Vermerk über einen Rechnungsfehler?", ["n19", ["rechnungs?\\s*(nummer|nr)|belegnummer", "position|zeile|posten", "fehlerart|art des fehlers|fehlertyp|art von fehler", "istwert|\\bist\\b|verrechnet|berechnet|draufsteht|darauf steht|tatsachlich|falsch\\w* wert", "sollwert|\\bsoll\\b|korrekt|richtig|sein sollte|erwartet"]]],
["Ein Hotel entdeckt bei der Warenkontrolle einen offenen Mangel. Beschreibe die beiden Pflichten des Hotels gegenüber dem Lieferanten und wann es den Mangel melden soll.", ["n20", ["pruf|kontroll|untersuch|anschau|inspizier|nachschau", "meld|rug|beanstand|anzeig|inform|bescheid|mitteil|reklamier&lieferant|verkaufer|handler|anbieter", "angemessen|unverzuglich|sofort|zeitnah|gleich|rasch|schnell"]]],
["Eine falsche Stückzahl steht auf einer Rechnung. Was machst du mit dem Original, wo markierst du den Fehler und was verlangst du vom Lieferanten?", ["n21", ["original&aufbewahr|behalt|unverandert|sicher|archivier|nicht verand|nicht anfass|nicht angreif|nicht anruhr|nichts drauf|nicht drauf|so belass|bleibt gleich|nicht ander|unberuhrt|nicht antast|nicht bearbeit|nicht beschrift|nicht beschreib|nicht uberschreib|nicht korrig|nicht markier|unberuhrt|unangetastet|in ruhe|so lassen|nichts andern|aufheb|heb.*auf|lassen|lass.*wie|behalte", "kopie|abschrift|duplikat|ausdruck|fotokop|zweitschrift", "korrig|berichtig|neu(?:e|en)? rechnung|neu ausstell|fehlerfrei|korrektur|richtigstell|ausbessern"]]],
["Wie heißen die zwei Vereinbarungen, bei denen du vor der Lieferung entweder alles oder nur einen Teil bezahlst?", ["n22", ["vorauszahlung|voraus und anzahlung|vorkasse|vorausbezahlen|vorausbezahlt|vorabzahlung", "anzahlung|teilvorauszahlung|anzahlen"]]],
["Erkläre Promptzahlung und Zielkauf. Verwende beide Begriffe und nenne jeweils den Zahlungszeitpunkt.", ["n23", ["@prompt&sofort|gleich|lieferung|rechnungserhalt|direkt|unmittelbar", "@ziel&spater|frist|nachtraglich|tage|zeitversetzt|aufschub"]]],
["Ein Lieferant gewährt einen Nachlass wegen einer großen Bestellung und einen weiteren für schnelles Bezahlen. Benenne und begründe beide Nachlässe.", ["n24", ["@rabatt&menge|gross|viel|stuck|quantitat", "@skonto&schnell|rasch|fruh|innerhalb|sofort|zeitig|gleich|prompt|frist"]]],
["Nenne die vier Beispiele für Fernabsatz aus dem Kapitel.", ["n25", ["online|webshop|internet|web shop", "\\b(?:e ?)?mail", "telefon|anruf|handy", "katalog"]]],
["Welche vier Vorteile bietet E-Commerce den Käufern laut Lernraum?", ["n26", ["weltweit|global|international|aus aller welt|auf der welt|grenzuberschreit|ganze\\w* welt|uberall", "vergleich|gegenuberstell|abgleich|gunstigste&preis|angebot|kostenvergleich", "fahrt|fahrkosten|sprit|benzin|treibstoff|fahrkarte|anfahrtskosten|fahrgeld|parkgebuhr|dieselkosten|tankkosten|anfahren|reiseaufwand|fahrgeld|fahrweg|weg zum|anreise|wegkosten|hinfahren|fahrzeit|fahr.*hin|weg.*spar", "offnungszeit|ladenschluss|geschaftszeit|uhrzeit|zeitunabhangig|jederzeit|24|rund um die uhr|jede\\w* (?:uhr)?zeit|wann.*will|immer"]]],
["Du willst in einem ausländischen Webshop bestellen. Welche Risiken nennt der Lernraum bei der Bezahlung und den Daten, der Warenprüfung und den Rechtsvorschriften?", ["n27", ["betrug|datenmissbrauch|datendiebstahl|betrog|daten.*(?:gestohlen|missbrauch)|abgezock", "nicht|kein&pruf|anseh|test|besichtig|begutacht|kontroll|anschau|anprobier|angreif", "recht|gesetz|vorschrift&ausland|ander|ungewohnt|fremd"]]],
["Welche zwei Ausnahmen vom Rücktrittsrecht stehen im Abschnitt „Rücktrittsrecht“?", ["n28", ["massanfertig|sonderanfertig|individuell|nach mass|extra fur|speziell fur|personalisiert|kundenwunsch", "hotel|zimmer&fest|fix|bestimmt|termin|datum|konkret"]]],
["Vergleiche den Beginn der Rücktrittsfrist bei Waren und Dienstleistungen. Benenne beide Fälle ausdrücklich.", ["n29", ["@ware&erhalt|liefer|empfang|ubergabe|bekomm|ankomm|kriege|zugestellt", "@dienstleist|service&vertragsabschluss|abschluss|vertragsbeginn|vertrag.*schlies|vertragsschluss|vertrag.*geschlossen"]]],
["Eine Onlinebestellung kommt in mehreren Teillieferungen. Was ist für die Rücktrittsfrist maßgeblich und wie lange bleibt nach der Rücktrittserklärung grundsätzlich für die Rücksendung?", ["n30", ["letzt&ware|liefer|paket|teil", "\\b14\\b|vierzehn|(?:zwei|2) wochen"]]],
["Zerlege „Wolke 7 GmbH“ in Firmenkern und Rechtsformzusatz. Ordne beide Teile ausdrücklich zu.", ["n31", ["@kern&wolke 7|wolke sieben", "@zusatz|rechtsform&gmbh"]]],
["Aus welchen zwei Teilen besteht das Firmenbuch und wo findest du den Gesellschaftsvertrag? Verwende die Namen der beiden Teile.", ["n32", ["@hauptbuch&hauptbuch", "@urkundensammlung&gesellschaftsvertrag|vertrag|vertra"]]],
["Ordne Huber GmbH, Tourismusberatung GmbH und Wolke 7 GmbH den Firmenarten zu. Schreibe jeweils Name und Firmenart zusammen.", ["n33", ["@huber&personenfirma|personenname", "@tourismusberatung&sachfirma", "@wolke&fantasiefirma|phantasiefirma"]]],
["Wie heißen die drei Arten der Handlungsvollmacht laut Tabelle?", ["n34", ["general", "\\bart(?:handlungsvollmacht|vollmacht|en? der vollmacht)?\\b", "spezial|einzelvollmacht"]]],
["Woran erkennst du Prokura und Handlungsvollmacht bei der Unterschrift? Nenne die Vollmachten mit ihren jeweiligen Kürzeln.", ["n35", ["@prokur&\\bp\\s*p\\s*a\\b", "@handlungsvollmacht&\\bi\\s*v\\b|in vertretung"]]],
["Anna unterschreibt einmal mit Max als zweitem Prokuristen und einmal mit dem Geschäftsführer. Benenne die beiden Formen und ordne sie den Personen zu.", ["n36", ["@max|zweite\\w* prokurist&gesamtprokura", "@geschaftsfuhrer&gemischt"]]],
["Welche fünf Bereiche regelt die Rechtsform laut Einleitung des Kapitels?", ["n37", ["eigent|besitz|gehort", "leitung|fuhrung|fuhrt|leitet", "haft", "kapital", "gewinn|ergebnisverteilung"]]],
["Nenne die vier Merkmale der Haftung eines OG-Gesellschafters.", ["n38", ["personlich|privatvermogen|privat", "unbeschrank|unbegrenz|grenzenlos|ohne (?:obergrenze|grenze|limit)|unlimitiert", "unmittelbar|direkt", "solidarisch|gesamtschuldnerisch|jeder.*ganz|einer.*alle"]]],
["Vergleiche Komplementär und Kommanditist nach Leitung und Haftung. Beginne jeden Abschnitt mit der jeweiligen Rolle.", ["n39", ["@komplementar&fuhr|leit", "@komplementar&personlich|privat&unbeschrank|unbegrenz", "@kommanditist&kontroll", "@kommanditist&haftsumme&einlage|gedeckt|offen|ausstehend"]]],
["Welches Organ der AG leitet den Betrieb, welches kontrolliert die Leitung und wo stimmen die Aktionäre ab? Nenne jeweils Organ und Aufgabe.", ["n40", ["@vorstand&leit|fuhr", "@aufsichtsrat&kontroll|uberwach|beaufsicht", "@hauptversammlung&stimm|beschliess|beschluss"]]],
["Welche drei Rechtsformen in der Vergleichstabelle haben kein gesetzlich vorgeschriebenes Mindestkapital?", ["n41", ["einzelunternehm|\\beu\\b", "\\bog\\b|offene gesellschaft", "\\bkg\\b|kommanditgesellschaft"]]],
["Wie heißen die Kapitalarten bei GmbH und AG? Schreibe jeweils die Rechtsform dazu.", ["n42", ["@gmbh&stammkapital", "@\\bag\\b|aktiengesellschaft&grundkapital"]]],
["Zwei Personen gründen eine KG. Welche zwei Rollen müssen besetzt sein und wer hat grundsätzlich die Leitung? Nenne die Rolle direkt bei der Aufgabe.", ["n43", ["@komplementar&leit|fuhr|entscheid", "kommanditist"]]],
["Wie heißen die vier Arten von Bankgeschäften im Lernraum?", ["n44", ["aktiv", "passiv", "dienstleistung", "eigengeschaft|eigenhandel"]]],
["Worin unterscheiden sich Geldmarkt und Kapitalmarkt bei der Laufzeit? Benenne beide Märkte in deiner Antwort.", ["n45", ["@geldmarkt&kurz|unter einem jahr", "@kapitalmarkt&mittel|mittler&lang"]]],
["Ein Gast tauscht ausländisches Bargeld. Ein anderer handelt mit Fremdwährungsguthaben auf einem Konto. Nenne und erkläre die beiden Fachbegriffe.", ["n46", ["@valut&bargeld|\\bbar|banknot|munz|schein", "@devis&guthaben|konto|konten|buchgeld"]]],
["Welche drei Angaben nennt der Lernraum für den Kreditantrag?", ["n47", ["betrag|summe|hohe|wie ?viel|(?:kredit|darlehens?|geld|finanzierungs?) ?(?:menge|umfang|volumen|bedarf)|benotigt.*geld|geld.*benotigt|geld.*brauch|umfang des kredits", "zweck|verwendung|wofur|wozu|grund fur|kreditgrund|verwendungsgrund|was.*geld.*mach", "sicherheit|besicherung|absicherung|pfand|sicherstell|burgschaft"]]],
["Welche fünf Punkte prüft die Bank bei der Bonitätsprüfung laut Lernraum?", ["n48", ["einkomm|gehalt|lohn|verdienst|verdien|einnahmen", "vermogen|besitz|ersparnis|rucklagen", "schuld|verbindlichkeit|laufende kredite|offene kredite", "zuverlassig|zahlungsmoral|zahlungsverhalten|zahlungsfahig|kreditgeschichte|zahlungsdisziplin|punktlich", "sicherheit|besicherung"]]],
["Stelle Bürgschaft, Hypothek und Zession gegenüber. Nenne jeweils die Sicherheit und was der Bank dabei als Absicherung dient.", ["n49", ["@burgschaft&person|burge|dritter|jemand|mensch|anderer", "@hypothek&immobil|grundstuck|haus|liegenschaft|wohnung", "@zession&forderung|kundengeld|recht auf zahlung|anspruch"]]],
["Der Kreditvertrag ist bereits unterschrieben. Wie heißt der nächste Schritt und welche drei Dinge kontrolliert die Bank dabei?", ["n50", ["uberwach|kreditkontrolle|kontrolle des kredits|nachkontrolle", "ruckzahl|tilgung|raten|zuruckzahl|zuruck zahl|kredit.*beglich", "bonitat|kreditwurdig", "sicherheit|besicherung"]]],
["Welche vier Angaben erfragt die Bank laut Kapitel vor einer Anlageempfehlung zusätzlich zur Risikobereitschaft und Verlusttragfähigkeit?", ["n51", ["\\bziel|anlageziel|sparziel|zweck|erreichen", "horizont|laufzeit|zeitraum|dauer|wie lang", "erfahrung|kenntnis|auskenn|wissen", "finanziell|finanzen|vermogen|einkommen|wie ?viel geld"]]],
["Erkläre den Unterschied zwischen Risikobereitschaft und Verlusttragfähigkeit mit beiden Begriffen.", ["n52", ["@risikobereitschaft&will|woll|mocht|\\bbereit|akzeptier|gewillt", "@verlusttragfahigkeit&kann|konn|verkraft|leist|finanziell|aushalt"]]],
["Du willst dein Geld vor Verlust schützen und jederzeit darauf zugreifen. Welche zwei Anlageziele sind dir wichtig und bei welchem dritten Ziel musst du oft Abstriche machen?", ["n53", ["sicherheit|kapitalschutz|geld.*sicher", "verfugbarkeit|liquiditat|zugriff|ans geld|an mein geld|verfugbar", "rentabilitat|rendite|ertrag|verzinsung|gewinn|profit|zins"]]],
["An welcher Börse werden Getreide und an welcher Aktien gehandelt? Nenne jeweils das Handelsgut mit dem Handelsplatz.", ["n54", ["@getreide&warenborse", "@aktien?&wertpapierborse|effektenborse"]]],
["Erkläre Emittent, Anleger und Kupon bei einer Anleihe. Verwende alle drei Fachbegriffe.", ["n55", ["@emittent&ausgibt|gibt.*aus|herausgeber|ausgeber|begibt|herausgibt|gibt.*heraus", "@anleger&kauf|erwirbt|erwerb|investiert", "@kupon&zins"]]],
["Ein Fonds verteilt das Geld auf verschiedene Anlagen. Wie heißt dieser Effekt, wie kann er Verluste abfedern und welches Risiko bleibt?", ["n56", ["risikostreuung|diversifi|risiko.*streu|streuung", "ausgleich|ausgeglichen|kompensier|abfedern|auffangen|wettmach|abfang", "verlust|verlieren&moglich|bleib|weiterhin|trotzdem|nach wie vor|nicht ausgeschlossen|kann.{0,30}verlieren|konn.{0,24}auftreten"]]],
["Welche fünf Faktoren nennt der Lernraum zusätzlich zu Angebot und Nachfrage als Einflüsse auf den Aktienkurs?", ["n57", ["gewinn|geschaftszahl|unternehmensergebnis", "zins", "wirtschaft|konjunktur|krise", "nachricht|meldung|news|schlagzeil", "politik|politisch|gesetz|wahl"]]],
["Welche vier Themenblöcke nennt die Lern-Checkliste? Nenne jeweils den Oberbegriff.", ["n58", ["kaufvertrag", "unternehmensgrundung|grundung", "kreditinstitut|bank", "wertpapier"]]],
["Ein Hotel bestellt Handtücher online für den Betrieb. Welche Geschäftsart ist das und gilt das FAGG? Begründe mit den Vertragspartnern.", ["n59", ["b2b|business to business|zwischen (?:zwei )?(?:unternehmen|firmen)&unternehmen|betrieb|firm&zwei|beide|2 unternehmen|betrieb.*lieferant|hotel.*handler|zwischen unternehmen|betrieb.*unternehmen|unternehmen.*betrieb|unternehmen.*unternehmen|firma.*firma", "nicht|kein|nein|ausgeschlossen|entfall"]]],
["Beantworte die drei Fragen der Checkliste in Stichworten. Was ermöglicht den vereinbarten Rücktritt gegen Zahlung? Was braucht der Handlungsbevollmächtigte für einen Kredit? Was bestimmt den Aktienkurs am Markt?", ["n60", ["reugeld", "besonder|extra|speziell|gesondert&erlaubnis|ermachtigung|vollmacht|zustimmung|genehmigung", "angebot&nachfrage"]]]
 ]);
 const cache=new WeakMap();
 function normal(s){
   return clean32(s).replace(/\b([bc])\s*2\s*([bc])\b/g,(_,a,b)=>a+'2'+b)
    .replace(/\bb\s*(?:zu|to)\s*b\b|business to business/g,'b2b')
    .replace(/fern und auswartsgeschaftegesetz/g,'fagg')
    .replace(/gesetz\s+buch/g,'gesetzbuch').replace(/\b(?:i v|in vertretung)\b/g,'iv')
    .replace(/\bp p a\b/g,'ppa').replace(/\b(?:ppa|iv|nr)\./g,t=>t.slice(0,-1))
    .replace(/\b(?:ned|net|nit)\b/g,'nicht').replace(/\b(?:ka|koa)\b/g,'kein')
    .replace(/\b(?:muas+|muss)\b/g,'muss').replace(/\b(?:zwoa|zwa)\b/g,'zwei')
    .replace(/\b(?:nicht nur|nicht bloss)\b/g,' ').replace(/[^a-z0-9.,;!?\n]+/g,' ').trim();
 }
 function words(text){return text.replace(/[^a-z0-9]+/g,' ').trim()}
 function prep(e){
   if(cache.has(e))return cache.get(e);
   const item=rules.get(e.question);
   if(!item)return null;
   const [id,patterns]=item;
   const anchors=new Map();
   const tests=patterns.map(rule=>{
     const list=rule.split('&');
     let anchor;
     if(rule.startsWith('@')){
       const name=list.shift().slice(1);
       if(!anchors.has(name))anchors.set(name,new RegExp(name,'u'));
       anchor=anchors.get(name);
     }
     return {anchor,terms:list.map(s=>new RegExp(s,'u'))};
   });
   const dictionary=new Set(words(normal(e.criteria.map(x=>x[1]).join(' '))).split(' ').filter(x=>x.length>=6&&x.length<=32));
   const data={id,tests,anchors:[...anchors.values()],dictionary};
   cache.set(e,data);
   return data;
 }
 function correct(text,dict){
   const memo=new Map();
   return text.replace(/\b[a-z]{5,32}\b/g,word=>{
     if(dict.has(word)||/^(?:un|nicht|kein|verkaufer|kaufer|beschrank|begrenzt)/.test(word))return word;
     if(memo.has(word))return memo.get(word);
     if(memo.size>=100)return word;
     let best=word,min=word.length>10?3:2;
     for(const term of dict){
       if(word[0]!==term[0]||Math.abs(term.length-word.length)>min||term==='verkaufer'&&word==='kaufer')continue;
       const diff=typoDistance(word,term);
       if(diff<min){best=term;min=diff}
       else if(diff===min)best=word;
     }
     memo.set(word,best);return best;
   });
 }
 function scopes(text,anchors){
   const whole=words(text),chunks=text.split(/[.;!?\n]+/).filter(s=>s.trim());
   const hits=s=>anchors.map(a=>[a,s.search(a)]).filter(x=>x[1]>=0).sort((a,b)=>a[1]-b[1]);
   const byRole=new Map(anchors.map(a=>[a,[]]));
   function partition(s){
     const roles=hits(s);
     if(roles.length===1){byRole.get(roles[0][0]).push(words(s));return}
     if(!roles.length)return;
     // Trenne zwei Aussagen auch dann, wenn der Fachbegriff erst am Ende steht.
     const boundaries=Array.from(s.matchAll(/,|\b(?:und|aber|hingegen|dagegen|wahrend|wohingegen|dann)\b/g));
     boundaries.sort((a,b)=>Number(b[0]===',')-Number(a[0]===','));
     for(const split of boundaries){
       const left=s.slice(0,split.index),right=s.slice(split.index+split[0].length);
       const a=hits(left),b=hits(right);
       if(!a.length||!b.length||a.some(([r])=>b.some(([v])=>v===r)))continue;
       partition(left);partition(right);return;
     }
     // Ein vorangestelltes Subjekt darf nicht dem zweiten Begriff zugeordnet werden.
     roles.forEach(([anchor,start],i)=>{
       const end=roles[i+1]?.[1];
       byRole.get(anchor).push(words(s.slice(i?start:0,end)));
     });
   }
   if(anchors.length)for(const chunk of chunks)partition(chunk);
   return {whole,byRole};
 }
 function denied(id,i,s,t){
   if(id==='n26'&&(i===2||i===3) || id==='n27'&&i===1 || id==='n21'&&i===0 ||
      id==='o13'||id==='n3'&&i===1||id==='o30'&&i===0||id==='n39'&&i===3||id==='o32'&&i===0)return false;
   const pos=s.search(t);
   if(pos<0)return false;
   const before=s.slice(0,pos).split(/,| und | aber | sowie /).at(-1);
   return /\b(?:nicht|kein(?:e|em|en|er|es)?|ohne|nie|nichts)\s+(?:(?:der|die|das|dem|den|ein|eine|mehr|zu|fur|mit|ganz|etwa|unbedingt|lange|wirklich|nur) )?\w*$/.test(before)
     || /^\w* (?:ist |gilt |wird |muss |darf )?nicht(?: mehr)?$/.test(s.slice(pos));
 }
 function evaluate(e,config,text){
   const {id,tests,anchors}=config;
   const {whole,byRole}=scopes(text,anchors);
   const unlabeled=anchors.length&&!anchors.some(a=>a.test(whole));
   return tests.map(({anchor,terms},i)=>{
     const values=anchor&&!(unlabeled&&id[0]==='o')?byRole.get(anchor):[whole];
     if(id==='n26'&&i===3)return !/nur (?:zu|wahrend).*offnungszeiten|nicht jederzeit|an offnungszeiten gebunden(?!.*nicht)/.test(whole.replace(/nicht an offnungszeiten gebunden/g,'jederzeit'))&&terms.every(t=>t.test(whole));
     if(id==='n21'&&i===0&&/original (?:nicht aufbewahren|wegwerfen|vernichten|entsorgen)/.test(whole))return false;
     if((id==='o2'||id==='n59')&&i===1){
       if(!/\b(?:fagg|gesetz)\b/.test(whole))return /\b(?:nein|gilt nicht|greift nicht|nicht anwendbar|kein rucktrittsrecht)\b/.test(whole);
       return /(?:fagg|gesetz)\b(?: (?:gilt|findet|ist|greift|kommt|trifft|besteht|hier|da|dort|dafur|also|in diesem fall|deshalb|daher|grundsatzlich|bei b2b|fur b2b|fur unternehmen|auf b2b)){0,6} (?:nicht|kein\w*|ausgeschlossen|entfall\w*)\b|\b(?:kein\w*|ohne|nicht (?:das|dem)|gilt nicht das) (?:fagg|gesetz)|\bnein\b/.test(whole);
     }
     if(id==='o6'&&/beliebig|unbegrenzt|jede abweichung|unublich/.test(whole))return false;
     if(id==='o8'&&/verkaufer (?:ist|bleibt) nicht|gehort (?:dem )?kaufer/.test(whole))return false;
     if(id==='o15'&&/nichts|kostenlos|gratis|keine? (?:kosten|zahlung)/.test(whole))return false;
     if((id==='o2'||id==='n59')&&/\bb2c\b/.test(whole)&&!/(?:nicht|kein) b2c/.test(whole))return false;
     if(id==='o25'&&/^(?:der )?vorstand (?:und )?(?:der )?aufsichtsrat$/.test(whole))return true;
     return values.some(s=>terms.every(t=>t.test(s)&&!denied(id,i,s,t)));
   });
 }
 return (response,e)=>{
   const config=prep(e);
   if(!config)return null;
   const input=normal(response.replace(/\r?\n/g,';'));
   const onlyPrompt=[e.question,e.prompt38].some(q=>q&&words(input)===words(normal(q)));
   const found=evaluate(e,config,input);
   if(!onlyPrompt&&found.includes(false)){
     const fixed=correct(input,config.dictionary);
     if(fixed!==input)evaluate(e,config,fixed).forEach((value,i)=>{if(value)found[i]=true});
   }
   const yes=[],no=[];
   e.criteria.forEach(([,label],i)=>(!onlyPrompt&&found[i]?yes:no).push(label));
   return {yes,no,ok:e.prompt38?yes.length>=3:!no.length};
 };
})();
function gradeQuestion(response,page){
  if(!page.entry.type){
    if(window.studio?.learned39?.(page.entry,response))return {...gradeQuestion39(response,page),ok:true};
  }
  return gradeQuestion39(response,page);
}
function gradeQuestion39(response,page){
  if(!page.entry.type){
    const checked=language33(response,page.entry);
    if(checked)return checked;
  }
  if(page.entry.auto32)return check32(response,page.entry);
  const e=page.entry,yes=[],no=[];
  if(e.type==='match'){
    const choices=response.split('|');
    e.pairs.forEach(([a,b],i)=>(choices[i]===b?yes:no).push(a+' → '+b));
  }else if(e.type==='pick'){
    (response===e.options[0]?yes:no).push(e.options[0]+' – '+e.hint);
  }else{
    const variants=quizText(response);
    for(const [test,hint] of e.criteria)(variants.some(v=>test.test(v))?yes:no).push(hint);
  }
  return {yes,no,ok:no.length===0};
}
function displayResult(response,record){
  const page=quizHistory[quizPosition],e=page.entry;
  const learned=window.studio?.learned39?.(e,response);
  const {yes,no,ok}=gradeQuestion(response,page);
  if(!page.graded)page.partial39=yes.length;
  $('reviseAnswer').hidden=ok||!!e.type;
  if(e.type==='pick'){
    document.querySelectorAll('#answer-options .pick-option').forEach((row,i)=>{
      const state=page.options[i]===e.options[0]?'right':page.options[i]===response?'wrong':'';
      row.dataset.result=state;
      row.querySelector('.letter').textContent=state==='right'?'✓':state?'×':i+1;
    });
  }
  if(e.type==='match'){
    const selected=response.split('|');
    document.querySelectorAll('#answer-options select').forEach((select,i)=>{
      select.dataset.result=selected[i]===e.pairs[i][1]?'right':'wrong';
    });
  }
  const box=(label,cls,items)=>items.length?'<div class="feedback '+cls+'"><b>'+label+'</b><ul>'+items.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul></div>':'';
  $('quiz-answer').innerHTML=e.auto32?feedback32(e,yes):box(e.type?'Richtig':'Erkannte Kernpunkte','right',yes)+
    box(e.type?'So stimmt es':'Noch ergänzen oder prüfen',e.type?'wrong':'missing',no)+
    (!e.type?'<small>Kleine Tippfehler sind okay. Die Stichwortprüfung kann freie Formulierungen und Verneinungen übersehen.</small>':'')+
    (record&&page.graded?'<small>Für den Lernstand zählt dein erster Versuch.</small>':'');
  if(learned)$('quiz-answer').insertAdjacentHTML('afterbegin','<p class="confirmed39">Deine gespeicherte Formulierung zählt als richtig. Unten siehst du den automatischen Vergleich.</p>');
  if(record&&page.graded&&!page.self31&&!quizHistory.slice(quizPosition+1).some(q=>q.entry===e)){
    scheduleReview(e,!ok);
    page.ended=ok&&quizPosition===quizHistory.length-1&&!quizQueue.length&&!retryList().length&&!sprintEnd;
    $('quiz-next').textContent=page.ended?'Neue Runde':'Nächste Frage →';
    $('quiz-status').textContent=ok?'Jetzt richtig.':'Die Frage kommt am Ende der Runde noch einmal.';
  }
  if(record&&!page.graded){
    window.studio?.rounds?.remember(page);
    window.studio?.result(e,response,yes,ok?[]:no);
    page.graded=true;
    page.ok=ok;
    if(sprintEnd)sprintResults.push(ok);
    logResult(e,ok);
    scheduleReview(e,!ok);
    if(!sprintEnd&&quizPosition===quizHistory.length-1&&!quizQueue.length&&roundData().checked.length<roundData().total){
      $('quiz-status').textContent='Es sind noch Fragen offen. Wähle eine Nummer zum Weiterüben.';
    }else if(!ok)$('quiz-status').textContent='Die Frage kommt am Ende der Runde noch einmal.';
    else if(!quizQueue.length&&quizPosition===quizHistory.length-1&&!sprintEnd){
      const n=retryList().length;
      $('quiz-status').textContent=n?'Als Nächstes wiederholst du '+n+(n===1?' Frage.':' Fragen.'):'Runde geschafft. Keine Wiederholungen mehr offen.';
      if(!n&&roundData().checked.length===roundData().total){page.ended=true;$('quiz-next').textContent='Neue Runde'}
    }
  }
  quizSolution.hidden=false;
  updateQuizProgress();
  if(record){
    if((!sprintEnd&&((quizPosition===quizHistory.length-1&&!quizQueue.length)||window.studio?.rounds?.allScored()))||!$('round-summary').hidden)showRoundSummary();
  }
}
const fmtTime=ms=>Math.floor(Math.ceil(ms/1000)/60)+':'+String(Math.ceil(ms/1000)%60).padStart(2,'0');
let sprintEnd=0;
const sprintResults=[];
function startSprint(scope='all'){
  if(!sprintEnd){
    window.studio?.rounds?.startTimed();
    sprintEnd=Date.now()+600000;
    roundTopics.clear();sprintResults.length=0;
    quizTopic.value=scope;switchTopic(true);
    $('sprint-bar').hidden=false;
    syncQuizReview();
    tickClocks();
  }
  refreshDashboard();quiz.showModal();
}
function endSprint(){
  if(!sprintEnd)return;
  sprintEnd=0;
  $('length-setting').hidden=false;
  $('sprint-bar').hidden=true;
  const limit=Number($('round-size').value);
  if(limit){const left=Math.max(0,limit-quizHistory.length);quizQueue=left?quizQueue.slice(-left):[]}
  roundTopics.clear();syncQuizReview();
  const checked=sprintResults;
  updateQuizProgress();showRoundSummary(true);
  $('quiz-status').textContent='Runde beendet · '+checked.filter(Boolean).length+' von '+checked.length+' beim ersten Versuch richtig. Du kannst jetzt ohne Zeitlimit weiterüben.';
  refreshDashboard();
}
function tickClocks(){
  if(sprintEnd){
    if(Date.now()>=sprintEnd)endSprint();
    else { $('sprint-time').textContent='Kurzrunde · '+fmtTime(sprintEnd-Date.now()); $('quiz-progress').value=Math.max(0,1-(sprintEnd-Date.now())/600000) }
  }
  if(examClock?.end&&!examClock.done){
    const left=examClock.end-Date.now();
    if(left<=0)finishExam();
    else $('exam-time').textContent='Restzeit '+fmtTime(left);
  }
}

const roundSize=$('round-size');
for(const selector of [quizTopic,roundSize]){
  selector.addEventListener('change',()=>{
    if(!quiz.open||!window.matchMedia('(pointer:fine)').matches)return;
    $('quiz-question').tabIndex=-1;
    $('quiz-question').focus({preventScroll:true});
  });
}
function clearChoiceFeedback(){
  for(const item of $('answer-options').querySelectorAll('[data-result]'))delete item.dataset.result;
  $('answer-options').querySelectorAll('.letter').forEach((el,i)=>el.textContent=i+1);
}
function quickFive(){
  if(!sprintEnd){
    roundSize.value='5';
    roundTopics.clear();
    quizTopic.value='all';
    switchTopic(true);
  }
  quiz.showModal();
}
roundSize.onchange=()=>{
  // Behalte Eingaben und bereits geöffnete Fragen, passe nur den restlichen Stapel an.
  roundTopics.clear();
  const page=quizHistory[quizPosition];
  if(!page||page.retry||page.ended||page.roundStart!==quizHistory.at(-1)?.roundStart){
    switchTopic(true);return;
  }
  const seen=new Set(quizHistory.slice(page.roundStart).map(x=>x.entry));
  const size=+roundSize.value;
  if(size&&size<seen.size){switchTopic(true);return}
  const choice=quizTopic.value;
  const pool=(window.studio?.rounds?.pool(page)||createQueue(choice,0)).filter(e=>!seen.has(e));
  const left=size?size-seen.size:pool.length;
  quizQueue=pool.slice(Math.max(0,pool.length-left));
  hideRoundSummary();
  $('quiz-status').textContent='';
  updateQuizProgress();
};
quiz.addEventListener('keydown',event=>{
  if(event.isComposing||event.repeat||event.altKey)return;
  if((event.ctrlKey||event.metaKey)&&event.key==='Enter'){
    event.preventDefault();
    (quizSolution.hidden?quizReveal:$('quiz-next')).click();
    return;
  }
  if(event.ctrlKey||event.metaKey||event.shiftKey||event.target.matches('select,textarea,input:not([type=radio])'))return;
  if(currentQuestion.type==='pick'&&/^[1-4]$/.test(event.key)){
    const input=$('answer-options').querySelectorAll('input')[+event.key-1];
    if(input){event.preventDefault();input.click();input.focus({preventScroll:true})}
  }
});
function showInsights(){
  const stats=list=>{
    const checked=list.filter(e=>statFor(e));
    const right=checked.filter(e=>statFor(e).run>0).length;
    return {checked:checked.length,right,miss:checked.length-right,unseen:list.length-checked.length};
  };
  const overall=stats(quizEntries);
  const root=$('report');
  root.innerHTML=`<div class="report-total">${progressRing(overall.checked,quizEntries.length,'Geübte Fragen')}
    <div><b>${overall.checked} von ${quizEntries.length} geübt</b><small>Pro Frage zählt der erste Versuch beim letzten Üben.</small></div></div>
    <div class="summary-stats">
      <span><b>${overall.right}</b>Richtig</span><span><b>${overall.miss}</b>Unsicher</span><span><b>${overall.unseen}</b>Offen</span>
    </div>
    <div class="report-start">
      ${overall.miss?'<button class="primary" data-start="weak">Gezielt wiederholen</button>':''}
      ${overall.unseen?'<button data-start="unseen">Offene Fragen üben →</button>':''}
    </div>
    ${parts.map(n=>`<section class="tone${n}"><h3>${icon(icons[n],18)} ${shortTitles[n]}</h3>
    ${topics(n).map(s=>{
      const list=quizEntries.filter(e=>e.section===s);
      if(!list.length)return '';
      const {right,miss,unseen}=stats(list);
      return `<button class="chapter-result" data-start="${s.id}">
        <span><strong>${esc(s.title)}</strong><small>${right} richtig · ${miss} unsicher · ${unseen} offen</small></span>
        <span class="result-bar" aria-hidden="true"><i style="width:${right/list.length*100}%"></i><i style="width:${miss/list.length*100}%"></i></span>
        <span>Üben ${icon('more',15)}</span>
      </button>`;
    }).join('')}</section>`).join('')}`;
  root.onclick=event=>{
    const id=event.target.closest('button')?.dataset.start;
    if(id){$('insights').close();practiceChapter(id)}
  };
  $('insights').showModal();
  $('insights').scrollTop=0;
}
function roundLinks(first,seen){
  const nav=document.createElement('div');
  nav.className='round-links';
  for(let i=first;i<first+seen;i++){
    const step=quizHistory[i],btn=document.createElement('button');
    const status=step.graded?(step.ok?'Richtig':'Noch unsicher'):'Offen';
    btn.dataset.state=step.graded?(step.ok?'ok':'miss'):'open';
    btn.textContent=(i-first+1)+(step.graded?(step.ok?' ✓':' ×'):'');
    btn.title=step.entry.question;
    btn.setAttribute('aria-label','Frage '+(i-first+1)+' · '+status+' · '+btn.title);
    if(i===quizPosition)btn.setAttribute('aria-current','step');
    btn.onclick=()=>{
      saveQuizAnswer();quizPosition=i;showQuizQuestion();focusAnswer();
    };
    nav.append(btn);
  }
  return nav;
}

function createQueue(choice,limit=Number(roundSize.value)){
  const filtered=quizEntries.filter(e=>choice==='open32'&&e.auto32||choice==='new'&&e.added||choice==='unseen'&&!statFor(e)||choice==='free'&&!e.type||choice==='assign'&&e.type==='match'||choice==='select'&&e.type==='pick'||choice==='all'||choice==='part-'+e.section.n||choice===e.section.id||
    (choice==='review'&&quizReview.has(reviewKey(e)))||(choice==='weak'&&priority(e)>=3));
  const stack=shuffle(filtered.filter(e=>$('level').value==='all'||levelOf(e)===$('level').value)).sort((a,b)=>priority(a)-priority(b));
  const size=sprintEnd?0:limit;
  if(['all','new','unseen'].includes(choice)){
    const partsLeft=parts.map(n=>stack.filter(e=>e.section.n===n)),mixed=[];
    while(partsLeft.some(list=>list.length)){
      const byNeed=shuffle([...partsLeft]).sort((a,b)=>(b.length?priority(b.at(-1)):0)-(a.length?priority(a.at(-1)):0));
      for(const list of byNeed)if(list.length)mixed.push(list.pop());
    }
    return mixed.slice(0,size||mixed.length).reverse();
  }
  return size?stack.slice(-size):stack;
}

// Für Freitext im Prüfungsmodus werden die Punkte nach dem Vergleich selbst vergeben.
let examClock=null;
const clockKey=()=>examKey()+'-clock';
function storeExamClock(){
  try{sessionStorage.setItem(clockKey(),JSON.stringify(examClock))}
  catch{$('exam-time').textContent='Speichern bis zum Neuladen nicht möglich.'}
}
function setExamControls(){
  const running=examClock?.end&&!examClock.done;
  examMode.disabled=!!running;
  $('exam-start').hidden=!!examClock;
  $('exam-time').textContent=examClock?.done?'Abgegeben':'';
  $('exam-time').hidden=!running;
  examDialog.classList.toggle('timed',!!running);
  $('exam-submit').hidden=!!examClock?.done;
  for(const {response} of activeExamTasks)response.readOnly=!!examClock?.done;
}
function recoverClock(){
  try{examClock=JSON.parse(sessionStorage.getItem(clockKey())||'null')}catch{examClock=null}
  setExamControls();
  if(examClock?.done)finishExam(false);
  else tickClocks();
}
function startExam(){
  if(activeExamTasks.some(x=>x.response.value.trim())&&!confirm('Für den Prüfungsmodus werden die Antworten dieser Übung geleert. Neu starten?'))return;
  for(const {response} of activeExamTasks)response.value='';
  examTasks.dispatchEvent(new Event('input'));
  examClock={end:Date.now()+(examMode.value==='all'?50:15)*60000,ratings:{},done:false};
  storeExamClock();setExamControls();tickClocks();
  activeExamTasks[0].response.focus();
}
function finishExam(focus=true){
  if(examClock){examClock.done=true;storeExamClock();setExamControls()}
  const ratings=examClock?.ratings||{};
  const list=document.createElement('ol');
  const scores=activeExamTasks.map(({task,response},i)=>{
    const item=document.createElement('li'),raw=response.value.trim();
    item.innerHTML='<b>'+esc(task.question)+'</b><p>Deine Antwort · '+esc(raw||'Offen gelassen')+'</p><p>'+esc(task.solution)+'</p>';
    let points=0;
    if(!raw){
      item.insertAdjacentHTML('beforeend','<b class="bad">'+points+' / 2 Punkte</b>');
    }else{
      const select=document.createElement('select');
      select.setAttribute('aria-label','Selbstbewertung für Aufgabe '+(i+1));
      select.innerHTML='<option value="">Antwort selbst bewerten …</option><option value="0">0 · Falsch</option><option value="1">1 · Teilweise richtig</option><option value="2">2 · Vollständig richtig</option>';
      select.value=ratings[i]??'';
      points=select.value===''?null:Number(select.value);
      select.onchange=()=>{
        scores[i]=select.value===''?null:Number(select.value);
        ratings[i]=select.value;
        if(examClock)storeExamClock();
        summarize();
      };
      item.append(select);
    }
    list.append(item);return points;
  });
  const result=document.createElement('div'),heading=document.createElement('h3');
  function summarize(){
    const total=scores.length*2,earned=scores.reduce((a,b)=>a+(b||0),0),ratio=earned/total;
    const grade=ratio>=.9?1:ratio>=.8?2:ratio>=.65?3:ratio>=.5?4:5;
    const pending=scores.filter(n=>n===null).length;
    const caption=pending?'Noch '+pending+(pending===1?' Antwort':' Antworten')+' selbst bewerten':earned+' / '+total+' Punkte · Übungsnote '+grade;
    if(!pending&&total)window.studio?.exam39?.(examClock?.end||(result.key39??=Date.now()),'Probe-Schularbeit',earned,total,'Note '+grade);
    result.className='exam-breakdown';
    result.innerHTML=(pending?'':progressRing(earned,total,'Erreichte Punkte'))+'<div><b>'+esc(caption)+'</b><small>Eigener Übungsschlüssel ab 90 / 80 / 65 / 50 % für 1 / 2 / 3 / 4.</small></div>';

  }
  summarize();
  heading.textContent='Auswertung';
  examResult.replaceChildren(heading,result,list);reviewExam(scores,list);
  if(focus&&examDialog.open){heading.tabIndex=-1;heading.focus();heading.scrollIntoView({block:'start'})}
}
function initTimers(){
  $('exam-start').onclick=startExam;
  $('end-sprint').onclick=endSprint;
  $('exam-form').onsubmit=event=>{event.preventDefault();if(allowSubmit())finishExam()};
  const clear=$('exam-clear');
  clear.onclick=()=>{
    if((examClock||activeExamTasks.some(t=>t.response.value))&&!confirm('Diese Übung samt Antworten zurücksetzen?'))return;
    try{sessionStorage.removeItem(examKey()+"-flags");sessionStorage.removeItem(examKey());sessionStorage.removeItem(clockKey())}catch{}
    examClock=null;renderExam();
  };
  for(const key of ['all','0','1','2']){
    try{
      const old=JSON.parse(sessionStorage.getItem('bvw-exam-draft-v2-'+key+'-clock'));
      if(old?.end&&!old.done){examMode.value=key;renderExam();break}
    }catch{}
  }
  setInterval(tickClocks,500);
  document.addEventListener('visibilitychange',tickClocks);
}
const savedCards=new Set(readLocal('bvw-cards',[]));
let deck=[],cardPos=0;
function resetCards(){
  const pick=$('card-topic').value;
  deck=pick==='mine'?window.studio.cards():shuffle(lexRows.filter(r=>pick==='all'||pick==='saved'&&savedCards.has(r.heading)||Number(pick)===r.section.n));
  cardPos=0;showCard();
}
function showCard(){
  const card=deck[cardPos],total=deck.length;
  $('card-count').textContent=card?'Karte '+(cardPos+1)+' von '+total+' · '+card.section.title:'';
  $('card-term').textContent=card?.heading||'Noch keine Karten gemerkt';
  $('card-text').textContent=card?.short||'';
  $('card-example').textContent=card?.detail||'';
  $('card-more').open=false;
  $('card-back').hidden=true;
  $('card-flip').textContent='Antwort zeigen';
  $('card-save').textContent=card&&savedCards.has(card.heading)?'Aus Auswahl entfernen':'Karte merken';
  $('card-prev').disabled=!cardPos;
  $('card-next').disabled=cardPos+1>=total;
  $('card-save').disabled=$('card-flip').disabled=!card;
  $('card-save').hidden=$('card-topic').value==='mine';
}
function showCards(){
  if(!deck.length)resetCards();
  $('cards').showModal();
}
function initCards(){
  $('card-topic').onchange=resetCards;
  $('card-mix').onclick=resetCards;
  $('card-next').onclick=()=>{cardPos++;showCard()};
  $('card-prev').onclick=()=>{cardPos--;showCard()};
  $('card-flip').onclick=()=>{
    const back=$('card-back');back.hidden=!back.hidden;
    $('card-flip').textContent=back.hidden?'Antwort zeigen':'Antwort verdecken';
  };
  $('card-save').onclick=()=>{
    const term=deck[cardPos].heading;
    if(savedCards.has(term))savedCards.delete(term);else savedCards.add(term);
    persist('bvw-cards',[...savedCards]);
    if($('card-topic').value==='saved'){
      deck.splice(cardPos,1);cardPos=Math.max(0,Math.min(deck.length-1,cardPos));
    }
    showCard();
  };
}
const abbrevs='FM-GwG EVI GISA ABGB UGB KSchG FAGG VGG ECG PHG VKrG AGB B2B B2C C2C OG KG GmbH AG GesbR FlexKapG e.U. KöSt KESt ESt USt BWG FMA EZB EBA EURIBOR ETF KGV SRI BIB ppa. i.V.'.split(' ');
function showGlossary(id='',onlyAbbreviations=!id){
  const filter=$('dictionary-search'),abbr=$('dictionary-short');
  abbr.checked=onlyAbbreviations;filter.value='';
  $('dictionary-title').textContent=id?'Begriffe im Kapitel':'Begriffe und Abkürzungen';
  function draw(){
    const k=lexKey(filter.value);
    const rows=lexRows.filter(r=>(!id||r.section.id===id)&&(!abbr.checked||r.aliases.some(a=>abbrevs.includes(a)))&&r.aliases.some(a=>lexKey(a).includes(k)));
    $('dictionary-list').replaceChildren();
    for(const row of rows.sort((a,b)=>a.heading.localeCompare(b.heading,'de'))){
      const label=abbr.checked?row.aliases.find(a=>abbrevs.includes(a)):row.heading;
      const button=document.createElement('button');
      button.innerHTML='<b>'+esc(label)+'</b><span>'+esc(row.short)+'</span>'+icon('more',16);
      button.onclick=()=>{$('dictionary').close();openAsk(row.section,label)};
      $('dictionary-list').append(button);
    }
    if(!rows.length)$('dictionary-list').textContent='Keine Treffer. Versuche ein anderes Wort oder ändere den Filter.';
    $('dictionary-list').scrollTop=0;
  }
  filter.oninput=abbr.onchange=draw;
  draw();$('dictionary').showModal();
}

// Zusatzmaterial bleibt zugeklappt, bis es ausdrücklich aufgerufen wird.
const folded=new Set('s4ba1 s5ba1 s9ba0 s6ba3 s7ba1 s8ba6 s8ba8 s22ba0 s10ba4 s11ba4 s14ba2 s15ba0 s16ba0 s20ba2 s23ba1 s24ba0 s24ba1'.split(' '));
const examples={
  s8ba7:/Beispiel für eine Mängelrüge.+/,
  s14ba3:/„Wolke 7.+?der Betrieb\./,
  s23ba2:/Du kaufst.+?Steuern\./,
  s23ba5:/Hält ein Fonds.+?möglich\./
};
const pitfalls={
  s3:'Entscheidend ist der Zweck des Kaufs. Auch ein Unternehmer kann privat einkaufen.',
  s4:'Eine Anfrage ist noch kein Angebot. Wer den angebotenen Preis ändert, macht selbst ein neues Angebot.',
  s9:'Berechne Skonto erst nach dem Rabatt. Addiere die Bezugskosten am Schluss.',
  s6:'Besitz bedeutet, dass du die Ware hast. Eigentum bedeutet, dass sie dir gehört.',
  s7:'Ein Datum allein macht die Lieferung noch nicht zum Fixgeschäft.',
  s8:'Eine falsch übernommene Stückzahl ist ein sachlicher Fehler, selbst wenn die Multiplikation stimmt.',
  s10:'Eine automatische Bestellbestätigung kann bloß den Eingang melden. Lies den genauen Wortlaut.',
  s11:'Die Frist für die Rücksendung beginnt mit der Rücktrittserklärung. Verwechsle sie nicht mit der Frist für den Rücktritt.',
  s14:'Die Firma ist der eingetragene Name. Das Unternehmen ist die wirtschaftliche Organisation.',
  s15:'Ein Prokurist darf grundsätzlich einen Kredit aufnehmen. Für einen Grundstücksverkauf braucht er eine besondere Ermächtigung.',
  s16:'Bei solidarischer Haftung kann ein Gläubiger von einer einzigen Person die ganze offene Summe verlangen.',
  s17:'Bei der KG immer zuerst die Rolle prüfen. Für Komplementär und Kommanditist gelten verschiedene Haftungsregeln.',
  s20:'Denk aus Sicht der Bank. Das Geld auf deinem Sparkonto schuldet die Bank dir.',
  s21:'Kreditfähigkeit ist eine rechtliche Frage. Kreditwürdigkeit betrifft das Können und Wollen der Rückzahlung.',
  s22:'Ein hoher Ertrag allein bedeutet noch keinen Kaufkraftgewinn. Vergleiche ihn mit der Inflation.',
  s23:'Für den Kupon rechnest du mit dem Nennwert, auch wenn der Börsenkurs abweicht.'
};
const unfold=(label,inside,cls='example',id='')=>'<details class="opt '+cls+'" '+(id?'id="'+id+'"':'')+'><summary>'+esc(label)+'</summary>'+inside+'</details>';
function noteLabel(id,entry){
  return entry.title;
}
function noteMarkup(s,entry,j){
  const id=s.id+'ba'+j;
  const source=entry.source?'<p class="source-note">'+esc(entry.source)+'</p>':'';
  const para=t=>entry.points?learningList(t):'<p>'+esc(t.trim()).replaceAll('\n','<br>')+'</p>';
  if(folded.has(id)){
    const answers={
      s24ba0:'1. Das Hotel kauft für den Betrieb. Bei B2B gilt das FAGG nicht.\n2. Der Lieferant darf den ganzen Betrag von einem einzigen OG-Gesellschafter verlangen.',
      s24ba1:'1. Pönale ist eine Vertragsstrafe. Reugeld erlaubt den vereinbarten Rücktritt.\n2. Für den Kredit braucht der Handlungsbevollmächtigte eine besondere Ermächtigung.\n3. Angebot und Nachfrage bestimmen den Aktienkurs. Gewinne, Zinsen und Nachrichten wirken darauf ein.'
    };
    return unfold(entry.title,para(entry.text)+(answers[id]?unfold('Lösungen anzeigen',para(answers[id])):'')+source,'example target',id);
  }
  const piece=examples[id]&&entry.text.match(examples[id])?.[0];
  const body=piece?para(entry.text.replace(piece,'').trim())+unfold('Beispiel ansehen',para(piece),'example',id+'-example'):para(entry.text);
  if(entry.inline)return '<section class="study-note target inline-law" id="'+id+'">'+body+source+'</section>';
  const label=noteLabel(id,entry);
  return '<section class="study-note target" id="'+id+'"><h3>'+esc(label)+'</h3>'+body+source+'</section>';
}
function learningList(text,id=''){
  return '<ul class="learning-list target"'+(id?' id="'+id+'"':'')+'>'+text.split('\n').map(line=>{
    const i=line.indexOf(' – ');
    const content=i>0&&i<56?'<strong>'+esc(line.slice(0,i))+'</strong>'+esc(line.slice(i)):esc(line);
    return '<li>'+content+'</li>';
  }).join('')+'</ul>';
}
// Lesereihenfolge und Menü teilen sich dieselben stabilen Sprungziele.
const optionalLabels={
  s3:'VGG und Kreditvergleich',
  s4:'Bindungsdauer, Altersgrenzen und Bestellung',
  s5:'Mengen und Preise im Detail',
  s7:'Lieferort, Versandkosten und Risiko',
  s8:'Deckungskauf, Produkthaftung, Beweislast und Mahnung',
  s10:'Impressum und Bestellablauf',
  s11:'Sonderfälle, Fristen und Rückzahlung',
  s14:'Eintragung, Gewerbe und Gründung',
  s15:'Vergleichstabelle, Geschäftsführung und Vertretung',
  s16:'FlexCo, Steuern und weitere Rechtsformen',
  s17:'Steuern und Tipps zum Vergleichen',
  s20:'Bankgarantie, Leasing und Effektengeschäft',
  s21:'Rating und Zinssätze',
  s22:'Zwei Grafiken zum magischen Dreieck, Kaufkraft und Anlagepyramide',
  s23:'Fondsrechnung, Zinswippe und Aktienarten'
};
function lessonItems(s){
  const blocks=s.blocks.map((b,i)=>{
    const id=s.id+'b'+i;
    return {id:id+"-title",label:b.heading,render:()=>readerBlock(b,id)};
  });
  const notes=(s.additions||[]).map((entry,i)=>({
    id:s.id+'ba'+i,label:entry.title,render:()=>noteMarkup(s,entry,i)
  }));
  const item=k=>k.startsWith('a')?notes[k.slice(1)]:blocks[k];
  const ordered=s.layout?s.layout.map(item):[...blocks,...notes];
  if(!s.deep?.length)return ordered;
  const optional=new Set(s.deep.map(item));
  const id=s.id+'bplus';
  return [...ordered.filter(x=>!optional.has(x)),{
    id,label:'Zusatzwissen',
    render:()=>`<details class="deeper" id="${id}">
        <summary>${icon('book',20)}<span><b>Zusatzwissen</b><small>${esc(optionalLabels[s.id])}</small></span>${icon('plus',18)}</summary>
        <div class="more-material">${ordered.filter(x=>optional.has(x)).map(x=>x.render()).join('')}</div>
      </details>`
  }];
}
function readerBlock(b,id){
  const title=b.heading?'<h3 class="subheading" id="'+id+'-title">'+esc(b.heading)+'</h3>':'';
  if(['s11b3','s16b11','s23b7'].includes(id))return '<div class="optional-reading">'+block(b,id)+'</div>';
  const link=id==='s23b4'?'<button class="related" onclick="go(2,&quot;s16b8-title&quot;)">Aktionärsrechte in Lernteil 2 →</button>':'';
  return title+block(b,id)+link;
}
const readerKey='bvw-reader-v1',reader=readLocal(readerKey,{size:17,spacing:1.75,notes:{},highlights:[]});
function updateReader(){
  document.documentElement.style.setProperty('--reading-size',reader.size+'px');
  document.documentElement.style.setProperty('--reading-space',reader.spacing);
  $('font-value').textContent=reader.size+' px';
  $('line-height').value=reader.spacing;
  $('font-down').disabled=reader.size<=15;$('font-up').disabled=reader.size>=23;
}
function readerMenu(s){
  if(s.src)return '';
  return '<div class="read-tools"><button onclick="showNotes(\''+s.id+'\')">'+icon('file',16)+' <span id="notelabel-'+s.id+'">'+(reader.notes[s.id]?'Meine Notiz':'Notiz')+'</span></button>'+
    (lexRows.some(r=>r.section===s)?'<button onclick="showGlossary(\''+s.id+'\')">'+icon('book',16)+' Begriffe</button>':'')+
    '<button onclick="$(\'read-settings\').showModal()" title="Schriftgröße und Zeilenabstand" aria-label="Lesemodus">Aa</button></div>';
}
let editingNote;
function showNotes(id){
  editingNote=id;
  $('note-heading').textContent=chapter(id).title;
  $('chapter-note').value=reader.notes[id]||'';
  const marks=$('saved-marks');
  marks.replaceChildren();
  reader.highlights.forEach((m,i)=>{
    if(!m.id.startsWith(id+'b'))return;
    const line=document.createElement('div'),jump=document.createElement('button'),remove=document.createElement('button');
    jump.textContent=m.text;remove.textContent='Entfernen';
    jump.onclick=()=>{
      $('notes').close();
      go(chapter(id).n,m.id);
      requestAnimationFrame(()=>{
        const el=main.querySelector('[data-stripe="'+i+'"]');
        if(!el)return;
        for(let d=el.closest('details');d;d=d.parentElement.closest('details'))d.open=true;
        el.scrollIntoView({block:'center'});
      });
    };
    remove.onclick=()=>{
      window.studio?.undoable(reader.highlights[i]);reader.highlights.splice(i,1);persist(readerKey,reader);paintMarks();
      saveNote();showNotes(id);
    };
    line.append(jump,remove);marks.append(line);
  });
  if(!marks.childElementCount)marks.textContent='Markiere eine Textstelle im Kapitel und wähle „Markieren“.';
  if(!$('notes').open)$('notes').showModal();
}
function saveNote(){
  if(!editingNote)return;
  reader.notes[editingNote]=$('chapter-note').value;
  persist(readerKey,reader);
  const label=$('notelabel-'+editingNote);
  if(label)label.textContent=reader.notes[editingNote]?'Meine Notiz':'Notiz';
  $('note-save-status').textContent=memoryOnly?'Nur in dieser Sitzung gespeichert.':'In diesem Browser gespeichert.';
}
function selectedPassage(range,start,end){
  const root=start.closest('.target[id],.opt[id]');
  if(!root||!root.contains(end)||!root.closest('.paper')||!/^s\d+b/.test(root.id)||root.matches('td,figure,.source-entry'))return;
  const before=range.cloneRange();before.selectNodeContents(root);before.setEnd(range.startContainer,range.startOffset);
  const offset=before.toString().length;
  return {id:root.id,offset,text:range.toString()};
}
function paintMarks(){
  for(const stripe of main.querySelectorAll('[data-stripe]'))stripe.replaceWith(...stripe.childNodes);
  reader.highlights.forEach(({id,offset,text},i)=>{
    const root=$(id);
    if(!root||!text)return;
    const full=root.textContent;
    if(full.slice(offset,offset+text.length)!==text){
      offset=full.indexOf(text);
      if(offset<0||offset!==full.lastIndexOf(text))return;
    }
    const walk=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),runs=[];
    let pos=0;
    while(walk.nextNode()){
      const node=walk.currentNode,next=pos+node.length;
      if(next>offset&&pos<offset+text.length&&node.length)runs.push([node,Math.max(offset-pos,0),Math.min(offset+text.length-pos,node.length)]);
      pos=next;
    }
    for(const [node,from,to] of runs){
      const r=new Range();r.setStart(node,from);r.setEnd(node,to);
      const stripe=document.createElement('span');stripe.dataset.stripe=i;stripe.dataset.ink=reader.highlights[i].ink||'chapter';r.surroundContents(stripe);
    }
  });
}
function initReader(){
  updateReader();
  $('chapter-note').oninput=saveNote;
  $('notes').onclose=()=>{editingNote=null;$('note-save-status').textContent=''};
  $('line-height').onchange=()=>{reader.spacing=Number($('line-height').value);updateReader();persist(readerKey,reader)};
  for(const step of [-1,1])$(step===1?'font-up':'font-down').onclick=()=>{
    reader.size+=step;updateReader();persist(readerKey,reader);
  };
  $('mark-selection').onclick=()=>{
    const m=markedTerm?.passage;
    if(!m)return;
    const match=reader.highlights.findIndex(x=>x.id===m.id&&x.offset===m.offset&&x.text===m.text);
    if(match>=0){window.studio?.undoable(reader.highlights[match]);reader.highlights.splice(match,1)}
    else reader.highlights.push({...m,ink:window.studio?.ink()||'chapter'});
    persist(readerKey,reader);notifyStudy(match>=0?"Markierung entfernt":"Text markiert");dismissSelection();getSelection().removeAllRanges();paintMarks();
  };
}



function initSearchHint(){
  const narrow=matchMedia('(max-width:1060px)');
  const searchHint=()=>q.placeholder=narrow.matches?'Suchen …':'Lernstoff durchsuchen …';
  searchHint();narrow.addEventListener('change',searchHint);
}
function showTarget(el){
  for(let d=el.closest('details');d;d=d.parentElement.closest('details')){
    d.classList.add('requested');d.open=true;
  }
}



// Gemeinsame Anzeige für Kapitel, Übungen und Prüfung.
function progressRing(count,total,description){
  const value=total>=100?Math.round(count*1000/total)/10:total?percent(count,total):0;
  const label=String(value).replace('.',',');
  return '<span class="progress-ring" role="img" aria-label="'+esc(description)+' · '+label+' %">'+
    '<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="28"/>'+
    '<circle class="ring-value" cx="32" cy="32" r="28" pathLength="100" stroke-dasharray="'+value+' 100" opacity="'+(value?1:0)+'"/></svg>'+
    '<b>'+label+'<small>%</small></b></span>';
}
const chapterSymbols={s3:'scales',s4:'pen',s5:'list',s6:'file',s7:'parcel',s8:'warning',s9:'file',s10:'cart',s11:'shield',s14:'firm',s15:'key',s16:'people',s17:'grid',s20:'bank',s21:'calculator',s22:'triangle',s23:'chart',s24:'quiz'};
function chapterIcon(s){
  if(completed.has(s.id))return '<span class="nav-check" aria-label="Gelernt">'+icon('check',13)+'</span>';
  return icon(chapterSymbols[s.id]||'file',16);
}
const wideScreen=matchMedia('(min-width:851px)');
let railHidden=readLocal('bvw-menu-hidden',false)===true;
let focusReading=false;
function syncReaderChrome(){
  const reading=view==='read';
  document.body.classList.toggle('rail-hidden',wideScreen.matches&&railHidden);
  document.body.classList.toggle('reading-focus',reading&&focusReading);
  const expanded=reading&&!focusReading&&(wideScreen.matches?!railHidden:nav.classList.contains('open'));
  $('menu').setAttribute('aria-expanded',String(expanded));
  $('menu').title=expanded?'Kapitelmenü einklappen':'Kapitelmenü öffnen';
  const focus=$('focus-toggle');
  focus.setAttribute('aria-pressed',String(focusReading));
  focus.title=focusReading?'Fokus beenden (Esc)':'Fokusmodus';
  focus.setAttribute('aria-label',focus.title);
  $('reading-meter').hidden=!reading;
  document.body.dataset.part=reading?part:'';
}
function keepReadingPosition(action){
  const head=document.querySelector('header');
  const edge=head.getBoundingClientRect().bottom+12;
  const nodes=main.querySelectorAll('article.paper h2,article.paper p,article.paper figure,article.paper .scroll,article.paper .chapter-tools');
  const node=[...nodes].find(n=>n.getBoundingClientRect().bottom>edge);
  const before=node?.getBoundingClientRect().top-edge;
  const top=scrollY;
  action();
  syncReaderChrome();
  if(node&&top>12){
    const shift=node.getBoundingClientRect().top-head.getBoundingClientRect().bottom-12-before;
    scrollBy(0,shift);
  }
  updateReadMeter();
}
function toggleFocus(){
  if(view!=='read')return;
  keepReadingPosition(()=>{
    closeMenu();
    dismissSelection();
    focusReading=!focusReading;
  });
  $('focus-toggle').focus({preventScroll:true});
}
function updateReadMeter(){
  if(view!=='read')return;
  const max=document.documentElement.scrollHeight-innerHeight;
  const portion=max>0?Math.max(0,Math.min(1,scrollY/max)):1;
  $('reading-fill').style.transform='scaleX('+portion+')';
  $('reading-meter').setAttribute('aria-valuenow',String(Math.round(portion*100)));
  updateLocation();
  const label=$(activeId)?.querySelector('h2')?.textContent||shortTitles[part];
  if($('focus-title').textContent!==label)$('focus-title').textContent=label;
}
function initLayout(){
  $('focus-toggle').onclick=toggleFocus;
  wideScreen.addEventListener('change',()=>{closeMenu();syncReaderChrome()});
  new ResizeObserver(updateReadMeter).observe(main);
  window.addEventListener('resize',updateReadMeter);
  $('view-round').onclick=()=>{
    if($('round-summary').hidden)showRoundSummary();
    else hideRoundSummary();
  };
}
function hideRoundSummary(){
  window.studio?.rounds?.hide();
  $('round-summary').hidden=true;
  $('view-round').textContent='Auswertung';
  $('view-round').setAttribute('aria-expanded','false');
}
function roundData(){
  const page=quizHistory[quizPosition];
  const first=page?.roundStart??0;
  const attempts=quizHistory.slice(first).filter(a=>(a.roundStart??0)===first);
  const checked=attempts.filter(x=>x.graded).map(x=>x.ok);
  const remaining=quizHistory.at(-1)?.roundStart===first?quizQueue.length:0;
  return {first,checked,total:attempts.length+remaining,seen:attempts.length};
}
function updateQuizProgress(){
  window.studio?.rounds?.observe();
  const page=quizHistory[quizPosition];
  if(!page)return;
  const {first,total,checked}=roundData();
  const number=quizPosition-first+1;
  const timeLeft=Math.max(0,Math.min(600000,sprintEnd-Date.now()));
  const ratio=sprintEnd?1-timeLeft/600000:number/Math.max(1,total);
  const count=sprintEnd?sprintResults.length:checked.length;
  $('quiz-step').textContent=(sprintEnd?'Kurzrunde':(page.retry?'Wiederholung ':'Frage ')+number+' von '+total)+' · '+count+' geprüft';
  const tracker=$('quiz-steps');
  const brief=!sprintEnd;
  tracker.hidden=!brief;
  $('quiz-progress').hidden=brief;
  tracker.innerHTML=brief?Array.from({length:total},(_,i)=>{
    const step=quizHistory[first+i];
    const state=step?.graded?(step.ok?'pass':'miss'):'';
    return '<button type="button" class="'+state+(i+1===number?' here':'')+'" aria-label="Frage '+(i+1)+' · '+(state==='pass'?'richtig':state?'noch üben':'offen')+'" onclick="chooseQuestion('+i+')">'+(i+1)+'</button>';

  }).join(''):'';
  const currentStep=tracker.querySelector('.here');
  if(currentStep&&tracker.scrollHeight>tracker.clientHeight)tracker.scrollTop=currentStep.offsetTop-tracker.offsetTop-40;
  $('quiz-progress').value=Math.min(1,ratio);
  $('quiz-progress').setAttribute('aria-label',sprintEnd?'Verstrichene Zeit':'Position in der Fragerunde');
  $('quiz').dataset.part=page.entry.section.n;
  $('quiz-topic').querySelector('[value=unseen]').disabled=quizTopic.value!=='unseen'&&quizEntries.every(statFor);
}
function showRoundSummary(finished=false){
  const {first,checked,seen}=roundData();
  const sprint=finished||!!sprintEnd;
  const scores=sprint?sprintResults:checked;
  const right=scores.filter(Boolean).length;
  const open=sprint?0:roundData().total-scores.length;
  const box=$('round-summary');
  box.innerHTML=progressRing(right,scores.length,'Erster Versuch richtig')+
    '<div><b>'+(finished?'Kurzrunde beendet':scores.length?'Dein Ergebnis':'Noch keine Antwort geprüft')+'</b>'+
    '<p><span class="answer-good">'+right+' richtig</span> · <span class="answer-miss">'+(scores.length-right)+' beim ersten Versuch falsch</span>'+(open?' · '+open+' offen':'')+'</p>'+
    '<small>'+(scores.length?'Nur geprüfte Antworten zählen, jeweils der erste Versuch.':'Mit „Antwort prüfen“ nimmst du eine Antwort in die Auswertung auf.')+'</small></div>';
  if(!sprint){
    const details=box.lastElementChild;
    const label=document.createElement('small');
    label.textContent='Wähle eine Nummer, um zur Frage zurückzugehen.';
    details.append(label,roundLinks(first,seen));topicScores(details,first,seen);
  }
  box.classList.toggle('no-scores',scores.length===0);
  box.hidden=false;
  $('view-round').textContent='Ausblenden';
  $('view-round').setAttribute('aria-expanded','true');
  window.studio?.rounds?.draw(box,finished);
  if(quiz.open)box.scrollIntoView({block:'nearest'});
}
function animateQuestion(){
  const card=$('quiz-question').parentElement;
  if(quiz.open&&preferences.motionPref!=='off'&&!matchMedia('(prefers-reduced-motion: reduce)').matches)
    card.animate([{opacity:.55,transform:'translateY(4px)'},{opacity:1,transform:'none'}],{duration:165,easing:'ease-out'});
}


// Die 48 Einträge aus beiden Fragenlisten enthalten acht Wiederholungen.
const wordQuestions=[
  [
    "Wie entsteht ein Kaufvertrag?",
    "s4b0",
    "Wenn Angebot und Annahme übereinstimmen, ist der Kaufvertrag geschlossen. Käufer und Verkäufer sind sich über Ware, Menge und Preis einig."
  ],
  [
    "Was sind AGB?",
    "s6b0",
    "AGB heißt Allgemeine Geschäftsbedingungen. Das sind vorbereitete Regeln, die ein Unternehmen für viele Verträge verwendet."
  ],
  [
    "Was bedeutet Eigentumsvorbehalt?",
    "s6b1",
    "Die Ware bleibt Eigentum des Verkäufers, bis der Käufer alles bezahlt hat."
  ],
  [
    "Was ist der Unterschied zwischen Pönale und Reugeld?",
    "s6b2",
    "Die Pönale ist eine vereinbarte Strafe für eine Vertragsverletzung. Gegen Zahlung des vereinbarten Reugeldes darf man vom Vertrag zurücktreten."
  ],
  [
    "Was ist der Unterschied zwischen Gewährleistung und Garantie?",
    "s8b2",
    "Der Verkäufer haftet gesetzlich für Mängel, die bei der Übergabe schon vorhanden waren. Das ist die Gewährleistung. Die Garantie ist eine freiwillige zusätzliche Zusage."
  ],
  [
    "Was ist Lieferverzug?",
    "s8b0",
    "Der Verkäufer liefert zu spät, am falschen Ort oder auf eine andere als die vereinbarte Art."
  ],
  [
    "Was ist Annahmeverzug?",
    "s8b5",
    "Der Käufer nimmt die ordnungsgemäß angebotene Lieferung nicht an, obwohl er dazu verpflichtet ist."
  ],
  [
    "Was ist Zahlungsverzug?",
    "s8b5",
    "Der Käufer zahlt eine fällige Rechnung nicht rechtzeitig. Der Verkäufer kann Verzugszinsen verlangen."
  ],
  [
    "Was ist E-Commerce?",
    "s10b0",
    "E-Commerce ist der elektronische Handel mit Waren oder Dienstleistungen, etwa in einem Onlineshop."
  ],
  [
    "Was bedeutet Prokura?",
    "s15b1",
    "Mit Prokura darf man für das Unternehmen fast alle Geschäfte abschließen. Für den Verkauf oder die Belastung von Grundstücken braucht man eine besondere Erlaubnis."
  ],
  [
    "Was ist der Unterschied zwischen Prokura und Handlungsvollmacht?",
    "s15b1",
    "Prokura gilt für fast alle Geschäfte des Betriebs. Eine Handlungsvollmacht umfasst die üblichen Geschäfte im eigenen Aufgabenbereich. Für einen Kredit braucht der Handlungsbevollmächtigte eine besondere Erlaubnis."
  ],
  [
    "Was bedeutet solidarische Haftung?",
    "s16b2",
    "Der Gläubiger kann von jedem einzelnen Gesellschafter die gesamte offene Schuld verlangen. Insgesamt bekommt er sie nur einmal."
  ],
  [
    "Was ist der Unterschied zwischen OG und KG?",
    "s16b2",
    "Bei der OG haften alle persönlich und unbeschränkt. Bei der KG gilt das für die Komplementäre. Kommanditisten haften grundsätzlich bis zur eingetragenen Haftsumme, soweit ihre Einlage sie noch nicht deckt."
  ],
  [
    "Was ist eine GmbH?",
    "s16b4",
    "GmbH bedeutet Gesellschaft mit beschränkter Haftung. Sie ist eine eigene juristische Person und haftet grundsätzlich selbst mit ihrem Vermögen."
  ],
  [
    "Was ist ein Kreditinstitut?",
    "s20ba3",
    "Ein Kreditinstitut ist ein Dienstleistungsbetrieb, der Bankgeschäfte durchführen darf."
  ],
  [
    "Was ist ein Aktivgeschäft?",
    "s20b1",
    "Die Bank vergibt einen Kredit. Der Kunde schuldet ihr das Geld und zahlt ihr Kreditzinsen."
  ],
  [
    "Was ist ein Passivgeschäft?",
    "s20b2",
    "Die Bank nimmt Einlagen an. Sie schuldet dem Kunden sein Guthaben und zahlt ihm je nach Vereinbarung Zinsen."
  ],
  [
    "Was bedeutet Kreditfähigkeit?",
    "s21b1",
    "Du bist kreditfähig, wenn du rechtlich einen Kreditvertrag abschließen darfst."
  ],
  [
    "Was bedeutet Kreditwürdigkeit?",
    "s21b1",
    "Du bist kreditwürdig, wenn du den Kredit samt Zinsen voraussichtlich zurückzahlen kannst und willst."
  ],
  [
    "Was ist das magische Dreieck?",
    "s22b2",
    "Die drei Ziele einer Geldanlage sind Sicherheit, Rentabilität und Liquidität. Keine Anlage erfüllt alle drei gleichzeitig optimal."
  ],
  [
    "Was ist eine Anleihe?",
    "s23b2",
    "Du leihst einem Staat oder Unternehmen Geld. Du hast Anspruch auf die vereinbarten Zinsen und auf Rückzahlung."
  ],
  [
    "Was ist eine Aktie?",
    "s23b4",
    "Eine Aktie ist ein Anteil an einer Aktiengesellschaft. Du kannst Dividenden und Kursgewinne erzielen, aber auch Geld verlieren."
  ],
  [
    "Was ist ein Investmentzertifikat?",
    "s23b5",
    "Ein Investmentzertifikat ist ein Anteil an einem Fonds. Ein Fonds bündelt das Geld vieler Anleger und investiert es in verschiedene Anlagen."
  ],
  [
    "Wovon hängt ein Aktienkurs ab?",
    "s23b11",
    "Angebot und Nachfrage bestimmen den Kurs. Gewinne, Zinsen, Wirtschaftslage, Nachrichten, Politik und Spekulation beeinflussen die Kaufentscheidungen."
  ],
  [
    "Wie kommt ein Kaufvertrag zustande?",
    "s4b0",
    "Es braucht zwei übereinstimmende Willenserklärungen. Eine Seite macht ein verbindliches Angebot, die andere nimmt es rechtzeitig und unverändert an."
  ],
  [
    "Was ist der Unterschied zwischen B2B, B2C und C2C?",
    "s3b6r1c0",
    "B2B – Unternehmen verkauft an Unternehmen.\nB2C – Unternehmen verkauft an eine Privatperson.\nC2C – Privatperson verkauft an Privatperson."
  ],
  [
    "Was sind die wichtigsten Bestandteile eines Kaufvertrags?",
    "s5b0",
    "Käufer, Verkäufer, Art und Menge der Ware sowie der Preis. Liefer- und Zahlungsbedingungen kann man zusätzlich vereinbaren."
  ],
  [
    "Welche Möglichkeiten gibt es bei mangelhafter Ware?",
    "s8b2",
    "Zuerst kommen meist Reparatur oder Austausch infrage. Unter bestimmten Voraussetzungen kannst du eine Preisminderung oder die Auflösung des Vertrags verlangen."
  ],
  [
    "Was ist ein Lieferverzug?",
    "s8b0",
    "Der Verkäufer liefert etwa nicht zum vereinbarten Zeitpunkt. Beim gewöhnlichen Termingeschäft kannst du eine angemessene Nachfrist setzen und den Rücktritt für den Fall erklären, dass die Frist erfolglos verstreicht."
  ],
  [
    "Was ist der Unterschied zwischen Rabatt und Skonto?",
    "s9b1",
    "Ein Rabatt senkt den Preis etwa bei einer großen Bestellung. Skonto bekommst du, wenn du innerhalb der vereinbarten kurzen Frist zahlst."
  ],
  [
    "Was regelt das Fern- und Auswärtsgeschäfte-Gesetz (FAGG)?",
    "s11b0",
    "Das FAGG schützt Verbraucher bei bestimmten Fernabsatzgeschäften und Käufen außerhalb von Geschäftsräumen. Meist gibt es 14 Tage Rücktrittsrecht. Für B2B und C2C gilt es nicht."
  ],
  [
    "Was versteht man unter einer Firma?",
    "s14b0",
    "Die Firma ist der im Firmenbuch eingetragene Name, unter dem der Unternehmer Geschäfte macht und unterschreibt."
  ],
  [
    "Was ist das Firmenbuch?",
    "s14b2",
    "Im öffentlichen Firmenbuch stehen etwa Firmenname, Rechtsform, Sitz und vertretungsberechtigte Personen. Das schafft Rechtssicherheit."
  ],
  [
    "Was ist eine Prokura?",
    "s15b1",
    "Die Prokura ist eine besonders weitreichende Vollmacht. Sie wird ausdrücklich erteilt und muss ins Firmenbuch eingetragen werden. Der Prokurist unterschreibt mit „ppa.“."
  ],
  [
    "Was ist ein Einzelunternehmen?",
    "s16b1",
    "Einer Person gehört der Betrieb. Sie führt ihn auf eigene Rechnung und haftet auch mit ihrem Privatvermögen."
  ],
  [
    "Welche Aufgaben haben Banken?",
    "s20ba3",
    "Banken nehmen Einlagen an, vergeben Kredite, wickeln Zahlungen ab, handeln mit Wertpapieren und beraten ihre Kunden."
  ],
  [
    "Was ist der Unterschied zwischen Aktiv- und Passivgeschäften?",
    "s20b1",
    "Aktivgeschäft – Die Bank verleiht Geld und bekommt Zinsen.\nPassivgeschäft – Die Bank nimmt Geld an und zahlt dafür gegebenenfalls Zinsen."
  ],
  [
    "Was ist der Unterschied zwischen Kreditfähigkeit und Kreditwürdigkeit?",
    "s21b1",
    "Kreditfähigkeit – Darfst du einen Kreditvertrag abschließen?\nKreditwürdigkeit – Kannst und willst du das Geld zurückzahlen?"
  ],
  [
    "Was versteht man unter dem magischen Dreieck der Geldanlage?",
    "s22b7",
    "Sicherheit bedeutet möglichst wenig Verlustrisiko. Rentabilität beschreibt den Ertrag. Liquidität zeigt, wie schnell du an dein Geld kommst. Alle drei Ziele lassen sich zusammen nur begrenzt erreichen."
  ],
  [
    "Was ist der Unterschied zwischen Aktien, Anleihen und Investmentfonds?",
    "s23b8",
    "Aktie – Dir gehört ein Teil einer AG.\nAnleihe – Du leihst einem Staat oder Unternehmen Geld.\nInvestmentfonds – Das Geld vieler Anleger wird gemeinsam in verschiedene Anlagen investiert."
  ]
].map(([prompt,id,answer])=>({prompt,id,answer,section:chapter(id.split('b')[0])}));
const wordPart=$('word-part'),wordDialog=$('word-review');
let wordDeck=[],wordStep=0;
function openWordReview(n=0){
  if(!wordPart.options.length){
    for(const i of [0,...parts]){
      const count=wordQuestions.filter(row=>!i||row.section.n===i).length;
      wordPart.add(new Option((i?i+' · '+['','Kaufvertrag','Unternehmensrecht','Banken und Geldanlage'][i]:'Alle Lernteile')+' ('+count+')',i));
    }
  }
  wordPart.value=String(n);
  wordPart.onchange();
  wordDialog.showModal();
}
wordPart.onchange=()=>{
  wordDeck=wordQuestions.filter(row=>!+wordPart.value||row.section.n===+wordPart.value);
  renderWord(0);
};
function renderWord(i){
  wordStep=i;
  const {prompt,id,answer,section}=wordDeck[i];
  $('word-count').textContent=`Frage ${i+1} von ${wordDeck.length} · ${section.title}`;
  $('word-prompt').textContent=prompt;
  $('word-text').textContent=answer;
  $('word-solution').hidden=true;
  $('word-show').textContent='Antwort zeigen';
  $('word-show').setAttribute('aria-expanded','false');
  $('word-back').disabled=i===0;
  $('word-next').textContent=i===wordDeck.length-1?'Von vorne ↻':'Weiter →';
  $('word-open').onclick=()=>{wordDialog.close();go(section.n,id)};
  wordDialog.scrollTop=0;
}
$('word-show').onclick=e=>{
  const solution=$('word-solution');
  solution.hidden=!solution.hidden;
  e.currentTarget.setAttribute('aria-expanded',String(!solution.hidden));
  e.currentTarget.textContent=solution.hidden?'Antwort zeigen':'Antwort ausblenden';
};
$('word-back').onclick=()=>renderWord(wordStep-1);
$('word-next').onclick=()=>renderWord((wordStep+1)%wordDeck.length);

// Lernraum – Darstellung und Lernplan
const prefKey='bvw-options-18', preferences=readLocal(prefKey,{});
const fields=[...$('prefs').querySelectorAll('input,select')];
for(const el of fields){
  if(el.id in preferences)el.value=preferences[el.id];
  else if(el.id==='railPref'&&railHidden)el.value='off';
  el.onchange=()=>{keepReadingPosition(storeSettings);homeExtras()};
}
function storeSettings(){
  const root=document.body;
  for(const el of fields)preferences[el.id]=el.value;
  root.dataset.width=preferences.widthPref;
  root.dataset.paper=preferences.paperPref;
  root.dataset.rail=preferences.railPref;
  root.dataset.motion=preferences.motionPref;
  root.classList.toggle('tight',$('line-height').value==='1.5');
  railHidden=preferences.railPref==='off';
  persist(prefKey,preferences);
}
storeSettings();
$('line-height').addEventListener('change',()=>requestAnimationFrame(storeSettings));
requestAnimationFrame(storeSettings);
let noticeTimer;
function notifyStudy(msg){
  const t=$('toast');
  (document.querySelector('dialog[open]')||document.body).append(t);
  t.textContent=msg;t.hidden=false;
  clearTimeout(noticeTimer);noticeTimer=setTimeout(()=>t.hidden=true,2300);
}
function todayKey(){return new Date().toLocaleDateString('sv-SE')}
function recordDaily(){
  const day=todayKey(),d=readLocal('bvw-day',{});
  persist('bvw-day',{day,count:d.day===day?d.count+1:1});
  homeExtras();
}
let locationTimer;
function homeExtras(){
  const plan=$('studyPlan');if(!plan)return;
  window.studio?.home();
  const goal=Math.min(200,Math.max(0,Math.floor(+preferences.goalPref))),d=readLocal('bvw-day',{});
  const count=d.day===todayKey()?d.count:0;
  const days=(Date.parse(preferences.datePref)-Date.parse(todayKey()))/86400000;
  plan.replaceChildren();
  if(days>=0)plan.insertAdjacentHTML('beforeend','<b>'+icon('timer',17)+(days?'Noch '+days+(days===1?' Tag':' Tage')+' bis zur Schularbeit':'Heute ist Schularbeit')+'</b>');
  if(goal)plan.insertAdjacentHTML('beforeend','<span>Heute · '+count+' von '+goal+' Fragen <progress value="'+Math.min(goal,count)+'" max="'+goal+'"></progress></span>');
  if(plan.children.length)plan.insertAdjacentHTML('beforeend','<button onclick="$(\'read-settings\').showModal()">Anpassen</button>');
  const resume=main.querySelector('.resume button'),link=main.querySelector('.journey-status button');
  const pos=readLocal('bvw-place',{});
  if(last&&pos.chapter===last.id&&link){
    link.textContent='Zuletzt · '+last.title+(pos.label?' › '+pos.label:'');
    link.title=link.textContent;
    link.onclick=()=>resumeStudy(pos);
    if(continueAt()===last)resume.onclick=link.onclick;
  }

}
function resumeStudy(pos){
  go(last.n,pos.chapter);
  const el=$(pos.id);if(!el||!main.contains(el))return;
  showTarget(el);
  requestAnimationFrame(()=>{if(el.isConnected)scrollBy(0,el.getBoundingClientRect().top-document.querySelector('header').getBoundingClientRect().bottom+pos.offset)});
}
function updateLocation(){
  const art=$(activeId);if(!art||!art.matches('article'))return;
  const top=document.querySelector('header').getBoundingClientRect().bottom;
  const outline=$('outline-'+activeId);
  const link=[...outline?.querySelectorAll('[data-key]')||[]].filter(a=>{
    const el=$(a.dataset.key);return el?.getClientRects().length&&el.getBoundingClientRect().top<=top+95;
  }).at(-1);
  const old=nav.querySelector('.subdetail.current-sub');
  if(old!==link){old?.classList.remove('current-sub');link?.classList.add('current-sub')}
  const label=link?.textContent||'';
  nav.querySelectorAll('.chapter-link').forEach(b=>b.title=b.textContent.trim());
  nav.querySelectorAll('.group').forEach(b=>{b.title=b.textContent.trim();b.setAttribute('aria-label',b.title)});
  clearTimeout(locationTimer);
  const el=[...art.querySelectorAll('[id].target,figure[id],.scroll[id],h3[id]')].find(x=>x.getBoundingClientRect().bottom>top+1)||art;
  const pos={chapter:activeId,label,id:el.id,offset:top-el.getBoundingClientRect().top};
  locationTimer=setTimeout(()=>persist('bvw-place',pos),130);
}
function enhanceReading(){
  window.studio?.read();
  main.querySelectorAll('.scroll').forEach(box=>{
    const btn=document.createElement('button');btn.className='compareBtn';
    btn.innerHTML=icon('grid',16)+' Vollbild & Vergleich';
    btn.onclick=()=>openMatrix(box.querySelector('table'));
    box.after(btn);
  });
}
function openMatrix(table){
  const matrix=$('matrix'),rows=[...table.rows],panel=$('compare');
  panel.dataset.part=part;
  const copy=table.cloneNode(true);
  copy.querySelectorAll('[id]').forEach(x=>x.removeAttribute('id'));
  matrix.innerHTML='<div class=row><label>Erste Zeile<select id=leftRow></select></label><label>Zweite Zeile<select id=rightRow></select></label><button id=allRows>Alle anzeigen</button></div><div class=matrixScroll></div>';
  matrix.lastChild.append(copy);
  for(const id of ['leftRow','rightRow']){
    const sel=$(id);sel.add(new Option('Alle',''));
    rows.slice(1).forEach((r,i)=>sel.add(new Option(r.cells[0].textContent,i+1)));
    sel.onchange=()=>{
      if(sel.value&&!$(id==='leftRow'?'rightRow':'leftRow').value){
        const other=$(id==='leftRow'?'rightRow':'leftRow');
        other.value=sel.value==='1'&&rows.length>2?'2':'1';
      }
      const picks=[$('leftRow').value,$('rightRow').value].filter(Boolean).map(Number);
      [...copy.rows].forEach((r,i)=>r.hidden=!!(i&&picks.length&&!picks.includes(i)));
    };
  }
  $('allRows').onclick=()=>{$('leftRow').value=$('rightRow').value='';$('leftRow').onchange()};
  panel.showModal();
}
const imagePane=$('large').parentElement;
let gallery=[],imageNumber=0,dragStart;
$('zoom').querySelector('small').innerHTML='<button id=prevImage>← Zurück</button> <span id=imageCount></span> <button id=nextImage>Weiter →</button> · Antippen zum Zoomen, ziehen zum Verschieben';
function setImage(delta){
  imageNumber=(imageNumber+delta+gallery.length)%gallery.length;
  const img=gallery[imageNumber];if(!img)return;
  $('large').src=img.src;$('large').alt=img.alt;$('large').className='';
  imagePane.scrollTo(0,0);
  $('imageCount').textContent=(imageNumber+1)+' / '+gallery.length;
  $('prevImage').disabled=$('nextImage').disabled=gallery.length<2;
}
document.addEventListener('click',e=>{
  if(!e.target.matches('figure img'))return;
  gallery=[...main.querySelectorAll('figure img')].filter(x=>x.getClientRects().length);
  imageNumber=gallery.indexOf(e.target);if(imageNumber>=0)setImage(0);
});
$('nextImage').onclick=()=>setImage(1);$('prevImage').onclick=()=>setImage(-1);
$('large').draggable=false;
$('large').onpointerdown=e=>{
  if(e.pointerType!=='mouse'||!$('large').classList.contains('big'))return;
  e.target.setPointerCapture(e.pointerId);
  dragStart={x:e.clientX,y:e.clientY,l:imagePane.scrollLeft,t:imagePane.scrollTop};
};
$('large').onpointermove=e=>{
  if(!dragStart)return;
  const dx=dragStart.x-e.clientX,dy=dragStart.y-e.clientY;
  if(Math.abs(dx)+Math.abs(dy)>4)dragStart.moved=true;
  imagePane.scrollTo(dragStart.l+dx,dragStart.t+dy);
};
$('large').onclick=()=>{if(!dragStart?.moved)$('large').classList.toggle('big');dragStart=null};
$('large').onpointercancel=()=>dragStart=null;

// Suche, lokale Merkliste und Erklärungen
let recentTimer;
const termsSaved=new Set(readLocal('bvw-saved-terms',[]));
function searchAssist(k){
  clearTimeout(recentTimer);
  recentTimer=setTimeout(()=>persist('bvw-search',[k,...readLocal('bvw-search',[]).filter(x=>x!==k)].slice(0,6)),650);
  if(hits.length||k.length<4||k.length>36)return;
  const word=lower(k),near=new Set();
  for(const row of lexRows)for(const a of row.aliases)near.add(a);
  for(const item of items)if(!item.source)for(const a of item.t.match(/[A-Za-zÄÖÜäöüß]{4,}/g)||[])near.add(a);
  const choices=[...near].filter(x=>Math.abs(x.length-k.length)<=2).map(x=>[x,typoDistance(word,lower(x))]).filter(x=>x[1]<=(k.length>6?2:1)).sort((a,b)=>a[1]-b[1]);
  if(!choices.length)return;
  const div=document.createElement('div');div.className='row';div.textContent='Meintest du';
  for(const [a] of choices.slice(0,3)){
    const b=document.createElement('button');b.textContent=a;b.onclick=()=>{q.value=a;search()};div.append(b);
  }
  $('results').before(div);
}
function savedSearches(){
  let panel=$('myTerms');
  if(!panel){panel=document.createElement('dialog');panel.id='myTerms';document.body.append(panel)}
  panel.innerHTML='<div class=row><h2>Meine Begriffe</h2><form method=dialog><button>Schließen ×</button></form></div><p>Im Erklärfenster kannst du Begriffe für später merken.</p>';
  for(const term of termsSaved){
    const b=document.createElement('button');b.textContent=term;b.onclick=()=>{panel.close();openAsk(null,term)};panel.append(b);
  }
  panel.insertAdjacentHTML('beforeend','<h3>Zuletzt gesucht</h3>');
  for(const term of readLocal('bvw-search',[])){
    const b=document.createElement('button');b.textContent=term;b.onclick=()=>{panel.close();q.value=term;searchFilter=0;search()};panel.append(b);
  }
  panel.insertAdjacentHTML('beforeend','<p><button id=clearRecent>Suchverlauf löschen</button></p>');
  $('clearRecent').onclick=()=>{clearTimeout(recentTimer);persist('bvw-search',[]);savedSearches()};
  if(!panel.open)panel.showModal();
}
let selectedRect;
$('explain-selection').addEventListener('pointerdown',()=>selectedRect=getSelection()?.rangeCount?getSelection().getRangeAt(0).getBoundingClientRect():null);
function positionAnswer(selection){
  askDialog.style.removeProperty('top');askDialog.style.removeProperty('margin');
  if(selection&&selectedRect&&innerWidth>850){
    requestAnimationFrame(()=>{
      const h=askDialog.offsetHeight;
      if(h+selectedRect.bottom+20<innerHeight||selectedRect.top>h+20){
        askDialog.style.margin='0 auto';
        askDialog.style.top=(h+selectedRect.bottom+20<innerHeight?selectedRect.bottom+10:selectedRect.top-h-10)+'px';
      }
      selectedRect=null;
    });
  }
}
function savedLabel(){return askQuery.value.trim().replace(/^was bedeutet /i,'').replace(/\?$/,'')}
function modeLabels(){
  $('keepTerm').textContent=termsSaved.has(savedLabel())?'Entfernen':'Merken';
  document.querySelectorAll('[data-len]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.len===$('ask-length').value)));
  $('answerModes').classList.remove('exampleOpen');
}
$('ask-form').addEventListener('submit',modeLabels);
$('keepTerm').onclick=()=>{
  const text=savedLabel();if(!text)return;
  if(termsSaved.has(text))termsSaved.delete(text);else termsSaved.add(text);
  persist('bvw-saved-terms',[...termsSaved]);modeLabels();
};
document.querySelectorAll('[data-len]').forEach(btn=>btn.onclick=()=>{
  askDialog.style.removeProperty('top');askDialog.style.removeProperty('margin');
  $('ask-length').value=btn.dataset.len==='short'?'short':'long';
  $('ask-form').requestSubmit();
  if(btn.dataset.len!=='case'||askResult.hidden)return;
  const answer=$('ask-answer');
  const example=[...answer.querySelectorAll('p')].find(p=>/beispiel|etwa |z\. ?b\.|angenommen/i.test(p.textContent));
  const term=lower(savedLabel());
  const row=answerSource?.section?.blocks.flatMap(b=>b.table||[]).find(r=>lower(r[0])===term&&r.length===3);
  const table=answerSource?.section?.blocks.find(b=>b.table?.includes(row));
  const examples=new Map([
    ['rügepflicht','Ein Hotel entdeckt bei der Lieferung vier undichte Tuben. Es meldet dem Lieferanten gleich, welche Lieferung und welche Tuben betroffen sind.'],
    ['prokura','Die Prokuristin eines Hotels unterschreibt im Namen des Hotels einen Vertrag über neue Betten.'],
    ['abgb','Ein Gast kauft im Hotel einen Bademantel. Die allgemeinen Regeln für das Zustandekommen dieses Kaufvertrags stehen im ABGB.'],
    ['kaufvertrag','Ein Hotel bestellt 20 Handtücher zu je 8 Euro. Der Lieferant nimmt die Bestellung unverändert an.'],
    ['b2b','Ein Hotel kauft für seine Zimmer Bettwäsche bei einem Großhändler.'],
    ['b2c','Eine Urlauberin kauft im Hotelshop privat eine Sonnenbrille.'],
    ['c2c','Zwei Privatpersonen handeln mit einem gebrauchten Koffer.'],
    ['anleihe','Ein Hotel finanziert einen Umbau mit einer Anleihe. Die Käufer leihen dem Hotel Geld.'],
    ['aktie','Wer eine Aktie einer Hotel-AG kauft, besitzt einen kleinen Anteil an dieser Gesellschaft.']
  ]);
  answer.textContent=examples.get(term)||examples.get(lower(answerSource?.heading||''))||example?.textContent||(row&&/beispiel/i.test(table.table[0][2])?row[2]:'Dazu ist kein eigenes Beispiel hinterlegt.');
  $('answerModes').classList.add('exampleOpen');
  document.querySelectorAll('[data-len]').forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));
});

// Übungsrunden und Prüfung
function levelOf(entry){
  if(entry.auto32)return entry.difficulty;
  if(entry.type==='pick')return entry.options.length<=2||entry.question.length<85?'e':'m';
  if(entry.type==='match')return entry.pairs.length>=3?'h':'m';
  return entry.criteria.length>=3||entry.question.length>85?'h':entry.criteria.length===1?'e':'m';
}
$('level').onchange=()=>{roundTopics.clear();switchTopic(true)};
$('level').title='Einteilung nach Aufgabenformat, Länge und Anzahl der Kernpunkte';
function chooseQuestion(n){
  const {first,total}=roundData();
  if(n>=total)return;
  saveQuizAnswer();
  while(quizHistory.length<=first+n&&quizQueue.length){
    previousQuestion=quizQueue.pop();
    const page=buildPage(previousQuestion);
    page.roundStart=first;page.retry=quizHistory[first].retry;
    if(quizReview.has(reviewKey(page.entry)))pendingQuiz.add(page.entry);
    quizHistory.push(page);
  }
  quizPosition=first+n;showQuizQuestion();
}
function topicScores(box,first,seen){
  const stats=new Map();
  for(const p of quizHistory.slice(first,first+seen)){
    if(!p.graded)continue;
    const label=p.entry.section.title;
    const pair=stats.get(label)||[0,0];pair[0]+=Number(p.ok);pair[1]++;stats.set(label,pair);
  }
  for(const [label,[right,total]] of stats)box.insertAdjacentHTML('beforeend','<div class="topicScore">'+esc(label)+' · '+right+' / '+total+'<progress max="'+total+'" value="'+right+'"></progress></div>');
}
function growResponse(){
  if(!quizResponse.offsetWidth)return;
  quizResponse.style.height='auto';
  quizResponse.style.height=Math.min(360,quizResponse.scrollHeight+6)+'px';
}
$('reviseAnswer').onclick=()=>{
  quizResponse.focus();
  quizResponse.setSelectionRange(quizResponse.value.length,quizResponse.value.length);
  quizResponse.scrollIntoView({block:'center'});
};
quizResponse.addEventListener('input',growResponse);
$('expandQuiz').onclick=()=>{
  const on=quiz.classList.toggle('maxQuiz');
  $('expandQuiz').textContent=on?'Verkleinern':'Vollbild';
  $('expandQuiz').setAttribute('aria-pressed',String(on));growResponse();
};
document.addEventListener('keydown',e=>{
  if(e.defaultPrevented||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||!['ArrowLeft','ArrowRight'].includes(e.key)||e.target.closest('input,textarea,select,[contenteditable],.scroll')||getSelection()?.toString())return;
  const back=e.key==='ArrowLeft';
  if($('zoom').open)setImage(back?-1:1);
  else if(quiz.open&&!document.querySelector('dialog[open]:not(#quiz)'))$(back?'quiz-prev':'quiz-next').click();
  else if(view==='read'&&!document.querySelector('dialog[open]')&&!nav.classList.contains('open'))moveChapter(back?-1:1);
  else return;
  e.preventDefault();
});
function decorateExam(){
  let flags=[];
  try{flags=JSON.parse(sessionStorage.getItem(examKey()+'-flags')||'[]')}catch{}
  $('examMap').replaceChildren();
  activeExamTasks.forEach(({response},i)=>{
    const flag=document.createElement('button'),jump=document.createElement('button');
    flag.type=jump.type='button';
    flag.className='flag';flag.dataset.index=i;
    flag.setAttribute('aria-pressed',String(flags.includes(i)));
    flag.onclick=()=>{
      flag.setAttribute('aria-pressed',String(flag.getAttribute('aria-pressed')!=='true'));
      try{sessionStorage.setItem(examKey()+'-flags',JSON.stringify([...examTasks.querySelectorAll('.flag[aria-pressed=true]')].map(b=>+b.dataset.index)))}catch{}
      refreshExamMap();
    };
    response.before(flag);
    jump.onclick=()=>{response.focus({preventScroll:true});response.scrollIntoView({block:'center'})};
    $('examMap').append(jump);
  });
}
function refreshExamMap(){
  activeExamTasks.forEach(({response},i)=>{
    const flag=response.previousElementSibling,jump=$('examMap').children[i];
    const filled=!!response.value.trim(),marked=flag.getAttribute('aria-pressed')==='true';
    flag.textContent=marked?'★ Markiert':'☆ Später prüfen';
    jump.textContent=(i+1)+(marked?' ★':filled?' ✓':'');
    jump.title='Aufgabe '+(i+1)+(filled?' beantwortet':' offen')+(marked?' · markiert':'');
    jump.className=marked?'flagged':filled?'answered':'';
  });
}
examTasks.addEventListener('input',refreshExamMap);
function allowSubmit(){
  const open=activeExamTasks.filter(x=>!x.response.value.trim()).length;
  const flags=examTasks.querySelectorAll('.flag[aria-pressed=true]').length;
  return !(open||flags)||confirm('Noch offen · '+open+'\nZum Prüfen markiert · '+flags+'\nTrotzdem abgeben?');
}
function reviewExam(scores,list){
  const again=document.createElement('button');again.type='button';again.textContent='Fehler erneut üben';
  again.onclick=()=>{
    if(scores.includes(null)){notifyStudy('Bewerte zuerst alle Antworten.');return}
    const retry=activeExamTasks.filter((x,i)=>scores[i]<2);
    if(!retry.length){notifyStudy('Alle Aufgaben richtig!');return}
    const panel=$('compare');panel.querySelector('h2').textContent='Fehler erneut üben';
    panel.onclose=()=>panel.querySelector('h2').textContent='Tabelle vergleichen';
    $('matrix').replaceChildren();
    for(const {task,response} of retry){
      const section=document.createElement('section');section.className='quiz-paper';
      const scenario=examCases.find(c=>c.tasks.includes(task))?.scenario||'';
      section.innerHTML='<small>'+esc(scenario)+'</small><p>'+esc(task.question)+'</p><textarea aria-label="Neuer Versuch"></textarea><details><summary>Lösung vergleichen</summary>'+esc(task.solution)+'</details>';
      $('matrix').append(section);
    }
    panel.showModal();
  };
  list.after(again);
}

initLayout();initSearchHint();initReader();initTimers();initCards();
index();
history.scrollRestoration='manual';
const initialHash=location.hash;
if(!/^#e\d+/.test(initialHash))restoreRoute();
else{setView('home');dashboard()}
function initSelectionIntro(){
  const intro=$('selectionIntro'),key='bvw-selection-intro-v1';
  const explain=$('introExplain'),markButton=$('introMark');
  explain.prepend($('explain-selection').querySelector('svg').cloneNode(true));
  function previewMark(on){
    $('introWord').classList.toggle('highlighted',on);
    markButton.setAttribute('aria-pressed',String(on));
    markButton.textContent=on?'Entfernen':'Markieren';
    $('introStatus').textContent=on?'Im Beispiel markiert. Wähle im Lerntext dieselbe Stelle erneut aus, um die Markierung zu entfernen.':'';
  }
  function showTip(){
    previewMark(false);
    $('introAnswer').hidden=true;
    explain.setAttribute('aria-expanded','false');
    intro.showModal();
    intro.scrollTop=0;
  }
  explain.onclick=()=>{
    const answer=$('introAnswer');
    answer.hidden=!answer.hidden;
    explain.setAttribute('aria-expanded',String(!answer.hidden));
  };
  markButton.onclick=()=>previewMark(markButton.getAttribute('aria-pressed')!=='true');
  $('introDone').onclick=$('introClose').onclick=()=>intro.close();
  intro.onclose=()=>persist(key,true);
  $('introAgain').onclick=showTip;
  if(!initialHash&&view==='home'&&!readLocal(key,false)&&!document.querySelector('dialog[open]'))showTip();
}
initSelectionIntro();
function storageFailure(){
  $('statusbar').textContent='Der Browser blockiert das Speichern von Ergänzungen.';
  if(/^#e\d+/.test(location.hash))home();
}
try{
  const req=indexedDB.open('bvw-lernraum-v1',1);
  req.onupgradeneeded=()=>req.result.createObjectStore('entries',{keyPath:'id'});
  req.onerror=storageFailure;
  req.onsuccess=()=>{
    db=req.result;
    const r=db.transaction('entries').objectStore('entries').getAll();
    r.onsuccess=()=>{
      extra=r.result;
      if(extra.length)index();
      if(view==='search')search();
      else if(location.hash===initialHash&&(/^#e\d+/.test(initialHash)||extra.length))restoreRoute();
      else refreshDashboard();
    };
  };
}catch{storageFailure()}
