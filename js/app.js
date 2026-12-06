// ===================== NAVIGATION =====================
const _built={};
function showSection(id,fromPop){
  try{_stopAudio();}catch(_){}
  if(!fromPop)_saveScroll();
  if(id!=='article')_curSection=id;
  document.querySelectorAll('section').forEach(s=>s.classList.remove('active'));
  document.querySelectorAll('#sidebar .sb-item').forEach(b=>b.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  const nb=document.getElementById('nav-'+id);
  if(nb){nb.classList.add('active');const g=nb.closest('.sb-group');if(g)g.classList.add('open');}
  if(window.innerWidth<1100)toggleSidebar(false);
  window.scrollTo(0,0);
  if(!_built[id]){
    _built[id]=true;
    if(id==='france')buildFranceTimeline();
    else if(id==='guerres')buildGuerres();
    else if(id==='religions')buildReligions();
    else if(id==='antiquite')buildAntiquite();
    else if(id==='figures')buildFigures();
    else if(id==='monde')buildMonde();
    else if(id==='art'){buildEncGrid(typeof artData!=='undefined'?artData:null,'art-grid');buildEncGrid(typeof artistesData!=='undefined'?artistesData:null,'artistes-grid');}
    else if(id==='litterature')buildEncGrid(typeof littData!=='undefined'?littData:null,'litt-grid');
    else if(id==='politique')buildEncGrid(typeof politiqueData!=='undefined'?politiqueData:null,'politique-grid');
    else if(id==='evenements')buildEncGrid(typeof evenementsData!=='undefined'?evenementsData:null,'evenements-grid');
    else if(id==='geographie')buildEncGrid(typeof geoData!=='undefined'?geoData:null,'geo-grid');
    else if(id==='christianisme')buildEncGrid(typeof christData!=='undefined'?christData:null,'christ-grid');
    else if(id==='islam')buildEncGrid(typeof islamData!=='undefined'?islamData:null,'islam-grid');
    else if(id==='judaisme')buildEncGrid(typeof judData!=='undefined'?judData:null,'jud-grid');
    else if(id==='bouddhisme')buildEncGrid(typeof boudData!=='undefined'?boudData:null,'boud-grid');
    else if(id==='hindouisme')buildEncGrid(typeof hindData!=='undefined'?hindData:null,'hind-grid');
    else if(id==='figuresfr')buildEncGrid(typeof figFrData!=='undefined'?figFrData:null,'figfr-grid');
    else if(id==='faitsdivers')buildEncGrid(typeof faitsDiversData!=='undefined'?faitsDiversData:null,'faitsdivers-grid');
    else if(id==='presidents')buildEncGrid(typeof presidentsData!=='undefined'?presidentsData:null,'presidents-grid');
    else if(id==='partis')buildEncGrid(typeof partisData!=='undefined'?partisData:null,'partis-grid');
    else if(id==='frisefrance')buildFrise();
    else if(id==='frisemonde')buildFriseMonde();
    else if(id==='quiz')quizInit();
    else if(id==='economie')buildEncGrid(typeof economieData!=='undefined'?economieData:null,'economie-grid');
    else if(id==='frisezoom')buildFriseZoom();
    else if(id==='etat')buildEncGrid(typeof etatData!=='undefined'?etatData:null,'etat-grid');
    else if(id==='sciences')buildEncGrid(typeof sciencesData!=='undefined'?sciencesData:null,'sciences-grid');
    else if(id==='philosophie')buildEncGrid(typeof philoData!=='undefined'?philoData:null,'philo-grid');
    else if(id==='armee')buildEncGrid(typeof armeeData!=='undefined'?armeeData:null,'armee-grid');
    else if(id==='justice')buildEncGrid(typeof justiceData!=='undefined'?justiceData:null,'justice-grid');
    else if(id==='dossiers')buildEncGrid(typeof dossiersData!=='undefined'?dossiersData:null,'dossiers-grid');
  }
  if(id==='biblio')renderBiblio();
  if(!fromPop){try{history.pushState({sec:id},'');}catch(_){}}
}

// ===================== MODAL =====================
// Les fiches s'ouvrent désormais dans une page de lecture plein écran (section #article).
let _arts=[],_curSection='home';
function _saveScroll(){try{history.replaceState(Object.assign({},history.state||{sec:_curSection},{y:window.scrollY}),'');}catch(_){}}
function _ctx(arr,i,tk,dk,title){return {n:arr.length,i:i,title:title||'',get:j=>({t:arr[j][tk],d:arr[j][dk]||'',b:arr[j].detail,k:arr[j].type||''})};}
function _ctxEras(eras,item,title){
  const L=[],groups=[];eras.forEach(p=>{groups.push({label:p.eraLabel,start:L.length});(p.items||[]).forEach(x=>L.push(x));});
  const c=_ctx(L,L.indexOf(item),'titre','dates',title);c.groups=groups;return c;}
function _gridTitle(el){
  let n=el;while(n&&n.previousElementSibling){n=n.previousElementSibling;if(n.classList&&n.classList.contains('section-header')){const h=n.querySelector('h2');return h?h.textContent:'';}}
  const s=el.closest('section');const h=s&&s.querySelector('.section-header h2');return h?h.textContent:'';}
function openModal(title,dates,bodyHtml,ctx,replace){
  const n=_arts.push({title:title,dates:dates,body:bodyHtml,ctx:ctx||null})-1;
  try{
    if(replace)history.replaceState({art:n},'');
    else{_saveScroll();history.pushState({art:n},'');}
  }catch(_){}
  _renderArticle(n);
}
function closeModal(e){}
function closeModalBtn(){history.back();}
function articleBack(){if(history.state&&history.state.art!=null)history.back();else showSection(_curSection||'home');}
function _findDossier(title){
  if(typeof dossiersData==='undefined')return null;
  const t=_norm(title).replace(/\s*\(.*\)$/,'').trim();
  return dossiersData.find(d=>(d.aliases||[]).some(a=>t===a))||null;
}
function openDossier(id){
  const d=(typeof dossiersData!=='undefined')&&dossiersData.find(x=>x.id===id);
  if(d)openModal(d.nom,d.dates,d.detail);
}
function _renderArticle(n){
  const a=_arts[n];if(!a)return;
  document.querySelectorAll('section').forEach(s=>s.classList.remove('active'));
  document.querySelectorAll('#sidebar .sb-item').forEach(b=>b.classList.remove('active'));
  document.getElementById('article').classList.add('active');
  document.getElementById('art-title').textContent=a.title;
  document.getElementById('art-dates').textContent=a.dates||'';
  const body=document.getElementById('art-body');
  let html=a.body||'';
  const dos=_findDossier(a.title);
  if(dos&&html!==dos.detail)html='<button class="dossier-banner" onclick="openDossier(\''+dos.id+'\')"><span class="db-icon">📚</span><span class="db-text"><strong>Lire le dossier : '+dos.nom+'</strong><small>'+dos.role+'</small></span><span class="db-arrow">→</span></button>'+html;
  _stopAudio();
  body.innerHTML=html;
  try{expandSigles(body);}catch(_){}
  markRead(a.title,a.dates);_updFavBtn();
  // Sommaire automatique
  let hs=[...body.querySelectorAll('h3')];if(hs.length<3)hs=[...body.querySelectorAll('h3,h4')];
  const toc=document.getElementById('art-toc');
  if(hs.length>=3){
    hs.forEach((h,i)=>h.id='sec-'+i);
    toc.innerHTML='<div class="toc-title">Sommaire</div>'+hs.map((h,i)=>'<a href="#" class="toc-'+h.tagName.toLowerCase()+'" onclick="document.getElementById(\'sec-'+i+'\').scrollIntoView({behavior:\'smooth\'});return false;">'+_esc(h.textContent)+'</a>').join('');
    toc.style.display='';
  }else{toc.innerHTML='';toc.style.display='none';}
  _renderRelated(a);
  // Précédent / suivant
  const nav=document.getElementById('art-nav');nav.innerHTML='';
  if(a.ctx&&a.ctx.i>=0){
    const mk=(j,cls,lab)=>{if(j<0||j>=a.ctx.n)return '<span></span>';const it=a.ctx.get(j);return '<button class="art-step '+cls+'" onclick="_artStep('+n+','+j+')"><small>'+lab+'</small><span>'+_esc(it.t)+'</span></button>';};
    nav.innerHTML=mk(a.ctx.i-1,'prev','← Précédent')+mk(a.ctx.i+1,'next','Suivant →');
  }
  _renderSide(n);
  window.scrollTo(0,0);
}
function _artStep(n,j){
  const a=_arts[n];if(!a||!a.ctx)return;const it=a.ctx.get(j);
  openModal(it.t,it.d,it.b,Object.assign({},a.ctx,{i:j}),true);
}
function _renderSide(n){
  const a=_arts[n],side=document.getElementById('art-side');if(!side)return;
  const lay=document.getElementById('art-layout');
  const wrap=document.querySelector('.article-wrap');
  const hasSide=!!(a&&a.ctx&&a.ctx.i>=0&&a.ctx.n>=2);if(wrap)wrap.classList.toggle('has-side',hasSide);
  if(!a||!a.ctx||a.ctx.i<0||a.ctx.n<2){side.innerHTML='';lay.classList.remove('with-side');return;}
  lay.classList.add('with-side');
  const starts={};(a.ctx.groups||[]).forEach(g=>{starts[g.start]=g.label;});
  let h='<button class="side-title" onclick="this.parentElement.classList.toggle(\'collapsed\')"><span>'+_esc(a.ctx.title||'Dans cette rubrique')+'</span><span class="side-count">'+(a.ctx.i+1)+' / '+a.ctx.n+'</span></button><div class="side-list">';
  for(let j=0;j<a.ctx.n;j++){
    if(starts[j]!==undefined)h+='<div class="side-era">'+_esc(starts[j])+'</div>';
    const it=a.ctx.get(j);
    h+='<button class="side-item'+(j===a.ctx.i?' current':'')+(it.k?' k-'+it.k:'')+'" onclick="_artStep('+n+','+j+')"><span class="side-dot"></span><span class="side-txt"><span class="side-t">'+_esc(it.t)+'</span><span class="side-d">'+_esc(it.d)+'</span></span></button>';
  }
  side.innerHTML=h+'</div>';
  if(window.innerWidth<1180)side.classList.add('collapsed');else side.classList.remove('collapsed');
  const cur=side.querySelector('.side-item.current'),list=side.querySelector('.side-list');
  if(cur&&list)list.scrollTop=Math.max(0,cur.offsetTop-list.offsetTop-list.clientHeight/3);
}
function _renderRelated(a){
  const box=document.getElementById('art-related');box.innerHTML='';
  if(!_searchIndex)_searchIndex=_buildSearchIndex();
  const raw=_strip(a.body),txt=' '+_norm(raw)+' ',self=_norm(a.title),seen={},out=[];
  _searchIndex.forEach((e,i)=>{
    if(out.length>=12||e.nt===self||seen[e.nt])return;
    const core=e.nt.replace(/\s*\(.*$/,'').replace(/^(le |la |les |l'|l’)/,'').trim();
    if(core.length<6||/^Géographie/.test(e.label)||['francois','benoit','clement','gregoire'].includes(core))return;
    let k=-1,ok=false;
    while((k=txt.indexOf(core,k+1))>0){const pc=txt[k-1],nc=txt[k+core.length]||' ';if(!/[a-z0-9]/.test(pc)&&!/[a-z0-9]/.test(nc)){ok=true;break;}}
    // le nom doit apparaître avec sa majuscule (évite « terreur », « horizons »…)
    if(ok){const co=e.t.replace(/\s*\(.*$/,'').replace(/^(Le |La |Les |L'|L’)/,'').trim();if(!raw.includes(co))ok=false;}
    if(ok){seen[e.nt]=1;out.push(i);}
  });
  if(!out.length)return;
  box.innerHTML='<div class="toc-title">Voir aussi</div><div class="related-list">'+out.map(i=>{const e=_searchIndex[i];return '<button class="related-chip" onclick="openSearchResult('+i+')">'+_esc(e.t)+'<small>'+_esc(e.label)+'</small></button>';}).join('')+'</div>';
}
window.addEventListener('popstate',e=>{
  const st=e.state||{sec:'home'};
  if(st.art!=null&&_arts[st.art])_renderArticle(st.art);
  else{showSection(st.sec||'home',true);if(st.y)setTimeout(()=>window.scrollTo(0,st.y),0);}
});

// ===================== ANECDOTE =====================
function anec(label,text){
  return `<span class="anecdote">
    <span class="anec-trigger" onclick="this.parentElement.classList.toggle('open')">💡</span>
    <span class="anec-bubble"><div class="anec-label">Le saviez-vous ?</div>${text}</span>
  </span>`;
}

// ===================== TIMELINE TOGGLE =====================
function toggleCard(el){
  el.classList.toggle('expanded');
}

// ===================== ERA FILTER =====================
function filterEra(era,btn){
  document.querySelectorAll('.era-btn').forEach(b=>b.classList.remove('active'));
  btn.classList.add('active');
  document.querySelectorAll('.timeline-era').forEach(e=>{
    if(era==='all'||e.dataset.era===era)e.style.display='block';
    else e.style.display='none';
  });
}

// ===================== FRANCE DATA =====================
/* francePeriodes -> data/francePeriodes.js */

function buildFranceTimeline(){
  const container=document.getElementById('france-timeline');
  container.innerHTML='';
  francePeriodes.forEach(periode=>{
    const eraDiv=document.createElement('div');
    eraDiv.className='timeline-era';
    eraDiv.dataset.era=periode.era;
    eraDiv.innerHTML=`<div class="era-title">${periode.eraLabel}</div>`;
    periode.items.forEach((item,i)=>{
      const div=document.createElement('div');
      div.className='timeline-item';
      const thumbHtml=item.img?`<div class="tc-thumb"><img src="${item.img}" alt="${item.titre}" onerror="this.parentElement.style.display='none'" loading="lazy"></div>`:'';
      div.innerHTML=`
        <div class="timeline-dot ${item.major?'major':''}"></div>
        <div class="timeline-card" onclick="toggleCard(this)">
          <div class="tc-header">
            <div style="flex:1;min-width:0">
              <div class="tc-title">${item.titre}</div>
              <div class="tc-subtitle">${item.subtitle}</div>
            </div>
            <div style="display:flex;flex-direction:column;align-items:flex-end;gap:6px;flex-shrink:0">
              <div class="tc-dates">${item.dates}</div>
              <div class="tc-expand">▼</div>
            </div>
            ${thumbHtml}
          </div>
          <div class="tc-body">
            <p>${item.resume}</p>
            <button onclick="event.stopPropagation();openItemModal(${i},'${periode.era}')" class="btn-more">En savoir plus →</button>
          </div>
        </div>`;
      eraDiv.appendChild(div);
    });
    container.appendChild(eraDiv);
  });
}

function openItemModal(itemIndex, eraKey){
  const periode=francePeriodes.find(p=>p.era===eraKey);
  const item=periode.items[itemIndex];
  openModal(item.titre, item.dates, item.detail, _ctxEras(francePeriodes,item,'Histoire de France'));
}

// ===================== GUERRES DATA =====================
/* guerresData -> data/guerresData.js */

function buildGuerres(){
  const container=document.getElementById('wars-list');
  container.innerHTML='';
  guerresData.forEach((w,i)=>{
    const div=document.createElement('div');
    div.className='war-card';
    div.onclick=()=>openModal(w.titre,w.year,w.detail,_ctx(guerresData,i,'titre','year','Guerres & conflits'));
    const thumbHtml=w.img?`<div class="war-thumb"><img src="${w.img}" alt="${w.titre}" onerror="this.parentElement.style.display='none'" loading="lazy"></div>`:'';
    div.innerHTML=`
      <div class="war-period">
        <div class="war-year">${w.year.split('–')[0].trim()}</div>
        <div class="war-duration">${w.year}</div>
      </div>
      <div>
        <div class="war-title">${w.titre}</div>
        <div class="war-desc">${w.desc}</div>
        <div class="war-tags">${w.tags.map(t=>`<span class="war-tag ${t}">${t==='france'?'🇫🇷 France':t==='europe'?'🌍 Europe':'🌐 Mondial'}</span>`).join('')}</div>
      </div>
      ${thumbHtml}`;
    container.appendChild(div);
  });
}

// ===================== RELIGIONS DATA =====================
/* relData -> data/relData.js */

function buildReligions(){
  const container=document.getElementById('religion-list');
  container.innerHTML='';
  relData.forEach((r,i)=>{
    const div=document.createElement('div');
    div.className='rel-item';
    div.onclick=()=>openModal(r.nom,r.year,r.detail,_ctx(relData,i,'nom','year','Histoire des religions'));
    const thumbHtml=r.img?`<div class="rel-thumb"><img src="${r.img}" alt="${r.nom}" onerror="this.parentElement.style.display='none'" loading="lazy"></div>`:'';
    div.innerHTML=`
      <div><div class="rel-year">${r.year}</div></div>
      <div>
        <div class="rel-name">${r.nom}</div>
        <div class="rel-desc">${r.desc}</div>
      </div>
      ${thumbHtml}`;
    container.appendChild(div);
  });
}

// ===================== ANTIQUITE DATA =====================
/* antiqData -> data/antiqData.js */

function buildAntiquite(){
  const container=document.getElementById('antiq-list');
  container.innerHTML='';
  antiqData.forEach((a,i)=>{
    const div=document.createElement('div');
    div.className='antiq-card';
    div.style.setProperty('--card-color',a.color);
    div.style.borderColor='transparent';
    div.onclick=()=>openModal(a.nom,a.dates,a.detail,_ctx(antiqData,i,'nom','dates','Antiquité'));
    const imgHtml=a.img?`<img class="antiq-card-img" src="${a.img}" alt="${a.nom}" onerror="this.style.display='none'" loading="lazy">`:'';
    div.innerHTML=`
      ${imgHtml}
      <div style="display:flex;align-items:center;gap:0.5rem;margin-bottom:0.5rem">
        <div style="width:10px;height:10px;border-radius:50%;background:${a.color}"></div>
        <h3 style="color:${a.color};margin:0">${a.nom}</h3>
      </div>
      <div class="antiq-dates">${a.dates}</div>
      <p>${a.desc}</p>
      <div style="margin-top:1rem;font-size:0.75rem;color:${a.color};opacity:0.7">Cliquer pour en savoir plus →</div>`;
    div.addEventListener('mouseenter',()=>div.style.borderColor=a.color);
    div.addEventListener('mouseleave',()=>div.style.borderColor='transparent');
    container.appendChild(div);
  });
}

// ===================== GRANDES FIGURES DATA =====================
/* figuresData -> data/figuresData.js */

function filterFigures(cat,btn){
  document.querySelectorAll('.fig-filter-btn').forEach(b=>b.classList.remove('active'));
  btn.classList.add('active');
  document.querySelectorAll('.figure-card').forEach(card=>{
    if(cat==='all'||card.dataset.cat===cat){card.style.display='block';}
    else{card.style.display='none';}
  });
}

function buildFigures(){
  const grid=document.getElementById('figures-grid');
  grid.innerHTML='';
  figuresData.forEach((f,i)=>{
    const card=document.createElement('div');
    card.className='figure-card';
    card.dataset.cat=f.categorie;
    card.style.setProperty('--fig-color',f.accentColor);
    card.onclick=()=>openModal(f.nom,f.dates,f.detail,_ctx(figuresData,i,'nom','dates','Grandes figures'));
    const portraitHtml=f.img
      ?`<img class="fig-portrait" src="${f.img}" alt="${f.nom}" onerror="this.style.display='none';this.nextElementSibling.style.display='block'" loading="lazy"><span class="fig-emoji" style="display:none">${f.emoji}</span>`
      :`<span class="fig-emoji">${f.emoji}</span>`;
    card.innerHTML=`
      <style scoped>.figure-card[data-cat="${f.categorie}"]:hover{border-color:${f.accentColor}!important;}</style>
      <div style="position:absolute;top:0;left:0;right:0;height:3px;background:linear-gradient(90deg,${f.accentColor},transparent)"></div>
      ${portraitHtml}
      <div class="fig-dates" style="color:${f.accentColor}">${f.dates}</div>
      <h3>${f.nom}</h3>
      <div class="fig-role">${f.role}</div>
      <div class="fig-desc">${f.desc}</div>
      <span class="fig-tag ${f.categorie}">${f.categorie==='conquerant'?'⚔️ Conquérant':f.categorie==='dirigeant'?'👑 Dirigeant':f.categorie==='penseur'?'🧠 Penseur':f.categorie==='resistant'?'✊ Résistant':f.categorie==='explorateur'?'🌊 Explorateur':'🔥 Révolutionnaire'}</span>`;
    card.addEventListener('mouseenter',()=>card.style.borderColor=f.accentColor);
    card.addEventListener('mouseleave',()=>card.style.borderColor='var(--border)');
    grid.appendChild(card);
  });
}

// ===================== MONDE DATA =====================
/* mondePeriodes -> data/mondePeriodes.js */

function buildMonde(){
  const container=document.getElementById('monde-timeline');
  container.innerHTML='';
  mondePeriodes.forEach(periode=>{
    const eraDiv=document.createElement('div');
    eraDiv.className='timeline-era';
    eraDiv.dataset.era=periode.era;
    eraDiv.innerHTML=`<div class="era-title">${periode.eraLabel}</div>`;
    periode.items.forEach((item,i)=>{
      const div=document.createElement('div');
      div.className='timeline-item';
      const thumbHtml=item.img?`<div class="tc-thumb"><img src="${item.img}" alt="${item.titre}" onerror="this.parentElement.style.display='none'" loading="lazy"></div>`:'';
      div.innerHTML=`
        <div class="timeline-dot ${item.major?'major':''}"></div>
        <div class="timeline-card" onclick="toggleCard(this)">
          <div class="tc-header">
            <div style="flex:1;min-width:0">
              <div class="tc-title">${item.titre}</div>
              <div class="tc-subtitle">${item.subtitle}</div>
            </div>
            <div style="display:flex;flex-direction:column;align-items:flex-end;gap:6px;flex-shrink:0">
              <div class="tc-dates">${item.dates}</div>
              <div class="tc-expand">▼</div>
            </div>
            ${thumbHtml}
          </div>
          <div class="tc-body">
            <p>${item.resume}</p>
            <button onclick="event.stopPropagation();openMondeModal(${i},'${periode.era}')" class="btn-more">En savoir plus →</button>
          </div>
        </div>`;
      eraDiv.appendChild(div);
    });
    container.appendChild(eraDiv);
  });
}

function openMondeModal(itemIndex,eraKey){
  const periode=mondePeriodes.find(p=>p.era===eraKey);
  const item=periode.items[itemIndex];
  openModal(item.titre,item.dates,item.detail,_ctxEras(mondePeriodes,item,'Histoire du Monde'));
}

function filterMondeEra(era,btn){
  document.querySelectorAll('#monde .era-btn').forEach(b=>b.classList.remove('active'));
  btn.classList.add('active');
  document.querySelectorAll('#monde-timeline .timeline-era').forEach(e=>{
    if(era==='all'||e.dataset.era===era)e.style.display='block';
    else e.style.display='none';
  });
}

// ===================== GRILLE ENCYCLOPEDIQUE GENERIQUE =====================
// Utilisee par Art, Litterature, Politique, Evenements, Geographie.
// Chaque item : {nom, dates, role, cat, catLabel, color, emoji, img, resume, detail}
function buildEncGrid(data, containerId){
  const grid=document.getElementById(containerId);
  if(!grid||!data)return;
  grid.innerHTML='';
  data.forEach((it,idx)=>{
    const card=document.createElement('div');
    card.className='enc-card';
    card.dataset.cat=it.cat||'';
    if(it.fr)card.dataset.fr='1';
    card.dataset.key=_artKey(it.nom);if(_readSet().has(card.dataset.key))card.classList.add('is-read');
    const c=it.color||'#2563eb';
    const imgHtml=it.img?`<img src="${it.img}" alt="${it.nom}" loading="lazy" onerror="this.style.display='none';var e=this.parentNode.querySelector('.enc-emoji');if(e)e.style.display='flex';">`:'';
    const emojiStyle=it.img?' style="display:none"':'';
    card.innerHTML=`
      <div class="enc-bar" style="background:linear-gradient(90deg,${c},transparent)"></div>
      <div class="enc-thumb">${imgHtml}<span class="enc-emoji"${emojiStyle}>${it.emoji||'📜'}</span></div>
      <div class="enc-dates" style="color:${c}">${it.dates||''}</div>
      <h3>${it.nom}</h3>
      <div class="enc-role">${it.role||''}</div>
      <div class="enc-desc">${it.resume||''}</div>
      ${it.catLabel?`<span class="enc-tag" style="border-color:${c};color:${c}">${it.catLabel}</span>`:''}`;
    card.onclick=()=>openModal(it.nom, it.dates||'', it.detail, _ctx(data,idx,'nom','dates',_gridTitle(grid)));
    card.addEventListener('mouseenter',()=>card.style.borderColor=c);
    card.addEventListener('mouseleave',()=>card.style.borderColor='var(--border)');
    grid.appendChild(card);
  });
}

function filterEncGrid(containerId,cat,btn){
  btn.parentElement.querySelectorAll('button').forEach(b=>b.classList.remove('active'));
  btn.classList.add('active');
  const grid=document.getElementById(containerId);
  if(!grid)return;
  grid.querySelectorAll('.enc-card').forEach(card=>{
    card.style.display=(cat==='all'||card.dataset.cat===cat||(cat==='fr'&&card.dataset.fr==='1'))?'':'none';
  });
}

// ===================== GEOGRAPHIE : carte d3 (planisphere reel) =====================
const SVGNS='http://www.w3.org/2000/svg';
const GEO_MARKER_COLORS={fleuve:'#38bdf8',montagne:'#a5b4fc',mer:'#22d3ee',ocean:'#60a5fa',detroit:'#818cf8',desert:'#fbbf24',ville:'#fbbf24',site:'#34d399'};
const GEO_REGIONS={monde:null,europe:[-12,34,42,60],afrique:[-19,-36,52,38],asie:[40,5,150,72],ameriques:[-140,-56,-34,72],oceanie:[110,-48,180,-8],france:[-5.5,41,9.8,51.5],regions:[-5.5,41,9.8,51.5]};
let _geoMapBuilt=false,_geoProjection=null,_geoZoom=null,_geoSvgSel=null,_geoCurRegion='monde';

function _geoMapMsg(txt){
  const w=document.getElementById('geo-map-wrap');if(!w)return;
  let m=document.getElementById('geo-map-msg');
  if(!m){m=document.createElement('div');m.id='geo-map-msg';m.className='geo-map-hint';w.appendChild(m);}
  m.textContent=txt;
}
function buildGeoMap(){
  if(_geoMapBuilt)return;
  const svg=document.getElementById('geo-map');if(!svg)return;
  if(typeof d3==='undefined'||typeof topojson==='undefined'){_geoMapMsg('Carte momentanément indisponible : une connexion est requise au tout premier chargement.');return;}
  if(typeof WORLD_TOPO==='undefined'){_geoMapMsg('Carte indisponible : le fond de carte ne s\'est pas chargé.');return;}
  _geoMapBuilt=true;
  const world=WORLD_TOPO,W=1000,H=500;
  const countries=topojson.feature(world,world.objects.countries).features;
  _geoProjection=d3.geoNaturalEarth1().fitSize([W,H],{type:'Sphere'});
  const path=d3.geoPath(_geoProjection);
  d3.select('#geo-countries').selectAll('path').data(countries).join('path')
    .attr('d',path)
    .attr('class',d=>(d.properties&&d.properties.name==='France')?'france':null);
  if(typeof FRANCE_REGIONS!=='undefined'){
    /* dessin via ensureRegionsLayer */
  }
  ensureRegionsLayer();
  var _rl0=document.getElementById('geo-regions-layer'); if(_rl0)_rl0.style.display='none';
  drawGeoMarkers();
  _geoSvgSel=d3.select(svg);
  _geoZoom=d3.zoom().scaleExtent([1,40]).on('zoom',(ev)=>{
    d3.select('#geo-zoom').attr('transform',ev.transform);
    const inv=1/ev.transform.k;
    document.querySelectorAll('#geo-markers .geo-marker, #geo-regions-layer .region-label').forEach(g=>{const b=g.__pos;if(b)g.setAttribute('transform','translate('+b[0]+','+b[1]+') scale('+inv+')');});
  });
  _geoSvgSel.call(_geoZoom);
}

function ensureRegionsLayer(){
  const layer=document.getElementById('geo-regions-layer');
  if(!layer||!_geoProjection)return false;
  if(layer.querySelectorAll('path').length>0)return true;
  if(typeof FRANCE_REGIONS==='undefined')return false;
  const p=d3.geoPath(_geoProjection);
  const layerEl=document.getElementById('geo-regions-layer');
  d3.select('#geo-regions-layer').selectAll('path').data(FRANCE_REGIONS.features).join('path')
    .attr('d',p).attr('class','region-shape');
  FRANCE_REGIONS.features.forEach(f=>{
    const cen=p.centroid(f);
    if(!cen||isNaN(cen[0]))return;
    const g=document.createElementNS(SVGNS,'g');
    g.setAttribute('class','region-label');
    g.__pos=[cen[0],cen[1]];
    g.setAttribute('transform','translate('+cen[0].toFixed(1)+','+cen[1].toFixed(1)+')');
    const tx=document.createElementNS(SVGNS,'text');
    tx.setAttribute('text-anchor','middle');
    tx.textContent=f.properties.nom;
    g.appendChild(tx);
    layerEl.appendChild(g);
  });
  return true;
}

function drawGeoMarkers(){
  const g=document.getElementById('geo-markers');if(!g||!_geoProjection)return;
  g.innerHTML='';
  const add=(it,level)=>{
    if(typeof it.lon!=='number'||typeof it.lat!=='number')return;
    const p=_geoProjection([it.lon,it.lat]);if(!p)return;
    const c=it.color||GEO_MARKER_COLORS[it.cat||it.type]||'#38bdf8';
    const grp=document.createElementNS(SVGNS,'g');
    grp.setAttribute('class','geo-marker');
    grp.setAttribute('data-cat',it.cat||it.type||'');
    grp.setAttribute('data-level',level);
    grp.__pos=[p[0],p[1]];
    grp.setAttribute('transform','translate('+p[0].toFixed(1)+','+p[1].toFixed(1)+')');
    if(level!=='monde')grp.style.display='none';
    const halo=document.createElementNS(SVGNS,'circle');halo.setAttribute('class','halo');halo.setAttribute('r','13');halo.setAttribute('fill','none');halo.setAttribute('stroke',c);halo.setAttribute('stroke-width','2');halo.setAttribute('opacity','0.5');
    const dot=document.createElementNS(SVGNS,'circle');dot.setAttribute('class','dot');dot.setAttribute('r','6');dot.setAttribute('fill',c);dot.setAttribute('stroke','#fff');dot.setAttribute('stroke-width','1.5');
    const txt=document.createElementNS(SVGNS,'text');txt.setAttribute('text-anchor','middle');txt.setAttribute('y','-15');txt.textContent=it.nom;
    grp.appendChild(halo);grp.appendChild(dot);grp.appendChild(txt);
    grp.addEventListener('click',(e)=>{e.stopPropagation();openModal(it.nom,it.dates||'',it.detail);});
    g.appendChild(grp);
  };
  if(typeof geoData!=='undefined')geoData.forEach(it=>add(it,'monde'));
  if(typeof geoFranceData!=='undefined')geoFranceData.forEach(it=>add(it,'france'));
  if(typeof geoRegionsData!=='undefined')geoRegionsData.forEach(it=>add(it,'regions'));
}

function focusGeoRegion(region,btn){
  document.querySelectorAll('.geo-region-btn').forEach(b=>b.classList.remove('active'));
  if(btn)btn.classList.add('active');
  _geoCurRegion=region;
  const visLevel=(region==='regions')?'regions':(region==='france')?'france':'monde';
  document.querySelectorAll('#geo-markers .geo-marker').forEach(m=>{
    m.style.display=(m.getAttribute('data-level')===visLevel)?'':'none';
  });
  const rl=document.getElementById('geo-regions-layer');
  if(region==='regions'){
    const ok=ensureRegionsLayer();
    if(rl)rl.style.display='inline';
    if(!ok||(rl&&rl.querySelectorAll('path').length===0)){
      _geoMapMsg("Contours des regions indisponibles : le fichier data/regionsGeo.js n'est pas charge (a deployer / vider le cache).");
    }
  } else if(rl){
    rl.style.display='none';
  }
  if(!_geoProjection||!_geoSvgSel||!_geoZoom)return;
  const bbox=GEO_REGIONS[region];const W=1000,H=500;let tr;
  if(!bbox){tr=d3.zoomIdentity;}
  else{
    const a=_geoProjection([bbox[0],bbox[3]]);const b=_geoProjection([bbox[2],bbox[1]]);
    const x0=Math.min(a[0],b[0]),x1=Math.max(a[0],b[0]),y0=Math.min(a[1],b[1]),y1=Math.max(a[1],b[1]);
    const dx=Math.max(1,x1-x0),dy=Math.max(1,y1-y0);
    const k=Math.max(1,Math.min(40,0.85/Math.max(dx/W,dy/H)));
    const cx=(x0+x1)/2,cy=(y0+y1)/2;
    tr=d3.zoomIdentity.translate(W/2-k*cx,H/2-k*cy).scale(k);
  }
  _geoSvgSel.transition().duration(750).call(_geoZoom.transform,tr);
}

function resetGeoZoom(){
  const mb=document.querySelector('.geo-region-btn');
  focusGeoRegion('monde',mb);
}
function setGeoView(view,btn){
  document.querySelectorAll('.geo-view-btn').forEach(b=>b.classList.remove('active'));
  btn.classList.add('active');
  const grid=document.getElementById('geo-grid');
  const map=document.getElementById('geo-map-wrap');
  if(view==='carte'){grid.style.display='none';map.style.display='block';
    if(_geoMapBuilt)return;
    _geoMapMsg('Chargement de la carte…');
    loadMapLibs().then(()=>{const m=document.getElementById('geo-map-msg');if(m)m.remove();buildGeoMap();})
      .catch(()=>_geoMapMsg('Carte momentanément indisponible : une connexion est requise au tout premier chargement.'));
  }
  else{grid.style.display='';map.style.display='none';}
}

function filterGeo(cat,btn){
  btn.parentElement.querySelectorAll('button').forEach(b=>b.classList.remove('active'));
  btn.classList.add('active');
  const grid=document.getElementById('geo-grid');
  if(grid)grid.querySelectorAll('.enc-card').forEach(card=>{card.style.display=(cat==='all'||card.dataset.cat===cat)?'':'none';});
  // sur la carte : ne filtre que les reperes mondiaux (les reperes France sont geres par le cadrage)
  document.querySelectorAll('#geo-markers .geo-marker[data-level="monde"]').forEach(m=>{m.style.display=(cat==='all'||m.dataset.cat===cat)?'':'none';});
}

// ===================== FRISE DE FRANCE =====================
function buildFrise(){
  const container=document.getElementById('frise-timeline');
  if(!container||typeof friseFr==='undefined')return;
  container.innerHTML='';
  const COL={roi:'#d4a72c',regime:'#2563eb',evenement:'#0ea5e9'};
  const LAB={roi:'👑 Roi',regime:'🏛️ Régime',evenement:'⚡ Événement'};
  const FRISE_SRC=friseFr;
  friseFr.forEach(periode=>{
    const eraDiv=document.createElement('div');
    eraDiv.className='timeline-era';
    eraDiv.innerHTML='<div class="era-title">'+periode.eraLabel+'</div>';
    periode.items.forEach(it=>{
      const col=COL[it.type]||'#2563eb';
      const div=document.createElement('div');
      div.className='timeline-item frise-item';
      div.dataset.type=it.type||'';
      const thumb=it.img?'<div class="tc-thumb"><img src="'+it.img+'" alt="'+it.titre+'" onerror="this.parentElement.style.display=\'none\'" loading="lazy"></div>':'';
      div.innerHTML='<div class="timeline-dot '+(it.major?'major':'')+'" style="background:'+col+'"></div>'
        +'<div class="timeline-card frise-card">'
        +'<div class="tc-header"><div style="flex:1;min-width:0">'
        +'<div class="tc-title">'+it.titre+'</div>'
        +'<span class="frise-badge" style="border-color:'+col+';color:'+col+'">'+(LAB[it.type]||'')+'</span>'
        +'</div><div style="display:flex;flex-direction:column;align-items:flex-end;gap:6px;flex-shrink:0">'
        +'<div class="tc-dates">'+it.dates+'</div></div>'+thumb+'</div>'
        +'<div class="tc-sub">'+it.resume+'</div></div>';
      div.querySelector('.timeline-card').addEventListener('click',()=>openModal(it.titre,it.dates,it.detail,_ctxEras(FRISE_SRC,it,FRISE_SRC===friseFr?'Frise de France':'Frise du Monde')));
      eraDiv.appendChild(div);
    });
    container.appendChild(eraDiv);
  });
}
function filterFriseType(type,btn){
  btn.parentElement.querySelectorAll('button').forEach(b=>b.classList.remove('active'));
  btn.classList.add('active');
  document.querySelectorAll('#frise-timeline .frise-item').forEach(it=>{
    it.style.display=(type==='all'||it.dataset.type===type)?'':'none';
  });
}

function buildFriseMonde(){
  const container=document.getElementById('frisemonde-timeline');
  if(!container||typeof friseMonde==='undefined')return;
  container.innerHTML='';
  const COL={empire:'#d4a72c',revolution:'#0ea5e9',evenement:'#2563eb',catastrophe:'#c0493f'};
  const LAB={empire:'🏛️ Empire',revolution:'⚡ Révolution',evenement:'⚔️ Événement',catastrophe:'☢️ Catastrophe'};
  const FRISE_SRC=friseMonde;
  friseMonde.forEach(periode=>{
    const eraDiv=document.createElement('div');
    eraDiv.className='timeline-era';
    eraDiv.innerHTML='<div class="era-title">'+periode.eraLabel+'</div>';
    periode.items.forEach(it=>{
      const col=COL[it.type]||'#2563eb';
      const div=document.createElement('div');
      div.className='timeline-item frise-item';
      div.dataset.type=it.type||'';
      const thumb=it.img?'<div class="tc-thumb"><img src="'+it.img+'" alt="'+it.titre+'" onerror="this.parentElement.style.display=\'none\'" loading="lazy"></div>':'';
      div.innerHTML='<div class="timeline-dot '+(it.major?'major':'')+'" style="background:'+col+'"></div>'
        +'<div class="timeline-card frise-card">'
        +'<div class="tc-header"><div style="flex:1;min-width:0">'
        +'<div class="tc-title">'+it.titre+'</div>'
        +'<span class="frise-badge" style="border-color:'+col+';color:'+col+'">'+(LAB[it.type]||'')+'</span>'
        +'</div><div style="display:flex;flex-direction:column;align-items:flex-end;gap:6px;flex-shrink:0">'
        +'<div class="tc-dates">'+it.dates+'</div></div>'+thumb+'</div>'
        +'<div class="tc-sub">'+it.resume+'</div></div>';
      div.querySelector('.timeline-card').addEventListener('click',()=>openModal(it.titre,it.dates,it.detail,_ctxEras(FRISE_SRC,it,FRISE_SRC===friseFr?'Frise de France':'Frise du Monde')));
      eraDiv.appendChild(div);
    });
    container.appendChild(eraDiv);
  });
}
function filterFriseMonde(type,btn){
  btn.parentElement.querySelectorAll('button').forEach(b=>b.classList.remove('active'));
  btn.classList.add('active');
  document.querySelectorAll('#frisemonde-timeline .frise-item').forEach(it=>{
    it.style.display=(type==='all'||it.dataset.type===type)?'':'none';
  });
}


// ===================== CHARGEMENT DIFFÉRÉ DE LA CARTE =====================
// d3, topojson et les fonds de carte (~550 Ko) ne sont chargés qu'à l'ouverture de la carte.
let _mapLibsPromise=null;
function _loadScript(src){
  return new Promise((res,rej)=>{const sc=document.createElement('script');sc.src=src;sc.onload=res;sc.onerror=()=>rej(new Error(src));document.head.appendChild(sc);});
}
function loadMapLibs(){
  if(!_mapLibsPromise){
    const V='?v=45';
    _mapLibsPromise=Promise.all([
      typeof d3!=='undefined'?null:_loadScript('https://cdn.jsdelivr.net/npm/d3@7/dist/d3.min.js'),
      typeof WORLD_TOPO!=='undefined'?null:_loadScript('data/worldTopo.js'+V),
      typeof FRANCE_REGIONS!=='undefined'?null:_loadScript('data/regionsGeo.js'+V)
    ]).then(()=>typeof topojson!=='undefined'?null:_loadScript('https://cdn.jsdelivr.net/npm/topojson-client@3/dist/topojson-client.min.js'))
      .catch(e=>{_mapLibsPromise=null;throw e;});
  }
  return _mapLibsPromise;
}

// ===================== RECHERCHE GLOBALE =====================
let _searchIndex=null,_searchTimer=null;
function _norm(t){return (t||'').toString().normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase();}
function _strip(h){return (h||'').replace(/<[^>]+>/g,' ').replace(/&nbsp;/g,' ').replace(/\s+/g,' ');}
function _buildSearchIndex(){
  const idx=[];
  const add=(arr,section,label,map)=>{if(typeof arr==='undefined'||!arr)return;arr.forEach(o=>{const e=map(o);if(!e||!e.t)return;
    e.section=section;e.label=label;e.nt=_norm(e.t);e.ns=_norm((e.s||'')+' '+(e.d||''));e.nb=null;e.raw=e.b||'';idx.push(e);});};
  const flat=(eras)=>(eras||[]).reduce((a,p)=>a.concat(p.items||[]),[]);
  const g=(n)=>{try{return eval(n);}catch(_){return undefined;}};
  add(flat(g('francePeriodes')),'france','Histoire de France',o=>({t:o.titre,d:o.dates,s:o.subtitle||o.resume,b:o.detail}));
  add(flat(g('friseFr')),'frisefrance','Frise de France',o=>({t:o.titre,d:o.dates,s:o.resume,b:o.detail}));
  add(flat(g('mondePeriodes')),'monde','Histoire du Monde',o=>({t:o.titre,d:o.dates,s:o.subtitle||o.resume,b:o.detail}));
  add(flat(g('friseMonde')),'frisemonde','Frise du Monde',o=>({t:o.titre,d:o.dates,s:o.resume,b:o.detail}));
  add(g('guerresData'),'guerres','Guerres',o=>({t:o.titre,d:o.year,s:o.desc,b:o.detail}));
  add(g('relData'),'religions','Religions',o=>({t:o.nom,d:o.year,s:o.desc,b:o.detail}));
  add(g('antiqData'),'antiquite','Antiquité',o=>({t:o.nom,d:o.dates,s:o.desc,b:o.detail}));
  add(g('figuresData'),'figures','Grandes Figures',o=>({t:o.nom,d:o.dates,s:o.role,b:o.detail}));
  const enc=[['artData','art','Art'],['artistesData','art','Artistes'],['faitsDiversData','faitsdivers','Faits divers'],['presidentsData','presidents','Présidents'],['partisData','partis','Partis politiques'],['armeeData','armee','Armée'],['justiceData','justice','Justice'],['economieData','economie','Économie'],['etatData','etat','État'],['sciencesData','sciences','Sciences'],['philoData','philosophie','Philosophie'],['littData','litterature','Littérature'],['politiqueData','politique','Politique'],['evenementsData','evenements','Grands faits'],
    ['christData','christianisme','Christianisme'],['islamData','islam','Islam'],['judData','judaisme','Judaïsme'],['boudData','bouddhisme','Bouddhisme'],
    ['hindData','hindouisme','Hindouisme'],['figFrData','figuresfr','Figures françaises'],['geoData','geographie','Géographie']];
  enc.forEach(([n,sec,lab])=>add(g(n),sec,lab,o=>({t:o.nom,d:o.dates,s:o.role,b:o.detail})));
  add(g('dossiersData'),'dossiers','Grand dossier',o=>({t:o.nom,d:o.dates,s:o.resume,b:o.detail}));
  add(g('geoFranceData'),'geographie','Géographie (France)',o=>({t:o.nom,d:'',s:o.resume,b:o.detail}));
  return idx;
}
function globalSearch(q){
  clearTimeout(_searchTimer);
  _searchTimer=setTimeout(()=>_runSearch(q),120);
}
function _runSearch(q){
  const box=document.getElementById('search-results');if(!box)return;
  const nq=_norm(q).trim();
  if(nq.length<2){box.innerHTML='';box.classList.remove('open');return;}
  if(!_searchIndex)_searchIndex=_buildSearchIndex();
  const words=nq.split(/\s+/).filter(Boolean);
  const res=[];
  _searchIndex.forEach((e,i)=>{
    let score=0;
    for(const w of words){
      if(e.nt.startsWith(w)||e.nt.includes(' '+w))score+=10;
      else if(e.nt.includes(w))score+=6;
      else if(e.ns.includes(w))score+=3;
      else{if(e.nb===null)e.nb=_norm(_strip(e.raw));if(e.nb.includes(w))score+=1;else{score=0;break;}}
    }
    if(score>0)res.push([score,i]);
  });
  res.sort((a,b)=>b[0]-a[0]);
  const top=res.slice(0,30);
  if(!top.length){box.innerHTML='<div class="search-empty">Aucun résultat pour « '+_esc(q)+' ».</div>';box.classList.add('open');return;}
  box.innerHTML='<div class="search-count">'+res.length+' résultat'+(res.length>1?'s':'')+(res.length>30?' (30 premiers affichés)':'')+'</div>'+
    top.map(([,i])=>{const e=_searchIndex[i];
      return '<button class="search-item" onclick="openSearchResult('+i+')"><span class="search-title">'+_esc(e.t)+'</span>'+
        '<span class="search-meta">'+_esc(e.label)+(e.d?' · '+_esc(e.d):'')+'</span></button>';}).join('');
  box.classList.add('open');
}
function _esc(t){return (t||'').toString().replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));}
function openSearchResult(i){
  const e=_searchIndex&&_searchIndex[i];if(!e)return;
  openModal(e.t,e.d||'',e.raw||('<p>'+_esc(e.s||'')+'</p>'));
}

// Compteurs de fiches sur l'accueil (toujours à jour)
function _fillHomeCounts(){
  document.querySelectorAll('.cat-tag[data-count]').forEach(el=>{
    let arr;try{arr=eval(el.dataset.count);}catch(_){arr=null;}
    if(Array.isArray(arr))el.textContent=arr.length+(el.dataset.suffix||' fiches');
  });
}


// ===================== SOMMAIRE LATÉRAL =====================
const SIDEBAR=[
  ['🏠','Accueil',[['home','Accueil']]],
  ['📜','Histoire',[['dossiers','📚 Grands dossiers'],['france','Histoire de France'],['monde','Histoire du Monde'],['antiquite','Antiquité'],['guerres','Guerres & conflits'],['evenements','Grands faits du monde'],['faitsdivers','Faits divers']]],
  ['⏳','Chronologies',[['frisezoom','La grande frise'],['frisefrance','Frise de France'],['frisemonde','Frise du Monde']]],
  ['🕊️','Religions',[['religions','Histoire des religions'],['christianisme','Christianisme'],['islam','Islam'],['judaisme','Judaïsme'],['bouddhisme','Bouddhisme'],['hindouisme','Hindouisme']]],
  ['👤','Personnages',[['figures','Grandes figures'],['figuresfr','Figures françaises']]],
  ['🏛️','Politique',[['presidents','Présidents de la République'],['partis','Partis politiques'],['politique','Hommes politiques']]],
  ['🏛️','Institutions',[['etat',"Comment fonctionne l'État"],['armee',"L'armée française"],['justice','La justice en France']]],
  ['📈','Économie',[['economie',"Comprendre l'économie"]]],
  ['🔬','Sciences et idées',[['sciences','Sciences et inventions'],['philosophie','Philosophie']]],
  ['🎨','Arts & lettres',[['art','Art & artistes'],['litterature','Littérature']]],
  ['🗺️','Géographie',[['geographie','Géographie & carte']]],
  ['❓','Jouer',[['quiz','Quiz de culture']]],
  ['★','Ma bibliothèque',[['biblio','Favoris et lectures']]]
];
function _sbStore(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v);}catch(_){return null;}}
function buildSidebar(){
  const sb=document.getElementById('sidebar');if(!sb)return;
  let closed={};try{closed=JSON.parse(_sbStore('sb-closed')||'{}');}catch(_){}
  sb.innerHTML=SIDEBAR.map(([ic,lab,items],gi)=>{
    if(items.length===1&&items[0][0]==='home')return '<button class="sb-item sb-home" id="nav-home" onclick="showSection(\'home\')"><span class="sb-ic">'+ic+'</span>'+lab+'</button>';
    return '<div class="sb-group'+(closed[gi]?'':' open')+'" data-g="'+gi+'"><button class="sb-head" onclick="toggleSbGroup(this)"><span class="sb-ic">'+ic+'</span><span class="sb-lab">'+lab+'</span><span class="sb-chev">›</span></button>'
      +'<div class="sb-items">'+items.map(([id,l])=>'<button class="sb-item" id="nav-'+id+'" onclick="showSection(\''+id+'\')">'+l+'</button>').join('')+'</div></div>';
  }).join('')+'<div class="sb-foot" id="sb-version"></div>';
  const h=document.getElementById('nav-'+(_curSection||'home'));if(h)h.classList.add('active');
}
function toggleSbGroup(btn){
  const g=btn.parentElement;g.classList.toggle('open');
  let closed={};try{closed=JSON.parse(_sbStore('sb-closed')||'{}');}catch(_){}
  closed[g.dataset.g]=!g.classList.contains('open');_sbStore('sb-closed',JSON.stringify(closed));
}
function toggleSidebar(force){
  const open=(force===undefined)?!document.body.classList.contains('sb-open'):!!force;
  document.body.classList.toggle('sb-open',open);
  if(window.innerWidth>=1100)_sbStore('sb-pinned',open?'1':'0');
}

// ===================== QUIZ =====================
const QUIZ_THEMES=[['all','Tous'],['erreurs','🔁 Mes erreurs'],['france','Histoire de France'],['monde','Monde'],['antiquite','Antiquité'],['religions','Religions'],['arts','Arts'],['litterature','Littérature'],['politique','Politique'],['geographie','Géographie'],['economie','Économie'],['etat','État'],['armee','Armée'],['justice','Justice']];
const QUIZ_LEVELS=[['all','Tous niveaux'],['1','Facile'],['2','Moyen'],['3','Difficile']];
let _qz={theme:'all',level:'all',list:[],i:0,score:0,answered:false};
function quizInit(){
  const mk=(arr,key,id)=>{document.getElementById(id).innerHTML=arr.map(([v,l])=>'<button class="fig-filter-btn'+(_qz[key]===v?' active':'')+'" onclick="_qz.'+key+'=\''+v+'\';quizInit()">'+l+'</button>').join('');};
  mk(QUIZ_THEMES,'theme','quiz-themes');mk(QUIZ_LEVELS,'level','quiz-levels');
  const n=_quizPool().length;
  const best=_sbStore('quiz-best');
  document.getElementById('quiz-best').textContent=n+' questions disponibles avec ces critères'+(best?' · Meilleur score : '+best+' / 10':'');
  document.getElementById('quiz-setup').style.display='';document.getElementById('quiz-play').style.display='none';
}
function _quizPool(){const err=new Set(_lsGet('quiz-err',[]));return (typeof quizData!=='undefined'?quizData:[]).filter(x=>(_qz.theme==='all'||(_qz.theme==='erreurs'?err.has(x.q):x.theme===_qz.theme))&&(_qz.level==='all'||String(x.niveau)===_qz.level));}
function quizStart(){
  const pool=_quizPool().slice();
  for(let i=pool.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[pool[i],pool[j]]=[pool[j],pool[i]];}
  _qz.list=pool.slice(0,10).map(x=>{const o=x.choix.map((c,j)=>[c,j]);for(let i=o.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[o[i],o[j]]=[o[j],o[i]];}return Object.assign({},x,{choix:o.map(p=>p[0]),r:o.findIndex(p=>p[1]===x.r)});});_qz.i=0;_qz.score=0;
  if(!_qz.list.length)return;
  document.getElementById('quiz-setup').style.display='none';document.getElementById('quiz-play').style.display='';
  _quizShow();
}
function _quizShow(){
  const x=_qz.list[_qz.i];_qz.answered=false;
  const lv=['','Facile','Moyen','Difficile'][x.niveau]||'';
  document.getElementById('quiz-play').innerHTML='<div class="quiz-progress"><span>Question '+(_qz.i+1)+' / '+_qz.list.length+'</span><span>Score : '+_qz.score+'</span></div>'
    +'<div class="quiz-bar"><div style="width:'+(100*_qz.i/_qz.list.length)+'%"></div></div>'
    +'<div class="quiz-card"><div class="quiz-meta">'+_esc((QUIZ_THEMES.find(t=>t[0]===x.theme)||['',''])[1])+' · '+lv+'</div><h3 class="quiz-q">'+_esc(x.q)+'</h3>'
    +'<div class="quiz-choices">'+x.choix.map((c,k)=>'<button class="quiz-choice" onclick="quizAnswer('+k+')">'+_esc(c)+'</button>').join('')+'</div><div id="quiz-feedback"></div></div>';
  window.scrollTo(0,0);
}
function quizAnswer(k){
  if(_qz.answered)return;_qz.answered=true;
  const x=_qz.list[_qz.i],ok=k===x.r;if(ok)_qz.score++;
  {let er=_lsGet('quiz-err',[]);er=er.filter(q=>q!==x.q);if(!ok)er.unshift(x.q);_lsSet('quiz-err',er.slice(0,300));}
  document.querySelectorAll('.quiz-choice').forEach((b,j)=>{b.disabled=true;if(j===x.r)b.classList.add('good');else if(j===k)b.classList.add('bad');});
  let link='';
  if(x.lien){if(!_searchIndex)_searchIndex=_buildSearchIndex();const i=_searchIndex.findIndex(e=>e.t===x.lien);if(i>=0)link='<button class="quiz-link" onclick="openSearchResult('+i+')">📖 Lire la fiche : '+_esc(x.lien)+'</button>';}
  const last=_qz.i>=_qz.list.length-1;
  document.getElementById('quiz-feedback').innerHTML='<div class="quiz-exp '+(ok?'ok':'ko')+'"><strong>'+(ok?'Bonne réponse !':'Raté : la réponse était « '+_esc(x.choix[x.r])+' ».')+'</strong><p>'+_esc(x.exp)+'</p>'+link+'</div>'
    +'<button class="quiz-start" onclick="'+(last?'quizEnd()':'_qz.i++;_quizShow()')+'">'+(last?'Voir mon score':'Question suivante →')+'</button>';
  document.querySelector('.quiz-progress span:last-child').textContent='Score : '+_qz.score;
}
function quizEnd(){
  const s=_qz.score,n=_qz.list.length;
  const prev=parseInt(_sbStore('quiz-best')||'0',10);if(n===10&&s>prev)_sbStore('quiz-best',String(s));
  const msg=s===n?'Parfait, sans faute !':s>=n*0.7?'Très bien !':s>=n*0.4?'Pas mal, encore un effort.':'À vos fiches !';
  document.getElementById('quiz-play').innerHTML='<div class="quiz-card quiz-end"><div class="quiz-score">'+s+' / '+n+'</div><p>'+msg+'</p><button class="quiz-start" onclick="quizStart()">Rejouer</button> <button class="quiz-start alt" onclick="quizInit()">Changer de thème</button></div>';
  window.scrollTo(0,0);
}

// ===================== LE JOUR DANS L'HISTOIRE =====================
const MOIS=['janvier','février','mars','avril','mai','juin','juillet','août','septembre','octobre','novembre','décembre'];
let _jourOffset=0;
function _fmtYear(y){return y<0?(-y)+' av. J.-C.':String(y);}
function jourShift(d){_jourOffset=d===0?0:_jourOffset+d;renderJour();}
function renderJour(){
  const ul=document.getElementById('jour-list');if(!ul||typeof jourData==='undefined')return;
  const dt=new Date();dt.setDate(dt.getDate()+_jourOffset);
  const m=dt.getMonth()+1,d=dt.getDate();
  const items=jourData.filter(x=>x.m===m&&x.d===d).sort((a,b)=>a.y-b.y);
  document.getElementById('jour-title').textContent=(_jourOffset===0?"Aujourd'hui, ":'')+'le '+(d===1?'1er':d)+' '+MOIS[m-1]+" dans l'histoire";
  ul.innerHTML=items.map(x=>'<li><span class="jy">'+_fmtYear(x.y)+'</span><span class="jt">'+_esc(x.t)+'</span></li>').join('')||'<li>Aucun événement pour ce jour.</li>';
}

// ===================== FICHE DU JOUR =====================
function renderFicheJour(){
  const box=document.getElementById('w-fiche');if(!box)return;
  if(!_searchIndex)_searchIndex=_buildSearchIndex();
  const cands=_searchIndex.map((e,i)=>[e,i]).filter(([e])=>(e.raw||'').length>4000);
  if(!cands.length){box.style.display='none';return;}
  const t=new Date();const doy=Math.floor((t-new Date(t.getFullYear(),0,0))/864e5);
  const [e,i]=cands[((t.getFullYear()*1000+doy)*2654435761>>>0)%cands.length];
  const ch=(e.raw.match(/class="dossier-chapo">([^<]*)/)||[])[1];
  const ex=(ch||_strip(e.raw)).trim().slice(0,220).replace(/\s+\S*$/,'')+'…';
  box.innerHTML='<div class="widget-head"><span class="widget-title">📖 La fiche du jour</span><span class="widget-meta">'+_esc(e.label)+'</span></div><h3 class="fj-title">'+_esc(e.t)+'</h3><p class="fj-ex">'+_esc(ex)+'</p><button class="quiz-start fj-btn" onclick="openSearchResult('+i+')">Lire la fiche →</button>';
}

// ===================== FAVORIS ET LECTURES =====================
function _lsGet(k,def){try{const v=localStorage.getItem(k);return v?JSON.parse(v):def;}catch(_){return def;}}
function _lsSet(k,v){try{localStorage.setItem(k,JSON.stringify(v));}catch(_){}}
function _artKey(t){return _norm(t).trim();}
function _readSet(){return new Set(_lsGet('hist-read',[]).map(x=>x.k));}
function markRead(title,dates){
  const k=_artKey(title);let r=_lsGet('hist-read',[]);r=r.filter(x=>x.k!==k);r.unshift({k:k,t:title,d:dates||'',at:Date.now()});_lsSet('hist-read',r.slice(0,600));
  document.querySelectorAll('.enc-card').forEach(c=>{if(c.dataset.key===k)c.classList.add('is-read');});
}
function isFav(title){return _lsGet('hist-fav',[]).some(x=>x.k===_artKey(title));}
function toggleFav(){
  const t=document.getElementById('art-title').textContent,d=document.getElementById('art-dates').textContent,k=_artKey(t);
  let f=_lsGet('hist-fav',[]);if(f.some(x=>x.k===k))f=f.filter(x=>x.k!==k);else f.unshift({k:k,t:t,d:d,at:Date.now()});
  _lsSet('hist-fav',f);_updFavBtn();
}
function _updFavBtn(){const b=document.getElementById('art-fav');if(!b)return;const on=isFav(document.getElementById('art-title').textContent);b.textContent=on?'★ Dans mes favoris':'☆ Ajouter aux favoris';b.classList.toggle('on',on);}
function _openByTitle(t){
  if(typeof dossiersData!=='undefined'){const d=dossiersData.find(x=>_artKey(x.nom)===_artKey(t));if(d)return openDossier(d.id);}
  if(!_searchIndex)_searchIndex=_buildSearchIndex();
  const k=_artKey(t);const i=_searchIndex.findIndex(e=>_artKey(e.t)===k);
  if(i>=0)openSearchResult(i);
}
function renderBiblio(){
  const f=_lsGet('hist-fav',[]),r=_lsGet('hist-read',[]);
  const row=x=>'<button class="biblio-item" onclick="_openByTitle(this.dataset.t)" data-t="'+_esc(x.t)+'"><span>'+_esc(x.t)+'</span><small>'+_esc(x.d||'')+'</small></button>';
  document.getElementById('biblio-fav').innerHTML=f.length?f.map(row).join(''):'<p class="biblio-empty">Aucun favori pour l\'instant. Sur une fiche, touchez « ☆ Ajouter aux favoris ».</p>';
  document.getElementById('biblio-read').innerHTML=r.length?r.slice(0,40).map(row).join(''):'<p class="biblio-empty">Aucune lecture enregistrée.</p>';
  if(!_searchIndex)_searchIndex=_buildSearchIndex();
  const total=new Set(_searchIndex.map(e=>_artKey(e.t))).size;
  document.getElementById('biblio-stat').textContent=r.length+' fiches lues sur environ '+total+' ('+Math.round(100*r.length/total)+' %).';
}

// ===================== AFFICHAGE : MODE SOMBRE ET TAILLE DU TEXTE =====================
function toggleSettings(){document.getElementById('settings-pop').classList.toggle('open');}
function setDark(v){const on=v===undefined?!document.body.classList.contains('dark'):v;document.body.classList.toggle('dark',on);_lsSet('hist-dark',on);const b=document.getElementById('set-dark');if(b)b.textContent=on?'Désactiver':'Activer';}
function setFont(step){let f=_lsGet('hist-font',0);f=step===0?0:Math.max(-1,Math.min(3,f+step));_lsSet('hist-font',f);document.documentElement.style.fontSize=(100+f*8)+'%';}
document.addEventListener('click',e=>{const p=document.getElementById('settings-pop');if(p&&p.classList.contains('open')&&!p.contains(e.target)&&!e.target.closest('.hdr-btn'))p.classList.remove('open');});

// ===================== SIGLES : DÉVELOPPEMENT AUTOMATIQUE =====================
// Aux deux premières occurrences d'un sigle dans une page, on ajoute son nom complet entre parenthèses
// (sauf si le nom complet figure déjà dans la page, ou si une parenthèse suit déjà le sigle).
const SIGLES={"ONU":"Organisation des Nations unies","OTAN":"Organisation du traité de l'Atlantique nord","URSS":"Union des républiques socialistes soviétiques","UE":"Union européenne","CEE":"Communauté économique européenne","CECA":"Communauté européenne du charbon et de l'acier","BCE":"Banque centrale européenne","FMI":"Fonds monétaire international","OMC":"Organisation mondiale du commerce","OCDE":"Organisation de coopération et de développement économiques","PIB":"produit intérieur brut","INSEE":"Institut national de la statistique et des études économiques","Insee":"Institut national de la statistique et des études économiques","TVA":"taxe sur la valeur ajoutée","CSG":"contribution sociale généralisée","SMIC":"salaire minimum interprofessionnel de croissance","Smic":"salaire minimum interprofessionnel de croissance","RSA":"revenu de solidarité active","RMI":"revenu minimum d'insertion","CICE":"crédit d'impôt pour la compétitivité et l'emploi","ISF":"impôt de solidarité sur la fortune","IFI":"impôt sur la fortune immobilière","PACS":"pacte civil de solidarité","CMU":"couverture maladie universelle","QPC":"question prioritaire de constitutionnalité","CSM":"Conseil supérieur de la magistrature","ENM":"École nationale de la magistrature","ENA":"École nationale d'administration","CEDH":"Cour européenne des droits de l'homme","CJUE":"Cour de justice de l'Union européenne","CPI":"Cour pénale internationale","JLD":"juge des libertés et de la détention","JAP":"juge de l'application des peines","JAF":"juge aux affaires familiales","CRPC":"comparution sur reconnaissance préalable de culpabilité","TIG":"travail d'intérêt général","CEMA":"chef d'état-major des armées","DGA":"Direction générale de l'armement","DGSE":"Direction générale de la sécurité extérieure","DRM":"Direction du renseignement militaire","DRSD":"Direction du renseignement et de la sécurité de la défense","COS":"Commandement des opérations spéciales","SNLE":"sous-marin nucléaire lanceur d'engins","LPM":"loi de programmation militaire","OPEX":"opération extérieure","SNU":"service national universel","JDC":"journée défense et citoyenneté","BSPP":"Brigade de sapeurs-pompiers de Paris","SSA":"Service de santé des armées","SCA":"Service du commissariat des armées","PCF":"Parti communiste français","SFIO":"Section française de l'Internationale ouvrière","RPR":"Rassemblement pour la République","UDF":"Union pour la démocratie française","UMP":"Union pour un mouvement populaire","LFI":"La France insoumise","MRP":"Mouvement républicain populaire","CNR":"Conseil national de la Résistance","GPRF":"Gouvernement provisoire de la République française","FFI":"Forces françaises de l'intérieur","OAS":"Organisation armée secrète","FLN":"Front de libération nationale","RDA":"République démocratique allemande","RFA":"République fédérale d'Allemagne","NASA":"agence spatiale américaine","CIA":"agence centrale de renseignement des États-Unis","KGB":"service de renseignement et de police politique de l'URSS","OMS":"Organisation mondiale de la santé","CNRS":"Centre national de la recherche scientifique","SNCF":"Société nationale des chemins de fer français","EDF":"Électricité de France","PME":"petites et moyennes entreprises","TPE":"très petites entreprises","ETI":"entreprises de taille intermédiaire","BIT":"Bureau international du travail","IPC":"indice des prix à la consommation","PPA":"parité de pouvoir d'achat"};
function expandSigles(root){
  const full=root.textContent||'';const done={};
  const keys=Object.keys(SIGLES).filter(k=>full.indexOf(k)>=0&&full.toLowerCase().indexOf(SIGLES[k].toLowerCase())<0);
  if(!keys.length)return;
  const re=new RegExp('(^|[^A-Za-zÀ-ÿ0-9])('+keys.join('|')+')(?![A-Za-zÀ-ÿ0-9])','g');
  const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:n=>n.parentElement&&n.parentElement.closest('h3,h4,th,td,a,button')?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT});
  const nodes=[];while(walker.nextNode())nodes.push(walker.currentNode);
  nodes.forEach(n=>{
    const v=n.nodeValue;let changed=false;
    const out=v.replace(re,(m0,pre,k,off)=>{
      done[k]=(done[k]||0)+1;if(done[k]>2)return m0;
      if(/^\s*\(/.test(v.slice(off+m0.length,off+m0.length+3)))return m0;
      changed=true;return pre+k+' ('+SIGLES[k]+')';});
    if(changed)n.nodeValue=out;
  });
}

// ===================== GRANDE FRISE ZOOMABLE =====================
const ROM={I:1,V:5,X:10,L:50,C:100,D:500,M:1000};
function _rom(s){let t=0;for(let i=0;i<s.length;i++){const a=ROM[s[i]],b=ROM[s[i+1]]||0;t+=a<b?-a:a;}return t;}
function parseYears(str){
  const s=(str||'').replace(/ /g,' ').replace(/(\d) (\d{3})/g,'$1$2').replace(/aujourd'hui/gi,'2026').replace(/ᵉ/g,'e');
  const one=(p,isBC)=>{
    let m=p.match(/années (\d{4})/);if(m)return [+m[1],Math.min(+m[1]+9,2026)];
    m=p.match(/\b([IVXL]+)e(?:r)?\b/);
    if(m&&/siècle/.test(s)){const c=_rom(m[1]);return isBC?[-(c*100),-(c-1)*100-1]:[(c-1)*100+1,c*100];}
    m=p.match(/(\d{1,7})/);if(m){const n=+m[1];return [isBC?-n:n,isBC?-n:n];}
    return null;};
  const bcAll=/av\.?\s*J/.test(s);
  if(/^\s*depuis/.test(s)){const r=one(s,bcAll);return r?[r[0],2026]:null;}
  const parts=s.split(/\s*[–-]\s+|\s+[–-]\s*/);
  if(parts.length>=2){
    const p0=parts[0],p1=parts[parts.length-1];
    const bc0=/av\./.test(p0)||(bcAll&&!/ap\./.test(p1)&&/av\./.test(p1));
    const bc1=/av\./.test(p1);
    const a=one(p0,bc0),b=one(p1,bc1);
    if(a&&b)return [Math.min(a[0],b[0]),Math.max(a[1],b[1])];
    return a||b;
  }
  return one(s,bcAll);
}
let _fzBuilt=false,_fzZoom=null,_fzX=null,_fzSel=null,_fzItems=[];
const FZ_PRESETS=[['Tout',-3500,2026],['Antiquité',-3500,500],['Moyen Âge',450,1500],['Époque moderne',1450,1800],['XIXe siècle',1789,1914],['XXe et XXIe siècles',1900,2026]];
function buildFriseZoom(){
  const msg=document.getElementById('fz-msg');
  document.getElementById('fz-presets').innerHTML=FZ_PRESETS.map((p,i)=>'<button class="fig-filter-btn'+(i===0?' active':'')+'" onclick="fzGo('+i+',this)">'+p[0]+'</button>').join('');
  const go=()=>{try{_fzBuild();msg.textContent='';}catch(e){msg.textContent='Frise indisponible : '+e.message;}};
  if(typeof d3==='undefined'){msg.textContent='Chargement…';_loadScript('https://cdn.jsdelivr.net/npm/d3@7/dist/d3.min.js').then(go).catch(()=>{msg.textContent='Connexion requise au premier affichage de la frise.';});}
  else go();
}
function _fzBuild(){
  const items=[];
  const add=(eras,lane,ctxTitle)=>{if(!eras)return;eras.forEach(e=>(e.items||[]).forEach(it=>{const r=parseYears(it.dates);if(!r)return;items.push({it:it,eras:eras,lane:lane,s:Math.max(r[0],-12000),e:Math.max(r[1],-12000),t:it.titre,k:it.type||'evenement',ctx:ctxTitle});}));};
  add(typeof friseFr!=='undefined'?friseFr:null,0,'Frise de France');
  add(typeof friseMonde!=='undefined'?friseMonde:null,1,'Frise du Monde');
  _fzItems=items;
  const wrap=document.getElementById('fz-wrap');const W=Math.max(320,wrap.clientWidth||900),H=470;
  const svg=d3.select('#fz-svg');
  svg.attr('width',W).attr('height',H).attr('viewBox','0 0 '+W+' '+H);
  svg.selectAll('*').remove();
  svg.append('rect').attr('class','fz-bg').attr('width',W).attr('height',H);
  svg.append('text').attr('class','fz-lane').attr('x',10).attr('y',58).text('FRANCE');
  svg.append('text').attr('class','fz-lane').attr('x',10).attr('y',268).text('MONDE');
  svg.append('line').attr('class','fz-sep').attr('x1',0).attr('x2',W).attr('y1',252).attr('y2',252);
  svg.append('g').attr('class','fz-axis').attr('transform','translate(0,30)');
  svg.append('g').attr('class','fz-items');
  _fzX=d3.scaleLinear().domain([-3500,2030]).range([20,W-20]);
  _fzZoom=d3.zoom().scaleExtent([0.08,400]).translateExtent([[_fzX(-14000),0],[_fzX(2150),H]]).on('zoom',ev=>_fzDraw(ev.transform.rescaleX(_fzX)));
  _fzSel=svg;svg.call(_fzZoom);
  _fzDraw(_fzX);_fzBuilt=true;
}
function fzGo(i,btn){
  if(!_fzBuilt)return;
  document.querySelectorAll('#fz-presets button').forEach(b=>b.classList.remove('active'));if(btn)btn.classList.add('active');
  const a=FZ_PRESETS[i][1],b=FZ_PRESETS[i][2];
  const k=(_fzX(2030)-_fzX(-3500))/(_fzX(b)-_fzX(a));
  _fzSel.transition().duration(600).call(_fzZoom.transform,d3.zoomIdentity.translate(20-k*_fzX(a)+20*(k-1)/k*0,0).scale(k));
}
function _fmtAxis(y){y=Math.round(y);return y<0?(-y)+' av.':String(y);}
function _fzDraw(x){
  const W=+_fzSel.attr('width');
  _fzSel.select('.fz-axis').call(d3.axisTop(x).ticks(Math.max(3,Math.floor(W/110))).tickFormat(_fmtAxis));
  const rowsY=[[72,100,128,156,184,212,240],[282,310,338,366,394,422,450]];
  const occ=[[],[]];const out=[];
  _fzItems.slice().sort((a,b)=>a.s-b.s||(b.e-b.s)-(a.e-a.s)).forEach(d=>{
    const x0=x(d.s),x1=Math.max(x(d.e),x0+8),lw=Math.min(d.t.length,34)*6.2+14;
    const end=Math.max(x1,x0+lw);
    if(end<-50||x0>W+50)return;
    const lane=occ[d.lane];let row=0;while(row<7&&(lane[row]===undefined?-1e9:lane[row])>x0-4)row++;
    let lab=true;if(row>=7){row=6;lab=false;}else lane[row]=end;
    out.push({d:d,x0:x0,x1:x1,y:rowsY[d.lane][row],lab:lab});
  });
  const g=_fzSel.select('.fz-items');
  const sel=g.selectAll('g.fz-it').data(out,o=>o.d.lane+'|'+o.d.t);
  sel.exit().remove();
  const en=sel.enter().append('g').attr('class',o=>'fz-it k-'+o.d.k).on('click',(ev,o)=>{ev.stopPropagation();openModal(o.d.it.titre,o.d.it.dates,o.d.it.detail,_ctxEras(o.d.eras,o.d.it,o.d.ctx));});
  en.append('title').text(o=>o.d.t+' ('+o.d.it.dates+')');
  en.append('rect').attr('rx',4).attr('height',14);
  en.append('text');
  const all=en.merge(sel);
  all.select('rect').attr('x',o=>o.x0).attr('y',o=>o.y-7).attr('width',o=>Math.max(8,o.x1-o.x0));
  all.select('text').attr('x',o=>Math.max(o.x0,2)+(o.x1-o.x0>40?5:12)).attr('y',o=>o.y+4).text(o=>o.lab?(o.d.t.length>34?o.d.t.slice(0,33)+'…':o.d.t):'');
}


// ===================== LECTURE AUDIO =====================
let _speaking=false;
function toggleAudio(){
  const b=document.getElementById('art-audio');
  if(!('speechSynthesis' in window)){if(b)b.textContent='🔇 Lecture non disponible';return;}
  if(_speaking){speechSynthesis.cancel();_speaking=false;if(b)b.textContent='🔊 Écouter';return;}
  const txt=document.getElementById('art-title').textContent+'. '+document.getElementById('art-body').innerText;
  const chunks=txt.replace(/\s+/g,' ').match(/[^.!?]{1,220}[.!?]?/g)||[];
  const voice=speechSynthesis.getVoices().find(v=>/^fr/i.test(v.lang));
  _speaking=true;if(b)b.textContent='⏹ Arrêter la lecture';
  chunks.forEach((c,i)=>{const u=new SpeechSynthesisUtterance(c);u.lang='fr-FR';if(voice)u.voice=voice;u.rate=1;
    if(i===chunks.length-1)u.onend=()=>{_speaking=false;if(b)b.textContent='🔊 Écouter';};speechSynthesis.speak(u);});
}
function _stopAudio(){if(_speaking&&'speechSynthesis' in window){speechSynthesis.cancel();_speaking=false;}const b=document.getElementById('art-audio');if(b)b.textContent='🔊 Écouter';}
// Forcer la mise à jour : supprime les copies locales et recharge depuis GitHub
async function forceUpdate(){
  try{
    if('serviceWorker' in navigator){const regs=await navigator.serviceWorker.getRegistrations();await Promise.all(regs.map(r=>r.unregister()));}
    if(window.caches){const ks=await caches.keys();await Promise.all(ks.filter(k=>k.indexOf('images')<0).map(k=>caches.delete(k)));}
  }catch(_){}
  location.reload();
}
// Numéro de version affiché sur l'accueil (à changer à chaque mise à jour, comme CACHE_VERSION dans sw.js)
const APP_VERSION='45',APP_DATE='30 novembre 2026';
// ===================== INIT =====================
_built['home']=true;
try{history.replaceState({sec:'home'},'');}catch(_){}
_fillHomeCounts();
buildSidebar();
try{renderJour();renderFicheJour();}catch(_){}
if(_lsGet('hist-dark',false))setDark(true);
if(_lsGet('hist-font',0))document.documentElement.style.fontSize=(100+_lsGet('hist-font',0)*8)+'%';
if(window.innerWidth>=1100&&_sbStore('sb-pinned')!=='0')document.body.classList.add('sb-open');
(function(){const v=document.getElementById('app-version');if(v){v.textContent='Version '+APP_VERSION+' · '+APP_DATE+' · forcer la mise à jour ↻';v.title='Toucher pour forcer le chargement de la dernière version';v.onclick=forceUpdate;}const f=document.getElementById('sb-version');if(f)f.textContent='Historia · version '+APP_VERSION;})();
