'use strict';
const symbols={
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
  $('menu').setAttribute('aria-expanded','false');
  $('scrim').hidden=true;
}
$('menu').onclick=()=>{
  if(nav.classList.contains('open'))return closeMenu();
  nav.classList.add('open');
  $('menu').setAttribute('aria-expanded','true');
  $('scrim').hidden=false;
};
$('scrim').onclick=closeMenu;
function setView(name){
  dismissSelection();
  view=name;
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
function dashboard(){
  const target=continueAt();
  const amount=completed.size,total=chapters.length;
  const reviewCount=quizEntries.filter(e=>quizReview.has(reviewKey(e))).length;
  const learned=amount===total;
  const modules=parts.map(n=>{
    const list=topics(n),num=countDone(list);
    return `<button class="module tone${n}" onclick="go(${n})">
      <span class=module-head><span class=tile>${icon(icons[n],25)}</span><span class=tag>Lernteil 0${n}</span>${icon('up',19)}</span>
      <span class=module-title>${shortTitles[n]}</span>
      <span class=module-meta>${num} von ${list.length} Kapiteln gelernt</span>${meter(num,list.length)}
    </button>`;
  }).join('');
  main.innerHTML=`
    <section class=landscape>
      <div class=overview>
        <div class=kicker>${icon('cap',19)} Prüfungsvorbereitung</div>
        <h1>${learned?'Alle Kapitel gelernt!':'BVW-Schularbeit'}</h1>
        <div class=score><span>${amount} von ${total} Kapiteln gelernt</span><b>${percent(amount,total)} %</b></div>
        ${meter(amount,total)}
        <div class=resume><button class=primary onclick="go(${target.n},'${target.id}')">${learned?'Wiederholen':last?'Weiterlernen':'Lernen starten'} ${icon('arrow',18)}</button>
        ${last?'<span title="'+esc(target.title)+'">'+esc(target.title)+'</span>':''}</div>
      </div>
    </section>
    <div class="section-title row"><h2>Deine Lernteile</h2><button class=highlight onclick="recaps()">${icon('list',18)} Kurzfassungen</button></div>
    <div class=modules>${modules}</div>
    <div class="section-title row"><h2>Üben &amp; wiederholen</h2></div>
    <div class=practice>
      <button onclick="$('quiz-launch').click()" class=tone2><span class=tile>${icon('quiz',23)}</span><span>Abfragen<small>${quizEntries.length} Fragen zum Stoff</small></span>${icon('more',18)}</button>
      <button onclick="$('exam-launch').click()" class="tone3 featured"><span class=tile>${icon('exam',23)}</span><span>Probe-Schularbeit<small>${examCases.length} Praxisfälle · ${examCases.flatMap(e=>e.tasks).length} Aufgaben</small></span>${icon('more',18)}</button>
      <button onclick="openReview()" class=tone1><span class=tile>${icon('star',23)}</span><span>Merkliste<small>${reviewCount===1?'1 gemerkte Frage':reviewCount+' gemerkte Fragen'}</small></span>${icon('more',18)}</button>
    </div>
    <footer class="row home-footer"><small>${memoryOnly?'Fortschritt nur in dieser Sitzung verfügbar.':'Dein Fortschritt bleibt in diesem Browser.'}</small><button onclick="add.showModal()">${icon('plus',17)} Stoff hinzufügen${extra.length?' ('+extra.length+')':''}</button></footer>`;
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
      `<article class=paper data-chapter="${s.id}"><h3>${esc(s.title)}</h3><p>${esc(s.recap)}</p><button class=chapter-ask onclick="go(${s.n},'${s.id}')">Zum Kapitel ${icon('arrow',16)}</button></article>`
    ).join('')
  ).join('');
  scrollTo(0,0);
}
function navigation(id){
  const pos=nav.scrollTop;
  nav.innerHTML=headerLink()+'<div class=eyebrow>Lernteile</div>'+parts.map(n=>
    `<button class="group tone${n} ${part===n?'active':''}" onclick="go(${n})">${icon(icons[n],20)}<span>${shortTitles[n]}</span>${icon('more',15)}</button>`+
    (part!==n?'':all(n).filter(s=>s.blocks.length&&s.kind!=='Title').map(s=>
      `<button class="sub ${s.id===id?'chosen':''}" data-key="${s.id}" ${s.id===id?'aria-current="location"':''}>${s.src?'＋ ':completed.has(s.id)?'✓ ':''}${esc(s.title)}</button>`+
      (s.id===id?(s.additions||[]).map((entry,j)=>'<button class="sub subdetail" data-key="'+s.id+'ba'+j+'">'+esc(entry.title)+'</button>').join(''):'')
    ).join(''))
  ).join('')+`<footer><button onclick="recaps()">${icon('list',18)} Kurzfassungen</button>
    <button class=gold onclick="$('exam-launch').click()">${icon('exam',18)} Probe-Schularbeit</button>
    <button onclick="add.showModal()">${icon('plus',18)} Stoff hinzufügen</button></footer>`;
  nav.scrollTop=pos;
  const selected=nav.querySelector('.chosen');
  if(selected&&nav.clientHeight){
    if(selected.offsetTop<nav.scrollTop||selected.offsetTop+selected.offsetHeight>nav.scrollTop+nav.clientHeight)
      nav.scrollTop=selected.offsetTop-100;
  }
}
nav.onclick=e=>{const key=e.target.closest('[data-key]')?.dataset.key;if(key)go(part,key)};
function learnedButton(s){
  const done=completed.has(s.id);
  return `<button class=done data-complete="${s.id}" aria-pressed="${done}">${icon('check',16)} ${done?'Gelernt':'Als gelernt markieren'}</button>`;
}
function article(s){
  if(s.kind==='Title')return '<details id="'+s.id+'"><summary>'+esc(s.title)+'</summary>'+block(s.blocks[0],s.id+'b0')+sectionReferences(s)+'</details>';
  const following=chapters[chapters.indexOf(s)+1];
  const actions=s.src?`<button onclick="removeEntry('${s.id}')">Ergänzung entfernen</button>`:
    `<div class="chapter-tools row">${learnedButton(s)}
    ${quizBank[s.id]?`<button onclick="practiceChapter('${s.id}')">${icon('quiz',17)} Kapitel üben</button>`:''}
    ${following?`<button onclick="go(${following.n},'${following.id}')">Nächstes Kapitel ${icon('arrow',16)}</button>`:'<button onclick="home()">Zur Übersicht</button>'}</div>`;
  return `<article class=paper id="${s.id}"><h2>${esc(s.title)}</h2>${s.src?'<small>'+esc(s.src)+'</small>':''}
    ${s.blocks.map((b,j)=>block(b,s.id+'b'+j)).join('')}${sectionExtras(s)}${actions}</article>`;
}
function practiceChapter(id){
  if(quizTopic.value!==id||!currentQuestion){quizTopic.value=id;quizTopic.onchange()}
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
  route('#'+(id||'teil'+n));
  navigation(activeId);
  main.innerHTML=`<section class="reader-title tone${n}"><div class=kicker id="${a.id}">Lernteil 0${n} · ${topics(n).length} Kapitel</div>
    <h1 id="${h.id}">${esc(title(n))}</h1><div class=row><button onclick="practiceChapter('part-${n}')">${icon('quiz',17)} ${quizCount(n)} Fragen üben</button><button onclick="recaps();$('kurz${n}').scrollIntoView()">${icon('list',17)} Kurzfassungen</button></div></section>`+
    list.filter(s=>s.blocks.length).map(article).join('')+
    '<footer class=row>'+headerLink()+parts.map(i=>'<button class="'+(n===i?'chosen':'')+'" onclick="go('+i+')">Lernteil '+i+'</button>').join('')+'</footer>';
  const el=id&&$(id);
  if(!el)return scrollTo(0,0);
  for(let d=el.closest('details');d;d=d.parentElement.closest('details'))d.open=true;
  if(type==='Bildtext')el.querySelector('details')?.setAttribute('open','');
  if(term){
    const w=document.createTreeWalker(el.matches('article')?el.querySelector('h2'):el,NodeFilter.SHOW_TEXT),nodes=[];
    while(w.nextNode())nodes.push(w.currentNode);
    for(const t of nodes)if(lower(t.data).includes(lower(term))){
      const z=document.createElement('span');z.innerHTML=mark(t.data,term);t.replaceWith(z)
    }
  }
  requestAnimationFrame(()=>{
    if(!el.isConnected)return;
    el.scrollIntoView({block:el.matches('td,figure')?'center':'start',inline:'center'});
    if(term){el.classList.add('flash');setTimeout(()=>el.classList.remove('flash'),1700)}
  });
}
main.addEventListener('click',e=>{
  const btn=e.target.closest('[data-complete]');
  if(!btn)return;
  const id=btn.dataset.complete;
  if(completed.has(id))completed.delete(id);else completed.add(id);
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
    const visible=[...main.querySelectorAll('article')].filter(el=>el.getBoundingClientRect().top<=Math.max(164,innerHeight*.28)).at(-1);
    if(visible&&visible.id!==activeId){
      activeId=visible.id;
      remember(activeId);
      navigation(activeId);
    }
  });
},{passive:true});

