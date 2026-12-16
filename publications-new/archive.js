/* Progressive enhancement of the server-readable, year-grouped archive. */
(() => {
  'use strict';
  const $ = (s, root = document) => root.querySelector(s);
  const all = (s, root = document) => [...root.querySelectorAll(s)];
  const text = (root, sel) => $(sel, root).textContent.trim();
  const svg = name => {
    const icon=document.createElementNS('http://www.w3.org/2000/svg','svg');
    icon.setAttribute('class', 'i i-'+name);
    icon.setAttribute('aria-hidden','true');
    const use=document.createElementNS(icon.namespaceURI,'use');
    use.setAttribute('href','#'+name);
    icon.append(use);
    return icon;
  };
  function element(tag, label) {
    const el = document.createElement(tag);
    el.textContent = label;
    return el;
  }
  const pressed = (el,val) => el.setAttribute('aria-pressed',String(val));
  const expanded = (el,val) => el.setAttribute('aria-expanded',String(val));
  const store = (key,val) => { try { localStorage.setItem('dslab.'+key,val);return true; } catch {return false;} };
  const read = key => { try { return localStorage.getItem('dslab.'+key); } catch {return null;} };
  const fold = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').normalize('NFC')
    .replace(/['’.,]/g,'').replace(/[^\p{L}\p{N}+#]+/gu,' ').trim();
  const funding=JSON.parse($('#funding').textContent);
  const projects=Object.entries(funding.projects).map(([id,p])=>{
    const alias=p.search||'';
    const key=fold([p.label,p.name,p.agency,alias,id].join(' '));
    return {...p,id,key:key+' '+key.replaceAll(' ','')};
  });
  const projectMap=new Map(projects.map(p=>[p.id,p]));
  const typePick=$('#paper-type'),rolePick=$('#role-filter'),projectSearch=$('#project-options input');
  const roleNames={corresponding:'Corresponding author',co:'Co-corresponding author'};
  const flagship = ['SIGMOD','VLDB','ICDE'];
  const query = $('#query'), collection = $('#collection'), venueSearch = $('#venue-options input');
  const savedButton = $('#saved'), modal = $('#record'), insights = $('#insights'), menu = $('#mobile-menu');
  const collections = new Map(all('option',collection).map(o=>[o.value,o.textContent]));
  const mats = all('.materials input'), groups = all('.group');
  const records = all('.row').map(row=>{
    const {kind,venue,section,month}=row.dataset;
    const authors = kind==='talk'?'':text(row,'.authors span');
    const details = text(row,'.details'), title = text(row,'h3');
    const year = +row.closest('.group').dataset.year;
    const links = all('.resources a',row).map(a=>({url:a.getAttribute('href'),label:a.dataset.label}));
    const grants=funding.papers[row.id]||[];
    const projectKeys=grants.map(g=>projectMap.get(g.project).key).join(' ');
    const role=details.includes('(Co-Corresponding Author)')?'co':details.includes('(Corresponding Author)')?'corresponding':'';
    const key = fold([year,venue,title,authors,details,collections.get(section)].join(' '))+' '+projectKeys;
    return {id:row.id,kind,section,month:+month,year,venue,title,authors,details,links,row,key,role,grants};
  });
  const byId = new Map(records.map(r=>[r.id,r]));
  const years = groups.map(g=>g.dataset.year);
  const firstVenues=['SIGMOD','VLDB','ICDE','PODS','NeurIPS','ICML','ICLR','CVPR','ACL','EMNLP'];
  const rank = v => firstVenues.includes(v)?firstVenues.indexOf(v):99;
  const venues = [...new Set(records.map(r=>r.venue))].sort((a,b)=>rank(a)-rank(b)||a.localeCompare(b,'en'));
  const saved = new Set();
  function loadSaved(){
    try {
      const ids = JSON.parse(read('saved')||'[]');
      saved.clear();
      ids.filter(id=>byId.has(id)).forEach(id=>saved.add(id));
    } catch {}
  }
  loadSaved();
  const isPaper = r => r.kind==='conference'||r.kind==='journal';
  const category=r=>isPaper(r)?(r.section.startsWith('domestic-')?'domestic':'paper'):r.kind;
  const defaults = () => ({kind:'paper',type:'',role:'',project:'',year:'',venue:'',section:'',resources:[],q:'',saved:false,flagship:false,oldest:false});
  let state=defaults(), terms=[], popup, focused, format='bibtex', toastTimer, sortedOldest=false;
  function announce(msg){
    const toast=$('.toast');
    toast.textContent=msg;
    toast.hidden=false;
    clearTimeout(toastTimer);
    toastTimer=setTimeout(()=>toast.hidden=true,2200);
  }
  function loadFilters(){
    const params=new URLSearchParams(location.hash.slice(1));
    const allowed=(k,vals)=>vals.includes(params.get(k))?params.get(k):'';
    state=defaults();
    state.kind=allowed('kind',['all',...all('.kinds button').map(b=>b.dataset.kind)])||'paper';
    state.type=allowed('type',['conference','journal'])||allowed('kind',['conference','journal']);
    state.role=allowed('role',Object.keys(roleNames));
    state.project=allowed('project',[...projectMap.keys(),'any','shares','missing']);
    state.year=allowed('year',years);
    state.venue=allowed('venue',venues);
    state.section=allowed('section',[...collections.keys()]);
    state.resources=mats.map(x=>x.value).filter(v=>(params.get('resources')||'').split(',').includes(v));
    state.q=params.get('q')||'';
    for (const key of ['saved','oldest','flagship']) state[key]=params.get(key)==='1';
    query.value=state.q;
  }
  function syncFilters(){
    const params = new URLSearchParams();
    for(const [k,v] of Object.entries(state)){
      if(v && !(k==='kind'&&v==='paper') && (!Array.isArray(v)||v.length))params.set(k,v===true?'1':String(v));
    }
    const base=location.href.split('#')[0];
    const next=base+(params.size?'#'+params:'');
    if(next!==location.href)try{history.replaceState(null,'',next);}catch{}
  }
  function matchesGrant(r,key){
    if(!isPaper(r))return false;
    if(key==='any')return r.grants.length>0;
    if(key==='missing')return !r.grants.length;
    if(key==='shares')return r.grants.some(x=>x.share!=null);
    return r.grants.some(x=>x.project===key);
  }
  const special={any:'With funding data',shares:'With percentages',missing:'Funding not recorded'};
  const projectLabel=k=>projectMap.get(k)?.label||special[k];
  function matches(r,ignore=''){
    if(state.saved && !saved.has(r.id))return false;
    if(state.kind!=='all'&&state.kind!==category(r))return false;
    if(state.type && state.type!==r.kind)return false;
    if(state.role && r.role!==state.role)return false;
    if(ignore!=='project' && state.project && !matchesGrant(r,state.project))return false;
    if(state.flagship && !(isPaper(r)&&flagship.includes(r.venue)))return false;
    if(ignore!=='year' && state.year && r.year!==+state.year)return false;
    if(ignore!=='venue' && state.venue && r.venue!==state.venue)return false;
    if(state.section && r.section!==state.section)return false;
    if(!state.resources.every(x=>r.links.some(l=>l.label===x)))return false;
    return terms.every(t=>r.key.includes(t) || (/[가-힣]/.test(t)&&r.key.replaceAll(' ','').includes(t)));
  }
  function sortGroups(){
    if(sortedOldest===state.oldest)return;
    sortedOldest=state.oldest;
    const order=state.oldest?groups.slice().reverse():groups;
    for(const group of order){
      const list=$('.papers',group);
      const ordered=records.filter(r=>r.year===+group.dataset.year);
      list.append(...ordered.map(r=>r.row));
    }
    $('#results').append(...order);
  }
  function filterChip(label,remove){
    const btn=element('button',label);
    btn.append(svg('close'));
    btn.setAttribute('aria-label','Remove '+label);
    btn.onclick=()=>{ remove();render(); };
    $('#chips').append(btn);
  }
  function setLabel(id,label,active){
    const button=$('#'+id+'-select');
    $('span',button).textContent=label;
    button.classList.toggle('active',!!active);
    button.title=label;
  }
  function updateControls(n){
    for(const b of all('.kinds button'))pressed(b,state.kind===b.dataset.kind&&!state.saved);
    pressed(savedButton,state.saved);
    $('b',savedButton).hidden=!saved.size;
    $('b',savedButton).textContent=saved.size;
    $('#clear-search').hidden=!state.q;
    setLabel('year',state.year||'All years',state.year);
    setLabel('venue',state.venue||'All venues',state.venue);
    setLabel('sort',state.oldest?'Oldest first':'Newest first',false);
    $('#sort-select').setAttribute('aria-label','Sort by date, '+(state.oldest?'oldest first':'newest first'));
    const paperTools=['paper','domestic','all'].includes(state.kind);
    $('.project-pick').hidden=!paperTools;
    $('.toolbar').classList.toggle('no-funding',!paperTools);
    for(const group of all('.paper-filters'))group.hidden=!paperTools;
    setLabel('project',projectLabel(state.project)||'All projects',state.project);
    const more=state.resources.length+Number(Boolean(state.section))+Number(!!state.role)+Number(!!state.type);
    $('#filter-select').classList.toggle('active',more>0);
    $('#filter-select b').hidden=!more;
    $('#filter-select b').textContent=more;
    const word=n===1?'result':'results';
    $('#announcement').textContent=n+' '+word;
    $('#summary>span').textContent=n+' '+word;
    $('#summary').hidden=!(state.q||state.year||state.venue||more||state.saved||state.project||state.flagship);
    $('#chips').replaceChildren();
    if(state.saved)filterChip('Saved',()=>state.saved=false);
    if(state.project)filterChip(projectLabel(state.project),()=>state.project='');
    if(state.role)filterChip(roleNames[state.role],()=>state.role='');
    if(state.type)filterChip(state.type==='journal'?'Journals':'Conferences',()=>state.type='');
    if(state.flagship)filterChip('SIGMOD, VLDB & ICDE',()=>state.flagship=false);
    if(state.year)filterChip(state.year,()=>state.year='');
    if(state.venue)filterChip(state.venue,()=>state.venue='');
    if(state.section)filterChip(collections.get(state.section),()=>state.section='');
    for(const v of state.resources)filterChip(v==='PDF'?'Paper / PDF':v,()=>state.resources=state.resources.filter(x=>x!==v));
    const empty=$('.empty'), noSaved=state.saved&&!saved.size;
    empty.hidden=n!==0;
    $('.sort-pick').hidden=n===0;
    $('.i-search',empty).hidden=noSaved;
    $('.i-bookmark',empty).hidden=!noSaved;
    $('h2',empty).textContent=noSaved?'No saved publications yet':'No matching publications';
    $('p',empty).textContent=noSaved?'Use the bookmark next to a publication to keep it in this browser.':'Try a different search term or clear your filters.';
    $('button',empty).textContent=noSaved?'Browse publications':'Clear filters';
  }
  function render({sync=true,expand=true}={}){
    terms=fold(state.q).split(' ').filter(Boolean);
    sortGroups();
    const counts=new Map(), breakdown=new Map();
    let n=0;
    for(const r of records){
      const show=matches(r);
      r.row.hidden=!show;
      if(show){
        r.row.classList.toggle('first',!counts.has(r.year));
        counts.set(r.year,(counts.get(r.year)||0)+1);
        if(!breakdown.has(r.year))breakdown.set(r.year,{conference:0,journal:0,patent:0,talk:0});
        breakdown.get(r.year)[r.kind]++;
        n++;
      }
    }
    for(const group of groups){
      const count=counts.get(+group.dataset.year);
      group.hidden=!count;
      if(count){
        const data=breakdown.get(+group.dataset.year);
        const unit=state.kind==='all'?'record':state.kind==='domestic'?'paper':state.kind;
        $('.year-label span',group).textContent=count+' '+unit+(count===1?'':'s');
        $('.breakdown',group).textContent=['paper','domestic'].includes(state.kind)&&!state.type?
          ['Conference '+data.conference,'Journal '+data.journal].join('  ·  '):'';
        if(expand)setExpanded(group,true);
      }
    }
    updateControls(n);
    if(sync&&!modal.open)syncFilters();
  }
  function setExpanded(group,on){
    const label=$('.year-label',group);
    expanded(label,on);
    label.title=on?'Collapse '+group.dataset.year:'Expand '+group.dataset.year;
    $('.papers',group).hidden=!on;
  }
  function reset(){
    const current=state.saved?'paper':state.kind;
    state=defaults();
    state.kind=current;
    query.value='';
    closePopup();
    render();
  }
  function chooseKind(kind){
    state.kind=kind;
    state.section='';
    state.saved=state.flagship=false;
    state.type=state.role='';
    if(!['paper','domestic','all'].includes(kind)){
      state.project='';state.venue='';state.resources=[];
    }
    if(state.venue&&!records.some(r=>r.venue===state.venue&&category(r)===kind))state.venue='';
    if(state.year&&!records.some(r=>r.year===+state.year&&category(r)===kind))state.year='';
    if(state.project&&!records.some(r=>category(r)===kind&&matchesGrant(r,state.project)))state.project='';
    if(state.resources.length&&!records.some(r=>category(r)===kind&&state.resources.every(x=>r.links.some(l=>l.label===x))))state.resources=[];
    render();
  }
  $('.kinds').onclick=e=>{
    const btn=e.target.closest('button');
    if(btn)chooseKind(btn.dataset.kind);
  };
  $('.counts').onclick=e=>{
    const btn=e.target.closest('button');
    if(!btn)return;
    state=defaults();
    query.value='';
    state.kind=btn.dataset.count;
    render();
    $('#archive').scrollIntoView();
  };
  savedButton.onclick=()=>{
    const wasSaved=state.saved;
    state=defaults();
    state.saved=!wasSaved;
    if(state.saved)state.kind='all';
    query.value='';
    render();
  };
  $('#reset').onclick=$('.empty button').onclick=reset;
  query.oninput=()=>{state.q=query.value;render();};
  $('#clear-search').onclick=()=>{query.value='';query.oninput();query.focus();};
  // Menus use regular focusable buttons so Tab and screen-reader navigation work.
  function closePopup(returnFocus=false){
    if(!popup)return;
    const btn=$('button',popup);
    $('.popup',popup).hidden=true;
    expanded(btn,false);
    popup=null;
    if(returnFocus)btn.focus({preventScroll:true});
  }
  function applyProject(key,fromPaper=false){
    if(modal.open)modal.close();
    closePopup(true);
    if(fromPaper){
      state=defaults();
      query.value='';
    }
    state.project=key;
    render();
    if(fromPaper)$('#archive').scrollIntoView();
  }
  function grantChoices(menu){
    const needle=fold(projectSearch.value);
    const pool=records.filter(r=>isPaper(r)&&matches(r,'project'));
    const available=projects.map(p=>({...p,n:pool.filter(r=>matchesGrant(r,p.id)).length}))
      .filter(p=>(p.n||state.project===p.id)&&needle.split(' ').every(w=>p.key.includes(w)))
      .sort((a,b)=>b.n-a.n||a.label.localeCompare(b.label));
    menu.replaceChildren();
    function option(key,label,n,id){
      const btn=element('button',''),desc=element('span',label);
      if(id&&label!==id)desc.append(element('small',id));
      pressed(btn,key===state.project);
      btn.append(desc,key===state.project?svg('check'):element('small',n));
      btn.onclick=()=>applyProject(key);
      menu.append(btn);
    }
    if(!needle){
      option('','All projects',pool.length);
      for(const [k,v] of Object.entries(special))option(k,v,pool.filter(r=>matchesGrant(r,k)).length);
    }
    for(const p of available)option(p.id,p.label,p.n,p.id);
    if(!menu.children.length)menu.append(element('p','No matching projects'));
    menu.scrollTop=0;
  }
  projectSearch.oninput=()=>choices('project');
  projectSearch.onkeydown=e=>{
    if(e.key==='Enter'&&!e.isComposing)$('#project-options .choices button')?.click();
  };
  function showFunding(r){
    const box=$('.funding-details',modal);
    box.replaceChildren();box.hidden=!isPaper(r);
    if(box.hidden)return;
    const title=element('h3','Funding acknowledgments');
    box.append(title);
    if(!r.grants.length){
      box.append(element('p','Funding information has not been recorded for this paper.'));
      return;
    }
    const sources=new Set();
    for(const grant of r.grants){
      const p=projectMap.get(grant.project);
      const line=element('div',''),desc=element('div','');
      const btn=element('button',p.label);
      btn.title='See papers for this project';
      btn.onclick=()=>applyProject(p.id,true);
      const fields=[grant.printed||p.id,p.agency,p.name].filter((x,i,a)=>x&&x!==p.label&&a.indexOf(x)===i);
      desc.append(btn,element('small',fields.join(' · ')));
      const val=element('strong',grant.share===null?'Not specified':grant.share+'%');
      if(grant.share===null)val.className='unspecified';
      line.append(desc,val);
      if(grant.source)sources.add(grant.source);
      box.append(line);
    }
    const refs=element('div','');
    refs.className='origins';
    for(const source of sources){
      const a=element('a',source.includes('api.crossref.org')?'Crossref funding record':source.includes('api.openalex.org')?'OpenAlex funding record':'Paper source');
      a.href=source;a.target='_blank';a.rel='noopener noreferrer';
      refs.append(a);
    }
    box.append(refs);
  }
  function choices(type){
    const menu=$('#'+type+'-options .choices');
    if(type==='project'){grantChoices(menu);return;}
    const sort=type==='sort', list=sort?['Newest first','Oldest first']:type==='year'?years:venues;
    const needle=type==='venue'?fold(venueSearch.value):'';
    const counts=new Map();
    let total=0;
    if(!sort)for(const r of records)if(matches(r,type)){
      const value=String(r[type]);
      counts.set(value,(counts.get(value)||0)+1);
      total++;
    }
    menu.replaceChildren();
    function choice(key,name,n,selected){
      const b=element('button',name);
      pressed(b,selected);
      if(selected)b.append(svg('check'));
      else if(n!=null)b.append(element('small',n));
      b.onclick=()=>{
        if(sort)state.oldest=key;
        else state[type]=key;
        closePopup(true);
        render();
      };
      menu.append(b);
    }
    if(!sort&&!needle)choice('','All '+type+'s',total,!state[type]);
    for(const [i,value] of list.entries()){
      if(sort)choice(Boolean(i),value,null,state.oldest===Boolean(i));
      else if((counts.has(value)||state[type]===value)&&fold(value).includes(needle))choice(value,value,counts.get(value),state[type]===value);
    }
    if(!menu.children.length)menu.append(element('p','No matching venues'));
    menu.scrollTop=0;
  }
  function openMenu(pick){
    if(popup===pick){closePopup();return;}
    closePopup();
    popup=pick;
    const box=$('.popup',pick), trigger=$('button',pick), type=trigger.id.split('-')[0];
    if(type==='filter'){
      for(const opt of collection.options){
        const sample=records.find(r=>r.section===opt.value);
        opt.hidden=!!sample&&state.kind!=='all'&&state.kind!==category(sample);
      }
      typePick.value=state.type;
      rolePick.value=state.role;
      collection.value=state.section;
      mats.forEach(b=>b.checked=state.resources.includes(b.value));
    } else {
      venueSearch.value=projectSearch.value='';
      choices(type);
    }
    box.hidden=false;
    expanded(trigger,true);
    const rect=trigger.getBoundingClientRect();
    box.classList.remove('above');
    if(type==='filter')box.style.maxHeight='';
    const need=box.offsetHeight+20;
    const above=rect.top>need && innerHeight-rect.bottom<need;
    box.classList.toggle('above',above);
    if(!above&&innerHeight-rect.bottom<need){
      const shift=Math.min(rect.top-18,need-(innerHeight-rect.bottom));
      if(shift>0)window.scrollBy({top:shift,behavior:'instant'});
    }
    if(['venue','project'].includes(type)&&matchMedia('(pointer:fine)').matches)(type==='venue'?venueSearch:projectSearch).focus({preventScroll:true});
  }
  for(const pick of all('.pick'))$('button',pick).onclick=()=>openMenu(pick);
  venueSearch.oninput=()=>choices('venue');
  venueSearch.onkeydown=e=>{
    if(e.key==='Enter'&&!e.isComposing)$('#venue-options .choices button')?.click();
  };
  $('#reset-more').onclick=()=>{
    typePick.value=rolePick.value=collection.value='';
    mats.forEach(m=>m.checked=false);
    state.role=state.type=state.section='';state.resources=[];
    render();
  };
  typePick.onchange=()=>{
    const selected=records.find(r=>r.section===collection.value);
    if(selected&&typePick.value&&selected.kind!==typePick.value)collection.value='';
  };
  collection.onchange=()=>{
    const selected=records.find(r=>r.section===collection.value);
    if(selected&&selected.kind!==typePick.value)typePick.value='';
  };
  $('#apply-filters').onclick=()=>{
    state.section=collection.value;
    state.role=rolePick.value;
    state.type=typePick.value;
    if(state.section){
      const chosen=records.find(r=>r.section===state.section);
      state.kind=category(chosen);
      if(chosen.kind!==state.type)state.type='';
      if(!isPaper(chosen)){state.role=state.project='';state.flagship=false;}
    }
    state.resources=mats.filter(x=>x.checked).map(x=>x.value);
    closePopup(true);
    render();
  };
  function toggleNav(open){
    $('#main-nav').classList.toggle('open',open);
    expanded(menu,open);
  }
  menu.onclick=()=>toggleNav(!$('#main-nav').classList.contains('open'));
  document.addEventListener('click',e=>{
    if(popup&&!popup.contains(e.target)&&!e.target.closest('.pick'))closePopup();
    if(!menu.contains(e.target))toggleNav(false);
  });
  document.addEventListener('focusin',e=>{
    if(popup&&!popup.contains(e.target))closePopup();
    if(!e.target.closest('header'))toggleNav(false);
  });
  document.addEventListener('keydown',e=>{
    if(e.defaultPrevented||e.isComposing||e.metaKey||e.ctrlKey||e.altKey||$('dialog[open]'))return;
    if(e.key==='Escape'){
      if(popup){e.preventDefault();closePopup(true);}
      else if($('#main-nav.open')){toggleNav(false);menu.focus();}
      else if(document.activeElement===query){query.blur();}
    }
    if(e.key==='/'&&!e.target.closest('input,select,textarea')){
      e.preventDefault();closePopup();query.focus();query.select();
    }
    if(popup&&(e.key==='ArrowDown'||e.key==='ArrowUp')){
      const buttons=all('.choices button',popup);
      if(!buttons.length)return;
      e.preventDefault();
      const idx=buttons.indexOf(document.activeElement);
      buttons[idx<0?(e.key==='ArrowUp'?buttons.length-1:0):(idx+buttons.length+(e.key==='ArrowUp'? -1:1))%buttons.length].focus();
    }
  });
  const theme=$('#theme');
  function setTheme(dark){
    document.documentElement.dataset.theme=dark?'dark':'light';
    theme.title='Switch to '+(dark?'light':'dark')+' mode';
    theme.setAttribute('aria-label',theme.title);
  }
  setTheme(document.documentElement.dataset.theme==='dark');
  theme.onclick=()=>{setTheme(document.documentElement.dataset.theme!=='dark');store('theme',document.documentElement.dataset.theme);};
  const floatLink=$('.to-top');
  function checkScroll(){floatLink.hidden=scrollY<innerHeight*.88;}
  addEventListener('scroll',checkScroll,{passive:true});
  checkScroll();

  // Bookmarks stay on this device.
  function bookmarkState(r,button){
    const on=saved.has(r.id);
    pressed(button,on);
    const label=on?'Remove from saved':'Save publication';
    button.title=label;
    button.setAttribute('aria-label',label);
    if($('span',button))$('span',button).textContent=on?'Saved':'Save';
  }
  function bookmark(r){
    const on=saved.has(r.id);
    if(on)saved.delete(r.id);else saved.add(r.id);
    const persistent=store('saved',JSON.stringify([...saved]));
    bookmarkState(r,$('.bookmark',r.row));
    if(modal.open)bookmarkState(r,$('.bookmark',modal));
    if(state.saved)render({expand:false});
    else{
      $('b',savedButton).textContent=saved.size;
      $('b',savedButton).hidden=!saved.size;
    }
    if(!modal.open)announce(on?'Removed from saved':persistent?'Saved in this browser':'Saved for this session');
  }
  function syncSaved(){
    for(const r of records)bookmarkState(r,$('.bookmark',r.row));
    if(modal.open)bookmarkState(focused,$('.bookmark',modal));
  }
  addEventListener('storage',e=>{
    if(e.key==='dslab.saved'){
      loadSaved();syncSaved();render({expand:false});
    }
  });
  // Publication detail and export.
  const entry=$('#entry'), copyCite=$('#copy-cite'), copyLink=$('#copy-link');
  function updateCitation(){
    all('[data-format]').forEach(b=>pressed(b,b.dataset.format===format));
    entry.textContent=window.Citations[format](focused);
    entry.classList.toggle('plain',format==='text');
    entry.scrollTop=0;
    $('#download-bib').hidden=format!=='bibtex';
    $('span',copyCite).textContent=format==='bibtex'?'Copy BibTeX':'Copy citation';
  }
  function permalink(r){return location.href.split('#')[0]+'#'+r.id;}
  function details(r,cite=false){
    if(!r)return;
    focused=r;
    if(cite)format='bibtex';
    const info=$('.paper-info',modal);
    info.replaceChildren($('.venue',r.row).firstElementChild.cloneNode(true),element('span',r.year+' · '+collections.get(r.section)));
    showFunding(r);
    $('#paper-title').textContent=r.title;
    $('.authors',modal).textContent=r.authors;
    $('.authors',modal).hidden=!r.authors;
    const authorsNote=$('.verified-role',modal);
    const proof=funding.credits[r.id];
    $('.details',modal).textContent=proof?r.details.replace(/ *\((Co-)?Corresponding Author\)/gi,''):r.details;
    authorsNote.hidden=!proof;
    if(proof){
      const source=proof.source?element('a','Source'):'';
      if(source){source.href=proof.source;source.rel='noopener noreferrer';source.target='_blank';}
      authorsNote.replaceChildren(element('strong',proof.names.length>1?'Co-corresponding authors':'Corresponding author'),document.createTextNode(' '+proof.names.join(' and ')+' '),source);
    }
    const links=$('.resources',modal);
    links.replaceChildren(...all('.resources a',r.row).map(a=>a.cloneNode(true)));
    bookmarkState(r,$('.bookmark',modal));
    updateCitation();
    if(!modal.open)modal.showModal();
    modal.scrollTop=cite && modal.scrollHeight>modal.clientHeight?modal.scrollHeight:0;
    try{history.replaceState(null,'',permalink(r));}catch{}
  }
  modal.addEventListener('cancel',syncFilters);
  modal.addEventListener('close',()=>{if(!modal.open)syncFilters();});
  for(const dlg of [modal,insights]){
    $('[data-close]',dlg).onclick=()=>dlg.close();
    dlg.addEventListener('click',e=>{
      if(e.target!==dlg)return;
      const rect=dlg.getBoundingClientRect();
      if(e.clientX<rect.left||e.clientX>rect.right||e.clientY<rect.top||e.clientY>rect.bottom)dlg.close();
    });
  }
  all('[data-format]').forEach(b=>b.onclick=()=>{format=b.dataset.format;updateCitation();});
  $('.bookmark',modal).onclick=()=>bookmark(focused);
  $('#results').onclick=e=>{
    const grant=e.target.closest('[data-grant]');
    if(grant){applyProject(grant.dataset.grant,true);return;}
    const label=e.target.closest('.year-label');
    if(label){setExpanded(label.closest('.group'),label.getAttribute('aria-expanded')!=='true');return;}
    const row=e.target.closest('.row');
    if(!row||e.target.closest('.resources'))return;
    const r=byId.get(row.id);
    if(e.target.closest('.bookmark'))bookmark(r);
    else if(e.target.closest('h3 a,.cite')&&!e.metaKey&&!e.ctrlKey&&!e.shiftKey){
      e.preventDefault();details(r,!!e.target.closest('.cite'));
    }
  };
  async function copy(value,btn){
    let copied=false;
    try{await navigator.clipboard.writeText(value);copied=true;}catch{
      const area=element('textarea',value);
      area.style.cssText='position:fixed;top:0;left:0;opacity:0';
      modal.append(area);
      area.focus();area.select();
      try{copied=document.execCommand('copy');}catch{}
      area.remove();
      btn.focus({preventScroll:true});
    }
    if(!copied){
      if(btn===copyLink)prompt('Copy publication link',value);
      else{
        const range=document.createRange();
        range.selectNodeContents(entry);
        const selection=window.getSelection();
        selection.removeAllRanges();selection.addRange(range);
        $('span',copyCite).textContent='Select Copy from your browser';
      }
      return;
    }
    const caption=$('span',btn)||btn;
    clearTimeout(btn.resetTimer);
    if(btn===copyLink)caption.replaceChildren(svg('check'),'Copied');
    else caption.textContent='Copied';
    btn.resetTimer=setTimeout(()=>{
      if(btn===copyLink)caption.replaceChildren(svg('link'),'Copy link');
      else caption.textContent=format==='bibtex'?'Copy BibTeX':'Copy citation';
    },1700);
  }
  copyCite.onclick=()=>copy(entry.textContent,copyCite);
  copyLink.onclick=()=>copy(permalink(focused),copyLink);
  $('#download-bib').onclick=()=>{
    const file = new Blob([window.Citations.bibtex(focused)+'\n'],{type:'application/x-bibtex;charset=utf-8'});
    const a=document.createElement('a');
    a.href=URL.createObjectURL(file);
    a.download='dslab-'+focused.year+'-'+focused.id+'.bib';
    modal.append(a);a.click();a.remove();
    setTimeout(()=>URL.revokeObjectURL(a.href),1500);
  };
  // Selected years from the lab's Group highlights.
  function showHighlight(year=''){
    insights.close();
    state=defaults();
    state.flagship=true;
    state.year=String(year);
    query.value='';
    render();
    $('#archive').scrollIntoView();
  }
  const bars=[2024,2021,2020].map(year=>{
    const counts=flagship.map(v=>records.filter(r=>r.year===year&&isPaper(r)&&r.venue===v).length);
    return {year,counts,n:counts.reduce((a,b)=>a+b,0)};
  });
  const max=Math.max(...bars.map(b=>b.n),1);
  for(const {year,counts,n} of bars){
    const btn=element('button',year);
    const title=year+' · '+counts.map((v,i)=>v+' '+flagship[i]).join(', ');
    btn.setAttribute('aria-label',title);btn.title=title;
    const track=element('span','');
    track.className='bars';
    for(const v of counts){
      const bar=element('i',v);
      bar.style.width=v/max*100+'%';
      track.append(bar);
    }
    btn.append(track,element('span',n));
    btn.onclick=()=>showHighlight(year);
    $('.chart').append(btn);
  }
  $('#highlights').onclick=()=>{insights.showModal();insights.scrollTop=0;};
  $('#all-flagship').onclick=()=>showHighlight();
  function route(){
    const hash=location.hash.slice(1);
    const r=byId.get(hash);
    if(r){
      if(r.row.hidden){state=defaults();state.kind=category(r);query.value='';render({sync:false});}
      details(r);
    }else{
      if(modal.open)modal.close();
      if(['top','archive'].includes(hash))return;
      loadFilters();
      if(hash && collections.has(hash)){
        state.section=hash;
        const found=records.find(r=>r.section===hash);
        state.kind=category(found);
      }
      render({sync:false});
      if(hash==='group-highlights'||hash==='notice-for-undergrads')insights.showModal();
    }
  }
  syncSaved();
  render({sync:false});
  route();
  addEventListener('hashchange',route);
})();
