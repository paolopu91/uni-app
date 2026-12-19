const SUBJECTS=['Sicurezza informatica','Economia aziendale','Lingua inglese','Ricerca Operativa per ICT','Sicurezza delle reti e cybersecurity','Fondamenti di telecomunicazioni','Fisica','Tecniche e progettazione dei sistemi di controllo','Organizzazione e risorse umane','Statistica per economia e impresa','Fondamenti di automatica','Diritto commerciale delle imprese digitali','Architetture e reti dei calcolatori','Analisi matematica 2'];
const KEY='studio-mercatorum-v1'; let saved; try{saved=JSON.parse(localStorage.getItem(KEY))||{}}catch{saved={}}; saved.custom=Array.isArray(saved.custom)?saved.custom:[];saved.history=Array.isArray(saved.history)?saved.history:[];saved.notes=Array.isArray(saved.notes)?saved.notes:[]; saved.studied=Array.isArray(saved.studied)?saved.studied:[]; saved.examDates=saved.examDates&&typeof saved.examDates==='object'&&!Array.isArray(saved.examDates)?saved.examDates:{}; let subject='Ricerca Operativa per ICT', quiz=[], answers=[], index=0, review=false, quizPool=null, quizScope='exam';
const app=document.getElementById('app'); const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function save(){try{localStorage.setItem(KEY,JSON.stringify(saved))}catch(e){alert('Impossibile salvare nel browser: controlla lo spazio disponibile.')}}
function bank(){return [...BANK,...saved.custom].filter(q=>q.subject===subject)}
function shuffle(a){a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}

function studyKey(item){return JSON.stringify([item.subject,item.file||item.name])}
function studyItems(selectedSubject=subject){
  const items=[...LESSONS,...saved.notes].filter(item=>item.subject===selectedSubject);
  return [...new Map(items.map(item=>[studyKey(item),item])).values()];
}
function studied(item){return saved.studied.includes(studyKey(item))}
function progressMarkup(){
  const items=studyItems();
  const total=items.length;
  const done=items.filter(studied).length;
  const percentage=total?Math.round(done/total*100):0;
  return `<div class="study-progress" aria-live="polite"><div class="study-progress-label"><strong>Progresso nello studio</strong><span>${done} / ${total} dispense · ${percentage}%</span></div><progress max="${total||1}" value="${done}" aria-label="Dispense studiate"></progress></div>`;
}
function refreshStudyProgress(){app.querySelectorAll('.study-progress').forEach(element=>element.outerHTML=progressMarkup())}
function setStudied(item,checked){
  const key=studyKey(item);
  saved.studied=saved.studied.filter(value=>value!==key);
  if(checked)saved.studied.push(key);
  save();
  refreshStudyProgress();
}
function readingControl(){
  return `<label class="reading-control">Dimensione del testo <select class="reading-size"><option value="16">Piccola</option><option value="18">Normale</option><option value="20">Grande</option><option value="23">Molto grande</option><option value="26">Extra grande</option></select></label>`;
}
function bindReadingControl(){
  const select=app.querySelector('.reading-size');
  let size='18';
  try{const stored=localStorage.getItem('studio-reading-size');if(['16','18','20','23','26'].includes(stored))size=stored}catch{}
  if(!select)return;
  select.value=size;
  document.documentElement.style.setProperty('--reading-size',size+'px');
  select.onchange=()=>{
    document.documentElement.style.setProperty('--reading-size',select.value+'px');
    try{localStorage.setItem('studio-reading-size',select.value)}catch{}
  };
}


