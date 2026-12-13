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
      persist('bvw-menu-hidden',railHidden);
    });
    if(!railHidden)navigation(activeId);
    return;
  }
  if(nav.classList.contains('open'))return closeMenu();
  nav.classList.add('open');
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
      <span class=module-meta>${num} von ${list.length} Kapiteln gelernt</span>${meter(num,list.length)}<span class=quiz-stat>${quizStats(n)}</span>
    </button>`;
  }).join('');
  main.innerHTML=`
    <section class=landscape>
      <div class=overview>
        <div class=kicker>${icon('cap',19)} Prüfungsvorbereitung</div>
        <h1>${learned?'Alle Kapitel gelernt!':'BVW-Schularbeit'}</h1>
        <div class=hero-actions>
          <div class=resume><button class=primary onclick="go(${target.n},'${target.id}')">${learned?'Wiederholen':last?'Weiterlernen':'Lernen starten'} ${icon('arrow',18)}</button></div>
          <div class=score>${progressRing(amount,total,'Kapitel gelernt')}<span><strong>${amount} von ${total}</strong> Kapiteln gelernt</span></div>
        </div>
        ${last?'<p class=resume-title>'+esc(target.title)+'</p>':''}
      </div>
    </section>

    <div class=practice>
      <button onclick="$('quiz-launch').click()" class=tone2><span class=tile>${icon('quiz',23)}</span><span>Abfragen<small>${quizEntries.length} Fragen zum Stoff</small></span>${icon('more',18)}</button>
      <button onclick="$('exam-launch').click()" class="tone3 featured"><span class=tile>${icon('exam',23)}</span><span>Probe-Schularbeit<small>${examCases.length} Praxisfälle · ${examCases.flatMap(e=>e.tasks).length} Aufgaben</small></span>${icon('more',18)}</button>
      <button onclick="openReview()" class=tone1><span class=tile>${icon('star',23)}</span><span>Merkliste<small>${reviewCount===1?'1 gemerkte Frage':reviewCount+' gemerkte Fragen'}</small></span>${icon('more',18)}</button>
    </div>
    <div class="quick-actions">
      <button onclick="startSprint()">${icon('timer',18)} ${sprintEnd?'Kurzrunde fortsetzen':'10 Minuten üben'}</button>
      <button onclick="showCards()">${icon('book',18)} Karteikarten</button>
      <button onclick="showGlossary()">${icon('list',18)} Abkürzungen</button>
    </div>
    ${recommendation()}
    <div class="section-title row"><h2>Deine Lernteile</h2><button class=highlight onclick="recaps()">${icon('list',18)} Kurzfassungen</button></div>
    <div class=modules>${modules}</div>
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
      `<article class=paper data-part="${n}" data-chapter="${s.id}"><h3>${esc(s.title)}</h3><p>${esc(s.recap)}</p><button class=chapter-ask onclick="go(${s.n},'${s.id}')">Zum Kapitel ${icon('arrow',16)}</button></article>`
    ).join('')
  ).join('');
  scrollTo(0,0);
}
function navigation(id){
  const pos=nav.scrollTop;
  nav.dataset.part=part;
  nav.innerHTML=headerLink()+'<div class=eyebrow>Lernteile</div>'+parts.map(n=>
    `<button class="group tone${n} ${part===n?'active':''}" onclick="go(${n})">${icon(icons[n],20)}<span>${shortTitles[n]}</span>${icon('more',15)}</button>`+
    (part!==n?'':all(n).filter(s=>s.blocks.length&&s.kind!=='Title').map(s=>
      `<button class="sub chapter-link ${s.id===id?'chosen':''}" data-key="${s.id}" ${s.id===id?'aria-current="location"':''}>${chapterIcon(s)}<span>${esc(s.title)}</span></button>`+
      (s.id===id?(lexRows.some(r=>r.section===s)?'<button class="sub subdetail navterms" onclick="closeMenu();showGlossary(\''+s.id+'\')">Begriffe nachschlagen</button>':'')+s.blocks.map((b,i)=>headings[s.id+'b'+i]?'<button class="sub subdetail" data-key="'+s.id+'b'+i+'">'+esc(headings[s.id+'b'+i])+'</button>':'').join('')+(s.additions||[]).map((entry,j)=>'<button class="sub subdetail" data-key="'+s.id+'ba'+j+'">'+esc(entry.title)+'</button>').join(''):'')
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
  return `<article class=paper data-part="${s.n}" id="${s.id}"><h2>${esc(s.title)}</h2>${readerMenu(s)}${s.src?'<small>'+esc(s.src)+'</small>':''}
    ${s.blocks.map((b,j)=>readerBlock(b,s.id+'b'+j)).join('')}${sectionExtras(s)}${actions}</article>`;
}
function practiceChapter(id){
  if(id==='weak'||quizTopic.value!==id||!currentQuestion){quizTopic.value=id;quizTopic.onchange()}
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
  paintMarks();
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
  const sourceItems=items.slice();
  if(compact){
    for(const [id,pair] of Object.entries(essentials)){
      const s=chapter(id.split('b')[0]),t=pair.join(' – ');
      if(lower(t).includes(needle)&&!items.some(item=>item.id===id&&lower(item.t).includes(needle)))
        sourceItems.push({s,t,id:id+'-kurz',type:'Prüfungsstoff'});
    }
  }
  hits=sourceItems.filter(x=>lower(x.t).includes(needle)&&(!searchFilter||x.s.n===searchFilter));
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
quizResponse.addEventListener('input',()=>{
  quizSolution.hidden=true;
  $('quiz-status').textContent='';
});
'use strict';
// Die erste Option ist der Schlüssel. Die Reihenfolge wird pro Durchgang gemischt.
const exercises = `
3|Zwei Privatpersonen handeln mit einem gebrauchten Koffer. Welche Geschäftsart ist das?|C2C|B2C|B2B|Beide handeln privat.
3|Welches Gesetz schützt Verbraucher bei Geschäften mit Unternehmen allgemein?|KSchG|UGB|ECG|KSchG steht für Konsumentenschutzgesetz.
3|Ein Restaurant kauft beim Großhändler ein. Welches Gesetz regelt die kaufmännische Rügepflicht?|UGB|FAGG|VKrG|Das UGB enthält Regeln für Geschäfte zwischen Unternehmen.
3|Zwingende Schutzregeln gelten auch dann, wenn der Händler sie in den AGB zum Nachteil des Verbrauchers ausschließt.|Richtig|Falsch|Solche Vereinbarungen können unwirksam sein.
4|Das Hotel fragt nur nach dem Preis für 30 Handtücher. Was liegt vor?|Eine Anfrage|Eine Annahme|Ein Rücktritt|Das Hotel holt erst Informationen ein.
4|Der Lieferant bietet 50 € an. Du antwortest „Ich nehme es für 45 €“. Was ist das?|Ein neues Angebot|Eine unveränderte Annahme|Ein Fixgeschäft|Du hast den angebotenen Preis geändert.
4|Schweigen gilt grundsätzlich als Zustimmung zu einem Angebot.|Falsch|Richtig|Es braucht grundsätzlich eine Annahme, etwa durch eindeutiges Verhalten.
4|Wie lange bindet ein telefonisches Angebot im direkten Gespräch ohne eigene Frist grundsätzlich?|Es muss sofort angenommen werden|14 Kalendertage|Bis Monatsende|Im direkten Gespräch wird grundsätzlich eine sofortige Antwort erwartet.
5|Was legt eine Vereinbarung über die Qualität fest?|Eigenschaften der Ware|Transportkosten|Zahlungsfrist|Qualität beschreibt, wie die Ware beschaffen sein soll.
5|Welche Angabe ist eine zusätzliche kaufmännische Vereinbarung?|Zahlungsziel von 30 Tagen|Art der Ware|Kaufpreis|Die Parteien können die Zahlung auf einen späteren Termin verschieben.
5|Ein Hotel vereinbart eine Circa-Menge. Jede beliebige Abweichung ist erlaubt.|Falsch|Richtig|Nur vereinbarte oder übliche Abweichungen sind erlaubt.
5|Was wird bei der üblichen Bezugskalkulation zuletzt zum Bareinkaufspreis addiert?|Bezugskosten|Rabatt|Skonto|Transportkosten erhöhen den Einstandspreis.
6|Der Wirt darf gegen 100 € vom Vertrag zurücktreten. Wie heißt der Betrag?|Reugeld|Pönale|Skonto|Reugeld ermöglicht einen vereinbarten Rücktritt.
6|Für jeden Tag Verspätung sind 50 € Strafe vereinbart. Was ist das?|Pönale|Reugeld|Rabatt|Die Pönale ist eine vereinbarte Vertragsstrafe.
6|Eine fehlerfreie Tasche gefällt dir nach dem Ladenkauf nicht. Du hast immer ein gesetzliches Umtauschrecht.|Falsch|Richtig|Ein Umtausch hängt hier von der Vereinbarung oder der Kulanz des Händlers ab.
6|Welche Aufgabe hat eine Verpackung neben dem Schutz der Ware?|Transport und Lagerung erleichtern|Gewährleistung ersetzen|Kaufpreis festlegen|Verpackungen können auch informieren und werben.
7|Was bedeutet eine vereinbarte prompte Lieferung?|Sofort liefern|Liefern nach einer Mahnung|Immer am Monatsende liefern|Prompt bedeutet sofort.
7|Ein Gast holt seinen Einkauf selbst ab. Wer trägt das Transportrisiko nach der Übernahme?|Der Käufer|Der Verkäufer|Immer die Spedition|Der Käufer übernimmt die Ware und transportiert sie selbst.
7|Spätere Lieferung ist für den Käufer noch sinnvoll. Nur ein Datum ist vereinbart. Was liegt typischerweise vor?|Gewöhnliches Termingeschäft|Fixgeschäft|Promptgeschäft|Ein Termin allein macht ein Geschäft noch nicht zum Fixgeschäft.
7|Die Übergabe eines Lagerschlüssels kann eine symbolische Übergabe sein.|Richtig|Falsch|Der Schlüssel ermöglicht den Zugriff auf die Ware.
8|Der Händler verrechnet 8 × 10 € als 90 €. Was ist falsch?|Die Rechnung ist rechnerisch falsch|Die Menge ist sachlich falsch|Das Rechnungsdatum fehlt|8 × 10 € ergeben 80 €.
8|Auf dem Beleg fehlt das Rechnungsdatum. Welche Fehlerart liegt vor?|Formal|Sachlich|Rechnerisch|Eine Pflichtangabe fehlt.
8|Der Verkäufer muss vor dem Zahlungsverzug in jedem Fall dreimal mahnen.|Falsch|Richtig|Eine allgemeine Pflicht zu drei Mahnungen gibt es nicht.
8|Ein Defekt im Motor zeigt sich erst nach Wochen und war bei der normalen Kontrolle nicht erkennbar. Was ist das?|Verborgener Mangel|Offener Mangel|Annahmeverzug|Ein verborgener Mangel fällt bei der üblichen Prüfung zunächst nicht auf.
8|Im B2B-Einkauf fällt dir beim Prüfen ein Riss auf. Was tust du?|Dem Verkäufer den Mangel rechtzeitig melden|Erst nach einem Jahr reklamieren|Die Originalrechnung selbst ändern|Beschreibe den Fehler und melde ihn innerhalb angemessener Frist.
8|Ein bloß geringfügiger Mangel reicht für die Auflösung des Kaufvertrags bei der Gewährleistung.|Falsch|Richtig|Bei einem bloß geringfügigen Mangel ist eine Vertragsauflösung ausgeschlossen.
10|HTTPS allein beweist, dass der Webshop seriös ist.|Falsch|Richtig|HTTPS verschlüsselt die Verbindung. Prüfe auch das Impressum.
10|Wo findest du Angaben zum Betreiber eines Webshops?|Im Impressum|Nur im Warenkorb|Im Passwortfeld|Das Impressum hilft dir, den Anbieter zu prüfen.
10|Was sollte vor dem Absenden einer Bestellung möglich sein?|Eingabefehler berichtigen|Eine Rechnung umschreiben|Eine fremde Bestellung lesen|Prüfe Warenkorb, Adresse und Preis.
10|Die Onlinebestellung eines Hotels für den Betrieb zählt zum E-Commerce.|Richtig|Falsch|Auch B2B-Geschäfte können elektronisch stattfinden.
11|Für ein online gebuchtes Hotelzimmer zu einem festen Termin gilt eine Ausnahme vom allgemeinen FAGG-Rücktrittsrecht.|Richtig|Falsch|Für Beherbergung zu einem festen Termin gilt eine Ausnahme.
11|Wann beginnt die Frist für die Rücksendung nach einem FAGG-Rücktritt?|Mit der Rücktrittserklärung|Bei Bestellung|Nach der Rückzahlung|Nach der Erklärung hast du grundsätzlich 14 Tage für die Rücksendung.
11|Eine einheitliche Warenbestellung kommt in mehreren Paketen. Wann startet grundsätzlich die Rücktrittsfrist?|Bei Erhalt der letzten Ware|Bei Erhalt der ersten Ware|Am Bestelltag|Bei getrennter Lieferung zählt grundsätzlich die letzte Ware.
11|Bloßes Zurückschicken ohne eindeutige Rücktrittserklärung genügt immer.|Falsch|Richtig|Erkläre eindeutig, dass du vom Vertrag zurücktrittst.
14|Wie heißt der im Firmenbuch eingetragene Name eines Unternehmers?|Firma|Betriebsstätte|Sitz|Unter der Firma betreibt der Unternehmer seine Geschäfte und unterschreibt.
14|Was nutzt ein Franchisenehmer gegen Gebühr?|Ein bestehendes Geschäftskonzept|Eine Prokura|Eine Aktie|Er nutzt ein vereinbartes Konzept des Franchisegebers.
14|Wo suchst du einen hinterlegten Gesellschaftsvertrag?|Urkundensammlung|Warenliste|Kassabuch|Das Hauptbuch zeigt Registerdaten, die Urkundensammlung enthält die Dokumente.
14|Bei einem reglementierten Gewerbe brauchst du grundsätzlich einen Befähigungsnachweis.|Richtig|Falsch|Bei einem freien Gewerbe entfällt dieser Nachweis.
15|Ein Prokurist kann einer Kollegin allein aufgrund seiner Prokura selbst Prokura erteilen.|Falsch|Richtig|Prokura erteilt der eingetragene Unternehmer oder sein gesetzlicher Vertreter.
15|Zwei Prokuristen dürfen nur gemeinsam handeln. Welche Form ist das?|Gesamtprokura|Einzelprokura|Spezialhandlungsvollmacht|Die festgelegten Personen müssen gemeinsam handeln.
15|Die Vollmacht gilt für genau einen bestimmten Maschinenkauf. Was passt?|Spezialhandlungsvollmacht|Generalhandlungsvollmacht|Einzelprokura|Sie umfasst ein einzelnes Geschäft.
15|Anders als die Handlungsvollmacht wird die Prokura ins Firmenbuch eingetragen.|Richtig|Falsch|Die Prokura wird eingetragen, die Handlungsvollmacht nicht.
16|Wer führt bei der KG grundsätzlich die Geschäfte?|Komplementär|Kommanditist|Aufsichtsrat|Der Komplementär führt grundsätzlich die Geschäfte und haftet unbeschränkt.
16|Beim Einzelunternehmen ist die Haftung grundsätzlich auf das Betriebsvermögen beschränkt.|Falsch|Richtig|Auch das Privatvermögen kann betroffen sein.
16|Wo siehst du bei der OG zuerst nach, wie der Gewinn verteilt wird?|Gesellschaftsvertrag|Lieferschein|Kaufvertrag mit dem Gast|Die Gesellschafter können die Verteilung vereinbaren.
16|Welche Rechtsform teilt ihr Grundkapital in Aktien auf?|AG|OG|KG|Aktionäre halten Anteile an der Aktiengesellschaft.
17|Welche Form kann eine Person allein und ohne gesetzliches Mindestkapital gründen?|Einzelunternehmen|OG|AG|Die OG braucht mindestens zwei Personen, die AG Grundkapital.
17|Welche Kombination umfasst nur Personengesellschaften?|OG und KG|GmbH und AG|KG und GmbH|OG und KG haben persönlich haftende Gesellschafter.
17|Welche Rechtsform hat Komplementäre und Kommanditisten?|KG|OG|AG|Sie unterscheiden sich unter anderem bei Haftung und Leitung.
17|Bei einer GmbH ist eine Gewinnausschüttung jedes Jahr garantiert.|Falsch|Richtig|Eine Beteiligung garantiert keine jährliche Ausschüttung.
20|Wofür steht BWG?|Bankwesengesetz|Börsenwertgesetz|Betriebswirtschaftsgesetz|Das BWG regelt wichtige Pflichten von Banken.
20|Eine Bank kauft Aktien auf eigene Rechnung. Was ist das?|Eigengeschäft|Passivgeschäft|Konsumentenkredit|Die Bank handelt für sich selbst.
20|Wofür werden beim Lombardkredit etwa Wertpapiere eingesetzt?|Als Pfand|Als Zinszahlung|Als Kontogebühr|Sie sichern den Kredit ab.
20|Gesetzliche Ausnahmen können das Bankgeheimnis einschränken.|Richtig|Falsch|Es gibt gesetzliche Ausnahmen, etwa zur Bekämpfung von Geldwäsche.
21|Welcher Zinssatz berücksichtigt auch die einzurechnenden Zusatzkosten?|Effektiver Jahreszins|Nur der Sollzins|Nur der Referenzzins|Der effektive Jahreszins hilft beim Kreditvergleich.
21|Was bedeutet Tilgung?|Rückzahlung des geliehenen Geldes|Kreditprüfung|Zinsaufschlag|Zur Tilgung kommen Zinsen und mögliche Gebühren.
21|Welche Unterlage hilft bei der Bonitätsprüfung eines Hotels?|Jahresabschluss|Speisekarte|Zimmerplan|Er gibt Auskunft über die wirtschaftliche Lage.
21|Ein variabler Sollzins bleibt bei einer Änderung des Referenzzinses immer gleich.|Falsch|Richtig|Der variable Zins kann sich nach der vereinbarten Regel ändern.
22|Was bedeutet hohe Liquidität bei einer Anlage?|Rasch ohne großen Verlust ans Geld kommen|Garantierter Gewinn|Lange Bindung|Bei einer Reserve ist schneller Zugriff wichtig.
22|Deine Anlage bringt 2 %, die Preise steigen um 4 %. Wie verändert sich die Kaufkraft?|Sie sinkt|Sie steigt|Sie bleibt gleich|Die Preise steigen schneller als dein Guthaben.
22|Was entsteht, wenn mitangelegte Zinsen selbst wieder Zinsen bringen?|Zinseszins|Skonto|Dividende|Auch die gutgeschriebenen Zinsen werden mitverzinst.
22|Risikostufe 1 von 7 bedeutet völlige Risikofreiheit.|Falsch|Richtig|Auch die niedrigste Stufe schließt Verluste nicht aus.
23|Welcher Markt dient der Ausgabe neuer Wertpapiere?|Primärmarkt|Sekundärmarkt|Warenmarkt|Bei der ersten Ausgabe fließt dem Herausgeber Kapital zu.
23|Wie heißt eine Gewinnausschüttung an Aktionäre?|Dividende|Kupon|Tilgung|Die Dividende ist nicht garantiert.
23|Die Zinsen am Markt steigen. Was passiert bei sonst gleichen Bedingungen meist mit bestehenden Festzinsanleihen?|Der Kurs sinkt|Der Kurs steigt|Der Kupon steigt|Neue Anleihen mit höheren Zinsen werden attraktiver.
23|Wodurch bildet sich ein Aktienkurs an der Börse?|Angebot und Nachfrage|Nur durch den Nennwert|Nur durch den letzten Gewinn|Auch Zinsen und Nachrichten beeinflussen die Kaufentscheidungen.
23|Ein ETF kann an der Börse gehandelt werden.|Richtig|Falsch|Viele ETFs bilden einen Index nach.
23|Wie heißt die Person, die eine Anleihe kauft, gegenüber dem Herausgeber?|Gläubiger|Gesellschafter|Geschäftsführer|Sie hat Anspruch auf die vereinbarten Zahlungen.
`;
const pairs=`
3|Gesetze|Allgemeines Vertragsrecht=ABGB|Regeln für Unternehmer=UGB|Konsumentenschutz=KSchG
3|Geschäftsarten|Hotel kauft vom Großhändler=B2B|Gast kauft privat im Laden=B2C|Privatverkauf an Nachbarin=C2C
4|Weg zum Vertrag|Bitte um Preisauskunft=Anfrage|Verbindlicher Vertragsvorschlag=Angebot|Rechtzeitige unveränderte Zustimmung=Annahme
5|Preis und Menge|Preisnachlass für große Mengen=Mengenrabatt|Nachlass für rasche Zahlung=Skonto|Transportkosten zum Käufer=Bezugskosten
6|Besondere Vereinbarungen|Strafe bei Vertragsverletzung=Pönale|Betrag für erlaubten Rücktritt=Reugeld|Eigentum erst bei voller Zahlung=Eigentumsvorbehalt
7|Lieferzeit|Unverzüglich=Promptgeschäft|Später noch sinnvoll und Termin vereinbart=Termingeschäft|Nach dem Fest nutzlos=Fixgeschäft
8|Belegprüfung|Rechnungsdatum fehlt=Formal|Andere Artikel als geliefert verrechnet=Sachlich|Summe falsch addiert=Rechnerisch
8|Verzug|Zu späte Lieferung=Lieferverzug|Korrekte Ware grundlos abgelehnt=Annahmeverzug|Fällige Rechnung zu spät bezahlt=Zahlungsverzug
10|Online einkaufen|Angaben zum Händler=Impressum|Verschlüsselte Verbindung=HTTPS|Meldung über Bestelleingang=Empfangsbestätigung
11|Fristbeginn beim FAGG im Regelfall|Rücktritt bei einzelner Ware=Erhalt der Ware|Rücktritt bei Dienstleistung=Vertragsabschluss|Rücksendung=Rücktrittserklärung
14|Unternehmensbegriffe|Eingetragener Name=Firma|Öffentliches Register=Firmenbuch|Betreibt das Unternehmen=Unternehmer
15|Handlungsvollmachten|Ein bestimmter Kauf=Spezialhandlungsvollmacht|Alle üblichen Einkäufe=Arthandlungsvollmacht|Übliche Geschäfte des ganzen Betriebs=Generalhandlungsvollmacht
16|Organe der AG|Leitet die Gesellschaft=Vorstand|Überwacht die Leitung=Aufsichtsrat|Versammlung der Aktionäre=Hauptversammlung
17|Rechtsformen|Offene Gesellschaft=OG|Kommanditgesellschaft=KG|Gesellschaft mit beschränkter Haftung=GmbH
20|Bankgeschäfte|Bank vergibt einen Kredit=Aktivgeschäft|Bank nimmt Spargeld an=Passivgeschäft|Bank kauft Aktien für sich=Eigengeschäft
21|Kreditbegriffe|Darf ich den Vertrag abschließen?=Kreditfähigkeit|Kann und will ich zurückzahlen?=Kreditwürdigkeit|Einschätzung des Ausfallrisikos=Rating
22|Magisches Dreieck|Verluste vermeiden=Sicherheit|Ertrag erzielen=Rentabilität|Schnell ans Geld kommen=Liquidität
23|Wertpapiere|Anteil an einer AG=Aktie|Geld an Herausgeber verleihen=Anleihe|Anteil an einem Fonds=Investmentzertifikat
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
  addExercise(id,'Ordne zu – '+topic,{type:'match',pairs:matches.map(m=>m.split('='))});
}
const deNum=n=>Number(n.toFixed(2)).toLocaleString('de-AT',{useGrouping:false});
function calculation(id,title,generate){
  addExercise(id,title,{type:'number',generate:()=>{
    const [q,n,steps,unit='€']=generate(2+Math.floor(Math.random()*8),2+Math.floor(Math.random()*5));
    const answer=deNum(n);
    return {prompt:q,answer,unit,hint:steps+' = '+answer+' '+unit};
  }});
}
calculation(5,'Warenwert',(a,b)=>[`Ein Restaurant kauft ${a*5} kg zu je ${b+7} €. Wie hoch ist der Warenwert?`,a*5*(b+7),`${a*5} × ${b+7}`]);
calculation(5,'Rabattbetrag',(a,b)=>[`Die Ware kostet ${a*100} €. Wie viel Euro sparst du mit ${b*2} % Rabatt?`,a*b*2,`${a*100} × ${b*2} ÷ 100`]);
calculation(5,'Überweisungsbetrag',(a,b)=>[`Zahlung innerhalb der Skontofrist. Rechnung über ${a*100} €, ${b} % Skonto. Wie viel überweist du?`,a*(100-b),`${a*100} − ${a*b}`]);
calculation(5,'Einstandspreis',(a,b)=>[`Listenpreis ${a*100} €, 10 % Rabatt, dann 2 % Skonto. Dazu ${b*5} € Bezugskosten. Wie hoch ist der Einstandspreis?`,a*90*.98+b*5,`${a*100} × 0,90 × 0,98 + ${b*5}`]);
calculation(6,'Vertragsstrafe',(a,b)=>[`Eine Pönale von ${a*10} € je Tag wird fällig. Wie viel sind das für ${b} Tage?`,a*10*b,`${a*10} × ${b}`]);
calculation(8,'Rechnungsdifferenz',(a,b)=>[`Geliefert wurden ${a*10} Gläser. Verrechnet wurden ${a*10+b} Gläser zu je ${a} € netto. Um wie viel ist die Rechnung netto zu hoch?`,a*b,`(${a*10+b} − ${a*10}) × ${a}`]);
calculation(16,'Gewinnanteil',(a,b)=>[`Der OG-Vertrag sieht für Lena ${b*10} % des Gewinns von ${a*1000} € vor. Welcher Betrag entfällt auf sie?`,a*b*100,`${a*1000} × ${b*10} ÷ 100`]);
calculation(21,'Variabler Sollzins',(a,b)=>[`Referenzzins ${b} %, Marge ${deNum(a/4)} Prozentpunkte. Wie hoch ist der Sollzins in Prozent?`,b+a/4,`${b} + ${deNum(a/4)}`,'%']);
calculation(21,'Jahreszinsen',(a,b)=>[`Ein Kredit über ${a*1000} € wird ein ganzes Jahr zu ${b} % verzinst, ohne Tilgung. Wie hoch sind die Zinsen?`,a*b*10,`${a*1000} × ${b} ÷ 100`]);
calculation(22,'Zinseszins',(a,b)=>[`${a*1000} € bleiben zwei Jahre mit ${b} % jährlicher Verzinsung angelegt. Wie hoch ist das Endkapital mit Zinseszins vor Steuern?`,a*1000*(1+b/100)**2,`${a*1000} × ${deNum(1+b/100)}²`]);
calculation(23,'Kursgewinn',(a,b)=>[`Du kaufst ${a*10} Aktien zu 40 € und verkaufst zu ${40+b} €. Berechne den Kursgewinn vor Kosten und Steuern.`,a*10*b,`${a*10} × (${40+b} − 40)`]);
calculation(23,'Kurswert einer Anleihe',(a,b)=>[`Nennwert ${a*1000} €, Kurs ${100-b} %. Wie hoch ist der Kurswert ohne Spesen und Stückzinsen?`,a*10*(100-b),`${a*1000} × ${100-b} ÷ 100`]);
calculation(23,'Dividendenrendite',(a,b)=>[`Kurs ${a*10} €, Dividende ${deNum(a*b/10)} € je Aktie. Wie hoch ist die Dividendenrendite in Prozent?`,b,`${deNum(a*b/10)} ÷ ${a*10} × 100`,'%']);
calculation(23,'Kurs-Gewinn-Verhältnis',(a,b)=>[`Eine Aktie kostet ${a*2*b} €. Der Gewinn je Aktie beträgt ${b} €. Berechne das KGV.`,a*2,`${a*2*b} ÷ ${b}`,'']);

// Pro Frage zählt der erste Versuch eines Durchgangs. Alte Fragen behalten ihre Merkliste.
const skillKey='bvw-uebungen-v2';
const skill=readLocal(skillKey,{});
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
  skill[k]=s;
  persist(skillKey,skill);
  refreshDashboard();
}
function priority(e){
  const s=statFor(e);
  return !s?2:!s.run?4:s.next<=Date.now()?3:1;
}
function quizStats(n){
  const seen=quizEntries.filter(e=>e.section.n===n&&statFor(e));
  const ok=seen.filter(e=>statFor(e).run>0).length;
  return seen.length?'Zuletzt richtig · '+ok+' von '+seen.length+' geübten Fragen':'Noch keine Fragen geprüft';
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
const quizKinds={pick:'Auswahl',match:'Zuordnung',number:'Rechnung'};
function buildPage(entry){
  const spec=entry.generate?.()||{};
  return {entry,...spec,response:'',feedbackVisible:false,options:entry.options?.length===2?(entry.options.includes('Ja')?['Ja','Nein']:['Richtig','Falsch']):shuffle([...(entry.options||entry.pairs?.map(x=>x[1])||[])])};
}
function questionInputs(page){
  const e=page.entry,area=$('answer-options');
  area.onchange=null;area.replaceChildren();
  quizResponse.hidden=!!e.type;
  $('free-label').hidden=!!e.type;
  if(e.type==='pick'){
    area.innerHTML=page.options.map((opt,i)=>'<label class="pick-option"><input type=radio name=pick value="'+i+'" '+(page.response===opt?'checked':'')+'>'+esc(opt)+'</label>').join('');
    area.onchange=ev=>{quizResponse.value=page.options[Number(ev.target.value)];answerChanged()};
  }else if(e.type==='match'){
    const saved=page.response.split('|');
    area.innerHTML=e.pairs.map(([clue],i)=>'<label class=match-option>'+esc(clue)+'<select><option value="">Auswählen …</option>'+page.options.map(opt=>'<option '+(saved[i]===opt?'selected':'')+'>'+esc(opt)+'</option>').join('')+'</select></label>').join('');
    area.onchange=()=>{quizResponse.value=[...area.querySelectorAll('select')].map(x=>x.value).join('|');answerChanged()};
  }else if(e.type==='number'){
    area.innerHTML='<label>Dein Ergebnis '+(page.unit?'in '+page.unit:'')+'<input class=field inputmode=decimal autocomplete=off></label>';
    const input=area.querySelector('input');
    input.value=page.response;
    input.oninput=()=>{quizResponse.value=input.value;answerChanged()};
    input.onkeydown=ev=>{if(ev.key==='Enter')quizReveal.click()};
  }
  $('quiz-chapter').textContent=(e.options?.length===2?'Richtig oder falsch':quizKinds[e.type]||'Freitext')+' · '+e.section.title;
  $('quiz-question').textContent=page.prompt||e.question;
  function answerChanged(){quizSolution.hidden=true;$('quiz-status').textContent=''}
}
function numberValue(raw){
  const s=raw.trim().replace(/\s*(?:€|%|Euro)$/i,'').trim().replace(/[\s\u00a0]/g,'');
  if(!/^-?\d+(?:[.,]\d+)?$/.test(s))return NaN;
  return Number(s.replace(',','.'));
}
function gradeQuestion(response,page){
  const e=page.entry,yes=[],no=[];
  if(e.type==='match'){
    const choices=response.split('|');
    e.pairs.forEach(([a,b],i)=>(choices[i]===b?yes:no).push(a+' → '+b));
  }else if(e.type==='pick'){
    (response===e.options[0]?yes:no).push(e.options[0]+' – '+e.hint);
  }else if(e.type==='number'){
    (Math.abs(numberValue(response)-numberValue(page.answer))<.00001?yes:no).push(page.hint);
  }else{
    const text=response.toLowerCase().replace(/ß/g,'ss').normalize('NFD').replace(/\p{M}/gu,'');
    for(const [test,hint] of e.criteria)(test.test(text)?yes:no).push(hint);
  }
  return {yes,no,ok:no.length===0};
}
function displayResult(response,record){
  const page=quizHistory[quizPosition],e=page.entry;
  const {yes,no,ok}=gradeQuestion(response,page);
  const box=(label,cls,items)=>items.length?'<div class="feedback '+cls+'"><b>'+label+'</b><ul>'+items.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul></div>':'';
  $('quiz-answer').innerHTML=box(e.type?'Richtig':'Erkannte Kernpunkte','right',yes)+
    box(e.type?'So stimmt es':'Noch ergänzen oder prüfen',e.type?'wrong':'missing',no)+
    (!e.type?'<small>Stichwortprüfung · Eigene Formulierungen und Verneinungen können falsch erkannt werden.</small>':'')+
    (record&&page.graded?'<small>Für den Lernstand zählt dein erster Versuch.</small>':'');
  if(record&&!page.graded){
    page.graded=true;
    page.ok=ok;
    if(sprintEnd)sprintResults.push(ok);
    logResult(e,ok);
    if(!ok&&quizTopic.value!=='review'&&!quizQueue.includes(e)&&quizQueue.length>=3)quizQueue.splice(quizQueue.length-3,0,e);
  }
  quizSolution.hidden=false;
  updateQuizProgress();
  if(record){
    if((!sprintEnd&&quizPosition===quizHistory.length-1&&!quizQueue.length)||!$('round-summary').hidden)showRoundSummary();
  }
}
const fmtTime=ms=>Math.floor(Math.ceil(ms/1000)/60)+':'+String(Math.ceil(ms/1000)%60).padStart(2,'0');
let sprintEnd=0;
const sprintResults=[];
function startSprint(){
  if(!sprintEnd){
    sprintEnd=Date.now()+600000;
    roundTopics.clear();sprintResults.length=0;
    quizTopic.value='all';switchTopic(true);
    $('sprint-bar').hidden=false;
    syncQuizReview();
    tickClocks();
  }
  refreshDashboard();quiz.showModal();
}
function endSprint(){
  if(!sprintEnd)return;
  sprintEnd=0;
  $('sprint-bar').hidden=true;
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
function createQueue(choice){
  const filtered=quizEntries.filter(e=>choice==='calc'&&e.type==='number'||choice==='free'&&!e.type||choice==='assign'&&e.type==='match'||choice==='select'&&e.type==='pick'||choice==='all'||choice==='part-'+e.section.n||choice===e.section.id||
    (choice==='review'&&quizReview.has(reviewKey(e)))||(choice==='weak'&&priority(e)>=3));
  const stack=shuffle(filtered).sort((a,b)=>priority(a)-priority(b));
  if(sprintEnd&&choice==='all'){
    const partsLeft=parts.map(n=>stack.filter(e=>e.section.n===n)),mixed=[];
    while(partsLeft.some(list=>list.length))for(const list of partsLeft)if(list.length)mixed.push(list.pop());
    return mixed.reverse();
  }
  return stack;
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
  let correct=0,numbers=0;
  const list=document.createElement('ol');
  const scores=activeExamTasks.map(({task,response},i)=>{
    const item=document.createElement('li'),raw=response.value.trim();
    const numerical=task.number!==undefined;
    const ok=numerical&&Math.abs(numberValue(raw)-task.number)<0.0001;
    if(numerical){numbers++;if(ok)correct++}
    item.innerHTML='<b>'+esc(task.question)+'</b><p>Deine Antwort · '+esc(raw||'Offen gelassen')+'</p><p>'+esc(task.solution)+'</p>';
    let points=0;
    if(numerical||!raw){
      points=ok?2:0;
      item.insertAdjacentHTML('beforeend','<b class="'+(ok?'good':'bad')+'">'+points+' / 2 Punkte</b>');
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
    result.className='exam-breakdown';
    result.innerHTML=(pending?'':progressRing(earned,total,'Erreichte Punkte'))+'<div><b>'+esc(caption)+'</b><small>Eigener Übungsschlüssel ab 90 / 80 / 65 / 50 % für 1 / 2 / 3 / 4.</small></div>';

  }
  summarize();
  heading.textContent=numbers?correct+' von '+numbers+' Rechenantworten richtig':'Auswertung';
  examResult.replaceChildren(heading,result,list);
  if(focus&&examDialog.open){heading.tabIndex=-1;heading.focus();heading.scrollIntoView({block:'start'})}
}
function initTimers(){
  $('exam-start').onclick=startExam;
  $('end-sprint').onclick=endSprint;
  $('exam-form').onsubmit=event=>{event.preventDefault();finishExam()};
  const clear=$('exam-clear');
  clear.onclick=()=>{
    if((examClock||activeExamTasks.some(t=>t.response.value))&&!confirm('Diese Übung samt Antworten zurücksetzen?'))return;
    try{sessionStorage.removeItem(examKey());sessionStorage.removeItem(clockKey())}catch{}
    examClock=null;renderExam();
  };
  for(const key of ['all','0','1','2']){
    try{
      const old=JSON.parse(sessionStorage.getItem('bvw-exam-draft-v1-'+key+'-clock'));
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
  deck=shuffle(lexRows.filter(r=>pick==='all'||pick==='saved'&&savedCards.has(r.heading)||Number(pick)===r.section.n));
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
const abbrevs='EVI GISA ABGB UGB KSchG FAGG VGG ECG PHG VKrG AGB B2B B2C C2C OG KG GmbH AG GesbR FlexKapG e.U. KöSt KESt ESt USt BWG FMA EZB EBA EURIBOR ETF KGV SRI BIB ppa. i.V.'.split(' ');
function showGlossary(id=''){
  const filter=$('dictionary-search'),abbr=$('dictionary-short');
  abbr.checked=!id;filter.value='';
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
const folded=new Set('s4ba1 s5ba1 s6ba3 s7ba1 s8ba6 s10ba4 s11ba4 s14ba2 s15ba0 s16ba0 s20ba2 s23ba1 s24ba0 s24ba1'.split(' '));
const examples={
  s5ba0:/1\.000 € minus.+/,
  s8ba7:/Beispiel für eine Mängelrüge.+/,
  s11ba3:/Beim privat bestellten.+?grundsätzlich nicht\./,
  s14ba3:/„Wolke 7.+?der Betrieb\./,
  s21ba1:/3 % EURIBOR.+?% Sollzins\./,
  s22ba1:/Bei 3 % Ertrag.+?1 %\./,
  s23ba2:/Du kaufst.+?Steuern\./,
  s23ba5:/Hält ein Fonds.+?möglich\./
};
const pitfalls={
  s3:'Entscheidend ist der Zweck des Kaufs. Auch ein Unternehmer kann privat einkaufen.',
  s4:'Eine Anfrage ist noch kein Angebot. Wer den angebotenen Preis ändert, macht selbst ein neues Angebot.',
  s5:'Berechne Skonto erst nach dem Rabatt. Addiere die Bezugskosten am Schluss.',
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
  return {s5ba0:'Menge und Preis',s20ba0:'Kreditarten und Bankleistungen'}[id]||entry.title;
}
function noteMarkup(s,entry,j){
  const id=s.id+'ba'+j;
  const source='<p class="source-note">'+esc(entry.source)+'</p>';
  const para=t=>'<p>'+esc(t.trim()).replaceAll('\n','<br>')+'</p>';
  if(folded.has(id)){
    const answers={
      s24ba0:'1. Das Hotel kauft für den Betrieb. Bei B2B gilt das FAGG nicht.\n2. Der Lieferant darf den ganzen Betrag von einem einzigen OG-Gesellschafter verlangen.',
      s24ba1:'1. Pönale ist eine Vertragsstrafe. Reugeld erlaubt den vereinbarten Rücktritt.\n2. Für den Kredit braucht der Handlungsbevollmächtigte eine besondere Ermächtigung.\n3. Angebot und Nachfrage bestimmen den Aktienkurs. Gewinne, Zinsen und Nachrichten wirken darauf ein.'
    };
    return unfold(entry.title,para(entry.text)+(answers[id]?unfold('Lösungen anzeigen',para(answers[id])):'')+source,'example target',id);
  }
  const piece=examples[id]&&entry.text.match(examples[id])?.[0];
  const body=piece?para(entry.text.replace(piece,'').trim())+unfold('Beispiel ansehen',para(piece),'example',id+'-example'):para(entry.text);
  const label=noteLabel(id,entry);
  return '<section class="study-note target" id="'+id+'"><h3>'+esc(label)+'</h3>'+body+source+'</section>';
}
const headings={
  s3b1:'Wichtige Gesetze',s4b3:'Gültigkeit und Form',s5b2:'Nachlässe und Preisberechnung',s7b1:'Lieferzeit und Erfüllungsort',
  s8b1:'Mängel und Gewährleistung',s8b4:'Rechnung und Pflichten des Käufers',s14b2:'Eintragung und Firmenbuch',
  s15b3:'Handlungsvollmacht',s16b2:'Personengesellschaften',s16b4:'Kapitalgesellschaften',s16b9:'Steuern und weitere Formen',
  s20b1:'Geschäfte aus Sicht der Bank',s21b1:'Kreditprüfung',s23b2:'Anleihen',s23b4:'Aktien',s23b5:'Fonds'
};
function readerBlock(b,id){
  const title=headings[id]?'<h3 class="subheading">'+headings[id]+'</h3>':'';
  if(id==='s14b1'){
    const core='<strong>Firmenarten</strong> – Eine Personenfirma nennt einen Namen, eine Sachfirma die Tätigkeit. Eine Fantasiefirma nutzt einen erfundenen Namen. Eine gemischte Firma kombiniert mehrere Merkmale.<br>Der Name muss unterscheidbar sein und darf nicht täuschen.';
    return block({...b,h:core},id)+unfold('Beispiele zu den Firmenarten','<p>'+b.h.split('<br>Der Name')[0]+'</p>','example',id+'-example');
  }
  if(id==='s16b1'){
    const example=b.text.match(/Beispiel ist .+$/)?.[0];
    if(example)return block({...b,h:b.h.replace(example,'')},id)+unfold('Beispiel zum Einzelunternehmen','<p>'+esc(example)+'</p>','example',id+'-example');
  }
  if(id==='s5b2'){
    const ex=b.text.match(/Bei 1\.000 €.+?970 €\./)?.[0];
    if(ex)return title+block({...b,h:b.h.replace(ex+' ','')},id)+unfold('Beispiel zum Skonto','<p>'+esc(ex)+'</p>','example',id+'-example');
  }
  if(id==='s11b3'||id==='s16b11'||id==='s23b7')return '<div class="optional-reading">'+block(b,id)+'</div>';
  return title+block(b,id);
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
    '<button onclick="$(\'read-settings\').showModal()" aria-label="Lesemodus">Aa</button></div>';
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
      reader.highlights.splice(i,1);persist(readerKey,reader);paintMarks();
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
    if(!root||root.textContent.slice(offset,offset+text.length)!==text)return;
    const walk=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),runs=[];
    let pos=0;
    while(walk.nextNode()){
      const node=walk.currentNode,next=pos+node.length;
      if(next>offset&&pos<offset+text.length&&node.length)runs.push([node,Math.max(offset-pos,0),Math.min(offset+text.length-pos,node.length)]);
      pos=next;
    }
    for(const [node,from,to] of runs){
      const r=new Range();r.setStart(node,from);r.setEnd(node,to);
      const stripe=document.createElement('span');stripe.dataset.stripe=i;r.surroundContents(stripe);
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
    if(match>=0)reader.highlights.splice(match,1);else reader.highlights.push(m);
    persist(readerKey,reader);dismissSelection();getSelection().removeAllRanges();paintMarks();
  };
}



// Kurze Ergänzungen zu den unveränderten Hauptabsätzen. Die Kennung verweist
// auf denselben Unterabschnitt wie in der ausführlichen Ansicht.
const essentials={
 s3ba0:['Vertragsfreiheit','Du wählst grundsätzlich Vertragspartner und Inhalt. Nachgiebige Regeln kannst du ändern, zwingende Schutzregeln nicht zum Nachteil des Verbrauchers.'],
 s3ba1:['VKrG','Das Verbraucherkreditgesetz verlangt bei erfassten Krediten vorab Informationen über Kosten und effektiven Jahreszins.'],
 s4ba0:['Bestellung','Eine Anfrage ist unverbindlich. Änderst du bei der Bestellung den angebotenen Preis, machst du ein neues Angebot.'],
 s5ba0:['Menge und Preis','Bei Circa-Mengen sind übliche oder vereinbarte Abweichungen erlaubt. Variable Preise brauchen eine klare Berechnungsgrundlage.'],
 s6ba0:['KSchG und AGB','Unklare, überraschende oder grob benachteiligende Klauseln können unwirksam sein.'],
 s6ba1:['Rücktritt und Umtausch','Rücktritt braucht eine Vereinbarung oder einen gesetzlichen Grund. Bei Haustürgeschäften auch das KSchG prüfen. Bei fehlerfreier Ladenware ist Umtausch meist freiwillig.'],
 s6ba2:['Verpackung','Sie schützt die Ware, erleichtert Transport und Lagerung, informiert und wirbt. Eigentum und Transportrisiko getrennt prüfen.'],
 s7ba0:['Versand','Beim üblichen Verbraucherkauf trägt der Händler das Risiko bis zur Übergabe. Beauftragt der Käufer selbst einen anderen Beförderer, kann es früher übergehen.'],
 s7ba2:['Übergabe','Körperlich durch Aushändigen, symbolisch durch Übergabe eines Zeichens, digital durch Bereitstellung.'],
 s7ba3:['Kaufvertrag prüfen','Angebot und Annahme vergleichen, dann Bestellung, Lieferung, Lieferschein und Rechnung auf Ware, Menge, Qualität, Preis und Fristen prüfen.'],
 s8ba0:['Nachfrist','Zusätzliche Lieferzeit. Bei verschuldetem Verzug kann der Käufer unter Umständen Mehrkosten eines Deckungskaufs verlangen.'],
 s8ba1:['Gewährleistung','Bei gebrauchter beweglicher Ware im B2C-Kauf sind statt zwei Jahren nur unter besonderen Voraussetzungen einzeln vereinbarte zwölf Monate möglich. Bei üblichen B2C-Warenkäufen wird im ersten Jahr vermutet, dass der Mangel bei Übergabe vorlag. Nach dem ABGB grundsätzlich sechs Monate.'],
 s8ba2:['Zahlungsverzug','Drei Mahnungen sind keine Pflicht. Ohne andere Vereinbarung grundsätzlich 4 % jährlich. Bei verschuldetem B2B-Verzug Basiszinssatz plus 9,2 Prozentpunkte, sonst 4 %. Bei B2B können 40 € Betreibungskosten dazukommen.'],
 s8ba3:['Produkthaftung','Grundsätzlich haften Hersteller oder Importeur. Wer einen bekannten Mangel absichtlich verschweigt, handelt arglistig.'],
 s8ba4:['Absicherung','Bonität prüfen, Vorauszahlung vereinbaren oder bei gleichzeitiger Leistung die Ware erst gegen Zahlung übergeben.'],
 s8ba5:['Belegfehler','Formal – Pflichtangabe fehlt. Sachlich – Ware, Menge oder Preis weichen ab. Rechnerisch – falsch gerechnet. Fehler auf Kopie markieren, Position, Ist- und Sollwert festhalten, Berichtigung anfordern. Original aufbewahren.'],
 s8ba7:['Untersuchungs- und Rügepflicht','Beim B2B-Warenkauf Lieferung prüfen und Mängel dem Verkäufer innerhalb angemessener Frist melden. Versteckte Mängel nach der Entdeckung melden. Sonst droht der Verlust von Ansprüchen.'],
 s10ba0:['Sicher einkaufen','Anbieter, Ware, Gesamtpreis, Lieferung, Zahlung, Rücktritt und Gewährleistung prüfen. HTTPS verschlüsselt die Verbindung. Es garantiert keinen seriösen Anbieter.'],
 s10ba1:['Bestellung','Impressum und Bestellschritte müssen klar sein, Eingaben korrigierbar und AGB speicherbar. Eine Empfangsbestätigung allein ist noch keine Annahme.'],
 s10ba2:['Bestellbutton','Bei kostenpflichtigen B2C-Bestellungen muss die Zahlungspflicht eindeutig sein. Sonst ist der Verbraucher nicht gebunden.'],
 s10ba3:['Chancen und Risiken','Schneller Preisvergleich, größere Reichweite und flexible Einkaufszeiten. Risiken sind Betrug, Datenmissbrauch und fehlende Besichtigung.'],
 s11ba0:['Frist und Ausnahmen','Bei getrennten Lieferungen zählt grundsätzlich die letzte Ware. Ohne Belehrung verlängert sich die Frist um zwölf Monate. Bei rechtzeitig nachgeholter Belehrung bleiben ab dann 14 Tage. Ausnahmen gelten etwa für personalisierte oder schnell verderbliche Waren und entsiegelte Software.'],
 s11ba1:['Abschlussort','Bei Werbefahrten und Haustürgeschäften Rücktrittsrecht prüfen. Im Laden gibt es bei einwandfreier Ware kein allgemeines Rücktrittsrecht.'],
 s11ba2:['Erstattung','Grundsätzlich über dasselbe Zahlungsmittel inklusive Standardversand. Der Händler darf unter Umständen die Ware oder den Versandnachweis abwarten.'],
 s11ba3:['Onlineverträge','Bei erfassten Onlineverträgen gibt es eine Rücktrittsfunktion. Für Hotelzimmer zu festen Terminen gilt eine Ausnahme vom Rücktrittsrecht.'],
 s14ba0:['Gründung','Nachfrage, Konkurrenz und Kosten prüfen. Bei Übernahme können Verpflichtungen mitkommen. Franchising bedeutet Nutzung eines Konzepts gegen Gebühr. Reglementierte Gewerbe erfordern grundsätzlich einen Befähigungsnachweis.'],
 s14ba1:['Vertretung','Im Firmenbuch prüfen, wer allein oder nur gemeinsam unterschreiben darf.'],
 s14ba3:['Firmenfortführung','Bei einer Übernahme darf der bisherige Name grundsätzlich mit ausdrücklicher Zustimmung weiterverwendet werden.'],
 s16ba1:['Gewinnverteilung','Bei OG und KG zählt zuerst der Gesellschaftsvertrag, bei der GmbH grundsätzlich die eingezahlten Stammeinlagen, bei der AG die Aktien. Ausschüttungen sind nicht garantiert. Die FlexKapG ermöglicht Mitarbeiterbeteiligungen.'],
 s20ba0:['Weitere Bankgeschäfte','Konsumentenkredit für private Anschaffungen, Lombardkredit gegen Pfand, Bankgarantie als bedingtes Zahlungsversprechen und Leasing als Nutzung gegen Entgelt.'],
 s20ba1:['Finanzmarkt','Geldmarkt für kurzfristige, Kapitalmarkt für mittel- und langfristige Finanzierung.'],
 s20ba3:['Bankaufsicht','Das BWG regelt Bankpflichten. Das Bankgeheimnis hat gesetzliche Ausnahmen. FMA – österreichische Aufsicht. EBA – europäische Standards. EZB – direkte Aufsicht über bedeutende Banken.'],
 s21ba0:['Kreditablauf','Antrag → Kreditprüfung → Entscheidung und Vertrag → laufende Überwachung.'],
 s21ba1:['Zinsen','Geldbeschaffungskosten und Ausfallrisiko beeinflussen die Zinsen. Schlechte Bonität kann Kredite verteuern.'],
 s21ba2:['Bonitätsprüfung','Einnahmen und Ausgaben vergleichen. Privat Gehaltszettel und Kontoauszüge, bei Unternehmen Jahresabschluss, Firmenbuchauszug und Kennzahlen prüfen.'],
 s21ba3:['Sicherheiten','Hypothek und Pfand sichern mit Vermögenswerten ab, bei der Bürgschaft haftet eine andere Person, bei der Zession tritt man eine Forderung ab. Bereitstellung und vorzeitige Tilgung können zusätzlich kosten.'],
 s22ba0:['Anlagevergleich','Sparbuch meist sicher mit niedrigem Ertrag, Festgeld zeitlich gebunden, Aktien mit höheren Gewinnchancen und Verlustrisiken.'],
 s22ba1:['Zinseszins','Mitangelegte Zinsen bringen weitere Zinsen. Der Risikoindikator SRI reicht von 1 bis 7. Auch Stufe 1 ist nicht risikofrei.'],
 s22ba2:['Anlagepyramide','Unten steht die verfügbare Geldreserve, oben riskantere Anlagen. Nachhaltigkeit erweitert das magische Dreieck zum Viereck.'],
 s23ba0:['Börsenhandel','Am Primärmarkt erhält der Herausgeber das Kapital, am Sekundärmarkt der bisherige Besitzer.'],
 s23ba2:['Aktienkennzahlen','KGV = Aktienkurs ÷ Gewinn je Aktie. Dividendenrendite = Dividende je Aktie ÷ Kurs × 100.'],
 s23ba3:['Fonds','Rückgabe nach Fondsbedingungen. Ein ETF wird an der Börse gehandelt und bildet oft einen Index nach. Gebühren und Ausgabeaufschlag mindern den Ertrag.'],
 s23ba4:['Börsen und Anleihen','Handel vor Ort oder elektronisch. Staaten, Unternehmen und Banken geben Anleihen aus. Pfandbriefe haben eine zusätzliche Deckung.'],
 s23ba5:['Risikostreuung','Mehrere Anlagen verringern das Risiko einzelner Ausfälle. Vereinfachte Reihenfolge nach steigendem Risiko im Unterricht – Sparbuch, Anleihe, Fondsanteil, Aktie, Option.']
};
const compactKey='bvw-pruefungsstoff-v1';
let compact=readLocal(compactKey,true)===true;
function concise(id){
  const pair=essentials[id];
  return pair?'<p class="target concise" id="'+id+'-kurz"><strong>'+esc(pair[0])+'</strong> – '+esc(pair[1])+'</p>':'';
}
function syncMode(){
  document.body.classList.toggle('compact',compact);
  $('compact').setAttribute('aria-checked',String(compact));
  $('compact').title=compact?'Alle Lernhilfen wieder anzeigen':'Lernseiten ohne Beispiele, Wiederholungen und Übungen lesen';
}
function initMode(){
  syncMode();
  const narrow=matchMedia('(max-width:1060px)');
  const searchHint=()=>q.placeholder=narrow.matches?'Suchen …':'Lernstoff durchsuchen …';
  searchHint();narrow.addEventListener('change',searchHint);
  $('compact').onclick=()=>{
    const reading=view==='read';
    const edge=document.querySelector('header').getBoundingClientRect().bottom+10;
    const anchor=reading&&[...main.querySelectorAll('article.paper,article.paper>p,article.paper>.study-note,article.paper>figure,article.paper>.scroll,article.paper>h2')].filter(el=>el.getClientRects().length&&el.getBoundingClientRect().top<=edge).at(-1);
    const top=anchor&&anchor.getBoundingClientRect().top;
    compact=!compact;
    persist(compactKey,compact);
    dismissSelection();
    main.querySelectorAll('.requested').forEach(el=>el.classList.remove('requested'));
    syncMode();
    if(view==='search')search();
    if(reading){
      navigation(activeId);
      if(!anchor)return;
      const sibling=anchor.classList.contains('concise')?$(anchor.id.replace('-kurz','')):$(anchor.id+'-kurz');
      const target=anchor.getClientRects().length?anchor:sibling?.getClientRects().length?sibling:anchor.closest('article');
      if(target)scrollBy(0,target.getBoundingClientRect().top-top);
    }
  };
}
// Auf ausdrücklichen Aufruf bleibt auch ein Treffer aus den Zusatzinhalten erreichbar.
function showTarget(el){
  if(el.classList.contains('concise'))el.classList.add('requested');
  if(el.closest('.study-note'))el.closest('.study-note').classList.add('requested');
  const container=el.closest('.study-note, .source-list, .chapter-recap, main>details, .optional-reading');
  if(container)container.classList.add('requested');

  for(let d=el.closest('details');d;d=d.parentElement.closest('details')){
    d.classList.add('requested');d.open=true;
  }
}



// Gemeinsame Anzeige für Kapitel, Übungen und Prüfung.
function progressRing(count,total,description){
  const value=total?percent(count,total):0;
  return '<span class="progress-ring" role="img" aria-label="'+esc(description)+' · '+value+' %">'+
    '<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="28"/>'+
    '<circle class="ring-value" cx="32" cy="32" r="28" pathLength="100" stroke-dasharray="'+value+' 100" opacity="'+(value?1:0)+'"/></svg>'+
    '<b>'+value+'<small>%</small></b></span>';
}
const chapterSymbols={s3:'scales',s4:'pen',s5:'list',s6:'file',s7:'parcel',s8:'warning',s10:'cart',s11:'shield',s14:'firm',s15:'key',s16:'people',s17:'grid',s20:'bank',s21:'calculator',s22:'triangle',s23:'chart',s24:'quiz'};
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
  const page=quizHistory[quizPosition];
  if(!page)return;
  const {first,total,checked}=roundData();
  const number=quizPosition-first+1;
  const timeLeft=Math.max(0,Math.min(600000,sprintEnd-Date.now()));
  const ratio=sprintEnd?1-timeLeft/600000:number/Math.max(1,total);
  const count=sprintEnd?sprintResults.length:checked.length;
  $('quiz-step').textContent=(sprintEnd?'Kurzrunde':'Frage '+number+' von '+total)+' · '+count+' geprüft';
  $('quiz-progress').value=Math.min(1,ratio);
  $('quiz-progress').setAttribute('aria-label',sprintEnd?'Verstrichene Zeit':'Position in der Fragerunde');
  $('quiz').dataset.part=page.entry.section.n;
}
function showRoundSummary(finished=false){
  const {checked,seen}=roundData();
  const sprint=finished||!!sprintEnd;
  const scores=sprint?sprintResults:checked;
  const right=scores.filter(Boolean).length;
  const open=sprint?0:seen-scores.length;
  const box=$('round-summary');
  box.innerHTML=progressRing(right,scores.length,'Erster Versuch richtig')+
    '<div><b>'+(finished?'Kurzrunde beendet':scores.length?'Dein Ergebnis':'Noch keine Antwort geprüft')+'</b>'+
    '<p><span class="answer-good">'+right+' richtig</span> · <span class="answer-miss">'+(scores.length-right)+' zu wiederholen</span>'+(open?' · '+open+' offen':'')+'</p>'+
    '<small>'+(scores.length?'Nur geprüfte Antworten zählen, jeweils der erste Versuch.':'Mit „Antwort prüfen“ nimmst du eine Antwort in die Auswertung auf.')+'</small></div>';
  box.classList.toggle('no-scores',scores.length===0);
  box.hidden=false;
  $('view-round').textContent='Ausblenden';
  $('view-round').setAttribute('aria-expanded','true');
  if(quiz.open)box.scrollIntoView({block:'nearest'});
}
function animateQuestion(){
  const card=$('quiz-question').parentElement;
  if(quiz.open&&!matchMedia('(prefers-reduced-motion: reduce)').matches)
    card.animate([{opacity:.55,transform:'translateY(4px)'},{opacity:1,transform:'none'}],{duration:165,easing:'ease-out'});
}


initLayout();initMode();initReader();initTimers();initCards();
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
