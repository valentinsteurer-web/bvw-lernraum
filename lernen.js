const libs={},$=x=>document.getElementById(x),esc=x=>String(x??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;'),lower=x=>x.toLowerCase(),html=(e,s)=>e.innerHTML=s
let extra=[],part=1,items=[],hits=[],db
const parts=[1,2,3],title=n=>base.find(s=>s.n===n&&s.kind==='Heading 1').title.slice(2),topics=n=>base.filter(s=>s.n===n&&s.blocks.length&&s.kind!=='Title')
function all(n){
  const sections=base.filter(s=>s.n===n);
  const sectionIds=new Set(sections.map(s=>s.id));
  return sections.flatMap(s=>[s,...extra.filter(e=>e.parent===s.id)])
    .concat(extra.filter(e=>e.n===n&&!sectionIds.has(e.parent)));
}
function index(){items=[];for(let n of parts)for(let s of all(n)){
const deep=new Set(s.deep);
let push=(t,id,type='')=>items.push({s,t,id,type,extra:deep.has(id.match(/b(a?\d+)/)?.[1])});push(s.title,s.id,'Überschrift')
if(s.src)push(s.src,s.id,'Quelle')
s.blocks.forEach((b,j)=>{let id=s.id+'b'+j
if(b.heading)push(b.heading,id+'-title','Unterabschnitt');
if(b.table)b.table.forEach((r,k)=>r.forEach((v,l)=>push(v,id+'r'+k+'c'+l,'Tabelle · '+r[0]+' · '+b.table[0][l])))
else if(b.img){push(b.ocr||'',id,'Bildtext');push(b.cap||'',id,'Bildunterschrift')}
else push(b.text,id)
})
for (const [j, entry] of (s.additions || []).entries()) {
  const id=s.id+'ba'+j;
  const piece=examples[id]&&entry.text.match(examples[id])?.[0];
  push(noteLabel(id,entry),id,'Unterabschnitt');
  push(piece?entry.text.replace(piece,'').trim():entry.text,id,'Ergänzung');
  if(piece)push(piece,id+'-example','Beispiel');
}
if(s.deep?.length)push('Zusatzwissen · '+optionalLabels[s.id],s.id+'bplus','Unterabschnitt');
if (s.recap) push(s.recap, s.id+'brecap', 'Kurzfassung');
}
for (const n of parts) for (const s of all(n)) {
  for (const [j, ref] of (s.references || []).entries()) {
    const id = s.id+'br'+j;
    const source = ref.title;
    items.push({s, t: source, id, type: 'Fundstelle', source});
    if (ref.text) items.push({s, t: ref.text, id, type: 'Originaltext', source});
    if (ref.ocr) items.push({s, t: ref.ocr, id, type: 'Bildbeschriftung', source});
  }
}}
function sectionExtras(section) {
  const notes =
    (pitfalls[section.id]?unfold('Typischer Fehler','<p>'+esc(pitfalls[section.id])+'</p>','pitfall'):'');
  const recap = section.recap
    ? '<section class="chapter-recap target" id="'+section.id+'brecap"><h3>Kurz zusammengefasst</h3><p>'+
      esc(section.recap)+'</p></section>'
    : '';
  return notes + recap + sectionReferences(section);
}
const sourceSections={s3:'1.1',s4:'1.2',s5:'1.3',s6:'1.4',s7:'1.5',s8:'1.6',s9:'1.7',s10:'1.9',s11:'1.10',s14:'2.1',s15:'2.2',s16:'2.3',s17:'2.3',s20:'3.1–3.3',s21:'3.4',s22:'3.5–3.6',s23:'3.7',s24:'4'};
function sectionReferences(section) {
  const ref=sourceSections[section.id];
  const guide=ref?'<small class="source-note">Zusammenfassung nach BVW SA.docx · Abschnitt '+ref+'</small>':'';
  if (!section.references?.length) return guide;
  const references = section.references.map((ref, j) =>
    '<details class="source-entry target" id="'+section.id+'br'+j+'" data-reference="'+section.id+'" data-page="'+j+'">'+
    '<summary>'+esc(ref.title)+'</summary>'+
    (ref.image?'<div class="source-figure"></div>':'')+
    (ref.text?'<p class="source-transcript">'+esc(ref.text)+'</p>':'')+
    (ref.ocr?'<p class="source-transcript"><strong>Automatisch gelesene Bildbeschriftung</strong><br>'+esc(ref.ocr)+'</p>':'')+'</details>');
  const files=new Map();
  section.references.forEach((ref,i)=>{
    const file=ref.title.split(/ · (?:Folie|Seite|Bild)\b/)[0];
    if(!files.has(file))files.set(file,[]);
    files.get(file).push(references[i]);
  });
  const grouped=[...files].map(([file,rows])=>rows.length===1?rows[0]:'<details class="fileGroup"><summary>'+esc(file)+' ('+rows.length+')</summary>'+rows.join('')+'</details>').join('');

  return '<details class="source-list"><summary>Originalfundstellen ('+section.references.length+')</summary>'+guide+grouped+'</details>';
}
main.addEventListener('toggle', e => {
  const entry = e.target;
  if (!entry.open || !entry.matches('.source-entry')) return;
  const container = entry.querySelector('.source-figure');
  if (!container || container.firstChild) return;
  const source = base.find(s=>s.id===entry.dataset.reference)?.references[Number(entry.dataset.page)];
  if (!source?.image) return;
  const figure = document.createElement('figure');
  const img = document.createElement('img');
  img.src = source.image;
  img.alt = source.title;
  img.loading = 'lazy';
  img.tabIndex = 0;
  const caption = document.createElement('figcaption');
  caption.textContent = 'Originalansicht · Zum Vergrößern antippen';
  figure.append(img, caption);
  container.append(figure);
}, true);
function block(b,id){
if(b.table)return (b.heading?'':'<small>Seitlich scrollen, um alle Spalten zu sehen.</small>')+
  '<div id="'+id+'" class="scroll'+(b.heading?' lesson-grid':'')+'" tabindex="0"><table aria-label="'+esc(b.heading||b.table[0].join(', '))+'">'+b.table.map((row,i)=>'<tr>'+row.map((v,j)=>'<td '+(b.heading?'data-column="'+esc(b.table[0][j])+'" ':'')+'class=target id="'+id+'r'+i+'c'+j+'">'+esc(v)+'</td>').join('')+'</tr>').join('')+'</table></div>'
if(b.style==='ul')return learningList(b.text,id)
if(b.img)return '<figure id="'+id+'"><img loading=lazy decoding=async '+(b.w?'style="aspect-ratio:'+b.w+'/'+b.hgt+'"':'')+' tabindex=0 src="'+b.img+'" alt="'+esc(b.cap||'Abbildung')+'"><figcaption>'+esc(b.cap)+' · Zum Vergrößern antippen</figcaption><details><summary>'+(b.page?'Seitentext':'Bildtext')+'</summary>'+esc(b.ocr)+'</details></figure>'
return '<p id="'+id+'" class="target '+(b.li?'li':'')+'">'+(b.h||esc(b.text).replaceAll('\n','<br>'))+'</p>'}
document.addEventListener('click',e=>{if(e.target.matches('figure img')){large.src=e.target.src;large.className='';zoom.showModal()}})
function mark(t,k){let i=lower(t).indexOf(lower(k));return i<0?esc(t):esc(t.slice(0,i))+'<mark>'+esc(t.slice(i,i+k.length))+'</mark>'+esc(t.slice(i+k.length))}
const bytes=k=>Uint8Array.from(atob(libs[k]),c=>c.charCodeAt(0)),url=k=>URL.createObjectURL(new Blob([bytes(k)],{type:'text/javascript'}))
async function load(k){
 if(!libs[k])await new Promise((ok,no)=>{
   const bundle=document.createElement('script');
   bundle.onload=ok;
   bundle.onerror=()=>no(Error('Das Importmodul konnte nicht geladen werden.'));
   bundle.src='material/'+k+'.js';
   document.head.append(bundle);
 });
 return new Promise((ok,no)=>{let s=document.createElement('script');s.onload=ok;s.onerror=no;s.src=url(k);document.head.append(s)})}
let worker,blocks,source,warnings
async function detect(img){
try{
if(!worker){await load('ocr')
let code=new TextDecoder().decode(bytes('core'))+'\n;const get=fetch;self.fetch=(u,...args)=>String(u).includes("deu.traineddata")?Promise.resolve(new Response(Uint8Array.from(atob("'+libs.lang+'"),c=>c.charCodeAt(0)))):get(u,...args);'+new TextDecoder().decode(bytes('worker'))
worker=await Tesseract.createWorker('deu',1,{workerPath:URL.createObjectURL(new Blob([code],{type:'text/javascript'})),workerBlobURL:false,corePath:'core.js',langPath:'https://local.invalid',cacheMethod:'none'})}
let {data}=await worker.recognize(img);return data.text.trim()
}catch(e){console.warn(e);return ''}}
function read(f){return new Promise((ok,no)=>{let r=new FileReader;r.onload=()=>ok(r.result);r.onerror=no;r.readAsDataURL(f)})}
async function picture(img,cap,page,text=''){
let test=new Image;test.src=img;await test.decode()
let auto=!text
if(auto){statusbar.textContent='Erkenne Bildtext … '+cap;text=await detect(img)}
blocks.push({img,cap,page,ocr:text,auto})}
async function parse(f){
if(!f)return
if(f.type.startsWith('image/'))return picture(await read(f),f.name)
if(/\.txt$/i.test(f.name))return blocks.push({text:await f.text()})
if(/\.pdf$/i.test(f.name)){
if(!window.pdfjsLib){await load('pdf');pdfjsLib.GlobalWorkerOptions.workerSrc=url('pw')}
let doc=await pdfjsLib.getDocument({data:await f.arrayBuffer(),isEvalSupported:false}).promise
for(let i=1;i<=doc.numPages;i++){
statusbar.textContent='Lese Seite '+i+' von '+doc.numPages
let p=await doc.getPage(i),v=p.getViewport({scale:Math.min(2.4,2600/Math.max(...p.view.slice(2)))}),c=document.createElement('canvas');c.width=v.width;c.height=v.height
await p.render({canvasContext:c.getContext('2d'),viewport:v}).promise
let t=(await p.getTextContent()).items.map(x=>x.str).join(' ').replace(/ +/g,' ').trim()
let img=c.toDataURL('image/png')
await picture(img,f.name+' · Seite '+i,i,t.length>=20?t:'')
if(t.length<20&&t)blocks.at(-1).ocr=t+'\n'+blocks.at(-1).ocr
if(t.length>=20&&(await p.getOperatorList()).fnArray.includes(pdfjsLib.OPS.paintImageXObject)){let a=blocks.at(-1);a.auto=true;a.ocr+='\n'+await detect(img)}
p.cleanup()}return}
if(!/\.docx$/i.test(f.name))throw Error('Bitte verwende DOCX, PDF, TXT oder ein Bild.')
if(!window.mammoth)await load('word')
let r=await mammoth.convertToHtml({arrayBuffer:await f.arrayBuffer()});warnings=r.messages.map(x=>x.message)
let d=document.createElement('template');d.innerHTML=r.value
async function walk(e){
if(e.tagName==='IMG'){if(!e.src.startsWith('data:image/'))throw Error('Externes Bild fehlt. Bitte separat hinzufügen.');await picture(e.src,e.alt||f.name);return}
if(e.tagName==='TABLE'){blocks.push({table:Array.from(e.rows,r=>Array.from(r.cells,c=>c.innerText||c.textContent))});for(let a of e.querySelectorAll('img'))await walk(a);if(e.querySelector('img,[colspan],[rowspan]'))warnings.push('Komplexe Tabelle prüfen. Bilder stehen direkt unter der Tabelle.');return}
if(e.nodeType===3){if(e.data.trim())blocks.push({text:e.data});return}
if(e.matches?.('p,h1,h2,h3,h4,h5,h6,li')&&!e.querySelector('img,ul,ol,table')){if(e.textContent.trim())blocks.push({text:e.textContent,li:e.tagName==='LI'});return}
for(let a of e.childNodes)await walk(a)}
await walk(d.content)}
const words=t=>new Set(lower(t).match(/[a-zäöüß]{4,}/g)?.filter(x=>!'eine einer einem einen sind sich wird werden auch oder durch kann haben einer diese dieser beim unter über nach wenn mehr nicht muss sowie'.split(' ').includes(x))||[])
function compare(t){
let w=words(t),best=0,match,exact=false,conflict=false
for(let x of items){if(!x.s.blocks.length||x.s.kind==='Title')continue
let a=words(x.t),same=[...w].filter(v=>a.has(v)).length,score=same/Math.sqrt(Math.max(1,w.size*a.size))
if(lower(x.t).includes(lower(t.trim()))){score=2;exact=true}
if(score>best){best=score;match=x}}
if(!match||best<.19)return {label:'Neu · kein eindeutiger Bezug',score:0}
let nums=v=>v.match(/\d+(?:[.,]\d+)*/g)||[],neg=v=>/\b(kein\w*|nicht|nie|ohne)\b/i.test(v)
conflict=!exact&&((nums(match.t).length&&nums(t).some(y=>!nums(match.t).includes(y)))||(best>.34&&neg(t)!==neg(match.t)))
return {label:exact?'Bereits vorhanden':conflict?'Möglicher Widerspruch · Zahlen oder Verneinung prüfen':'Überschneidung · Ergänzung prüfen',match,score:best}}
function preview(){
let results=blocks.map(b=>compare(b.text||b.table?.flat().join(' ')||b.ocr||b.cap)),scores={}
for(let r of results)if(r.match)scores[r.match.s.id]=(scores[r.match.s.id]||0)+r.score
let key=Object.keys(scores).sort((a,b)=>scores[b]-scores[a])[0]||'new1'
review.innerHTML='<h3>Vorschau</h3><small>'+esc(source)+' · Abgleich anhand gemeinsamer Wörter, Zahlen und Verneinungen. Bitte prüfe die Aussagen selbst.</small>'+warnings.map(w=>'<p class=warn>'+esc(w)+'</p>').join('')+'<label>Zuordnung<select id=dest>'+parts.map(n=>'<optgroup label="Lernteil '+n+' · '+esc(title(n))+'">'+topics(n).map(s=>'<option value="'+s.id+'">'+esc(s.title)+'</option>').join('')+'<option value="new'+n+'">Neuer Abschnitt in Lernteil '+n+'</option></optgroup>').join('')+'</select></label><label>Überschrift<input class=field id=heading value="'+esc(source==='Eigener Text'?note.value.trim().slice(0,55):source.replace(/\.[^.]+$/,''))+'"></label>'+blocks.map((b,i)=>{
let r=results[i],x=r.match;return '<div class=preview><b>'+r.label+'</b>'+block(b,'prev'+i)+(b.img?'<label class=muted>'+(b.auto?(b.ocr?'Automatische Abschrift · bitte prüfen':'Kein lesbarer Text erkannt · bitte ergänzen'):'Seitentext prüfen')+'<textarea id="txt'+i+'">'+esc(b.ocr)+'</textarea></label>':'')+(x?'<details '+(r.label.startsWith('Mög')?'open':'')+'><summary>Vergleichen mit Lernteil '+x.s.n+' · '+esc(x.s.title)+'</summary>'+esc(x.t)+'</details>':'')+'</div>'}).join('')+'<button class=primary id=save>Bestätigen und speichern</button><p id=err></p>'
dest.value=key;save.onclick=commit}
function reset(){review.innerHTML='';statusbar.textContent=''}
file.onchange=note.oninput=reset
scan.onclick=async()=>{reset();blocks=[];warnings=[];scan.disabled=file.disabled=note.disabled=true
try{let f=file.files[0];source=f?.name||'Eigener Text';statusbar.textContent='Lese Unterlagen …';await parse(f)
if(note.value.trim())blocks.push({text:note.value.trim()})
if(!blocks.length)throw Error('Bitte wähle eine lesbare Datei oder gib Text ein.')
statusbar.textContent='';preview()}catch(e){statusbar.textContent='Import nicht abgeschlossen. '+e.message}finally{scan.disabled=file.disabled=note.disabled=false}}
function write(action){return new Promise((ok,no)=>{let tx=db.transaction('entries','readwrite');action(tx.objectStore('entries'));tx.oncomplete=ok;tx.onabort=()=>no(tx.error)})}
async function commit(){
if(!heading.value.trim()){err.textContent='Bitte eine Überschrift eintragen.';return}
save.disabled=true
try{let p=base.find(s=>s.id===dest.value),n=p?.n||Number(dest.value.at(-1));blocks.forEach((b,i)=>{if(b.img)b.ocr=$('txt'+i).value})
let e={n,parent:p?.id,id:'e'+Date.now(),src:source,title:heading.value.trim(),blocks}
await write(store=>store.add(e));extra.push(e);index();add.close();file.value=note.value='';reset();go(n,e.id)}
catch(e){err.textContent='Speichern fehlgeschlagen. Prüfe Speicherplatz und Browserrechte.';save.disabled=false}}
async function removeEntry(id){if(confirm('Diese Ergänzung samt Medien entfernen?')){await write(store=>store.delete(id));extra=extra.filter(s=>s.id!==id);index();go(part)}}
const quizBank = {
  s3: [
    ['Wofür steht ABGB, und was regelt es?', 'ABGB heißt Allgemeines Bürgerliches Gesetzbuch. Es regelt etwa den Vertragsabschluss und die Gewährleistung.'],
    ['Ein Hotel bestellt Handtücher für den Betrieb. Ist das B2B oder B2C? Gilt das FAGG?', 'B2B. Beide handeln als Unternehmen. Das FAGG gilt hier nicht.'],
    ['Was müssen Verkäufer und Käufer bei einem Kaufvertrag tun?', 'Der Verkäufer liefert die Ware und sorgt dafür, dass sie dem Käufer gehört. Der Käufer nimmt sie an und zahlt.']
  ],
  s4: [
    ['Welche zwei Erklärungen braucht es für einen Kaufvertrag?', 'Ein verbindliches Angebot und eine rechtzeitige Annahme zu den gleichen Bedingungen.'],
    ['Du siehst ein Fahrrad um 500 Euro in einer Werbung. Ist dadurch schon ein Kaufvertrag entstanden?', 'Nein. Werbung ist meist unverbindlich. Es fehlen ein verbindliches Angebot und die passende Annahme.']
  ],
  s5: [
    ['Welche Abweichungen sind bei einer Circa-Menge erlaubt?', 'Nur die vereinbarten oder üblichen Abweichungen sind erlaubt.'],
  ],
  s6: [
    ['Die AGB stehen zum ersten Mal auf der Rechnung. Sind sie dadurch Teil des Kaufvertrags?', 'Nein. Der Käufer muss die AGB vor oder beim Vertragsabschluss lesen können und ihnen zustimmen.'],
    ['Ein Restaurant hat einen Kühlschrank schon erhalten, aber noch nicht vollständig bezahlt. Wem gehört er bei einem wirksamen Eigentumsvorbehalt?', 'Bis zur vollständigen Bezahlung gehört der Kühlschrank dem Verkäufer.']
  ],
  s7: [
    ['Warum ist eine Hochzeitstorte ein typisches Beispiel für ein Fixgeschäft?', 'Nach der Hochzeit kommt die Torte zu spät. Deshalb zählt der genaue Liefertermin.'],
    ['Welche Unterlagen vergleichst du, wenn du eine Lieferung und ihre Rechnung prüfst?', 'Vergleiche Bestellung, gelieferte Ware, Lieferschein und Rechnung. Prüfe Ware, Menge, Preis und Fristen.']
  ],
  s8: [
    ['Auf der Rechnung stehen 12 Stück zu je 20 Euro. Bestellt und geliefert wurden 10 Stück. Welcher Fehler liegt vor und wie kennzeichnest du ihn?', 'Sachlicher Fehler. Vermerke Rechnungsnummer, Position und Abweichung. Verrechnet wurden 12 Stück (240 €), richtig sind 10 Stück (200 €). Fordere eine Korrektur an.'],
    ['Eine Maschine ist schon bei der Übergabe kaputt. Welche zwei Lösungen kannst du zuerst vom Verkäufer verlangen?', 'Meist zuerst Reparatur oder Austausch. Unter bestimmten Voraussetzungen sind Preisminderung oder Vertragsauflösung möglich.'],
    ['Wie unterscheidest du Lieferverzug, Annahmeverzug und Zahlungsverzug?', 'Lieferverzug – Der Verkäufer liefert zu spät. Annahmeverzug – Der Käufer nimmt die korrekt angebotene Ware nicht an. Zahlungsverzug – Er zahlt zu spät.']
  ],
  s9: [
    ['Was ist der Unterschied zwischen Rabatt und Skonto?', 'Rabatt senkt den Preis, etwa bei großen Mengen. Skonto bekommst du für die Zahlung innerhalb einer bestimmten Frist.']
  ],
  s10: [
    ['Worauf muss der Bestellbutton in einem B2C-Webshop eindeutig hinweisen?', 'Auf die Zahlungspflicht, etwa mit „zahlungspflichtig bestellen“.'],
    ['Worin unterscheiden sich eine Empfangsbestätigung für die Bestellung und eine Vertragsannahme?', '„Wir haben deine Bestellung erhalten“ bestätigt nur den Eingang. „Wir nehmen deine Bestellung an“ ist die Zusage des Verkäufers.']
  ],
  s11: [
    ['Eine Privatperson erhält eine gewöhnliche Ware aus einem Webshop. Wie lange kann sie grundsätzlich zurücktreten und wann beginnt die Frist?', 'Bei erfassten Käufen meist 14 Tage ab Erhalt der Ware. Erklärt dir der Händler dein Rücktrittsrecht nicht, kann die Frist länger sein.'],
    ['Im Webshop bestellst du ein Handtuch mit deinem eingestickten Namen. Warum ist der Rücktritt hier besonders zu prüfen?', 'Das Handtuch ist für dich personalisiert. Dafür gilt meist kein gesetzliches Rücktrittsrecht.']
  ],
  s14: [
    ['Was ist der Unterschied zwischen einem Unternehmen und seiner Firma?', 'Das Unternehmen ist die wirtschaftliche Organisation. Die Firma ist der im Firmenbuch eingetragene Name.'],
    ['Was findest du im Hauptbuch und was in der Urkundensammlung?', 'Im Hauptbuch stehen etwa Firma, Sitz und Vertretungsbefugte. Die Urkundensammlung enthält etwa den Gesellschaftsvertrag.']
  ],
  s15: [
    ['Was unterscheidet Prokura von Handlungsvollmacht?', 'Prokura reicht weit und wird ins Firmenbuch eingetragen. Handlungsvollmacht gilt für übliche Geschäfte im Aufgabenbereich und steht nicht im Firmenbuch.'],
    ['Reicht die Prokura allein, um ein Grundstück des Unternehmens zu verkaufen?', 'Nur mit besonderer Ermächtigung und wenn sie allein unterschreiben darf.']
  ],
  s16: [
    ['Was bedeutet solidarische Haftung bei der OG?', 'Der Gläubiger kann von einem einzigen Gesellschafter die ganze offene Summe verlangen.'],
    ['Wie unterscheidet sich die Haftung in einer KG zwischen Komplementär und Kommanditist?', 'Der Komplementär haftet unbeschränkt. Der Kommanditist haftet bis zur Haftsumme, soweit seine geleistete Einlage diese noch nicht deckt.'],
    ['Wer leitet eine AG und wer überwacht die Leitung?', 'Der Vorstand leitet die AG. Der Aufsichtsrat bestellt und überwacht ihn.']
  ],
  s17: [
    ['Welche Rechtsform hat ein Mindeststammkapital von 10.000 Euro, und wer haftet dort grundsätzlich?', 'Die GmbH. Grundsätzlich haftet die Gesellschaft mit ihrem Vermögen.']
  ],
  s20: [
    ['Ein Kunde legt Geld auf ein Sparkonto. Ist das für die Bank ein Aktiv- oder Passivgeschäft? Begründe deine Antwort.', 'Passivgeschäft. Die Bank schuldet dem Kunden das Geld.'],
    ['Was unterscheidet Geldmarkt und Kapitalmarkt?', 'Geldmarkt – kurzfristige Finanzierung. Kapitalmarkt – mittel- und langfristige Finanzierung, etwa durch Aktien oder Anleihen.']
  ],
  s21: [
    ['Was ist der Unterschied zwischen Kreditfähigkeit und Kreditwürdigkeit?', 'Kreditfähigkeit – Darf ich den Vertrag abschließen? Kreditwürdigkeit – Kann und will ich den Kredit zurückzahlen?'],
    ['Was ist der Unterschied zwischen einem Fixzins und einem variablen Zinssatz?', 'Ein Fixzins bleibt gleich. Der variable Zinssatz kann sich ändern.']
  ],
  s22: [
    ['Welche drei Ziele gehören zum magischen Dreieck der Geldanlage?', 'Sicherheit, Rentabilität und Liquidität (Verfügbarkeit).'],
    ['Warum ist Festgeld weniger verfügbar als ein normales Giroguthaben?', 'Festgeld ist für eine bestimmte Zeit gebunden. Auf dein Giroguthaben kannst du meist täglich zugreifen.']
  ],
  s23: [
    ['Worin unterscheidet sich eine Anleihe von einer Aktie?', 'Mit einer Anleihe verleihst du Geld und bist Gläubiger. Mit einer Aktie bist du Miteigentümer einer AG.'],
    ['Was bedeutet Kupon bei einer Anleihe?', 'Der Kupon ist der vereinbarte Zinssatz einer Anleihe.'],
    ['Warum kann ein Aktienfonds das Risiko gegenüber einer einzelnen Aktie streuen?', 'Ein Fonds verteilt das Geld auf viele Aktien. Der Verlust bei einer Aktie trifft dadurch nur einen Teil der Anlage.']
  ]
}
const quizCriteria = {
  s3: [
    [[/^(?=.*\ballgemein\w*)(?=.*\bburgerlich\w*)(?=.*\bgesetzbuch\b)/, 'ABGB heißt Allgemeines Bürgerliches Gesetzbuch.'], [/vertrag|gewahrleistung|mangel/, 'Es enthält allgemeine Regeln zu Verträgen, etwa zum Vertragsabschluss und zu Mängeln.']],
    [[/\bb2b\b|unternehmen.*unternehmen/, 'Das Hotel kauft für seinen Betrieb. Das ist B2B.'], [/fagg.{0,30}(?:nicht|kein)|(?:kein|nicht).{0,30}fagg|\bnein\b/, 'Für B2B gilt das FAGG nicht.']],
    [[/liefer|ubergab|ubergeben|gibt|ubergibt|aushandig|schick|bring/, 'Der Verkäufer liefert die Ware und sorgt dafür, dass sie dem Käufer gehört.'], [/zahl|kaufpreis|geld geben/, 'Der Käufer nimmt die Ware an und bezahlt den Kaufpreis.']]
  ],
  s4: [
    [[/angebot|antrag|offert/, 'Es muss ein Angebot geben.'], [/annahm|annehm|zustimm|nimmt.{0,30}an\b|einverstand|bestatig|zusage|sagt ja|akzeptier/, 'Die andere Seite muss rechtzeitig zu denselben Bedingungen zustimmen.']],
    [[/unverbind|anpreis|\bnein\b/, 'Die Werbung ist üblicherweise eine unverbindliche Anpreisung.'], [/(?:angebot|antrag|offert).*(?:annahm|annehm|zustimm|akzeptier|zusage)/, 'Erst Angebot und rechtzeitige Annahme zu den gleichen Bedingungen ergeben einen Vertrag.']]
  ],
  s5: [
    [[/^(?!.*(?:beliebig|unbegrenzt|jede abweichung|unublich)).*(?:vereinbart|ublich|abgemacht|ausgemacht|festgelegt|abgesprochen)/, 'Die Abweichung muss vereinbart oder üblich sein.']],
  ],
  s6: [
    [[/nein|zu spat|vor.{0,25}abschluss|vor.{0,25}vertrag/, 'Der erste Hinweis auf der Rechnung kommt grundsätzlich zu spät. AGB müssen beim Abschluss wirksam vereinbart und vorher zugänglich sein.']],
    [[/^(?!.*(?:nicht dem verkaufer|verkaufer nicht)).*(?:verkaufer|handler|lieferant|verkaufenden|restaurant.{0,20}nicht)/, 'Beim Eigentumsvorbehalt gehört der Kühlschrank bis zur vollständigen Bezahlung dem Verkäufer.']]
  ],
  s7: [
    [[/hochzeit|anlass|zweck|termin|zu spat|p[uü]nktlich|nutzlos|datum/, 'Der Termin ist wesentlich, weil die Torte für die Hochzeit gebraucht wird. Eine spätere Lieferung erfüllt den Zweck nicht mehr.']],
    [[/bestell|vertrag/, 'Lies zuerst Bestellung oder Vertrag.'], [/lieferschein|lieferung/, 'Vergleiche die tatsächliche Lieferung und den Lieferschein.'], [/rechnung/, 'Prüfe die Rechnung auf Abweichungen bei Menge, Ware und Preis.']]
  ],
  s8: [
    [[/sachlich|mengenfehler|falsch.{0,12}menge/, 'Die falsche Menge ist ein sachlicher Fehler.'], [/position|rechnungsnummer|istwert|sollwert|markier|anstreichen|einkreis|vermerk|kennzeich/, 'Kennzeichne Rechnungsnummer, Position, Istwert 12 Stück und Sollwert 10 Stück. Bitte den Verkäufer um eine korrigierte Rechnung.']],
    [[/verbesser|repar|instand|richten|beheb|fixen/, 'Du kannst die Maschine reparieren lassen. Das nennt man Verbesserung.'], [/tausch|ersatzliefer|ersatzgerat|ersatzmaschine|\bersatz\b|ersetzen|ersetzt|neue.{0,10}(?:maschine|ware|gerat)|neu liefer|neue bekommen/, 'Du kannst auch einen Austausch verlangen. Dann bekommst du eine fehlerfreie Maschine.']],
    [[/liefer.{0,30}(?:spat|nicht|fallig)|verkaufer.{0,25}liefer/, 'Beim Lieferverzug liefert der Verkäufer zu spät.'], [/nimm.{0,35}nicht|annahme.{0,35}(?:verweiger|nicht)|nicht.{0,12}annimmt/, 'Annahmeverzug bedeutet, dass der Käufer eine ordnungsgemäße Lieferung nicht annimmt.'], [/zahl.{0,30}(?:spat|nicht|frist)|nicht.{0,15}zahl/, 'Zahlungsverzug bedeutet, dass der Käufer nicht fristgerecht zahlt.']]
  ],
  s9: [
    [[/mengen|nachlass|gunstig|billig|senkt|preisredu|vergunstig|preis.{0,9}runter/, 'Rabatt gibt es zum Beispiel wegen einer großen Bestellmenge.'], [/fruh|frist|schnell|rechtzeitig|rasch|sofort|gleich zahl|zeitnah/, 'Skonto gibt es für die Zahlung innerhalb der vereinbarten Frist.']]
  ],
  s10: [
    [[/zahlungspflicht|kostenpflicht|zahl(?:en|t)|zahlung hinweis|geld kostet|kosten entstehen/, 'Der Button muss klar zeigen, dass die Bestellung eine Zahlungspflicht auslöst.']],
    [[/angekommen|eingang|erhalten|eingegangen/, 'Die Empfangsbestätigung bestätigt, dass die Bestellung angekommen ist.'], [/zustimm|annahm|annehm|nimmt|akzeptier|zusage|vertrag.{0,20}zustande/, '„Wir nehmen deine Bestellung an“ heißt, dass der Verkäufer dem Kauf zustimmt.']]
  ],
  s11: [
    [[/\b14\b|vierzehn|zwei wochen/, 'Die Frist beträgt in der Regel 14 Tage.'], [/erhalt|liefer|ankomm|bekomm|ubergabe|angekommen|erhalten|paket da|ware da/, 'Beim Warenkauf beginnt die Frist grundsätzlich mit Erhalt der Ware.']],
    [[/personalisier|sonderanfertig|massanfertig|name|bestick|individuell|angefertigt|eigens|sonderwunsch/, 'Für die eindeutig personalisierte Ware greift grundsätzlich eine Ausnahme vom Rücktrittsrecht.']]
  ],
  s14: [
    [[/organisation|wirtschaftlich|betrieb|geschaft|laden|hotel/, 'Das Unternehmen ist die wirtschaftliche Organisation.'], [/name|firmenbuch/, 'Die Firma ist der im Firmenbuch eingetragene Name des Unternehmers.']],
    [[/register|firma|sitz|vertretung/, 'Im Hauptbuch stehen Registerdaten wie Firma, Sitz und Vertretungsbefugte.'], [/dokument|vertrag|urkunde/, 'Die Urkundensammlung enthält die Dokumente zu den Einträgen, etwa Gesellschaftsverträge.']]
  ],
  s15: [
    [[/weitreich|umfangreich|weiter|mehr|firmenbuch/, 'Prokura ist weitreichend und wird im Firmenbuch eingetragen.'], [/gewohnlich|aufgabenbereich|eingeschrank|alltag|ublich|weniger|begrenzt|bestimmte|nur fur|normal/, 'Die Handlungsvollmacht umfasst gewöhnliche Geschäfte im jeweiligen Aufgabenbereich und wird nicht eingetragen.']],
    [[/besonder|extra|ermachtig|erlaubnis|zustimm|genehmig|\bnein\b/, 'Für den Grundstücksverkauf braucht die Prokuristin eine besondere Ermächtigung.']]
  ],
  s16: [
    [[/ganz|gesamt|voll|alles|komplett|alle schulden/, 'Der Gläubiger kann die ganze offene Summe von einem einzigen haftenden Gesellschafter verlangen.']],
    [[/unbeschrank|vollhaft|privat|unbegrenzt|voll haft|haftet voll/, 'Der Komplementär haftet persönlich und unbeschränkt.'], [/haftsumme|einlage|\bbeschrank|begrenzt/, 'Der Kommanditist haftet grundsätzlich bis zur Haftsumme, soweit seine Einlage sie noch nicht deckt.']],
    [[/vorstand/, 'Der Vorstand leitet und vertritt die AG.'], [/aufsichtsrat/, 'Der Aufsichtsrat bestellt und überwacht den Vorstand.']]
  ],
  s17: [
    [[/gmbh/, 'Die GmbH hat ein Mindeststammkapital von 10.000 Euro.'], [/gesellschaftsvermogen|(?:gesellschaft\b|gmbh).{0,26}(?:haftet|vermogen)|haftet.{0,20}(?:gesellschaft\b|gmbh)|vermogen.{0,20}gesellschaft\b/, 'Grundsätzlich haftet die Gesellschaft mit ihrem Vermögen.']]
  ],
  s20: [
    [[/passiv/, 'Die Einlage ist ein Passivgeschäft.'], [/verbindlichkeit|schuld/, 'Die Bank schuldet dem Kunden das Guthaben.']],
    [[/kurz/, 'Der Geldmarkt dient vor allem der kurzfristigen Geldanlage und Finanzierung.'], [/lang|mittel/, 'Der Kapitalmarkt dient der mittel- und langfristigen Finanzierung.']]
  ],
  s21: [
    [[/rechtlich|gesetz|darf|geschaftsfahig/, 'Kreditfähigkeit heißt, dass jemand rechtlich einen Kreditvertrag abschließen kann.'], [/zuruckzahl|bonitat|ruckzahl|zahlen kann|kann.{0,30}zahl|tilg|leist/, 'Kreditwürdigkeit heißt, dass jemand voraussichtlich zurückzahlen kann und will.']],
    [[/gleich|fest|unverandert|konstant/, 'Der Fixzins bleibt für die vereinbarte Zeit gleich.'], [/ander|schwank|steigen|sinken|anpass|wechsel/, 'Der variable Zinssatz kann sich ändern.']]
  ],
  s22: [
    [[/sicher/, 'Sicherheit heißt, dass das eingesetzte Kapital möglichst erhalten bleibt.'], [/rendite|rentabil|ertrag|gewinn|profit/, 'Rentabilität beschreibt den möglichen Ertrag.'], [/liquid|verfug|zugriff|ans geld|an mein geld/, 'Verfügbarkeit beschreibt, wie schnell du wieder an dein Geld kommst.']],
    [[/gebund|laufzeit|bindung|fixe zeit|gesperrt/, 'Festgeld ist für eine vereinbarte Laufzeit gebunden.'], [/taglich|jederzeit|sofort/, 'Giroguthaben kannst du grundsätzlich täglich für Zahlungen nutzen.']]
  ],
  s23: [
    [[/glaubiger|forderung|leih|fremdkapital/, 'Mit einer Anleihe leihst du dem Emittenten Geld. Du bist Gläubiger.'], [/beteilig|eigent|eigenkapital|anteil|teilhaber|gehort/, 'Mit einer Aktie beteiligst du dich am Unternehmen.']],
    [[/zins|verzins/, 'Der Kupon ist der vereinbarte Zinssatz der Anleihe.']],
    [[/mehrere|verschieden|viel|verteil|diversif|streu|unterschiedlich/, 'Ein Aktienfonds kann viele verschiedene Aktien halten. Ein Kursverlust bei einer einzelnen Aktie betrifft dann nur einen Teil des Fonds.']]
  ]
}
const quiz = $('quiz');
const quizTopic = $('quiz-topic');
const quizResponse = $('quiz-response');
const quizSolution = $('quiz-solution');
const quizReveal = $('quiz-reveal');
const quizEntries = base.flatMap(section =>
  (quizBank[section.id] || []).map(([question],i) =>
    ({section, question, criteria:quizCriteria[section.id][i]})));
let quizQueue = [], currentQuestion, previousQuestion;
let quizHistory=[], quizPosition=-1, pendingQuiz=new Set();
function scheduleReview(entry,needed){
  if(needed){
    pendingQuiz.add(entry);
    quizReview.add(reviewKey(entry));
  }else{
    pendingQuiz.delete(entry);
    quizReview.delete(reviewKey(entry));
  }
  saveQuizReview();
}
function retryList(){
  return [...pendingQuiz].filter(e=>quizReview.has(reviewKey(e)));
}
const reviewKey=entry=>entry.section.id+' '+entry.question;
const reviewStorage='bvw-quiz-review-v1';
let quizReview=new Set();
try {
  const saved=JSON.parse(localStorage.getItem(reviewStorage)||'[]');
  if(Array.isArray(saved))quizReview=new Set(saved);
} catch {}
function syncQuizReview(){
  const count=quizEntries.filter(entry=>quizReview.has(reviewKey(entry))).length;
  $('quiz-repeat').textContent='Nochmal üben ('+count+')';
  $('quiz-repeat').disabled=count===0;
  quizTopic.querySelector('[value=review]').disabled=!count&&quizTopic.value!=='review';
  $('quiz-mark').disabled=false;
  $('quiz-mark').title='Die Frage kommt am Ende der Runde wieder, bis du sie richtig beantwortest.';
  $('quiz-known').disabled=!!currentQuestion&&quizReview.has(reviewKey(currentQuestion));
  $('quiz-known').title=$('quiz-known').disabled?'Prüfe deine Antwort, um die Frage abzuschließen.':'';
}
function saveQuizReview(){
  try {localStorage.setItem(reviewStorage,JSON.stringify([...quizReview]));}
  catch {$('quiz-status').textContent='Die Merkliste gilt in dieser Sitzung.'}
  syncQuizReview();
  refreshDashboard();
}

quizTopic.add(new Option('Alle Lernteile', 'all'));
quizTopic.add(new Option('79 neue Fragen', 'new'));
quizTopic.add(new Option('Noch nicht geübt', 'unseen'));
quizTopic.add(new Option('Gemerkte Fragen', 'review'));
quizTopic.add(new Option('Gezielt wiederholen', 'weak'));
const formats=document.createElement('optgroup');
formats.label='Nach Aufgabenart';
for(const [id,label] of Object.entries({free:'Freitext',assign:'Zuordnen',select:'Auswahl und Richtig/Falsch'})) formats.append(new Option(label,id));
quizTopic.append(formats);
for (const n of parts) {
  const group = document.createElement('optgroup');
  group.label = title(n);
  group.append(new Option('Ganzer Lernteil: '+title(n), 'part-'+n));
  for (const section of topics(n).filter(s=>quizBank[s.id])) group.append(new Option(section.title, section.id));
  quizTopic.append(group);
}

function saveQuizAnswer(){
  const page=quizHistory[quizPosition];
  if(page){
    page.response=quizResponse.value;
    page.feedbackVisible=!quizSolution.hidden;
  }
}
function focusAnswer(){
  const target=quizResponse.hidden?$('answer-options').querySelector('input,select'):quizResponse;
  if(!target)return;
  if(!quizResponse.hidden)target.focus({preventScroll:true});
  if(quiz.open)$('quiz-chapter').scrollIntoView({block:'nearest'});
}
function showQuizQuestion(){
  const page=quizHistory[quizPosition];
  currentQuestion=page.entry;
  $('quiz-chapter').textContent='Frage '+(quizPosition+1)+' · '+currentQuestion.section.title;
  hideRoundSummary();
  $('length-setting').hidden=!!sprintEnd;
  questionInputs(page);
  updateQuizProgress();animateQuestion();
  if(quiz.open)quiz.scrollTop=0;
  quizResponse.value=page.response;requestAnimationFrame(growResponse);
  $('quiz-next').textContent=page.ended&&quizPosition===quizHistory.length-1?'Neue Runde':'Nächste Frage →';
  $('quiz-status').textContent=page.retry?'Wiederholung · Eine richtige Antwort entfernt die Frage aus der Merkliste.':'';
  quizSolution.hidden=true;
  $('quiz-answer').textContent='';
  if(page.feedbackVisible&&page.response.trim())renderQuizFeedback(page.response);
  $('quiz-prev').disabled=quizPosition===0;
  syncQuizReview();
}
function nextQuizQuestion() {
  saveQuizAnswer();
  if(quizPosition+1<quizHistory.length){
    quizPosition++;
    showQuizQuestion();
    return;
  }
  if(!sprintEnd&&!quizQueue.length&&quizHistory.length&&!quizHistory.at(-1).ended){
    const first=quizHistory.at(-1).roundStart;
    const open=quizHistory.findIndex((p,i)=>i>=first&&!p.graded&&i!==quizPosition);
    if(open>=0&&quizHistory.at(-1).graded){quizPosition=open;showQuizQuestion();return}
  }
  const freshRound=!quizQueue.length;
  const retry=freshRound&&quizHistory.length?retryList():[];
  if(retry.length){
    quizQueue=shuffle([...retry]);
    if(quizQueue.length>1&&quizQueue.at(-1)===previousQuestion)
      [quizQueue[0],quizQueue[quizQueue.length-1]]=[quizQueue.at(-1),quizQueue[0]];
  }
  if(!quizQueue.length&&quizHistory.length&&!sprintEnd&&!quizHistory.at(-1).ended){
    quizHistory.at(-1).ended=true;
    showRoundSummary();
    $('quiz-status').textContent='Runde beendet. Keine gemerkten oder falsch beantworteten Fragen aus dieser Runde mehr offen.';
    $('quiz-next').textContent='Neue Runde';
    return;
  }
  if (!quizQueue.length) {
    const choice = quizTopic.value;
    quizQueue=createQueue(choice);
    if(!quizQueue.length&&$('level').value!=='all'){
      $('level').value='all';quizQueue=createQueue(choice);
      if(quizQueue.length)notifyStudy('Für dieses Thema gibt es nur andere Schwierigkeitsstufen.');
    }
    if(!quizQueue.length){
      quizTopic.value='all';switchTopic(true);
      $('quiz-status').textContent=choice==='unseen'?'Du hast bereits alle Fragen geübt. Weiter geht es mit allen Themen.':choice==='weak'?'Alles wiederholt. Du übst wieder alle Themen.':'Die Merkliste ist leer. Du übst wieder alle Themen.';
      return;
    }
    if (quizQueue.length>1 && quizQueue.at(-1)===previousQuestion) {
      [quizQueue[0],quizQueue[quizQueue.length-1]]=[quizQueue.at(-1),quizQueue[0]];
    }
  }
  previousQuestion=quizQueue.pop();
  const page=buildPage(previousQuestion);
  page.retry=freshRound?!!retry.length:!!quizHistory.at(-1)?.retry;
  if(quizReview.has(reviewKey(page.entry)))pendingQuiz.add(page.entry);
  page.roundStart=freshRound?quizHistory.length:(quizHistory.at(-1)?.roundStart??0);
  quizHistory.push(page);
  quizPosition++;
  showQuizQuestion();
}

$('quiz-launch').onclick=()=>{
  if (!currentQuestion) nextQuizQuestion();
  quiz.showModal();
};
let currentTopic='all';
const roundTopics=new Map();
function switchTopic(fresh=false){
  const next=quizTopic.value;
  if(!fresh){
    saveQuizAnswer();
    roundTopics.set(currentTopic,{queue:quizQueue,history:quizHistory,position:quizPosition,previous:previousQuestion,pending:pendingQuiz});
    const old=roundTopics.get(next);
    if(old&&old.position>=0&&!['review','weak','unseen'].includes(next)&&!old.history.at(-1)?.ended){
      currentTopic=next;
      quizQueue=old.queue;quizHistory=old.history;quizPosition=old.position;previousQuestion=old.previous;pendingQuiz=old.pending;
      showQuizQuestion();
      return;
    }
  }
  currentTopic=next;
  pendingQuiz=new Set();
  quizQueue=[];quizHistory=[];quizPosition=-1;
  nextQuizQuestion();
}
quizTopic.onchange=()=>switchTopic();
$('quiz-repeat').onclick=()=>{quizTopic.value='review';quizTopic.onchange()};
$('quiz-mark').onclick=()=>{
  quizHistory[quizPosition].ended=false;
  scheduleReview(currentQuestion,true);
  nextQuizQuestion();
  focusAnswer();
  $('quiz-status').textContent=quizHistory[quizPosition].retry?'Wiederholung · Diese Frage bleibt, bis du sie richtig beantwortest.':'Gemerkt. Die Frage kommt am Ende der Runde wieder.';
};
$('quiz-known').onclick=()=>{
  if(quizReview.has(reviewKey(currentQuestion)))return;
  nextQuizQuestion();
};
syncQuizReview();
$('quiz-next').onclick=()=>{nextQuizQuestion();focusAnswer()};
$('quiz-prev').onclick=()=>{
  if(quizPosition<=0)return;
  saveQuizAnswer();
  quizPosition--;
  showQuizQuestion();
  focusAnswer();
};
quizReveal.onclick=()=>{
  const response=quizResponse.value.trim();
  if(!response||currentQuestion.type==='match'&&response.split('|').some(x=>!x)){
    $('quiz-status').textContent=currentQuestion.type?'Bitte fülle zuerst alle Antworten aus.':'Schreib zuerst deine Antwort in eigenen Worten.';
    focusAnswer();
    return;
  }
  $('quiz-status').textContent='';
  renderQuizFeedback(response,true);
  const output=$('quiz-answer');
  output.tabIndex=-1;
  output.focus({preventScroll:true});
  const actions=quiz.querySelector('.action-bar');
  const fits=actions.getBoundingClientRect().bottom-quizSolution.getBoundingClientRect().top<quiz.clientHeight-95;
  if(fits)actions.scrollIntoView({block:'nearest'});
  else output.scrollIntoView({block:'start'});
};
function renderQuizFeedback(response,record=false){displayResult(response,record)}
$('quiz-source').onclick=()=>{
  quiz.close();
  const {section}=currentQuestion;
  go(section.n,currentQuestion.target||section.id);
};

const askDialog=$('ask');
const askQuery=$('ask-query');
const askResult=$('ask-result');
const askStatus=$('ask-status');
// Keep the explanation, search result and chapter link together.
const defectsChapter=base.find(s=>s.id==='s8');
const noticeId='s8ba7';
const notice={
  rule:'Die Rügepflicht bedeutet, dass der Käufer dem Verkäufer Mängel der Ware innerhalb einer angemessenen Frist melden muss. Das gilt beim Warenkauf, wenn beide Seiten für ihr Unternehmen handeln (B2B).',
  check:'Beim Warenkauf zwischen Unternehmen prüft der Käufer nach der Lieferung, ob die Ware in Ordnung ist (Untersuchungspflicht). Er muss dem Verkäufer Mängel innerhalb einer angemessenen Frist melden (Rügepflicht).',
  time:'Für die Meldung gibt es keine feste Anzahl von Tagen für alle Waren. Einen bei der Prüfung erkennbaren Mangel muss der Käufer innerhalb angemessener Frist melden. Zeigt sich ein versteckter Mangel erst später, muss er ihn innerhalb angemessener Frist ab der Entdeckung melden.',
  loss:'Wer einen Mangel zu spät meldet, kann für diesen Mangel unter anderem seine Gewährleistungsansprüche verlieren.',
  buyer:'Kaufst du als Privatperson bei einem Unternehmen (B2C), gilt diese Untersuchungs- und Rügepflicht aus dem UGB für dich nicht.',
  report:'Eine Mängelrüge ist die Nachricht, mit der der Käufer dem Verkäufer einen Mangel meldet. Nenne die Bestellung und die Lieferung, beschreibe den Fehler genau und sag, welche Lösung du möchtest.',
  example:'Ein Hotel bekommt eine Lieferung Salben. Die Einkäuferin prüft die Tuben und schreibt dem Lieferanten „Bei vier Tuben aus der heutigen Lieferung ist die Naht aufgerissen. Salbe läuft aus. Bitte tauschen Sie die vier Tuben aus.“'
};
function askNormalize(text){
  return text.toLowerCase().replace(/ß/g,'ss').normalize('NFD').replace(/\p{M}/gu,'');
}
function noticeAnswer(question){
  const text=askNormalize(question).replace(/rueg/g,'rug').replace(/maengel/g,'mangel')
    .replace(/rug[ -]+pflicht/g,'rugpflicht').replace(/mangel[ -]+rug/g,'mangelrug');
  const check=/\buntersuchungs?pflicht|untersuchungs?[- ]+und/.test(text);
  const report=/\bmangelruge[n]?\b/.test(text);
  const duty=/\b(?:mangel)?ruge?pflicht(?:en)?\b|\bruge?frist\b/.test(text);
  const verb=/\brug(?:e|en|t|st)\b/.test(text);
  if(!(check||report||duty||verb))return;
  const example=/beispiel|formulie|schreib|muster/.test(text);
  const buyer=/b2c|c2c|privat|verbrauch|konsument/.test(text);
  const late=/zu spat|versaum|verpass|verspat|folgen|passiert|nicht (?:rechtzeitig )?(?:rug|meld)|verlust/.test(text);
  const time=/frist|wann|wie (?:viel|lang|schnell)|tage|versteckt|verborgen/.test(text);
  const focus=buyer?'buyer':late?'loss':time?'time':example?'example':check?'check':report||(!duty&&verb&&!/muss|mussen|b2b/.test(text))?'report':'rule';
  const labels={buyer:'Rügepflicht bei B2C',loss:'Folgen einer verspäteten Rüge',time:'Frist für die Mängelrüge',
    example:'Beispiel für eine Mängelrüge',check:'Untersuchungs- und Rügepflicht',report:'Mängelrüge',rule:'Rügepflicht'};
  const keys=new Set([focus]);
  if(buyer&&/c2c/.test(text))return {section:defectsChapter,id:noticeId,heading:'Rügepflicht bei C2C',
    brief:['Bei einem Kauf zwischen zwei Privatpersonen (C2C) gilt die Rügepflicht des UGB nicht.'],details:[notice.rule,notice.buyer]};
  if(focus==='example'&&duty)keys.add('rule');
  if(focus==='report'&&duty)keys.add('rule');
  if(report&&duty)keys.add('report');
  const brief=[...keys].map(key=>notice[key]);
  const details=focus==='report'||focus==='example'?['report','example','rule','time']:['rule','check','time','loss','buyer','example'];
  return {section:defectsChapter,id:noticeId,heading:labels[focus],brief,
    details:details.filter(key=>!keys.has(key)).map(key=>notice[key])};
}
function tradeAnswer(terms){
  const kinds={b2b:'Bei B2B verkauft ein Unternehmen an ein anderes Unternehmen.',
    b2c:'Bei B2C verkauft ein Unternehmen an eine Privatperson, die für private Zwecke kauft.',
    c2c:'Bei C2C verkauft eine Privatperson an eine andere Privatperson.'};
  const names=terms.filter(t=>Object.hasOwn(kinds,t));
  if(!names.length||terms.some(t=>!names.includes(t)&&!['fagg','geschaft','geschafte','beispiele','geschaftsarten'].includes(t)))return;
  const section=base.find(s=>s.id==='s3');
  const index=section.blocks.findIndex(b=>b.table?.[0][0]==='Geschäftsart');
  const rows=section.blocks[index].table;
  const brief=[],details=[];
  for(const name of names){
    const row=rows.find(r=>lower(r[0])===name);
    const fagg='Gilt das FAGG bei '+row[0]+'? '+row[3];
    brief.push(terms.includes('fagg')?fagg:kinds[name]+(names.length===1?' '+row[2]:''));
    if(terms.includes('fagg'))details.push(kinds[name]+' '+row[2]);
    else details.push((names.length>1?row[2]+' ':'')+fagg);
  }
  return {section,id:section.id+'b'+index+'r'+rows.findIndex(r=>lower(r[0])===names[0])+'c0',
    heading:names.join(' und ').toUpperCase(),brief,details};
}
const askNoise=new Set(('was wer wie warum wieso weshalb wann wo wohin woher welche welcher welches welchen welchem '+
  'ist sind bin bist sein hat haben gilt gelten heisst bedeutet bedeuten versteht unter erklare erklart '+
  'kann konnen soll sollte muss mussen darf durfen funktioniert genau einfach bitte mir ich man du sich '+
  'der die das den dem des ein eine einer einem einen eines und oder bei auf mit im in am an von zum zur '+
  'fur uber es etwas auch noch dazu da dazugehorig beispiel unterschied zwischen steht heisen '+
  'erklar erklaren erklarst heisst heissen kurz ausfuhrlich wortern worten eigentlich bitte definition begriff').split(' '));
function askTerms(text){
  return Array.from(new Set(askNormalize(text).match(/[a-z0-9]+/g)||[]))
    .filter(term=>term.length>1&&!askNoise.has(term));
}
// Split only at sentence boundaries, keeping abbreviations such as „z. B.“ intact.
function askSentences(text){
  return text.split(/(?<!\bz\.)(?<!\bB\.)(?<!\bbzw\.)(?<=[.!?])\s+(?=[A-ZÄÖÜ])/u);
}
function definitionScore(sentence,term){
  const text=askNormalize(sentence);
  const start=text.match(/^(?:(?:der|die|das|ein|beim|eine[nr]?) )?([a-z0-9]+)\b(.*)/);
  if(!start||start[1]!==term)return 0;
  return /^\s*(?:[:=(–]|ist\b|sind\b|bedeutet\b|heisst\b|steht fur\b|beschreibt\b|meint\b)/.test(start[2])?3:1;
}
const askEntries=base.flatMap(section=>{
  if(section.kind==='Title'||!section.blocks.length||section.id==='s24')return [];
  const entries=[
    ...(section.id==='s23'?[{
      label:'Was ist ein Kupon?',
      body:'Der Kupon ist der vereinbarte Zinssatz einer Anleihe. Bei 1.000 Euro Nennwert und einem jährlichen Kupon von 4 Prozent zahlt der Emittent 40 Euro Zinsen pro Jahr, sofern er zahlen kann.',
      id:section.id,weight:4
    }]:[]),
    ...(quizBank[section.id]||[]).map(([label,body])=>({label,body,id:section.id,weight:3})),
    ...(section.additions||[]).map(({title:label,text:body},i)=>({label,body,id:section.id+'ba'+i,weight:2})),
    ...section.blocks.flatMap(({heading,table,text},i)=>{
      const id=section.id+'b'+i;
      if(table)return table.slice(1).map(([label,...cells],j)=>({label,body:label+' – '+cells.join(' '),id:id+'r'+(j+1)+'c0',weight:1}));
      return text?[{label:heading||section.title,body:text,id,weight:1}]:[];
    })
  ];
  return entries.map(entry=>({...entry,section,
    sentences:askSentences(entry.body),
    labelTerms:new Set(askTerms(entry.label)),bodyTerms:new Set(askTerms(entry.body))}));
});
let answerSource;
let askChapter;
let priorQuestion;
function openAsk(chapter,selection=''){
  askChapter=chapter;
  askDialog.dataset.part=chapter?.n||document.body.dataset.part||'1';
  $('lex-list').open=false;
  askDialog.classList.toggle('explaining',!!selection);
  $('edit-selection').hidden=!selection;
  $('ask-title').textContent=selection?'Begriff erklären':chapter?'Frage zu: '+chapter.title:'Frage zum Stoff';
  askResult.hidden=true;
  askStatus.textContent='';
  if(selection){
    priorQuestion=askQuery.value;
    askQuery.value='Was bedeutet '+selection+'?';
  }
  askDialog.showModal();positionAnswer(selection);
  askDialog.scrollTop=0;
  if(selection){
    $('ask-form').requestSubmit();
    if(askResult.hidden)$('ask-title').textContent=selection;
  }else askQuery.focus();
}
askDialog.addEventListener('close',()=>{
  if(priorQuestion!==undefined)askQuery.value=priorQuestion;
  priorQuestion=undefined;
  askDialog.classList.remove('explaining');
  $('edit-selection').hidden=true;
});
$('edit-selection').onclick=()=>{
  askDialog.classList.remove('explaining');
  $('edit-selection').hidden=true;
  $('ask-title').textContent='Frage zum Stoff';
  askQuery.focus();
  askQuery.select();
};
$('ask-launch').onclick=()=>openAsk();
setupLexicon();
askQuery.oninput=()=>{askResult.hidden=true;askStatus.textContent=''};
$('ask-length').onchange=()=>{
  if(!askResult.hidden&&askQuery.value.trim())$('ask-form').requestSubmit();
};
main.addEventListener('click',event=>{
  const button=event.target.closest('[data-ask-section]');
  if(button)openAsk(base.find(section=>section.id===button.dataset.askSection));
});
$('ask-form').onsubmit=event=>{
  event.preventDefault();
  askResult.hidden=true;
  const terms=askTerms(askQuery.value);
  const question=askQuery.value;
  const targeted=/\bfrist|wann|wie lang|beispiel|b2[bc]|c2c|verspät|spät|passiert|untersuchungs- und|folgen|schreib|nicht (?:rechtzeitig )?rüg/i.test(question);
  const direct=(targeted&&noticeAnswer(question))||
    (terms.includes('fagg')&&tradeAnswer(terms))||explainConcept(question)||noticeAnswer(question)||tradeAnswer(terms);
  const definitionOnly=/^(was (ist|sind|bedeutet|heißt)|erklär|definiere)/i.test(question.trim());
  const ranked=direct?[]:askEntries.map(entry=>{
    const matched=terms.filter(term=>entry.bodyTerms.has(term)||(entry.weight!==1&&entry.labelTerms.has(term)));
    if(definitionOnly&&terms.length===1&&/[äöü]/i.test(question)){
      const literal=question.toLowerCase().match(/[a-zäöüß]*[äöü][a-zäöüß]*/g)||[];
      if(literal.some(word=>askNormalize(word)===terms[0]&&!lower(entry.body+' '+entry.label).includes(word)))return {count:0};
    }
    const score=matched.reduce((total,term)=>total+(entry.labelTerms.has(term)?5:2),0);
    const definition=terms.length===1?Math.max(...entry.sentences.map(s=>definitionScore(s,terms[0]))):0;
    return {entry,count:matched.length,definition,score:score+entry.weight};
  }).filter(({count})=>count>0&&count>=Math.ceil(terms.length*.6))
    .sort((a,b)=>b.count-a.count||b.definition-a.definition||b.score-a.score||
      Number(b.entry.section===askChapter)-Number(a.entry.section===askChapter));
  if(direct)ranked.unshift({entry:direct});
  if(!ranked.length&&askChapter&&terms.length===0&&/zusammen|wichtig|kapitel|überblick/i.test(question)){
    const recap=askChapter.recap;
    if(recap)ranked.push({entry:{section:askChapter,id:askChapter.id,body:recap}});
  }
  if(!ranked.length){
    askStatus.textContent='Dazu habe ich keine passende Antwort im Lernstoff gefunden. Versuch es mit einem Begriff wie ABGB, Prokura oder Anleihe.';
    return;
  }
  askStatus.textContent='';
  const {entry}=ranked[0];
  answerSource=entry;
  $('ask-heading').textContent=entry.heading||'Passende Textstelle · '+entry.section.title;
  const output=$('ask-answer');
  output.replaceChildren();
  const long=$('ask-length').value==='long';
  function paragraph(text){
    const p=document.createElement('p');
    p.textContent=text;
    output.append(p);
  }
  if(entry.brief){
    entry.brief.forEach(paragraph);
    if(long)entry.details.forEach(paragraph);
    if(entry.links?.length>1){
      const links=document.createElement('div');
      links.className='ask-links';
      for(const row of entry.links){
        const button=document.createElement('button');
        button.textContent='Zum Stoff · '+row.heading;
        button.onclick=()=>{askDialog.close();go(row.section.n,row.id)};
        links.append(button);
      }
      output.append(links);
    }
  }else{
    const sentences=entry.sentences||askSentences(entry.body);
    let best=0, start=0;
    sentences.forEach((s,i)=>{
      const words=askTerms(s);
      const score=terms.filter(t=>words.includes(t)).length*5+(terms.length===1?definitionScore(s,terms[0]):0);
      if(score>best){best=score;start=i}
    });
    paragraph(long?entry.body:sentences.slice(start,start+2).join(' ').trim());
  }
  $('ask-source').hidden=entry.links?.length>1;
  askResult.hidden=false;
  $('ask-heading').tabIndex=-1;
  $('ask-heading').focus({preventScroll:askDialog.classList.contains('explaining')});
};
$('ask-source').onclick=()=>{
  askDialog.close();
  go(answerSource.section.n,answerSource.id);
};

const examCases=[
  {
    title:'Kaufvertrag: Lieferung für ein Mühlviertler Hotel',
    scenario:'Ein Hotel bestellt über einen Webshop 24 Saunatücher zu je 18 € netto für den Betrieb. Der Lieferant bestätigt Bestellung und Termin. Der Lieferschein LS-18 und die Lieferung weisen 24 Stück aus. Auf der Rechnung RE-91 stehen in Position 2 dagegen 27 Stück zu je 18 € netto. Umsatzsteuer bleibt für diese Aufgabe außer Betracht.',
    tasks:[
      {question:'Erkläre, durch welche zwei Erklärungen der Vertrag zustande kommt und ob das FAGG gilt.', solution:'Die Bestellung ist hier das Angebot, die Auftragsbestätigung die Annahme. Das Hotel kauft für den Betrieb. Es ist B2B und das FAGG gilt nicht.'},
      {question:'Welche Unterlagen vergleichst du mit der Lieferung, um den Fehler zu entdecken?', solution:'Vergleiche Bestellung, Lieferschein und Rechnung mit den tatsächlich gelieferten Tüchern.'},
      {question:'Schreibe einen Prüfvermerk mit Rechnungsnummer, Position, Istwert, Sollwert und einer Bitte um Korrektur. Ordne den Fehler ein.', solution:'RE-91, Pos. 2 beanstandet. Auf der Rechnung stehen 27 Stück. Laut Bestellung und LS-18 sind 24 Stück richtig. Bitte schicken Sie eine korrigierte Rechnung. Es ist ein sachlicher Fehler, weil die verrechnete Menge falsch ist.'},
      {question:'Eine Privatperson bestellt im selben Shop ein normales Saunatuch für zu Hause. Was ändert sich beim Rücktritt?', solution:'Es ist ein B2C-Fernabsatzgeschäft. Bei diesem normalen Saunatuch gilt grundsätzlich die Rücktrittsfrist von 14 Tagen ab Erhalt, sofern keine Ausnahme greift.'}
    ]
  },
  {
    title:'Unternehmensgründung: Café im Salzkammergut',
    scenario:'Lena möchte ein Café leiten. Armin will Geld einbringen und die Zahlen kontrollieren. Er möchte nur begrenzt für Schulden haften. Gemeinsam überlegen sie, ob sie eine OG, eine KG oder eine GmbH gründen sollen.',
    tasks:[
      {question:'Welche Rolle passt zu Armin, wenn die beiden eine KG gründen? Was bedeutet sie für Leitung und Haftung?', solution:'Armin kann Kommanditist werden. Er hat grundsätzlich Kontrollrechte und führt die Geschäfte nicht. Er haftet Gläubigern grundsätzlich bis zur eingetragenen Haftsumme, soweit seine geleistete Einlage diese nicht deckt.'},
      {question:'Begründe, warum eine OG schlecht zu Armins Wunsch passt. Was ist bei der GmbH anders?', solution:'Bei der OG haften alle Gesellschafter persönlich, unbeschränkt und solidarisch. Gläubiger können die ganze offene Summe von einem Gesellschafter verlangen. Bei der GmbH haftet grundsätzlich die Gesellschaft mit ihrem Vermögen. Persönliche Bürgschaften sind gesondert zu prüfen.'},
      {question:'Bei einer GmbH erhält der Einkäufer eine Arthandlungsvollmacht für gewöhnliche Wareneinkäufe. Darf er damit einen Bankkredit aufnehmen?', solution:'Ein gewöhnlicher Einkauf fällt unter diese Handlungsvollmacht. Für ein Darlehen braucht der Einkäufer eine besondere Ermächtigung. Prokura würde grundsätzlich auch die Aufnahme eines Kredits umfassen.'},
      {question:'Welches Register hilft dem Lieferanten zu prüfen, wer für die GmbH zeichnen darf?', solution:'Im Firmenbuch stehen die vertretungsbefugten Personen und ihre Zeichnungsregel. Daraus kann der Lieferant beispielsweise ablesen, ob jemand allein oder gemeinsam unterschreiben muss.'}
    ]
  },
  {
    title:'Kreditinstitute und Geldanlage: Investition einer Pension',
    scenario:'Eine Pension möchte einen neuen Frühstücksraum finanzieren. Eine Bank bietet einen Kredit mit variablem Sollzins an. Die Bank vereinbart einen Referenzzins und einen festen Aufschlag. Einen getrennten Teil der Rücklage will die Pension jederzeit für Reparaturen verfügbar halten.',
    tasks:[
      {question:'Warum kann sich der Sollzins der Pension während der Laufzeit ändern?', solution:'Der variable Sollzins richtet sich nach dem Referenzzins. Ändert sich dieser, kann sich auch der vereinbarte Sollzins ändern.'},
      {question:'Welche zwei Unterlagen kann die Bank für die Bonitätsprüfung verlangen? Welche Frage beantwortet die Prüfung?', solution:'Zum Beispiel Jahresabschlüsse und eine Liquiditäts- oder Finanzplanung. Die Bank prüft, ob der Betrieb den Kredit samt Zinsen voraussichtlich bezahlen kann und will.'},
      {question:'Welches Ziel des magischen Dreiecks ist für die Reparaturrücklage besonders wichtig? Warum ist lang gebundenes Festgeld dafür ungünstig?', solution:'Verfügbarkeit ist besonders wichtig. Für eine unerwartete Reparatur muss die Pension rasch an das Geld kommen. Festgeld ist bis zum vereinbarten Termin gebunden.'},
      {question:'Die Pension überlegt, eine Unternehmensanleihe zu kaufen. Welche Rolle hätte sie und welches Risiko besteht?', solution:'Die Pension wäre Gläubigerin. Kann das Unternehmen nicht zahlen, kann die Pension Zinsen oder das verliehene Geld verlieren.'}
    ]
  }
];
const examDialog=$('exam');
const examMode=$('exam-mode');
const examTasks=$('exam-tasks');
const examResult=$('exam-result');
let activeExamTasks=[];

function renderExam(){
  const cases=examMode.value==='all'?examCases:[examCases[Number(examMode.value)]];
  examTasks.replaceChildren();
  examResult.replaceChildren();
  activeExamTasks=[];
  for(const practiceCase of cases){
    const section=document.createElement('section');
    section.className='quiz-paper';
    const heading=document.createElement('h3');
    heading.textContent=practiceCase.title;
    const scenario=document.createElement('p');
    scenario.textContent=practiceCase.scenario;
    section.append(heading,scenario);
    for(const task of practiceCase.tasks){
      const number=activeExamTasks.length+1;
      const label=document.createElement('label');
      label.htmlFor='exam-response-'+number;
      label.textContent=number+'. '+task.question;
      const response=document.createElement('textarea');
      response.id=label.htmlFor;
      activeExamTasks.push({task,response});
      section.append(label,response);
    }
    examTasks.append(section);
  }
  decorateExam();restoreExam();refreshExamMap();
  recoverClock();
}
examMode.onchange=renderExam;
$('exam-launch').onclick=()=>{
  if(quiz.open)quiz.close();
  if(!activeExamTasks.length)renderExam();
  examDialog.showModal();
};
