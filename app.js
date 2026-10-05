
/* Batch 8 navigation. All coverage links are derived from the registry. */
(() => {
  'use strict';
  const $=(s,r=document)=>r.querySelector(s), main=$('#main');
  const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const enc=encodeURIComponent, tabs=['workflow','r','theory'], labels={workflow:'Workflow',r:'R',theory:'Theory'};
  const tpl=(id,tab)=>$(`template[data-tool="${id}"][data-tab="${tab}"]`);
  const blockTpl=id=>$(`template[data-block="${id}"]`);
  const link=(url,label,cls='')=>`<a href="${esc(url)}"${cls?` class="${cls}"`:''}>${esc(label)}</a>`;
  const list=items=>`<ul class="quiet-list">${items.map(x=>`<li>${x}</li>`).join('')}</ul>`;
  const heading=(title,sub='')=>`<h1 class="view-title" tabindex="-1">${esc(title)}</h1>${sub?`<p class="view-sub">${esc(sub)}</p>`:''}`;
  const crumbs=items=>`<nav class="crumbs" aria-label="Breadcrumb">${items.join('<span aria-hidden="true">›</span>')}</nav>`;
  const sectionExists=(id,s)=>s&&tpl(id,'workflow')?.content.querySelector(`#${s}`);
  const methodURL=(id,tab='workflow',section='',group='')=>`#/method/${id}/${tab}${sectionExists(id,section)?'/'+section:''}${group?'?group='+enc(group):''}`;
  const methodLink=(id,section='',tab='workflow',group='')=>link(methodURL(id,tab,section,group),METHOD_NAMES[id]||TOOLS[id]?.title||id);
  const blockLink=id=>link('#/why/'+id,BLOCKS[id]?.short||BLOCKS[id]?.title||id);
  const lectureChips=dates=>`<span class="lecture-chips">${[...new Set(dates.map(date=>dateFor(date)?.date||date))].map(date=>{const l=dateFor(date);return l?link('#/lectures/'+l.id,date):esc(date);}).join(' · ')}</span>`;
  const available=new Set(), allNotes=LECTURES.flatMap(l=>l.notes.map(n=>({...n,lecture:l.id})));
  const canShow=item=>!item.local||available.has(item.file);
  const sheetLink=s=>link('#/sheet/'+s.id,s.title)+(s.local?' <span class="tag">local</span>':'');
  const sheetLinks=arr=>arr.length?arr.map(sheetLink).join(' · '):'No dedicated sheet yet.';
  const sheetsFor=(kind,id)=>SHEETS.filter(s=>canShow(s)&&s.covers[kind].includes(id));
  const fileURL=path=>path.split('/').map(enc).join('/');
  const sourceLabels={notes:'From lecture notes',sessions:'From our sessions',new:'New — check me'};
  /* Course map and lecture reader. Runs inside the app's scope. */
const chapterFor = date => CHAPTERS.find(c => c.dates.includes(date));
let readerCh=null;   // set while reading a cross-listed topic from another chapter
const learnURL = (date, index=0, view='explain', extra='', ch=readerCh) => {
  const q=[ch?'ch='+ch:'',extra].filter(Boolean).join('&');
  return `#/learn/${date}/${index}/${view}`+(q?'?'+q:'');
};
const dateFor = text => LECTURES.find(l => text === l.date || text.startsWith(l.date+' '));
const chapterLink = c => link('#/chapter/'+c.id,c.title);
/* Each chapter has its own colour (fam-basics, fam-estimation, fam-testing, fam-regression).
   A method or idea takes the colour of the chapter where it is first taught. */
const FAM={};LECTURES.forEach(l=>(READING[l.id]||[]).forEach(s=>{const c=chapterFor(l.id)?.id;if(!c)return;if(s.method&&!FAM['m:'+s.method])FAM['m:'+s.method]=c;if(s.block&&!FAM['b:'+s.block])FAM['b:'+s.block]=c;}));
const famOf=(kind,id)=>FAM[kind+':'+id]||(kind==='m'?({basics:'basics',inference:'estimation',regression:'regression'})[TOOLS[id]?.family]:null)||'basics';
const dot=c=>`<i class="ch-dot fam-${c}" aria-hidden="true"></i>`;
const topicCount=c=>{let n=0;LECTURES.forEach(l=>(READING[l.id]||[]).forEach(s=>{if(c.dates.includes(l.id)||(s.also||[]).includes(c.id))n++;}));return n;};
/* Remember the last topic read (this browser only), for "Continue where you left off". */
const lastRead={get(){try{return JSON.parse(localStorage.getItem('d602.last')||'null');}catch{return null;}},set(v){try{localStorage.setItem('d602.last',JSON.stringify(v));}catch{}}};
const pager=(url,label,dir)=>`<a class="pager-${dir}" href="${esc(url)}"><span>${dir==='prev'?'← Previous':'Next →'}</span><strong>${esc(label)}</strong></a>`;
let readingContext=null;
function courseModes(byDate=false){
  return `<nav class="view-switch" aria-label="Course organisation"><a href="#/" ${!byDate?'aria-current="page"':''}>By chapter</a><a href="#/lectures" ${byDate?'aria-current="page"':''}>By lecture date</a></nav>`;
}
let sketchCount=0;
function sketch(kind, small=false){
  // Small drawings. Each moving part has a class; the motion itself is CSS (slow loops,
  // paused off-screen, off for anyone who prefers reduced motion).
  let shapes='', label='', caption='';
  const d=(k,step)=>`style="--d:${(k*step).toFixed(2)}s"`;
  if(kind==='sample'){
    label='A smaller sample is selected from a population';
    for(let i=0;i<35;i++)shapes+=`<circle class="${i%4===0?'pick':'pop'}" ${i%4===0?d(i/4,.55):''} cx="${35+(i%7)*17}" cy="${40+Math.floor(i/7)*18}" r="4" opacity="${i%4===0?1:.23}"/>`;
    shapes+='<path class="flow" d="M175 76h90" fill="none" stroke="currentColor" stroke-width="2"/><path d="M256 69l9 7-9 7" fill="none" stroke="currentColor" stroke-width="2"/>';
    for(let i=0;i<8;i++)shapes+=`<circle class="arrive" ${d(i,.55)} cx="${305+(i%4)*18}" cy="${62+Math.floor(i/4)*22}" r="5"/>`;
    shapes+='<text x="86" y="145">Population</text><text x="331" y="145">Sample</text>';
    caption='A sample gives us information about the population it came from.';
  }else if(kind==='interval'){
    label='Repeated confidence intervals vary; most illustrated intervals cross the fixed population mean';
    shapes='<path d="M225 20v108" stroke="currentColor" stroke-dasharray="4 5" opacity=".5"/>';
    [[135,273],[184,306],[124,260],[245,350],[164,292]].forEach(([a,b],i)=>{const y=30+i*20;shapes+=`<g class="ci" style="--d:${(i*1.3).toFixed(1)}s;--dx:${[10,-8,12,-6,9][i]}px"><path d="M${a} ${y}H${b}M${a} ${y-4}v8M${b} ${y-4}v8" stroke="currentColor" stroke-width="2" fill="none" opacity="${i===3?.38:1}"/><circle cx="${(a+b)/2}" cy="${y}" r="3"/></g>`;});
    shapes+='<text x="225" y="145">Fixed population mean μ</text>';
    caption='Each sample gives a different interval. The confidence level describes long-run coverage; these five intervals are only a sketch.';
  }else if(kind==='test'){
    label='A right-tailed test shades outcomes at least as extreme as the observed test statistic under the null hypothesis';
    const cid='tailcut'+(++sketchCount);
    // the shaded P-value area is the region under the curve right of a moving cut: as the observed value moves, the tail grows and shrinks
    shapes=`<defs><clipPath id="${cid}"><rect class="cut" x="267" y="0" width="200" height="130"/></clipPath></defs><path d="M35 117C100 117 133 112 164 54C190 7 222 7 247 54C278 112 311 117 375 117" fill="none" stroke="currentColor" stroke-width="2.5"/><path class="tail" clip-path="url(#${cid})" d="M35 117C100 117 133 112 164 54C190 7 222 7 247 54C278 112 311 117 375 117Z" opacity=".3"/><path d="M35 119H380" stroke="currentColor" stroke-width="1"/><path class="obs" d="M267 30v92" stroke="currentColor" stroke-width="1.5"/>`+'<text x="192" y="146">Assuming H₀</text><text x="303" y="55">P-value</text><path d="m300 62-19 32" stroke="currentColor"/><text x="289" y="146">Observed →</text>';
    caption='For a right-tailed test, the shaded area is the probability of a result at least this large, assuming the null hypothesis.';
  }else if(kind==='clt'){
    label='For a Normal population, sample means have the same centre and a smaller spread than individual observations';
    shapes='<path class="wide-curve" d="M30 120C90 120 124 90 160 56C186 31 218 31 246 56C280 90 315 120 380 120" fill="none" stroke="currentColor" stroke-width="2" opacity=".35"/><path class="narrow-curve" d="M30 120H145C170 120 179 22 205 22S241 120 266 120H380" fill="none" stroke="currentColor" stroke-width="2.5"/><path d="M205 24v100" stroke="currentColor" stroke-dasharray="3 5" opacity=".3"/><text x="205" y="146">Same centre, μ</text><text x="81" y="60">One value</text><text x="319" y="60">Sample mean</text>';
    caption='Schematic for a Normal population: individual values have SD σ; means of n independent values have SD σ/√n.';
  }else{
    label='Synthetic packing jobs: a fitted line through parcel counts and packing times';
    const ys=[4.5,7.8,7.6,9.2,10.6,11.6,13.3,11.9,16.6,18.2,20.2,22];
    shapes='<path d="M40 20v105h335" fill="none" stroke="currentColor" opacity=".3"/><path class="fit" d="M55 110.6L355 37.0" stroke="currentColor" stroke-width="2" fill="none"/>';
    ys.forEach((y,i)=>{shapes+=`<circle class="pt" style="--d:${((i*7)%12*.45).toFixed(2)}s;--dy:${i%2?3:-3}px" cx="${55+i*27.27}" cy="${132-y*4.55}" r="3.5" opacity=".85"/>`;});
    shapes+='<text x="205" y="147">Parcels → packing time</text>';
    caption='Original synthetic packing jobs: the line describes the average trend, while individual jobs fall above or below it.';
  }
  return `<figure class="concept-sketch sketch-${kind} ${small?'mini-sketch':''}"><svg viewBox="0 0 410 165" ${small?'aria-hidden="true"':`role="img" aria-label="${esc(label)}"`}>${shapes}</svg>${small?'':`<figcaption>${esc(caption)}</figcaption>`}</figure>`;
}
function home(){
  main.className='course-home wide';
  const last=lastRead.get(),lt=last&&READING[last.date]?.[last.index],ll=last&&LECTURES.find(l=>l.id===last.date);
  const resume=lt&&ll?`<a class="resume fam-${(CHAPTERS.find(c=>c.id===last.ch)||chapterFor(last.date)).id}" href="${esc(learnURL(last.date,last.index,'explain','',last.ch||null))}"><span>Continue where you left off</span><strong>${esc(ll.date)} · ${esc(lt.title)}</strong><b aria-hidden="true">→</b></a>`:'';
  main.innerHTML=`<div class="home-intro"><p class="eyebrow">DATA 602 · YOUR STUDY SPACE</p>${heading('One course. A clearer path.','Find the lecture you remember. Make sense of one idea at a time.')}</div>${resume}${courseModes()}<div class="chapter-grid">${CHAPTERS.map((c,i)=>`<a class="chapter-card fam-${c.id}" href="#/chapter/${c.id}"><div class="chapter-top"><span class="chapter-number">0${i+1}</span><span class="chapter-dates">${c.dates.map(d=>LECTURES.find(l=>l.id===d).date).join(' · ')}</span><span class="card-arrow" aria-hidden="true">↗</span></div><div class="chapter-body"><div><h2>${c.title}</h2><p>${c.question}</p><span class="chapter-meta">${topicCount(c)} topics</span></div>${sketch(c.visual,true)}</div></a>`).join('')}</div><div class="date-shortcuts"><span>Jump to a lecture</span><div>${LECTURES.map(l=>`<a href="#/lectures/${l.id}">${dot(chapterFor(l.id).id)}${esc(l.date)}</a>`).join('')}</div></div>`;
}
function chapter(id){
  const c=CHAPTERS.find(c=>c.id===id);if(!c)return notFound();
  main.className='chapter-page wide fam-'+c.id;
  const dates=LECTURES.map(l=>l.id).filter(d=>c.dates.includes(d)||(READING[d]||[]).some(s=>(s.also||[]).includes(c.id)));
  const tree=dates.map(date=>{const l=LECTURES.find(l=>l.id===date),own=c.dates.includes(date);
    const items=READING[date].map((s,i)=>({s,i})).filter(({s})=>own||(s.also||[]).includes(c.id));
    return `<section class="tree-lecture${own?'':' tree-borrowed'}"><div class="tree-date">${esc(l.date)}</div><div class="tree-content"><h2>${link('#/lectures/'+date,l.title)}</h2>${own?'':`<p class="tree-note">Taught in ${esc(chapterFor(date).title)}; these belong here too.</p>`}<ol>${items.map(({s,i})=>`<li><a href="${esc(learnURL(date,i,'explain','',own?null:c.id))}"><em>${String(i+1).padStart(2,'0')}</em>${esc(s.title)}</a><span class="kind">${s.method?'Steps · R':'Idea'}</span><span aria-hidden="true">→</span></li>`).join('')}</ol></div></section>`;}).join('');
  main.innerHTML=crumbs([link('#/','Course'),esc(c.title)])+`<div class="chapter-heading"><div><p class="eyebrow">CHAPTER 0${CHAPTERS.indexOf(c)+1}</p>${heading(c.title,c.description)}</div>${sketch(c.visual,true)}</div><div class="lecture-tree">${tree}</div><p class="chapter-end">${link('#/lectures','See all lectures in date order →')}</p>`;
}
function lectureList(){
  main.className='wide';main.innerHTML=`<p class="eyebrow">YOUR COURSE</p>${heading('Back to class.','The lectures in the order you studied them.')}${courseModes(true)}<div class="chronology">${LECTURES.map(l=>`<a href="#/lectures/${l.id}" class="chronology-row fam-${chapterFor(l.id).id}"><span class="date-badge">${dot(chapterFor(l.id).id)}${esc(l.date)}</span><div><span class="eyebrow">${esc(chapterFor(l.id).title)}</span><h2>${esc(l.title)}</h2></div><span aria-hidden="true">→</span></a>`).join('')}</div>`;
}
function resourceDetails(l){
  const notes=l.notes.filter(canShow), sheets=SHEETS.filter(s=>canShow(s)&&s.lectures.includes(l.date));
  return `<details class="resources"><summary>Lecture resources & original topic list</summary>${notes.length?`<h3>Local class notes</h3>${list(notes.map(n=>link('#/notes/'+n.id,n.title)))}`:''}${sheets.length?'<h3>Study sheets</h3>'+list(sheets.map(sheetLink)):''}<h3>All topics from this lecture</h3>${list(l.topics.map(topicLink))}<h3>Lecture examples</h3>${list(l.examples.map(topicLink))}</details>`;
}
function readingTabs(date,index,s,view){
  const modes=[['explain','Explanation'],...(s.method?[['workflow','Worked steps'],['r','R script']]:[])];
  return `<nav class="reading-tabs" aria-label="Topic views">${modes.map(([k,label])=>`<a href="${learnURL(date,index,k)}" ${view===k?'aria-current="page"':''}>${label}</a>`).join('')}</nav>`;
}
function lectureReader(date,index=0,view='explain',params=new URLSearchParams()){
  const l=LECTURES.find(l=>l.id===date),path=READING[date];
  if(!l||!path||!/^\d+$/.test(String(index))||!path[+index])return notFound();index=+index;
  const s=path[index],asked=CHAPTERS.find(x=>x.id===params.get('ch')&&x!==chapterFor(date)&&(s.also||[]).includes(x.id)),c=asked||chapterFor(date);readerCh=asked?asked.id:null;if(!['explain','workflow','r'].includes(view)||!s.method)view='explain';
  readingContext={date,index};
  main.className='reader-page wide fam-'+c.id;lastRead.set({date,index,ch:readerCh});
  main.innerHTML=crumbs([link('#/','Course'),chapterLink(c),link('#/lectures/'+date,l.date)])+`<div class="reader-layout"><aside class="reader-sidebar"><details class="lecture-outline" open><summary><span>${esc(l.date)} · In this lecture</span></summary><p class="outline-title">${esc(l.title)}</p><nav aria-label="Lecture topics"><ol>${path.map((topic,i)=>`<li><a href="${learnURL(date,i)}" ${i===index?'aria-current="page"':''}><span class="topic-number">${i+1}</span><span>${esc(topic.title)}</span></a></li>`).join('')}</ol></nav>${link('#/chapter/'+c.id,'← '+c.title,'outline-back')}</details></aside><article class="reader-article"><p class="eyebrow">${esc(l.date)} <span aria-hidden="true">/</span> TOPIC ${index+1} OF ${path.length}</p>${heading(s.title)}${readingTabs(date,index,s,view)}<div id="reading-content"></div><nav class="reading-pagination" aria-label="Continue studying">${index>0?pager(learnURL(date,index-1),path[index-1].title,'prev'):pager('#/chapter/'+c.id,c.title+' · chapter map','prev')}${index<path.length-1?pager(learnURL(date,index+1),path[index+1].title,'next'):nextLecture(l)}</nav>${resourceDetails(l)}</article></div>`;
  const root=$('#reading-content');
  if(view==='explain'){
    if(s.visual)root.insertAdjacentHTML('beforeend',sketch(s.visual));
    if(s.block){const div=document.createElement('div');div.className='prose block-content';div.append(blockTpl(s.block).content.cloneNode(true));fixes(div,BLOCKS[s.block].flags);root.append(div);calmContent(div);}
    else {const div=content(s.method,'theory');root.append(div);calmContent(div);}
    const visual=$('.concept-sketch',root),lead=$('.prose > .lead',root)||$('.prose > p',root);if(visual&&lead)lead.after(visual);
    if(s.method)root.insertAdjacentHTML('beforeend',`<a class="next-action" href="${learnURL(date,index,'workflow')}"><span>Put the idea to work</span><strong>Follow the worked steps <span aria-hidden="true">→</span></strong></a>`);
  }else{
    if(view==='r')root.insertAdjacentHTML('beforeend','<p class="reading-hint">The complete method script, including both CI and test where applicable. Run it from the top.</p>');
    if(view==='workflow'&&s.section)root.insertAdjacentHTML('beforeend',`<p class="mode-caption">${s.section==='ci'?'Confidence interval':'Hypothesis test'} · ${esc(METHOD_NAMES[s.method])}</p>`);
    const div=content(s.method,view);root.append(div);if(view==='workflow')filterWorkflow(div,s.section);calmContent(div);
    const t=TOOLS[s.method];root.insertAdjacentHTML('beforeend',`<details class="resources"><summary>Method reference & source notes</summary><p>${esc(t.title)}</p><p>${esc(sourceLabels[t.source])}</p>${flagsSummary(t.flags,s.method)}${link(methodURL(s.method,view,s.section)+'?from='+date+'&lesson='+index,'Open the full method reference →')}</details>`);
  }
  contextualize(main,l.id,index);
  if(matchMedia('(max-width: 800px)').matches)$('.lecture-outline').open=false;
  scrollTarget=params.get('at')?`[data-anchor="${CSS.escape(params.get('at'))}"]`:null;
}
function nextLecture(l){const next=LECTURES[LECTURES.indexOf(l)+1];return next?pager('#/lectures/'+next.id,'Next lecture · '+next.date,'next'):pager('#/','Back to the course','next');}
function contextualize(root,date,index){
  root.querySelectorAll('a[href^="#/sheet/"]').forEach(a=>{if(!a.getAttribute('href').includes('?'))a.href+='?from='+date+'&lesson='+index;});
  root.querySelectorAll('a[href^="#/why/"]').forEach(a=>{a.dataset.peek=a.getAttribute('href').split('/')[2].split('?')[0];});
  root.querySelectorAll('a[href^="#/method/"]').forEach(a=>{
    const href=a.getAttribute('href'),[path,q]=href.split('?'),[, ,id,tab,section]=path.split('/');
    if(q?.includes('from='))return;
    const wanted=section||anchorMode(id,new URLSearchParams(q||'').get('at'));
    const match=READING[date].findIndex(s=>s.method===id&&(!wanted||wanted===s.section));
    if(match>=0){a.href=learnURL(date,match,tab==='theory'?'explain':tab||'workflow',q||'');}
    else a.href=href+(q?'&':'?')+'from='+date+'&lesson='+index;
  });
}
function anchorMode(id,anchor){
  if(!anchor)return '';const root=tpl(id,'workflow')?.content;if(!root)return '';
  let el=root.querySelector(`[data-anchor="${CSS.escape(anchor)}"]`);if(!el)return '';
  while(el.parentElement)el=el.parentElement;
  for(;el;el=el.previousElementSibling)if(el.matches('h2'))return ['ci','test'].includes(el.id)?el.id:'';
  return '';
}
function filterWorkflow(root,mode){
  if(!mode||!root.querySelector('h2#ci')||!root.querySelector('h2#test'))return;
  let section='';for(const el of Array.from(root.children)){
    if(el.matches('h2'))section=['ci','test'].includes(el.id)?el.id:'';
    if(section&&section!==mode)el.remove();
  }
}
function calmContent(root){
  // Preserve content and code; put optional recognition and long derivations behind a label.
  for(const h of Array.from(root.querySelectorAll(':scope > h2'))){
    const text=h.textContent.trim();
    if(!/^Signals that point here|^Where an interval comes from|^Centre and spread|^From Z to T|^The derivation|^Deriving|^Algebra|^Proof\b|^Conclusion templates|^Traps$/i.test(text))continue;
    const detail=document.createElement('details');detail.className='reading-detail';
    const summary=document.createElement('summary');summary.textContent=/^Signals/.test(text)?'When to use this method':text;
    if(h.id)detail.id=h.id;if(h.dataset.anchor)detail.dataset.anchor=h.dataset.anchor;
    h.before(detail);detail.append(summary);let node=h.nextSibling;h.remove();
    while(node&&!(node.nodeType===1&&node.matches('h2'))){const next=node.nextSibling;detail.append(node);node=next;}
  }
  root.querySelectorAll('.built-on').forEach(p=>{const d=document.createElement('details');d.className='reading-detail';p.before(d);d.innerHTML='<summary>Ideas behind this method</summary>';d.append(p);});
}
function library(){
  main.className='wide';main.innerHTML=`<p class="eyebrow">REFERENCE LIBRARY</p>${heading('Find what you need.','A shortcut when you already know what you are looking for.')}<div class="library-doors">${[['methods','Methods','Worked steps, conditions and complete R scripts.',Object.keys(TOOLS).length+' methods'],['why','Concepts','The ideas and reasoning behind the methods.',Object.keys(BLOCKS).length+' concepts'],['sheets','Study sheets','Full guides, quick cards and practice questions.',SHEETS.filter(canShow).length+' sheets']].map(([id,title,desc,n])=>`<a href="#/${id}"><small>${n}</small><h2>${title}</h2><p>${desc}</p><span aria-hidden="true">Open →</span></a>`).join('')}</div>`;
}
function referenceBack(params){const date=params.get('from'),i=+(params.get('lesson')||0);return READING[date]?.[i]?`<p class="return-to-lecture">${link(learnURL(date,i),'← Back to '+LECTURES.find(l=>l.id===date).date+' · '+READING[date][i].title)}</p>`:'';}
function peekConcept(id){
  if(!Object.hasOwn(BLOCKS,id))return;let dialog=$('#concept-dialog');
  if(!dialog){dialog=document.createElement('dialog');dialog.id='concept-dialog';dialog.className='concept-dialog';document.body.append(dialog);dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close();});}
  dialog.setAttribute('aria-labelledby','peek-title');dialog.innerHTML=`<div class="dialog-top"><span class="eyebrow">A CLOSER LOOK</span><button class="close-dialog" aria-label="Close explanation">Close <span aria-hidden="true">×</span></button></div><h2 id="peek-title">${esc(BLOCKS[id].short)}</h2><div class="prose"></div>`;
  $('.prose',dialog).append(blockTpl(id).content.cloneNode(true));fixes($('.prose',dialog),BLOCKS[id].flags);calmContent($('.prose',dialog));enhance(dialog);
  $('.close-dialog',dialog).addEventListener('click',()=>dialog.close());
  if(readingContext)contextualize(dialog,readingContext.date,readingContext.index);
  dialog.querySelectorAll('a').forEach(a=>a.addEventListener('click',e=>{if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;const href=a.getAttribute('href');if(href.startsWith('#/why/')){e.preventDefault();peekConcept(href.split('/')[2].split('?')[0]);}else dialog.close();}));
  if(!dialog.open)dialog.showModal();dialog.scrollTop=0;
}
main.addEventListener('click',e=>{const j=e.target.closest('a[href^="#"]:not([href^="#/"])');if(j){const t=document.getElementById(j.getAttribute('href').slice(1));if(t){e.preventDefault();t.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'});}return;}});
main.addEventListener('click',e=>{const a=e.target.closest('a[data-peek]');if(!a||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;e.preventDefault();peekConcept(a.dataset.peek);});

  function picture(){return `<div class="decision-picture">
    <svg class="desktop-picture" viewBox="0 0 920 330" role="group" aria-labelledby="picture-title"><title id="picture-title">Population and sample connected by probability and inference</title>
    <text x="45" y="56" class="picture-label">POPULATION</text><text x="75" y="95" class="picture-math">μ, σ, p</text><text x="710" y="56" class="picture-label">SAMPLE</text><text x="720" y="95" class="picture-math">x̄, S, p̂</text>
    <a href="#/choose/prob" aria-label="Probability: what will a sample look like?"><rect x="20" y="116" width="880" height="62" rx="8"/><text x="460" y="146" text-anchor="middle">Probability: what will a sample look like?</text><path d="M65 162H855l-10 -7m10 7l-10 7"/></a>
    <a href="#/choose/goal" aria-label="Inference: what does the sample say about the population?"><rect x="20" y="187" width="880" height="62" rx="8"/><text x="460" y="216" text-anchor="middle">Inference: what does the sample say about the population?</text><path d="M855 232H65l10 -7m-10 7l10 7"/></a>
    <a href="#/why" aria-label="The bridge: sampling distributions"><rect x="65" y="263" width="790" height="49" rx="8"/><text x="460" y="293" text-anchor="middle">The bridge: sampling distributions · Normal, t, χ², bootstrap</text></a></svg>
    <svg class="mobile-picture" viewBox="0 0 330 465" role="group" aria-labelledby="mobile-picture-title"><title id="mobile-picture-title">Population above sample, probability down and inference up</title><text x="165" y="36" text-anchor="middle" class="picture-label">POPULATION · μ, σ, p</text>
    <a href="#/choose/prob" aria-label="Probability: what will a sample look like?"><rect x="5" y="65" width="155" height="220" rx="8"/><path d="M20 88V259l-6 -10m6 10l6 -10"/><text x="90" y="142" text-anchor="middle">Probability</text><text x="90" y="176" text-anchor="middle">What will a</text><text x="90" y="200" text-anchor="middle">sample look like?</text></a>
    <a href="#/choose/goal" aria-label="Inference: what does the sample say about the population?"><rect x="170" y="65" width="155" height="220" rx="8"/><path d="M310 259V88l-6 10m6 -10l6 10"/><text x="240" y="142" text-anchor="middle">Inference</text><text x="240" y="176" text-anchor="middle">What does the</text><text x="240" y="200" text-anchor="middle">sample tell us?</text></a>
    <text x="165" y="325" text-anchor="middle" class="picture-label">SAMPLE · x̄, S, p̂</text><a href="#/why" aria-label="The bridge: sampling distributions"><rect x="5" y="350" width="320" height="92" rx="8"/><text x="165" y="382" text-anchor="middle">The bridge: sampling distributions</text><text x="165" y="412" text-anchor="middle">Normal, t, χ², bootstrap</text></a></svg></div><p class="planning">${link('#/choose/plan','Planning a study? Sample size and error rates →')}</p>`;}
  function choose(parts){
    main.className='wide';
    if(!parts.length){main.innerHTML=heading('Find a method','Start with what your question is asking.')+`<div class="question-options">${[['goal','Estimate or test','Use your sample to say something about a population.'],['prob','Find a probability','Work out how likely an observation or sample result is.'],['plan','Plan a study','Choose a sample size or explore error rates.']].map(([id,title,desc])=>`<a class="question-option" href="#/choose/${id}"><strong>${title}</strong><span>${desc}</span><b class="qo-arrow" aria-hidden="true">→</b></a>`).join('')}</div><details class="resources"><summary>How probability and inference connect</summary>${picture()}</details><p class="quiet-link">${link('#/methods','Browse all methods →')} · ${link('#/choose/all','See every route')}</p>`;return;}
    if(parts[0]==='all'){
      const branch=(id,path)=>`<section><h3>${esc(NODES[id].q)}</h3><ul>${NODES[id].options.map((o,i)=>`<li>${link('#/choose/'+path.concat(i).join('/'),o.label)}${o.example?`<p>${esc(o.example)}</p>`:''}${o.go?branch(o.go,path.concat(i)):`<p class="route-result">${o.block?blockLink(o.block):o.tools.map(t=>methodLink(t,o.section)).join(' · ')}</p>`}</li>`).join('')}</ul></section>`;
      main.innerHTML=crumbs([link('#/choose','Choose'),'Every route'])+heading('Every route')+`<div class="route-columns">${['prob','goal','plan'].map(id=>branch(id,[id])).join('')}</div>`;return;
    }
    let id=parts[0],leaf=null;const rootNames={prob:'Probability',goal:'Inference',plan:'Planning'};
    if(!rootNames[id])return notFound();const trail=[link('#/choose','Choose'),link('#/choose/'+id,rootNames[id])];
    for(let k=1;k<parts.length;k++){if(leaf||!/^\d+$/.test(parts[k]))return notFound();const o=NODES[id].options[+parts[k]];if(!o)return notFound();trail.push(link('#/choose/'+parts.slice(0,k+1).join('/'),o.short));if(o.go)id=o.go;else leaf=o;}
    let html=crumbs(trail);
    if(leaf){
      if(leaf.block)html+=heading(BLOCKS[leaf.block].title)+`<p>This question leads to a building block.</p><p>${esc(BLOCKS[leaf.block].summary)}</p><p>${blockLink(leaf.block)}</p>`;
      else{const t=TOOLS[leaf.tools[0]],fallbacks=leaf.tools.slice(1);html+=heading(METHOD_NAMES[leaf.tools[0]]||t.title)+`<p class="result-reason">${esc(leaf.hint||t.use)}</p><div class="conditions"><b>Conditions</b><p>${esc(t.conditions)}</p><p><b>If the conditions fail:</b> ${fallbacks.length?fallbacks.map(t=>methodLink(t,leaf.section)).join(' · '):'Check the data collection and the Workflow conditions before proceeding. This route has no automatic fallback.'}</p></div><div class="actions">${link(methodURL(leaf.tools[0],'workflow',leaf.section),'Show me how','primary-link')}${link(methodURL(leaf.tools[0],'theory'),'Teach me why')}</div>${fallbacks.length?'<h2>Other methods for this question</h2>'+list(fallbacks.map(t=>methodLink(t,leaf.section))):''}`;}
    }else html+=heading(NODES[id].q)+`<div class="question-options">${NODES[id].options.map((o,i)=>`<a class="question-option" href="#/choose/${parts.concat(i).join('/')}"><strong>${esc(o.label)}</strong>${o.example?`<span>${esc(o.example)}</span>`:''}${o.hint?`<small>${esc(o.hint)}</small>`:''}<b class="qo-arrow" aria-hidden="true">→</b></a>`).join('')}</div>`;
    main.innerHTML=html+`<div class="journey-controls">${link(parts.length>1?'#/choose/'+parts.slice(0,-1).join('/'):'#/choose','Back')}${link('#/choose','Start over')}${link('#/choose/all','See every route')}</div>`;
  }
  const normalize=s=>String(s).toLowerCase().replace(/x̄/g,'xbar').replace(/p̂/g,'phat').replace(/μ/g,'mu').replace(/σ/g,'sigma').replace(/χ/g,'chi').replace(/β/g,'beta').replace(/[−–—]/g,'-').replace(/\s+/g,' ').trim();
  const matches=(text,q)=>normalize(q).split(' ').filter(Boolean).every(word=>normalize(text).includes(word));
  function methodText(id){const t=TOOLS[id],ex=Object.values(NODES).flatMap(n=>n.options.filter(o=>o.tools?.includes(id)).map(o=>o.example));return [id,t.title,t.use,...t.keywords,...t.lectures,...ex].join(' ');}
  function methods(params=new URLSearchParams()){
    const group=GROUPS.find(g=>g.id===params.get('group'));
    main.className='wide';main.innerHTML=crumbs([link('#/library','Library'),'Methods'])+heading('Methods','Find a method by name, lecture example or R function.')+'<label class="filter-label" for="method-filter">Search this library</label><input id="method-filter" class="library-filter" type="search" placeholder="Try a mean, Enmax or t.test"><nav class="method-filters" aria-label="Method groups">'+link('#/methods','All methods')+GROUPS.map(g=>link('#/methods?group='+g.id,g.title)).join('')+'</nav><div id="method-results" aria-live="polite"></div>';
    $('.method-filters').querySelectorAll('a').forEach(a=>{if(a.getAttribute('href')===('#/methods'+(group?'?group='+group.id:'')))a.setAttribute('aria-current','page');});
    function update(){const q=$('#method-filter').value,ids=(group?group.items:Object.keys(TOOLS)).filter(id=>matches(methodText(id)+' '+METHOD_NAMES[id],q));$('#method-results').innerHTML=ids.length?`<p class="result-count">${ids.length} methods</p><ul class="method-list">${ids.map(id=>`<li class="library-row fam-${famOf('m',id)}"><div>${methodLink(id,group?.section,'workflow',group?.id)}<p>${esc(TOOLS[id].use)}</p></div>${lectureChips(TOOLS[id].lectures)}</li>`).join('')}</ul>`:'<p>No methods match. Try “mean”, “Enmax” or “regression”.</p>';}
    update();$('#method-filter').addEventListener('input',update);
  }
  const flagsSummary=(flags,id,block=false)=>flags.length?`<details class="flag"><summary>${flags.length} correction${flags.length===1?'':'s'} to the notes and sheets</summary><ol>${flags.map(f=>`<li>${esc(f.text)} ${link((block?'#/why/'+id:methodURL(id,f.tab))+'?at='+enc(f.at),'Show in context')}</li>`).join('')}</ol></details>`:'';
  function fixes(root,flags,tab){
    flags.filter(f=>!tab||f.tab===tab).forEach(f=>{const a=$(`[data-anchor="${f.at}"]`,root);if(!a)return;
      let last=a;while(last.nextElementSibling?.classList.contains('correction'))last=last.nextElementSibling;
      if(last!==a&&(last.textContent.includes(f.text)||(f.text.includes('52.6645')&&last.textContent.includes('52.6645'))))return;
      const n=document.createElement('details');n.className='correction';n.innerHTML=`<summary>Source note · correction</summary><p>${esc(f.text)}</p>`;last.after(n);
    });
  }

  function fullScript(id,root){
    const slot=$('[data-full-script]',root);if(!slot)return;let section='';const seen=new Set();
    slot.innerHTML='<h2>The complete script</h2><p>Run from the top. These are the same R chunks as the Workflow, in the same order.</p><pre class="complete-script"></pre>';const pre=$('pre',slot);
    for(const el of tpl(id,'workflow').content.querySelectorAll('h2[id],pre[data-script]')){if(el.matches('h2')){section=el.id;continue;}const code=document.createElement('code');code.className='r';if(section&&!seen.has(section)){code.id=section;seen.add(section);code.setAttribute('role','heading');code.setAttribute('aria-level','2');}code.textContent=`# ---- ${el.dataset.script} ----\n${el.textContent.trim()}\n\n`;pre.append(code);}
  }
  function content(id,tab,printing=false){const div=document.createElement('div');div.className='prose tab-content';const t=tpl(id,tab);if(t)div.append(t.content.cloneNode(true));else div.textContent='Coming in batch '+TOOLS[id].batch+'.';if(tab==='r')fullScript(id,div);if(tab==='theory')div.insertAdjacentHTML('afterbegin',`<p class="built-on"><b>Built on:</b> ${TOOLS[id].builtOn.map(blockLink).join(' · ')}</p>`);fixes(div,TOOLS[id].flags,tab);if(printing)div.querySelectorAll('[id]').forEach(e=>e.removeAttribute('id'));return div;}
  function method(id,tab='workflow',section='',params=new URLSearchParams()){
    if(!Object.hasOwn(TOOLS,id))return notFound();if(!tabs.includes(tab))tab='workflow';const t=TOOLS[id],g=GROUPS.find(g=>g.id===params.get('group')&&g.items.includes(id))||GROUPS.find(g=>g.items.includes(id));
    const dual=sectionExists(id,'ci')&&sectionExists(id,'test'),mode=params.get('mode')==='all'?'':(section||anchorMode(id,params.get('at'))||g.section||'ci');
    const context=params.get('from')?'&from='+enc(params.get('from'))+'&lesson='+enc(params.get('lesson')||0):'';
    const url=(k,m=mode)=>methodURL(id,k,m,g.id)+context;
    main.className='method-page fam-'+(chapterFor(params.get('from')||'')?.id||famOf('m',id));main.innerHTML=referenceBack(params)+crumbs([link('#/library','Library'),link('#/methods','Methods'),esc(METHOD_NAMES[id]||t.short)])+heading(METHOD_NAMES[id]||t.title,t.use)+(METHOD_NAMES[id]&&METHOD_NAMES[id]!==t.title?`<p class="formal-title">${esc(t.title)}</p>`:'')+`<div class="tab-bar" role="tablist" aria-label="Method content">${tabs.map(k=>`<a role="tab" id="tab-${k}" aria-selected="${k===tab}" tabindex="${k===tab?'0':'-1'}" aria-controls="method-content" href="${url(k)}">${labels[k]}</a>`).join('')}<button type="button" class="print-button">Print all tabs</button></div>${dual&&tab==='workflow'?`<nav class="workflow-modes" aria-label="Workflow mode"><a href="${url('workflow','ci')}" ${mode==='ci'?'aria-current="page"':''}>Confidence interval</a><a href="${url('workflow','test')}" ${mode==='test'?'aria-current="page"':''}>Hypothesis test</a><a href="${url('workflow','')}&mode=all" ${!mode?'aria-current="page"':''}>Both</a></nav>`:''}<div id="method-content" role="tabpanel" aria-labelledby="tab-${tab}"></div><details class="resources"><summary>Lectures, sheets & source notes</summary><p>${esc(t.title)}</p><p>${lectureChips(t.lectures)}</p><p>${sheetLinks(sheetsFor('methods',id))}</p><p>${esc(sourceLabels[t.source])}</p>${flagsSummary(t.flags,id)}</details><div class="print-all" aria-hidden="true"></div>`;
    const body=content(id,tab);$('#method-content').append(body);if(tab==='workflow')filterWorkflow(body,mode);calmContent(body);
    $('.print-button').addEventListener('click',()=>window.print());
    $('.tab-bar').addEventListener('keydown',e=>{if(!e.target.matches('[role=tab]'))return;const i=tabs.indexOf(tab);let next;if(e.key==='ArrowRight')next=(i+1)%3;else if(e.key==='ArrowLeft')next=(i+2)%3;else if(e.key==='Home')next=0;else if(e.key==='End')next=2;else return;e.preventDefault();pendingTabFocus=tabs[next];location.hash=url(tabs[next]);});
    printMethod=id;scrollTarget=params.get('at')?`[data-anchor="${CSS.escape(params.get('at'))}"]`:null;
  }
  function why(id,params){
    if(!id){main.innerHTML=crumbs([link('#/library','Library'),'Concepts'])+heading('The ideas behind the methods','Start with the concept you want to understand.')+list(Object.entries(BLOCKS).map(([id,b])=>`${blockLink(id)}<p>${esc(b.summary)}</p>${lectureChips(b.lectures.length?b.lectures:['Probability modules'])}`));return;}
    if(!Object.hasOwn(BLOCKS,id))return notFound();const b=BLOCKS[id];main.className='why-page fam-'+famOf('b',id);main.innerHTML=crumbs([link('#/library','Library'),link('#/why','Concepts'),esc(b.short)])+heading(b.short)+`<p>${lectureChips(b.lectures.length?b.lectures:['Probability modules'])}</p><div class="prose block-content"></div><details class="resources"><summary>Related methods, sheets & source notes</summary><p>${sheetLinks(sheetsFor('blocks',id))}</p>${flagsSummary(b.flags,id,true)}${list(Object.keys(TOOLS).filter(t=>TOOLS[t].builtOn.includes(id)).map(t=>methodLink(t)))}</details>`;
    const root=$('.block-content'),t=blockTpl(id);if(t)root.append(t.content.cloneNode(true));fixes(root,b.flags);calmContent(root);scrollTarget=params.get('at')?`[data-anchor="${CSS.escape(params.get('at'))}"]`:null;
  }
  function topicLink(t){return link(t.block?'#/why/'+t.block:methodURL(t.method,t.tab||'workflow',t.section)+(t.anchor?'?at='+enc(t.anchor):''),t.label||t.name);}
  function lectures(id){return id?lectureReader(id):lectureList();}
  function sheets(){main.className='wide';main.innerHTML=heading('Study sheets','Full guides and references to read alongside a method.')+['Probability and distributions','One-sample and testing basics','Regression','Whole-course references'].map(g=>`<section class="library-group"><h2>${g}</h2>${list(SHEETS.filter(s=>s.group===g&&canShow(s)).map(s=>`${sheetLink(s)}<p>${esc(s.description)}</p>${lectureChips(s.lectures)}`))}</section>`).join('');}
  function viewer(id,note=false,params=new URLSearchParams()){const s=(note?allNotes:SHEETS).find(s=>s.id===id);if(!s)return notFound();if(!canShow(s)){main.innerHTML=heading('This file is available locally')+'<p>This private file is not included in the public site.</p>'+link(note?'#/lectures/'+s.lecture:'#/sheets',note?'Back to the lecture':'Back to sheets');return;}main.className='sheet-page wide';main.innerHTML=referenceBack(params)+crumbs([link(note?'#/lectures':'#/sheets',note?'Lectures':'Sheets'),esc(s.title)])+heading(s.title)+`<p><a href="${fileURL(s.file)}" target="_blank" rel="noopener">Open on its own ↗</a>${s.local?' · Local file':''}</p><iframe class="sheet-frame" title="${esc(s.title)}" src="${fileURL(s.file)}"></iframe><details class="sheet-coverage resources"><summary>Related methods & lectures</summary>${note?link('#/lectures/'+s.lecture,'Back to the lecture'):`<h2>Covered in this sheet</h2><h3>Methods</h3>${list(s.covers.methods.map(t=>methodLink(t)))}<h3>Building blocks</h3>${list(s.covers.blocks.map(blockLink))}<h3>Lectures</h3><p>${lectureChips(s.lectures)}</p>`}</details>`;const frame=$('.sheet-frame');frame.addEventListener('load',()=>{try{const doc=frame.contentDocument;if(!doc?.body)return;const resize=()=>{const margins=getComputedStyle(doc.body);frame.style.height=(Math.ceil(doc.body.scrollHeight+parseFloat(margins.marginTop)+parseFloat(margins.marginBottom))+2)+'px';};resize();doc.addEventListener('click',e=>{const a=e.target.closest('a[href]');if(!a||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;const u=new URL(a.href),app=new URL(location.href);if(u.origin===app.origin&&u.pathname===app.pathname&&u.hash){e.preventDefault();location.hash=u.hash;}else{const sheet=SHEETS.find(x=>u.pathname.endsWith('/'+fileURL(x.file)));if(sheet){e.preventDefault();location.hash='#/sheet/'+sheet.id+(params.get('from')?'?'+params.toString():'');}}});const observer=new ResizeObserver(resize);observer.observe(doc.body);frameResizeObserver=observer;}catch{}});}
  function search(q){main.innerHTML=heading(q?'Results for “'+q+'”':'Search');$('#q').value=q;if(!q.trim()){main.insertAdjacentHTML('beforeend','<p>Search by method, concept, lecture, example or R function.</p>');return;}const groups={Methods:Object.keys(TOOLS).filter(id=>matches(methodText(id),q)).map(id=>methodLink(id)),Why:Object.entries(BLOCKS).filter(([id,b])=>matches([id,b.title,b.summary,...(b.keywords||[])].join(' '),q)).map(([id])=>blockLink(id)),Lectures:LECTURES.filter(l=>matches([l.date,l.title,...l.topics.map(t=>t.label),...l.examples.map(e=>e.name),...Object.values(NODES).flatMap(n=>n.options.filter(o=>o.example?.startsWith(l.date+':')).map(o=>o.example))].join(' '),q)).map(l=>link('#/lectures/'+l.id,l.date+' · '+l.title)),Sheets:SHEETS.filter(s=>canShow(s)&&matches(s.title+' '+s.description+' '+s.lectures.join(' '),q)).map(sheetLink)};let count=0;for(const title of ['Lectures','Why','Methods','Sheets']){const items=groups[title];count+=items.length;if(items.length)main.insertAdjacentHTML('beforeend',`<section class="search-group"><h2>${title==='Why'?'Concepts':title}</h2>${list(items.slice(0,5))}${items.length>5?'<details class="resources"><summary>Show '+(items.length-5)+' more</summary>'+list(items.slice(5))+'</details>':''}</section>`);}if(!count)main.insertAdjacentHTML('beforeend','<p>No matches. Try “cloud seeding”, “Enmax”, “t.test” or a lecture date.</p>');}
  /* ---------- The regression explorer: SST, SSR, SSE, SSX, the model's bells and leverage, live ----------
     Put <div data-figure="ss-map" data-mode="all|tot|exp|res|ssx|model|lev"></div> in a template; enhance() builds it.
     Simulated data (so the true line is known): three sliders, New data, fan out, drag or click a point, table view.
     Layout: sliders, term chips, plot + reading panel, the selected point's numbers, one small card per sum. */
  const RX_MODES={
    all:{code:'All',name:'The whole picture',title:'All · one connected picture',
      text:'The selected point shows its total (blue), explained (teal) and residual (orange) distances. The dashed purple line is its X distance. The vertical lines sit side by side so each stays visible.',
      note:'Compare the four sums below. SSX stands apart: it measures X, not Y.'},
    tot:{code:'SST',name:'Total',title:'SST · all the variation in Y',
      text:'Each blue line runs from a point to the mean line ȳ. Square every one and add them up: that is SST.',
      note:'SST doesn’t use the fitted line at all, only the points and ȳ. It splits into SSR + SSE.'},
    exp:{code:'SSR',name:'Explained',title:'SSR · what the line explains',
      text:'Each teal line runs from the mean line ȳ to the fitted line at that X. Square and add: SSR, the part of the variation the line accounts for.',
      note:'r² = SSR / SST, the share of the variation explained.'},
    res:{code:'SSE',name:'Residual',title:'SSE · what the line leaves over',
      text:'Each orange line is a residual, from the point to the fitted line. Square and add: SSE. Least squares picks the line that makes SSE as small as possible.',
      note:'Sₑ = √(SSE / (n − 2)) is the estimate of σ.'},
    ssx:{code:'SSX',name:'Spread of X',title:'SSX · how spread out the X values are',
      text:'Each purple line runs sideways from <span class="ov">x</span> to the point. Square and add: SSX. Move “Spread of X” and watch it change.',
      note:'SE(β̂₁) = Sₑ / √SSX: more spread in X gives a steadier slope.'},
    model:{code:'σ',name:'Model',title:'Model · Normal around the line',
      text:'The model says Y is Normal around the line at every X, with the same width σ. Each solid bell is built from the points near that X; the shaded band is the fitted line ± Sₑ; the grey dashed lines are the true line ± σ.',
      note:'Equal bells mean equal spread holds. Press “Fan out the spread” to break it.'},
    lev:{code:'hᵢᵢ',name:'Leverage',title:'Leverage · each point’s pull',
      text:'hᵢᵢ = 1/n + (xᵢ − <span class="ov">x</span>)² / SSX. The ring size shows how hard each point pulls on the line. Points far out in X pull hardest.',
      note:'Drag a far-out point up or down and watch the line follow.'}};
  const RX_CARDS=[['tot','SST','Total'],['exp','SSR','Explained'],['res','SSE','Residual'],['ssx','SSX','Spread of X']];
  let rxCount=0;
  function ssMap(startMode){
    const id=++rxCount,root=document.createElement('figure');root.className='rx';
    const slider=(k,l,min,max,v)=>`<label class="rx-sl"><span class="rx-sl-top">${l}<b data-o="${k}"></b></span><input data-s="${k}" type="range" min="${min}" max="${max}" step="0.1" value="${v}"></label>`;
    root.innerHTML=`<div class="rx-sliders">${slider('t','Trend',0,2,1)}${slider('s','Scatter',0.2,3,1)}${slider('x','Spread of X',0.3,2,1)}</div>
      <div class="rx-chips" role="group" aria-label="Show one term">${Object.entries(RX_MODES).map(([k,m])=>`<button type="button" class="rx-chip" data-m="${k}" aria-pressed="false"><b>${m.code}</b>${m.name}</button>`).join('')}</div>
      <div class="rx-main">
        <div class="rx-left">
          <svg class="rx-plot" viewBox="0 0 560 320" role="img" aria-label="Scatterplot of simulated data with the fitted line, the mean lines and the selected term"></svg>
          <div class="rx-table" hidden></div>
          <div class="rx-legend"></div>
        </div>
        <div class="rx-panel" aria-live="polite">
          <p class="rx-eye">Read the distances</p><h4 class="rx-title"></h4><p class="rx-text"></p>
          <div class="rx-box"></div><div class="rx-extra"></div><p class="rx-note"></p>
        </div>
      </div>
      <div class="rx-acts"><button type="button" data-a="gen">New data</button><button type="button" data-a="fan" aria-pressed="false">Fan out the spread</button><button type="button" data-a="view" aria-pressed="false">Show table</button><span>Click a point to select it. Drag it to move it.</span></div>
      <div class="rx-point"></div>
      <div class="rx-cards">${RX_CARDS.map(([k,c,n])=>`<div class="rx-card" style="--c:var(--rx-${k})"><div class="rx-card-h"><button type="button" data-m="${k}">${c} · ${n} ↗</button><span class="rx-val"><span data-v="${k}"></span></span></div><svg class="rx-mini" data-mini="${k}" viewBox="0 0 400 150" aria-hidden="true"></svg></div>`).join('')}</div>
      <p class="rx-stats"></p>
      <figcaption>The picture uses simulated data, so the true line is known. In the counties data (Sept 24): SST = 74,711.59 = SSR 18,908.92 + SSE 55,802.67, r² = 0.2531, SSX = 4,498.88.</figcaption>`;
    const q=s=>root.querySelector(s),svg=q('.rx-plot');
    const N=14,BASE_B=1.6,BASE_S=3,BASE_SP=6,XC=8;
    let mode=RX_MODES[startMode]?startMode:(startMode==='err'?'res':'all'),sel=0,pts=[],seed=7+id,tableOn=false,picked=false,fan=false,base=[],dom=null,drag=-1;
    const val=k=>+q(`[data-s="${k}"]`).value;
    const rnd=()=>{seed=(seed*16807)%2147483647;return (seed-1)/2147483646};
    const gauss=()=>{let u=0,v=0;while(!u)u=rnd();while(!v)v=rnd();return Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*v)};
    const trueB=()=>BASE_B*val('t'),trueY=x=>1+trueB()*x;
    const trueSD=x=>{const s=BASE_S*val('s');return fan?s*Math.max(.15,(x-(XC-BASE_SP*val('x')))/(BASE_SP*val('x'))):s};
    function gen(){base=[];for(let i=0;i<N;i++)base.push({u:(i+.2+.6*rnd())/N,z:gauss()});build();}
    function build(){const sp=BASE_SP*val('x');pts=base.map(o=>{const x=XC+(o.u*2-1)*sp;return{x,y:trueY(x)+trueSD(x)*o.z}});
      if(!picked){let k=0;pts.forEach((p,i)=>{if(p.x>pts[k].x)k=i});sel=k}setDomain();draw();}
    function stats(){const n=pts.length,mx=pts.reduce((a,p)=>a+p.x,0)/n,my=pts.reduce((a,p)=>a+p.y,0)/n;let sxx=0,sxy=0,sst=0;
      pts.forEach(p=>{sxx+=(p.x-mx)**2;sxy+=(p.x-mx)*(p.y-my);sst+=(p.y-my)**2});const b1=sxx?sxy/sxx:0,b0=my-b1*mx;let sse=0;pts.forEach(p=>{sse+=(p.y-b0-b1*p.x)**2});
      const ssr=sst-sse,se=Math.sqrt(sse/Math.max(1,n-2));return{n,mx,my,sxx,sst,sse,ssr,b0,b1,se,r2:sst?ssr/sst:0,F:sse?ssr/(sse/(n-2)):0,seb1:se/Math.sqrt(sxx||1)};}
    const nice=(lo,hi,k=5)=>{const raw=(hi-lo)/k||1,mag=10**Math.floor(Math.log10(raw)),r=raw/mag,step=(r<1.5?1:r<3.5?2:r<7.5?5:10)*mag;return{step,lo:Math.floor(lo/step)*step,hi:Math.ceil(hi/step)*step}};
    function setDomain(){const S=stats(),xs=pts.map(p=>p.x),xa=Math.min(...xs)-1.5,xb=Math.max(...xs)+1.5;
      const ys=pts.map(p=>p.y).concat([S.b0+S.b1*xa,S.b0+S.b1*xb,S.my]),pad=(Math.max(...ys)-Math.min(...ys))*.08+.5;
      dom={x:nice(xa,xb,4),y:nice(Math.min(...ys)-pad,Math.max(...ys)+pad,5)};}
    /* plot geometry */
    const W=560,H=320,ML=44,MR=26,MT=28,MB=48;
    const px=x=>ML+(x-dom.x.lo)/(dom.x.hi-dom.x.lo)*(W-ML-MR),py=y=>H-MB-(y-dom.y.lo)/(dom.y.hi-dom.y.lo)*(H-MT-MB);
    const L=(x1,y1,x2,y2,c,w=1.5,d='',o=1)=>`<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${c}" stroke-width="${w}"${d?` stroke-dasharray="${d}"`:''}${o<1?` opacity="${o}"`:''} stroke-linecap="round"/>`;
    const T=(x,y,s,a='start',c='var(--ink-3)',sz=13)=>`<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" font-size="${sz}" fill="${c}" text-anchor="${a}">${s}</text>`;
    const f2=v=>(Math.abs(v)<.005?0:v).toFixed(2);
    function localBells(S){const xs=pts.map(p=>p.x),lo=Math.min(...xs),hi=Math.max(...xs),w=(hi-lo)/3;
      return [lo+w*.5,lo+w*1.5,lo+w*2.5].map(xc=>{const near=pts.filter(p=>Math.abs(p.x-xc)<=w/2+.01),r=near.map(p=>p.y-S.b0-S.b1*p.x);
        return{xc,k:near.length,sd:r.length>=3?Math.sqrt(r.reduce((a,v)=>a+v*v,0)/(r.length-1)):S.se}});}
    function bell(xc,yc,sd,dash){let d='';for(let t=-3;t<=3.001;t+=.15)d+=(d?'L':'M')+(px(xc)+38*Math.exp(-t*t/2)).toFixed(1)+' '+py(yc+t*sd).toFixed(1);
      return `<path d="${d}" fill="${dash?'none':'var(--rx-obs)'}" fill-opacity="${dash?0:.13}" stroke="var(--rx-obs)" stroke-width="${dash?1.1:1.7}"${dash?' stroke-dasharray="4 3" opacity=".75"':''}/>`;}
    function mainPlot(S){const C='rxc'+id,x0=px(dom.x.lo),x1=px(dom.x.hi),y0=py(dom.y.lo),y1=py(dom.y.hi);
      let g=`<defs><clipPath id="${C}"><rect x="${x0}" y="${y1}" width="${x1-x0}" height="${y0-y1}"/></clipPath></defs>`;
      for(let v=dom.y.lo;v<=dom.y.hi+1e-9;v+=dom.y.step)g+=L(x0,py(v),x1,py(v),'var(--rule)',1)+T(x0-8,py(v)+4,+v.toFixed(6),'end');
      for(let v=dom.x.lo;v<=dom.x.hi+1e-9;v+=dom.x.step)g+=T(px(v),y0+20,+v.toFixed(6),'middle');
      g+=T(x0-8,y1-12,'Y','end')+T((x0+x1)/2,y0+40,'X','middle');
      g+=L(px(S.mx),y1,px(S.mx),y0,'var(--ink-3)',1,'4 4')+T(px(S.mx),y1-8,'<tspan text-decoration="overline">x</tspan>','middle');
      g+=L(x0,py(S.my),x1,py(S.my),'var(--ink-3)',1,'4 4')+T(x1+5,py(S.my)+4,'ȳ');
      g+=`<g clip-path="url(#${C})">`;
      if(mode==='model'){const xa=dom.x.lo,xb=dom.x.hi;
        g+=`<polygon points="${px(xa)},${py(S.b0+S.b1*xa-S.se)} ${px(xb)},${py(S.b0+S.b1*xb-S.se)} ${px(xb)},${py(S.b0+S.b1*xb+S.se)} ${px(xa)},${py(S.b0+S.b1*xa+S.se)}" fill="var(--rx-exp)" opacity=".13"/>`;
        let up='',dn='';for(let x=xa;x<=xb+1e-9;x+=(xb-xa)/40){up+=(up?'L':'M')+px(x).toFixed(1)+' '+py(trueY(x)+trueSD(x)).toFixed(1);dn+=(dn?'L':'M')+px(x).toFixed(1)+' '+py(trueY(x)-trueSD(x)).toFixed(1);}
        g+=L(px(xa),py(trueY(xa)),px(xb),py(trueY(xb)),'var(--rx-true)',1.4,'7 5')+`<path d="${up}" fill="none" stroke="var(--rx-true)" stroke-width="1" stroke-dasharray="3 4"/><path d="${dn}" fill="none" stroke="var(--rx-true)" stroke-width="1" stroke-dasharray="3 4"/>`;
        localBells(S).forEach(b=>{const yc=S.b0+S.b1*b.xc;g+=bell(b.xc,yc,S.se,true)+bell(b.xc,yc,b.sd,false);});}
      g+=L(px(dom.x.lo),py(S.b0+S.b1*dom.x.lo),px(dom.x.hi),py(S.b0+S.b1*dom.x.hi),'var(--rx-exp)',2.2);
      const seg={tot:p=>[p.y,S.my],exp:p=>[S.b0+S.b1*p.x,S.my],res:p=>[p.y,S.b0+S.b1*p.x]};
      if(seg[mode])pts.forEach((p,i)=>{const [a,b]=seg[mode](p),on=i===sel;g+=L(px(p.x),py(a),px(p.x),py(b),`var(--rx-${mode})`,on?3:1.6,'',on?1:.55);});
      if(mode==='ssx')pts.forEach((p,i)=>{const on=i===sel;g+=L(px(S.mx),py(p.y),px(p.x),py(p.y),'var(--rx-ssx)',on?2.6:1.4,'5 4',on?1:.55);});
      if(mode==='all'){const p=pts[sel],fy=S.b0+S.b1*p.x,x=px(p.x);
        g+=L(px(S.mx),py(p.y),x,py(p.y),'var(--rx-ssx)',2.4,'6 4')+L(x-7,py(p.y),x-7,py(S.my),'var(--rx-tot)',2.8)+L(x,py(fy),x,py(S.my),'var(--rx-exp)',2.8)+L(x+7,py(p.y),x+7,py(fy),'var(--rx-res)',2.8);}
      g+='</g>';
      pts.forEach((p,i)=>{if(mode==='lev'){const h=1/S.n+(p.x-S.mx)**2/S.sxx;g+=`<circle cx="${px(p.x).toFixed(1)}" cy="${py(p.y).toFixed(1)}" r="${(5+h*70).toFixed(1)}" fill="var(--rx-obs)" fill-opacity=".08" stroke="var(--rx-obs)" stroke-width="1.3"/>`;}});
      pts.forEach((p,i)=>{const on=i===sel,cx=px(p.x).toFixed(1),cy=py(p.y).toFixed(1);
        g+=on?`<circle cx="${cx}" cy="${cy}" r="9" fill="none" stroke="var(--ink)" stroke-width="2"/><circle data-i="${i}" cx="${cx}" cy="${cy}" r="6.5" fill="var(--rx-sel)" style="cursor:grab"/>`
             :`<circle cx="${cx}" cy="${cy}" r="11" fill="transparent" data-i="${i}" style="cursor:grab"/><circle cx="${cx}" cy="${cy}" r="4.2" fill="var(--rx-obs)" pointer-events="none"/>`;});
      if(mode==='model')localBells(S).forEach(b=>{g+=T(px(b.xc)+6,y1+12,'SD '+b.sd.toFixed(2),'start','var(--rx-obs)',12);});
      return g;}
    function mini(k,S){const w=400,h=150,m=14,xs=x=>m+(x-dom.x.lo)/(dom.x.hi-dom.x.lo)*(w-2*m),ys=y=>h-m-(y-dom.y.lo)/(dom.y.hi-dom.y.lo)*(h-2*m);
      let g=L(m,ys(S.my),w-m,ys(S.my),'var(--ink-3)',1,'4 4');
      if(k==='ssx')g+=L(xs(S.mx),m,xs(S.mx),h-m,'var(--ink-3)',1,'4 4');
      g+=L(xs(dom.x.lo),ys(S.b0+S.b1*dom.x.lo),xs(dom.x.hi),ys(S.b0+S.b1*dom.x.hi),'var(--rx-exp)',1.8);
      pts.forEach((p,i)=>{const on=i===sel,fy=S.b0+S.b1*p.x,X=xs(p.x),c=`var(--rx-${k})`,w2=on?3:1.3,o=on?1:.7;
        if(k==='tot')g+=L(X,ys(p.y),X,ys(S.my),c,w2,'',o);if(k==='exp')g+=L(X,ys(fy),X,ys(S.my),c,w2,'',o);if(k==='res')g+=L(X,ys(p.y),X,ys(fy),c,w2,'',o);
        if(k==='ssx')g+=L(xs(S.mx),ys(p.y),X,ys(p.y),c,w2,'4 3',o);});
      pts.forEach((p,i)=>{const on=i===sel;g+=`<circle cx="${xs(p.x).toFixed(1)}" cy="${ys(p.y).toFixed(1)}" r="${on?5.5:2.6}" fill="${on?'var(--ink)':'var(--ink-3)'}"/>`;});
      return `<defs><clipPath id="rxm${id}${k}"><rect x="0" y="0" width="${w}" height="${h}"/></clipPath></defs><g clip-path="url(#rxm${id}${k})">${g}</g>`;}
    const sw={dot:c=>`<svg width="14" height="14"><circle cx="7" cy="7" r="4.5" fill="${c}"/></svg>`,
      line:(c,d='',w=2.4)=>`<svg width="24" height="14"><line x1="1" y1="7" x2="23" y2="7" stroke="${c}" stroke-width="${w}"${d?` stroke-dasharray="${d}"`:''}/></svg>`,
      vbar:(c,d='')=>`<svg width="14" height="16"><line x1="7" y1="1" x2="7" y2="15" stroke="${c}" stroke-width="${d?1.4:3}"${d?` stroke-dasharray="${d}"`:''}/></svg>`,
      band:c=>`<svg width="24" height="14"><rect x="1" y="2" width="22" height="10" rx="2" fill="${c}" opacity=".25"/></svg>`,
      bell:c=>`<svg width="24" height="14"><path d="M2 13 C8 13 9 2 12 2 C15 2 16 13 22 13" fill="${c}" fill-opacity=".15" stroke="${c}" stroke-width="1.5"/></svg>`,
      ring:c=>`<svg width="16" height="16"><circle cx="8" cy="8" r="6" fill="none" stroke="${c}" stroke-width="1.4"/></svg>`};
    function legend(){const it=[[sw.dot('var(--rx-obs)'),'Observation'],[`<svg width="14" height="14"><circle cx="7" cy="7" r="5" fill="var(--rx-sel)"/></svg>`,'Selected point'],[sw.line('var(--rx-exp)'),'Fitted line'],
      [sw.line('var(--ink-3)','4 3',1.4),'Mean Y · ȳ'],[sw.vbar('var(--ink-3)','3 3'),'Mean X · <span class="ov">x</span>'],[sw.vbar('var(--rx-tot)'),'Total → SST'],
      [sw.vbar('var(--rx-exp)'),'Explained → SSR'],[sw.vbar('var(--rx-res)'),'Residual → SSE'],[sw.line('var(--rx-ssx)','5 3',2),'X distance → SSX']];
      if(mode==='model')it.push([sw.bell('var(--rx-obs)'),'Bell from nearby points'],[sw.band('var(--rx-exp)'),'Fitted line ± Sₑ'],[sw.line('var(--rx-true)','3 3',1.4),'True line ± σ']);
      if(mode==='lev')it.push([sw.ring('var(--rx-obs)'),'Leverage ring']);
      return it.map(([s,l])=>`<span>${s}<em>${l}</em></span>`).join('');}
    function draw(){const S=stats(),p=pts[sel],fy=S.b0+S.b1*p.x,M=RX_MODES[mode];
      root.querySelectorAll('[data-s]').forEach(s=>{const pct=(s.value-s.min)/(s.max-s.min)*100;s.style.setProperty('--p',pct+'%');q(`[data-o="${s.dataset.s}"]`).textContent=(+s.value).toFixed(1)+'×';});
      svg.innerHTML=mainPlot(S);q('.rx-legend').innerHTML=legend();
      q('.rx-title').innerHTML=M.title;q('.rx-text').innerHTML=M.text;q('.rx-note').innerHTML=M.note;
      const sig=fan?'grows with X':(BASE_S*val('s')).toFixed(2),hSel=1/S.n+(p.x-S.mx)**2/S.sxx;
      q('.rx-box').innerHTML={all:`SST = SSR + SSE<br><b>${f2(S.sst)}</b> = ${f2(S.ssr)} + ${f2(S.sse)}`,
        tot:`SST = Σ(yᵢ − ȳ)² = <b>${f2(S.sst)}</b>`,exp:`SSR = Σ(ŷᵢ − ȳ)² = <b>${f2(S.ssr)}</b><br>r² = ${f2(S.ssr)} / ${f2(S.sst)} = ${S.r2.toFixed(3)}`,
        res:`SSE = Σ(yᵢ − ŷᵢ)² = <b>${f2(S.sse)}</b><br>Sₑ = √(${f2(S.sse)} / ${S.n-2}) = ${S.se.toFixed(3)}`,
        ssx:`SSX = Σ(xᵢ − <span class="ov">x</span>)² = <b>${f2(S.sxx)}</b><br>SE(β̂₁) = ${S.se.toFixed(3)} / √${f2(S.sxx)} = ${S.seb1.toFixed(3)}`,
        model:`Sₑ = <b>${S.se.toFixed(2)}</b> · true σ: ${sig}`,
        lev:`h for point ${sel+1} = <b>${hSel.toFixed(3)}</b><br>Average leverage 2/n = ${(2/S.n).toFixed(3)}`}[mode];
      if(mode==='model'){const B=localBells(S),mx=Math.max(...B.map(b=>b.sd),S.se)*1.1;
        q('.rx-extra').innerHTML=B.map(b=>`<div class="rx-lbar"><span>Near x = ${b.xc.toFixed(1)} · ${b.k} points</span><i style="width:${(b.sd/mx*100).toFixed(1)}%"></i><b>${b.sd.toFixed(2)}</b></div>`).join('')+`<div class="rx-lbar se"><span>Sₑ, all points</span><i style="width:${(S.se/mx*100).toFixed(1)}%"></i><b>${S.se.toFixed(2)}</b></div>`;}
      else q('.rx-extra').innerHTML='';
      const it=(l,v)=>`<div><span>${l}</span><b>${v}</b></div>`;
      q('.rx-point').innerHTML=`<b>Point ${sel+1}</b>`+it('x',f2(p.x))+it('Observed y',f2(p.y))+it('Fitted ŷ',f2(fy))+it('Overall mean ȳ',f2(S.my))+it('Residual y − ŷ',f2(p.y-fy))+it('X distance x − <span class="ov">x</span>',f2(p.x-S.mx));
      const V={tot:S.sst,exp:S.ssr,res:S.sse,ssx:S.sxx};RX_CARDS.forEach(([k])=>{q(`[data-v="${k}"]`).textContent=f2(V[k]);q(`[data-mini="${k}"]`).innerHTML=mini(k,S);});
      root.querySelectorAll('.rx-card').forEach((c,i)=>c.classList.toggle('on',RX_CARDS[i][0]===mode));
      q('.rx-stats').innerHTML=`Check: SSR + SSE = ${f2(S.ssr)} + ${f2(S.sse)} = <b>${f2(S.ssr+S.sse)}</b> = SST · r² <b>${S.r2.toFixed(3)}</b> · Sₑ <b>${S.se.toFixed(2)}</b> (true σ ${sig}) · β̂₁ <b>${S.b1.toFixed(3)}</b> (true ${trueB().toFixed(2)}) · F(1, ${S.n-2}) <b>${S.F.toFixed(1)}</b>`;
      if(tableOn){let h='<table><thead><tr><th>i</th><th>xᵢ</th><th>yᵢ</th><th>ŷᵢ</th><th>yᵢ − ȳ</th><th>ŷᵢ − ȳ</th><th>yᵢ − ŷᵢ</th><th>xᵢ − <span class="ov">x</span></th></tr></thead><tbody>';
        pts.forEach((p,i)=>{const fy=S.b0+S.b1*p.x;h+=`<tr data-r="${i}"${i===sel?' class="on"':''}><td>${i+1}</td>${[p.x,p.y,fy,p.y-S.my,fy-S.my,p.y-fy,p.x-S.mx].map(v=>`<td>${f2(v)}</td>`).join('')}</tr>`});
        h+=`<tr class="sum"><th colspan="4">Square and add</th><th style="color:var(--rx-tot)">SST ${f2(S.sst)}</th><th style="color:var(--rx-exp)">SSR ${f2(S.ssr)}</th><th style="color:var(--rx-res)">SSE ${f2(S.sse)}</th><th style="color:var(--rx-ssx)">SSX ${f2(S.sxx)}</th></tr></tbody></table>`;q('.rx-table').innerHTML=h;}}
    const setMode=k=>{mode=k;root.querySelectorAll('.rx-chip').forEach(b=>b.setAttribute('aria-pressed',b.dataset.m===k));draw();};
    root.addEventListener('click',e=>{const b=e.target.closest('button[data-m]');if(b)setMode(b.dataset.m);const r=e.target.closest('tr[data-r]');if(r){sel=+r.dataset.r;picked=true;draw();}});
    root.querySelectorAll('[data-s]').forEach(s=>s.addEventListener('input',build));
    q('[data-a="gen"]').addEventListener('click',()=>{seed=Math.floor(Math.random()*1e6)+1;picked=false;gen();});
    q('[data-a="fan"]').addEventListener('click',e=>{fan=!fan;e.currentTarget.setAttribute('aria-pressed',fan);e.currentTarget.textContent=fan?'Make the spread equal':'Fan out the spread';build();});
    q('[data-a="view"]').addEventListener('click',e=>{tableOn=!tableOn;q('.rx-table').hidden=!tableOn;svg.style.display=tableOn?'none':'';e.currentTarget.textContent=tableOn?'Show plot':'Show table';e.currentTarget.setAttribute('aria-pressed',tableOn);draw();});
    const toData=e=>{const r=svg.getBoundingClientRect(),sx=(e.clientX-r.left)*W/r.width,sy=(e.clientY-r.top)*H/r.height;
      return{x:Math.max(dom.x.lo,Math.min(dom.x.hi,dom.x.lo+(sx-ML)/(W-ML-MR)*(dom.x.hi-dom.x.lo))),y:Math.max(dom.y.lo,Math.min(dom.y.hi,dom.y.lo+(H-MB-sy)/(H-MT-MB)*(dom.y.hi-dom.y.lo)))}};
    svg.addEventListener('pointerdown',e=>{const c=e.target.closest('circle[data-i]');if(!c)return;e.preventDefault();drag=+c.dataset.i;sel=drag;picked=true;svg.setPointerCapture(e.pointerId);draw();});
    svg.addEventListener('pointermove',e=>{if(drag<0)return;const d=toData(e);pts[drag].x=d.x;pts[drag].y=d.y;draw();});
    const end=()=>{if(drag<0)return;drag=-1;setDomain();draw();};svg.addEventListener('pointerup',end);svg.addEventListener('pointercancel',end);
    gen();setMode(mode);
    return root;
  }
  function buildFigures(root){root.querySelectorAll('[data-figure="ss-map"]').forEach(ph=>{const f=ssMap(ph.dataset.mode);if(ph.dataset.anchor)f.dataset.anchor=ph.dataset.anchor;ph.replaceWith(f);});}
  function enhance(root){
    buildFigures(root);
    const token=/(#[^\n]*)|("(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*')|(\b\d+(?:\.\d+)?(?:e[+-]?\d+)?\b)|(\b(?:for|in|if|else|function|while|return|TRUE|FALSE|NULL|Inf|NA)\b)|([A-Za-z.][\w.]*(?=\())/g;
    root.querySelectorAll('pre > code.r').forEach(code=>{if(code.dataset.hl)return;const text=code.textContent;let out='',at=0;for(const m of text.matchAll(token)){out+=esc(text.slice(at,m.index))+`<span class="${m[1]?'c':m[2]?'s':m[3]?'n':m[4]?'k':'f'}">${esc(m[0])}</span>`;at=m.index+m[0].length;}code.innerHTML=out+esc(text.slice(at));code.dataset.hl='1';});
    root.querySelectorAll('pre').forEach(pre=>{if(pre.parentElement.classList.contains('code'))return;const wrap=document.createElement('div');wrap.className='code'+(pre.classList.contains('out')?' out-wrap':'');pre.before(wrap);wrap.append(pre);const b=document.createElement('button');b.type='button';b.className='copy';b.textContent='Copy';b.setAttribute('aria-label',pre.classList.contains('complete-script')?'Copy complete R script':pre.classList.contains('out')?'Copy output':'Copy code');b.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(pre.textContent);b.textContent='Copied';}catch{const field=document.createElement('textarea');field.value=pre.textContent;document.body.append(field);field.select();b.textContent=document.execCommand('copy')?'Copied':'Select and copy';field.remove();}setTimeout(()=>b.textContent='Copy',1800);});wrap.append(b);});
    root.querySelectorAll('table').forEach(t=>{if(t.parentElement.classList.contains('table-scroll'))return;const wrap=document.createElement('div');wrap.className='table-scroll';wrap.tabIndex=0;wrap.setAttribute('role','region');wrap.setAttribute('aria-label','Scrollable table');t.before(wrap);wrap.append(t);});
    if(window.renderMathInElement)window.renderMathInElement(root,{delimiters:[{left:'\\[',right:'\\]',display:true},{left:'\\(',right:'\\)',display:false}],throwOnError:false});
  }
  function notFound(){main.innerHTML=heading('Page not found')+'<p>That link does not match a saved method or route.</p>'+link('#/','Go home');}
  let scrollTarget=null,printMethod=null,pendingTabFocus=null,frameResizeObserver=null;
  function redirect(hash){history.replaceState(null,'',hash);route();}
  function route({quiet=false}={}){
    const raw=location.hash.slice(1).replace(/^\//,''),[path,...qparts]=raw.split('?');let parts;try{parts=path.split('/').filter(Boolean).map(decodeURIComponent);}catch{return notFound();}const [head,...rest]=parts,params=new URLSearchParams(qparts.join('?'));
    if(head==='tool')return redirect('#/method/'+rest.join('/')+(qparts.length?'?'+qparts.join('?'):''));
    if(head==='foundations'){const aliases={'ht-logic':'test-logic','sampling-dist':'clt'};return redirect('#/why'+(rest[0]?'/'+(aliases[rest[0]]||rest[0]):''));}
    if(head==='map')return redirect(rest[0]==='all'?'#/choose/all':'#/choose');
    readingContext=null;readerCh=null;frameResizeObserver?.disconnect();frameResizeObserver=null;$('#concept-dialog')?.close();main.className='';scrollTarget=null;printMethod=null;
    if(!head)home();else if(head==='chapter')chapter(rest[0]);else if(head==='learn')lectureReader(rest[0],rest[1],rest[2],params);else if(head==='library')library();else if(head==='choose')choose(rest);else if(head==='methods')methods(params);else if(head==='method')method(rest[0],rest[1],rest[2],params);else if(head==='why')why(rest[0],params);else if(head==='lectures')lectures(rest[0]);else if(head==='sheets')sheets();else if(head==='sheet')viewer(rest[0],false,params);else if(head==='notes')viewer(rest[0],true,params);else if(head==='search')search(rest.join('/'));else notFound();
    document.body.classList.toggle('home-route',!head);if(!privateChecked&&['learn','lectures','notes','sheet','sheets'].includes(head))checkPrivate();document.querySelectorAll('[data-nav]').forEach(a=>{const active=(['','chapter','learn','lectures','notes'].includes(head||'')?'course':head==='choose'?'choose':'library')===a.dataset.nav;if(active)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});
    enhance(main);document.title=($('h1',main)?.textContent||'Study')+' · DATA 602 Toolkit';$('#built-count').textContent=`${Object.keys(TOOLS).filter(id=>tabs.every(t=>tpl(id,t))).length} methods · ${Object.keys(BLOCKS).length} building blocks`;
    if(!quiet)requestAnimationFrame(()=>{if(scrollTarget){const target=$(scrollTarget,main);if(target){for(let parent=target.parentElement;parent;parent=parent.parentElement)if(parent.matches('details'))parent.open=true;target.scrollIntoView({block:'start'});target.tabIndex=-1;target.focus({preventScroll:true});return;}}window.scrollTo(0,0);if(pendingTabFocus){$('#tab-'+pendingTabFocus)?.focus({preventScroll:true});pendingTabFocus=null;}else $('h1',main)?.focus({preventScroll:true});});
  }
  function theme(){const dark=document.documentElement.dataset.theme?document.documentElement.dataset.theme==='dark':matchMedia('(prefers-color-scheme:dark)').matches;$('#theme-toggle').textContent=dark?'☀':'☾';$('#theme-toggle').setAttribute('aria-label',`Switch to ${dark?'light':'dark'} theme`);return dark;}
  $('#theme-toggle').addEventListener('click',()=>{const next=theme()?'light':'dark';document.documentElement.dataset.theme=next;try{localStorage.setItem('d602.theme',next);}catch{}theme();});matchMedia('(prefers-color-scheme:dark)').addEventListener('change',theme);
  $('#search-form').addEventListener('submit',e=>{e.preventDefault();location.hash='#/search/'+enc($('#q').value.trim());});$('.skip-link').addEventListener('click',e=>{e.preventDefault();main.focus();});window.addEventListener('hashchange',()=>route());
  window.addEventListener('beforeprint',()=>{if(!printMethod)return;const box=$('.print-all');box.replaceChildren();for(const tab of tabs){const title=document.createElement('h2');title.textContent=labels[tab];title.className='print-tab';box.append(title,content(printMethod,tab,true));}enhance(box);box.querySelectorAll('details').forEach(d=>d.open=true);});window.addEventListener('afterprint',()=>$('.print-all')?.replaceChildren());
  let privateChecked=false;
  async function checkPrivate(){privateChecked=true;const items=[...allNotes,...SHEETS.filter(s=>s.local)];if(location.protocol==='file:')items.forEach(x=>available.add(x.file));else await Promise.allSettled(items.map(async x=>{try{const r=await fetch(fileURL(x.file),{method:'HEAD',signal:AbortSignal.timeout(4000),cache:'no-store'});if(r.status===200)available.add(x.file);}catch{}}));if(location.hash.startsWith('#/learn/')||location.hash.startsWith('#/lectures/')||location.hash.startsWith('#/notes/')||SHEETS.some(s=>s.local))route({quiet:true});}
  window.addEventListener('DOMContentLoaded',()=>enhance(main));
  /* Reading progress (long pages), back to top, and "/" to search. */
  const bar=document.createElement('div');bar.className='read-progress';bar.setAttribute('aria-hidden','true');document.body.append(bar);
  const top=document.createElement('button');top.type='button';top.className='to-top';top.setAttribute('aria-label','Back to top');top.textContent='↑';document.body.append(top);
  top.addEventListener('click',()=>{window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});$('h1',main)?.focus({preventScroll:true});});
  let ticking=false;const onScroll=()=>{if(ticking)return;ticking=true;requestAnimationFrame(()=>{ticking=false;const h=document.documentElement.scrollHeight-innerHeight,long=h>innerHeight*.8;bar.style.transform=`scaleX(${long?Math.min(1,scrollY/h):0})`;bar.className='read-progress '+main.className;top.classList.toggle('show',long&&scrollY>innerHeight*1.2);});};
  addEventListener('scroll',onScroll,{passive:true});addEventListener('resize',onScroll);addEventListener('hashchange',()=>setTimeout(onScroll,50));
  document.addEventListener('keydown',e=>{if(e.key==='/'&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!e.target.closest('input,textarea,select,[contenteditable="true"]')){e.preventDefault();$('#q').focus();$('#q').select();}else if(e.key==='Escape'&&document.activeElement===$('#q'))$('#q').blur();});
  theme();route();
})();