const EXAM_DATES={
  'Sicurezza informatica':'2027-02-12',
  'Economia aziendale':'2027-03-05',
  'Lingua inglese':'2027-03-08',
  'Ricerca Operativa per ICT':'2027-03-19',
  'Sicurezza delle reti e cybersecurity':'2027-03-22',
  'Fondamenti di telecomunicazioni':'2027-04-02',
  'Fisica':'',
  'Tecniche e progettazione dei sistemi di controllo':'2027-05-07',
  'Organizzazione e risorse umane':'2027-06-11',
  'Statistica per economia e impresa':'2027-06-25',
  'Fondamenti di automatica':'2027-07-08',
  'Diritto commerciale delle imprese digitali':'2027-08-27',
  'Architetture e reti dei calcolatori':'',
  'Analisi matematica 2':'2027-09-10'
};
function examDate(name){return saved.examDates[name]??EXAM_DATES[name]??''}
function dayNumber(date){
  const [year,month,day]=date.split('-').map(Number);
  return Date.UTC(year,month-1,day)/86400000;
}
function daysUntil(date,now=new Date()){
  if(!date||!/^\d{4}-\d{2}-\d{2}$/.test(date))return null;
  const today=Date.UTC(now.getFullYear(),now.getMonth(),now.getDate())/86400000;
  return dayNumber(date)-today;
}
function countdown(date){
  const days=daysUntil(date);
  if(days===null)return 'Da definire';
  if(days===0)return 'Oggi';
  return days>0?`Tra ${days} ${days===1?'giorno':'giorni'}`:`Passato da ${-days} ${days===-1?'giorno':'giorni'}`;
}
function examLabel(date){
  return date?date.split('-').reverse().join('/'):'Nessuna data';
}
function fullSimulations(name){
  return saved.history.filter(h=>h.subject===name&&h.scope!=='lesson'&&Number(h.total??24)===24&&Number.isFinite(h.score)&&h.score>=0&&h.score<=24);
}
function simulationStats(name){
  const history=fullSimulations(name);
  if(!history.length)return {history,average:null,best:null,last:null};
  const scores=history.map(h=>h.score);
  return {history,average:Math.round(scores.reduce((sum,n)=>sum+n,0)/scores.length*100/24),best:Math.max(...scores),last:scores.at(-1)};
}
function simulationChart(history){
  if(!history.length)return '<p class="muted">Non hai ancora completato una simulazione da 24 domande.</p>';
  const entries=history.slice(-12);
  return `<div class="chart-scroll"><div class="simulation-chart" aria-label="Risultati delle ultime simulazioni da 24 domande">${entries.map((h,i)=>`<div class="chart-column"><span class="chart-score">${h.score}/24</span><div class="chart-track" role="img" aria-label="Prova ${history.length-entries.length+i+1}, ${h.score} risposte corrette su 24"><div class="chart-bar" style="height:${h.score/24*100}%"></div></div><span class="chart-date">${esc(h.date||'')}</span></div>`).join('')}</div></div>`;
}
function showDashboard(){
  const rows=SUBJECTS.map(name=>{
    const items=studyItems(name), done=items.filter(studied).length;
    return {name,total:items.length,done,date:examDate(name),stats:simulationStats(name)};
  }).sort((a,b)=>(a.date||'9999').localeCompare(b.date||'9999'));
  const all=rows.reduce((result,row)=>({total:result.total+row.total,done:result.done+row.done,tests:result.tests+row.stats.history.length}),{total:0,done:0,tests:0});
  const next=rows.find(row=>row.date&&daysUntil(row.date)>=0);
  app.innerHTML=`<section class="card dashboard"><div class="top"><div><p class="eyebrow">IL TUO PIANO 2027</p><h2>Dashboard di studio</h2></div><button class="secondary" id="return">Torna alle materie</button></div>
  <div class="dashboard-overview"><div class="mini"><span class="muted">Dispense studiate</span><strong>${all.done} / ${all.total}</strong><progress max="${all.total||1}" value="${all.done}" aria-label="Progresso totale"></progress></div><div class="mini"><span class="muted">Simulazioni complete</span><strong>${all.tests}</strong></div><div class="mini"><span class="muted">Prossimo esame</span><strong>${next?esc(countdown(next.date)):'Da definire'}</strong><span>${next?esc(next.name):'Nessun appello futuro'}</span></div></div>
  <h3>Calendario e avanzamento per materia</h3><div class="dashboard-list">${rows.map((row,i)=>{
    const pct=row.total?Math.round(row.done/row.total*100):0;
    const days=daysUntil(row.date);
    const stats=row.stats;
    return `<article class="exam-card"><div class="exam-heading"><h4>${esc(row.name)}</h4><span class="countdown ${days!==null&&days>=0&&days<=14?'soon':''}">${esc(countdown(row.date))}</span></div>
    <div class="exam-meta"><label>Data esame <input type="date" data-date="${i}" value="${esc(row.date)}" aria-label="Data esame: ${esc(row.name)}"></label><button class="secondary open-subject" data-open="${i}">Apri materia</button></div>
    <div class="exam-study"><div><span>Dispense studiate</span><strong>${row.total?`${row.done}/${row.total} · ${pct}%`:'Materiale non ancora disponibile'}</strong></div><progress max="${row.total||1}" value="${row.done}" aria-label="Dispense studiate per ${esc(row.name)}"></progress></div>
    <div class="exam-results"><div><span>Simulazioni</span><strong>${stats.history.length}</strong></div><div><span>Media</span><strong>${stats.average===null?'—':stats.average+'%'}</strong></div><div><span>Ultima</span><strong>${stats.last===null?'—':stats.last+'/24'}</strong></div><div><span>Migliore</span><strong>${stats.best===null?'—':stats.best+'/24'}</strong></div></div>
    <details class="trend"><summary>Andamento delle simulazioni</summary>${simulationChart(stats.history)}${stats.history.length?`<ol class="simulation-history">${[...stats.history].reverse().map(h=>`<li><span>${esc(h.date||'Data non registrata')}</span><strong>${h.score}/24 · ${Math.round(h.score/24*100)}%</strong></li>`).join('')}</ol>`:''}</details></article>`;
  }).join('')}</div><p class="muted">Statistiche delle simulazioni complete da 24 domande. I progressi e le date sono salvati su questo browser.</p></section>`;
  document.getElementById('return').onclick=home;
  app.querySelectorAll('[data-open]').forEach(button=>button.onclick=()=>{subject=rows[Number(button.dataset.open)].name;home()});
  app.querySelectorAll('[data-date]').forEach(input=>input.onchange=()=>{
    saved.examDates[rows[Number(input.dataset.date)].name]=input.value;
    save();showDashboard();
  });
}