function restoreRoute(){
  const hash=location.hash.slice(1);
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
  hits=items.filter(x=>lower(x.t).includes(needle)&&(!searchFilter||x.s.n===searchFilter));
  const rank=x=>headingTypes.has(x.type)?(lower(x.t).startsWith(needle)?0:1):x.source?4:x.type==='Bildtext'?3:2;
  hits.sort((a,b)=>rank(a)-rank(b));
  main.innerHTML='<div class=row><h2>'+hits.length+' Treffer</h2><button onclick="leaveSearch()">Suche schließen ×</button></div>'+
    '<div class=filters>'+[0,...parts].map(i=>'<button aria-pressed="'+(i===searchFilter)+'" onclick="searchFilter='+i+';search()">'+(i?'Lernteil '+i:'Alle')+'</button>').join('')+'</div>'+
    (!hits.length?'<p>Versuch ein kürzeres Wort oder wähle alle Lernteile.</p>':'')+'<div id=results></div><button id=loadMore>Weitere Treffer anzeigen</button>';
  searchLimit=0;
  $('loadMore').onclick=moreResults;
  moreResults();
  scrollTo(0,0);
}
function moreResults(){
  const k=q.value.trim();
  const next=hits.slice(searchLimit,searchLimit+30);
  $('results').insertAdjacentHTML('beforeend',next.map(({s,t,type,source},i)=>{
    const position=lower(t).indexOf(lower(k));
    const start=Math.max(0,position-57),end=position+k.length+90;
    return '<button class=hit onclick="jump('+(i+searchLimit)+')"><small>Lernteil '+s.n+' · '+esc(title(s.n))+
      (type?' · '+esc(type):'')+'</small><strong>'+mark(s.title,k)+'</strong>'+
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
const explainButton=$('explain-selection');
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
explainButton.onclick=()=>{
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
  if(markedTerm&&e.key==='Enter'&&e.altKey){e.preventDefault();explainButton.click();return}
  if(markedTerm&&e.key==='Escape'){e.preventDefault();dismissSelection();return}
  if(e.key==='/'&&e.target!==q&&!e.ctrlKey&&!e.metaKey){e.preventDefault();q.focus()}
  if(e.key==='Escape'){
    if(view==='search'){e.preventDefault();leaveSearch();q.blur()}
    else closeMenu();
  }
});
function examKey(){return 'bvw-exam-draft-v1-'+examMode.value}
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
$('exam-clear').onclick=()=>{
  if(activeExamTasks.some(t=>t.response.value)&&!confirm('Antworten dieser Übung löschen und neu beginnen?'))return;
  try{sessionStorage.removeItem(examKey())}catch{}
  activeExamTasks.forEach(t=>t.response.value='');
  examResult.replaceChildren();
  examProgress();
};
quizResponse.addEventListener('input',()=>{
  quizSolution.hidden=true;
  $('quiz-status').textContent='';
});
index();
history.scrollRestoration='manual';
const initialHash=location.hash;
if(!/^#e\d+/.test(initialHash))restoreRoute();
else{setView('home');dashboard()}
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