function home(){let n=bank().length;app.innerHTML=`<div class="card"><div class="top"><div><p class="eyebrow">LA TUA PALESTRA</p><h2>Scegli la materia</h2></div><button class="secondary" id="dashboard">Dashboard</button></div><label class="muted" for="subject">Materia</label><p><select id="subject" style="width:100%;padding:13px;border:1px solid #dce7dc;border-radius:10px;font-size:16px">${SUBJECTS.map(s=>`<option ${s===subject?'selected':''}>${esc(s)}</option>`).join('')}</select></p><div class="grid"><div class="mini"><span class="muted">Domande disponibili</span><strong>${n}</strong></div><div class="mini"><span class="muted">Prove completate</span><strong>${saved.history.filter(h=>h.subject===subject).length}</strong></div></div>${progressMarkup()}<p class="muted">${LESSONS.some(l=>l.subject===subject)?'Schede sintetiche e domande originali non ufficiali; controlla i riferimenti e gli esempi sulle dispense.':'Non ci sono ancora domande per questa materia. Puoi importarle quando saranno pronte.'}</p><div class="pdf-panel">${LESSONS.some(l=>l.subject===subject)?`<button class="secondary" id="lessons">Apri le ${LESSONS.filter(l=>l.subject===subject).length} dispense</button>`:''}<h3>Studia dai tuoi PDF</h3><p class="muted">Seleziona uno o pi? PDF della materia: saranno inviati uno alla volta a OpenAI per creare riassunti e domande. Lascia aperta questa pagina durante la generazione. Serve una chiave API OpenAI e i consumi possono essere a pagamento. I PDF non vengono pubblicati su GitHub.</p><input id="pdf-file" type="file" accept="application/pdf,.pdf" multiple><div class="row"><button class="secondary" id="generate">Genera riassunti e domande dai PDF</button><button class="secondary" id="notes">Apri riassunti (${[...PREPARED_NOTES,...saved.notes].filter(n=>n.subject===subject).length})</button></div><p class="muted" id="pdf-status">Avvia prima il servizio locale come descritto nel file LEGGIMI.</p></div><div class="row"><button id="start" ${n<24?'disabled':''}>Inizia una prova da 24 domande →</button><button class="secondary" id="import">Importa domande JSON</button><input id="file" type="file" accept=".json,application/json" hidden></div><p class="muted">Le simulazioni estraggono 24 domande e danno priorità a dispense diverse. Risultati e domande importate vengono salvati solo su questo dispositivo e browser.</p><details><summary>Come importare altre materie</summary><p class="muted">Importa un file JSON contenente un elenco di oggetti con i campi subject, topic, question, options (quattro stringhe), correct (indice da 0 a 3), explanation e source. Il nome subject deve corrispondere esattamente a una delle materie nel menu.</p><button class="secondary" id="template">Scarica esempio JSON</button></details>${saved.history.length?`<p class="muted">Ultima prova: ${esc(saved.history.at(-1).subject)} · ${saved.history.at(-1).score}/${saved.history.at(-1).total||24} · ${esc(saved.history.at(-1).date)}</p>`:''}</div>`;document.getElementById('dashboard').onclick=showDashboard;document.getElementById('subject').onchange=e=>{subject=e.target.value;home()}; document.getElementById('start').onclick=()=>start(); document.getElementById('import').onclick=()=>document.getElementById('file').click();document.getElementById('file').onchange=importFile;document.getElementById('template').onclick=template;document.getElementById('generate').onclick=generatePDF;document.getElementById('notes').onclick=showNotes;if(LESSONS.some(l=>l.subject===subject))document.getElementById('lessons').onclick=showLessons}
function selectQuizQuestions(pool, limit = 24) {
  const sources = new Map();
  for (const question of shuffle(pool)) {
    const source = question.source || question.topic;
    if (!sources.has(source)) sources.set(source, []);
    sources.get(source).push(question);
  }
  const groups = shuffle([...sources.values()]);
  const selected = [];
  while (selected.length < Math.min(limit, pool.length)) {
    for (const group of groups) {
      if (group.length) selected.push(group.pop());
      if (selected.length === limit) break;
    }
  }
  return shuffle(selected);
}
function start(pool=bank(),scope='exam'){quizScope=scope;quizPool=pool;quiz=selectQuizQuestions(pool).map(q=>{let options=shuffle(q.options.map((text,i)=>({text,correct:i===q.correct})));return {...q,options,correct:options.findIndex(o=>o.correct)}});answers=Array(quiz.length).fill(null);index=0;review=false;render()}
function render(){const q=quiz[index];app.innerHTML=`<div class="card"><div class="top"><span class="eyebrow">${esc(subject)} · ${esc(q.topic)}</span><strong>${index+1} / ${quiz.length}</strong></div><div class="progress"><span style="width:${100*(index+1)/quiz.length}%"></span></div><h2>${esc(q.question)}</h2>${q.options.map((o,i)=>`<label class="option"><input type="radio" name="answer" value="${i}" ${answers[index]===i?'checked':''}><span>${esc(o.text)}</span></label>`).join('')}<p class="muted">Risposte date: ${answers.filter(x=>x!==null).length} / ${quiz.length}</p><div class="row"><button class="secondary" id="back" ${index===0?'disabled':''}>← Precedente</button>${index<quiz.length-1?'<button id="next">Successiva →</button>':'<button id="finish">Consegna prova</button>'}<button class="secondary" id="leave">Esci dalla prova</button></div></div>`;app.querySelectorAll('input[name=answer]').forEach(x=>x.onchange=()=>{answers[index]=Number(x.value);render()});document.getElementById('back').onclick=()=>{index--;render()};if(index<quiz.length-1)document.getElementById('next').onclick=()=>{index++;render()};else document.getElementById('finish').onclick=()=>{let missing=answers.filter(x=>x===null).length;if(missing&&!confirm(`Hai ${missing} risposte mancanti. Vuoi consegnare comunque?`))return;let score=answers.filter((a,i)=>a===quiz[i].correct).length;saved.history.push({subject,score,total:quiz.length,scope:quizScope,date:new Date().toLocaleDateString('it-IT')});save();result()};document.getElementById('leave').onclick=()=>{if(confirm('Uscire dalla prova? Le risposte non verranno salvate.'))home()}}
function result(){let score=answers.filter((a,i)=>a===quiz[i].correct).length;let items=quiz.map((q,i)=>({q,i})).filter(({q,i})=>!review||answers[i]!==q.correct);app.innerHTML=`<div class="card"><p class="eyebrow">PROVA COMPLETATA</p><h2>${score} risposte corrette su ${quiz.length}</h2><p class="muted">${Math.round(score/quiz.length*100)}% · Punteggio di allenamento, non voto ufficiale.</p><div class="row"><button id="again">Nuova prova</button><button class="secondary" id="filter">${review?'Mostra tutte':'Solo errori'}</button><button class="secondary" id="home">Torna alle materie</button></div><h3>Correzione e spiegazioni</h3>${items.map(({q,i})=>{let ok=answers[i]===q.correct;return `<div class="result ${ok?'ok':''}"><p><strong>${i+1}. ${esc(q.question)}</strong></p><p>La tua risposta: ${answers[i]===null?'Non data':esc(q.options[answers[i]].text)}</p><p>Risposta corretta: <strong>${esc(q.options[q.correct].text)}</strong></p><p>${esc(q.explanation)}</p><p class="muted">Riferimento: ${esc(q.source)}</p></div>`}).join('')||'<p class="muted">Nessun errore in questa prova.</p>'}</div>`;document.getElementById('again').onclick=()=>start(quizPool,quizScope);document.getElementById('filter').onclick=()=>{review=!review;result()};document.getElementById('home').onclick=home}
function importFile(e){let f=e.target.files[0];if(!f)return;let r=new FileReader();r.onload=()=>{try{let data=JSON.parse(r.result);if(!Array.isArray(data)||!data.length)throw Error('Il file deve contenere un elenco non vuoto.');let normalized=data.map((q,i)=>{if(!q||!SUBJECTS.includes(q.subject)||typeof q.question!=='string'||!q.question.trim()||!Array.isArray(q.options)||q.options.length!==4||q.options.some(x=>typeof x!=='string'||!x.trim())||!Number.isInteger(q.correct)||q.correct<0||q.correct>3||typeof q.explanation!=='string'||typeof q.source!=='string')throw Error(`Domanda ${i+1}: campi mancanti o non validi.`);return {id:'custom-'+Date.now()+'-'+i,subject:q.subject,topic:typeof q.topic==='string'?q.topic:'Generale',question:q.question,options:q.options,correct:q.correct,explanation:q.explanation,source:q.source}});saved.custom.push(...normalized);save();alert(`Importate ${normalized.length} domande.`);home()}catch(err){alert('Importazione non riuscita: '+err.message)}};r.readAsText(f)}
function template(){const sample=[{subject:'Economia aziendale',topic:'Esempio',question:'Sostituisci questa domanda con una verificata.',options:['Risposta corretta','Alternativa 2','Alternativa 3','Alternativa 4'],correct:0,explanation:'Inserisci una spiegazione.',source:'Indica documento e pagina.'}];let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(sample,null,2)],{type:'application/json'}));a.download='esempio-domande.json';a.click();URL.revokeObjectURL(a.href)}
async function generatePDF(){
 const files=Array.from(document.getElementById('pdf-file').files), status=document.getElementById('pdf-status'),button=document.getElementById('generate'),selectedSubject=subject;
 if(!files.length){status.textContent='Seleziona almeno un PDF.';return}
 const invalid=files.filter(f=>!f.name.toLowerCase().endsWith('.pdf')||f.size>15*1024*1024);
 if(invalid.length){status.textContent='Ogni file deve essere un PDF di massimo 15 MB. Controlla: '+invalid.map(f=>f.name).join(', ');return}
 if(!confirm(`Inviare ${files.length} PDF a OpenAI per ${selectedSubject}? Ogni richiesta pu? comportare costi API. I file saranno elaborati uno alla volta.`))return;
 button.disabled=true;document.getElementById('pdf-file').disabled=true;document.getElementById('subject').disabled=true;
 let ok=0, failed=[];
 for(let k=0;k<files.length;k++){
  const file=files[k]; status.textContent=`Elaborazione ${k+1}/${files.length}: ${file.name}. Completati: ${ok}; errori: ${failed.length}. Non chiudere la pagina.`;
  try{
   const data=await new Promise((resolve,reject)=>{let r=new FileReader();r.onload=()=>resolve(r.result.split(',')[1]);r.onerror=()=>reject(Error('Lettura del PDF non riuscita'));r.readAsDataURL(file)});
   const res=await fetch('http://127.0.0.1:8765/api/generate',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name:file.name,subject:selectedSubject,pdf:data})});
   let out;try{out=await res.json()}catch{throw Error('Risposta del servizio non valida')};if(!res.ok)throw Error(out.error||'Errore del servizio');
   if(typeof out.summary!=='string'||!out.summary.trim()||!Array.isArray(out.questions)||!out.questions.length)throw Error('Risposta incompleta: nessun dato salvato');
   const normalized=out.questions.map((q,i)=>{if(!q||typeof q.question!=='string'||!q.question.trim()||!Array.isArray(q.options)||q.options.length!==4||q.options.some(x=>typeof x!=='string'||!x.trim())||!Number.isInteger(q.correct)||q.correct<0||q.correct>3||typeof q.explanation!=='string')throw Error('Domanda generata non valida');return {id:'pdf-'+Date.now()+'-'+k+'-'+i,subject:selectedSubject,topic:String(q.topic||'Generale'),question:q.question,options:q.options,correct:q.correct,explanation:q.explanation,source:file.name+(q.page?' ? pagina '+q.page:' ? pagina non indicata')}});
   const oldCustom=saved.custom,oldNotes=saved.notes;saved.custom=[...saved.custom,...normalized];saved.notes=[...saved.notes,{subject:selectedSubject,name:file.name,text:out.summary,date:new Date().toLocaleDateString('it-IT')}];
   try{localStorage.setItem(KEY,JSON.stringify(saved))}catch(e){saved.custom=oldCustom;saved.notes=oldNotes;throw Error('Spazio nel browser insufficiente')};ok++;
  }catch(e){failed.push(file.name+': '+e.message)}
 }
 home();const message=`Completati ${ok} PDF su ${files.length}.`+(failed.length?' Non completati: '+failed.join('; ')+'. Puoi selezionare di nuovo solo questi file.':'')+' Controlla riassunti e risposte sulle dispense.';document.getElementById('pdf-status').textContent=message;
}
// Blocchi matematici delimitati da $$: solo testo e frazioni esplicite, senza HTML interpretato.
function renderStudyText(value){const parts=String(value??'').split(/(\$\$[\s\S]*?\$\$)/g);return parts.map(part=>{if(!part.startsWith('$$'))return `<div class="study-prose">${esc(part)}</div>`;let raw=part.slice(2,-2).trim();let items=raw.split(/(\[\[frac:[^|\]]+\|[^\]]+\]\])/g).map(x=>{let m=x.match(/^\[\[frac:([^|\]]+)\|([^\]]+)\]\]$/);return m?`<mfrac><mrow><mtext>${esc(m[1])}</mtext></mrow><mrow><mtext>${esc(m[2])}</mtext></mrow></mfrac>`:`<mtext>${esc(x)}</mtext>`}).join('');return `<div class="formula-sheet"><span class="formula-label">FORMULA</span><math display="block" xmlns="http://www.w3.org/1998/Math/MathML"><mrow>${items}</mrow></math></div>`}).join('')}
function showLessons(){
  const lessons=LESSONS.filter(l=>l.subject===subject);
  app.innerHTML=`<div class="card"><p class="eyebrow">${esc(subject)}</p><h2>Le ${lessons.length} dispense</h2>${progressMarkup()}${readingControl()}<p class="muted">Una scheda per ogni PDF. Segna le dispense studiate e usa le domande associate per esercitarti.</p>
  ${lessons.map((l,i)=>{
    const count=BANK.filter(q=>q.subject===subject&&q.source.includes(l.file)).length;
    return `<div class="lesson-entry ${studied(l)?'is-studied':''}"><div class="lesson-status"><label><input type="checkbox" data-studied="${i}" ${studied(l)?'checked':''}> <span>Studiata</span><span class="sr-only">: ${esc(l.title)}</span></label></div><details class="lesson"><summary>${i+1}. ${esc(l.title)} <span class="muted">· ${count} domande</span></summary><p class="muted">${esc(l.file)}</p><div class="study-content">${renderStudyText(l.text)}</div>${PREPARED_NOTES.filter(n=>n.subject===subject&&n.text.includes(l.file)).map(n=>`<details class="lesson"><summary>Approfondimento: ${esc(n.name)}</summary><div class="study-content">${renderStudyText(n.text)}</div></details>`).join('')}<div class="row"><button data-lesson="${i}" ${count?'':'disabled'}>Esercitati su questa dispensa (${count})</button></div></details></div>`;
  }).join('')}<div class="row"><button id="return">Torna alla materia</button></div></div>`;
  bindReadingControl();
  document.getElementById('return').onclick=home;
  app.querySelectorAll('[data-studied]').forEach(input=>input.onchange=()=>{
    setStudied(lessons[Number(input.dataset.studied)],input.checked);
    input.closest('.lesson-entry').classList.toggle('is-studied',input.checked);
  });
  app.querySelectorAll('[data-lesson]').forEach(b=>b.onclick=()=>{
    const l=lessons[Number(b.dataset.lesson)];
    start(BANK.filter(q=>q.subject===subject&&q.source.includes(l.file)),'lesson');
  });
}
function showNotes(){
  const notes=[...PREPARED_NOTES,...saved.notes].filter(n=>n.subject===subject);
  app.innerHTML=`<div class="card"><p class="eyebrow">${esc(subject)}</p><h2>I tuoi riassunti</h2>${progressMarkup()}${readingControl()}<p class="muted">Generati con IA: verificane sempre contenuto, formule e riferimenti sul PDF originale.</p>${notes.map((n,i)=>`<div class="mini" style="margin:14px 0"><strong>${esc(n.name)}</strong><span class="muted">${esc(n.date)}</span>${saved.notes.includes(n)?`<label class="note-status"><input type="checkbox" data-note-studied="${i}" ${studied(n)?'checked':''}> Studiata <span class="sr-only">: ${esc(n.name)}</span></label>`:''}<div class="study-content">${renderStudyText(n.text)}</div></div>`).join('')||'<p class="muted">Nessun riassunto presente per questa materia.</p>'}<button id="return">Torna alla materia</button></div>`;
  bindReadingControl();
  app.querySelectorAll('[data-note-studied]').forEach(input=>input.onchange=()=>{
    const note=notes[Number(input.dataset.noteStudied)];
    setStudied(note,input.checked);
    app.querySelectorAll('[data-note-studied]').forEach(other=>{
      if(studyKey(notes[Number(other.dataset.noteStudied)])===studyKey(note))other.checked=input.checked;
    });
  });
  document.getElementById('return').onclick=home;
}
home();


