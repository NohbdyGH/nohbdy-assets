// The device library lives in this frame. The campaign and its save slots stay in the parent story.
const campaign=parent.obGame;
function launchStory(id){

  if(!parent.SugarCube?.State||!parent.Obscura){
    if(!document.querySelector('.waiting'))root.append(Object.assign(document.createElement('progress'),{className:'waiting'}));
    setTimeout(()=>launchStory(id),100);return;
  }
  root.querySelector('.waiting')?.remove();
  campaign.run('obf-'+id);
}
function offlineSaves(){
  if(!db.lives.length)return launchStory('saves');
  library();
  root.querySelector('.paper h1').after(Object.assign(document.createElement('button'),{textContent:'Redwater saves',onclick:()=>launchStory('saves')}));
}
window.openCurrentHub=function(){
  window.nextTemplate=null;
  leaveRoom();box.close();atmosphere();
  const play=[['Continue',()=>campaign.hasSave()?launchStory('continue'):loadLife(db.last||0)],['Start a Life',()=>{window.nextTemplate=null;launchStory('new')}],['Saved Lives',offlineSaves],['Characters',characters]];
  const worldsMenu=[['Explore Worlds',()=>worlds()],['My Worlds',manage],['Create a World',()=>editor()],['Multiplayer',multiplayer]];
  const column=(heading,rows)=>'<div><h3>'+heading+'</h3>'+rows.map(([label],i)=>'<button style="--i:'+i+'">'+label+'</button>').join('')+'</div>';
  root.innerHTML='<section class="mainMenu"><div class="portrait" role="img" aria-label="Lily"></div><div class="menuList"><h1 aria-label="Obscura by Nohbdy"></h1><nav aria-label="Main menu">'+column('Play',play)+column('Worlds',worldsMenu)+'</nav><button class="globalRoom" onclick="chatRoom()">Chatroom</button><div class="utilities">'+utility('Account','accountPage()','Person')+utility('Journal','logs()','Book')+utility('Settings','settings()','Tune')+utility('Nohbdy Hub','hubInfo()','Home')+utility('Feedback','feedback()','Talk')+utility('Title screen','opening()','Exit')+'</div></div></section>';
  const buttons=root.querySelectorAll('nav button');
  [...play,...worldsMenu].forEach(([,action],i)=>buttons[i].onclick=action);
  const refresh=()=>{buttons[0].disabled=!(db.lives.length||campaign?.hasSave());if(!parent.Obscura&&buttons[0].isConnected)setTimeout(refresh,300)};
  refresh();
  root.querySelector('.portrait').style.backgroundImage='url('+balcony+')';
  const screen=document.createElement('button');
  screen.setAttribute('aria-label','Fullscreen');
  screen.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M3 9V3h6M15 3h6v6M21 15v6h-6M9 21H3v-6"/></svg>';
  screen.onclick=async()=>{
    try{
      if(plugin('toggleScreen'))return plugin('toggleScreen')();
      const doc=parent.document;
      if(doc.fullscreenElement)await doc.exitFullscreen();else await doc.documentElement.requestFullscreen();
    }catch{modal('Fullscreen','This browser does not allow fullscreen here.')}
  };
  root.querySelector('.utilities').lastElementChild.before(screen);
  menuHelp();window.scrollTo(0,0);
};
const firstCover=opening;
opening=function(intro=false){
  firstCover(intro);
  root.querySelector('.dock small').textContent='By entering, you confirm you’re 18 or older. This game contains adult content.';
  const b=root.querySelector('.dock button');
  b.onclick=()=>{
    if(db.still||matchMedia('(prefers-reduced-motion: reduce)').matches)return enterHub();
    b.disabled=true;
    root.querySelector('.splash').animate([{opacity:1},{opacity:0,transform:'scale(1.018)'}],{duration:320,easing:'ease-in',fill:'forwards'}).onfinish=enterHub;
  };
};
opening(true);
function hubInfo(){modal('Nohbdy Hub','<p>The Hub is online. You can open it in your browser when connected.</p>'+external('Open Nohbdy Hub','https://perchance.org/nohbdy','Home'))}
function syncReader(){
  const page=parent.document.documentElement;
  for(const [name,v] of Object.entries({size:(db.size||19)+'px',measure:(db.measure||69)+'ch',leading:(db.spacing||165)/100,font:db.plain?'system-ui,sans-serif':'Georgia,serif'}))page.style.setProperty('--ob-'+name,v);
  for(const k of ['plain','contrast','dense','flat','still','dimLights','hideArt'])page.classList.toggle('ob-'+k,!!db[k]);
}
const originalPrefs=applyPrefs;
applyPrefs=function(){originalPrefs();syncReader()};
syncReader();
function campaignSettings(){
  settings(true);
}
function addCampaignRules(){
  if(!root.querySelector('.prefs'))return;
  const nav=root.querySelector('.prefs nav');
  const back=buttonForStory('Resume life',()=>campaign.close());
  back.dataset.campaignBack='';root.querySelector('.prefFooter').prepend(back);
  for(const [label,key] of [['Difficulty','DifficultyOptions'],['World rules','StorylineOptions'],['Display','ColorOptions'],['Accessibility','AccessibilityOptions'],['Save rules','SaveOptions'],['Body terminology','BitsOptions'],['Detailed content','ContentOptions']]){
    const tab=buttonForStory(label,()=>{
      for(const b of nav.querySelectorAll('button'))b.setAttribute('aria-pressed',String(b===tab));
      const out=root.querySelector('#prefBody');
      const page=document.createElement('div');page.className='ob-rules';
      out.replaceChildren(page);
      campaign.rules(page,key);
      out.scrollTop=0;
    });
    nav.append(tab);
  }
}
function buttonForStory(text,action){
  return Object.assign(document.createElement('button'),{textContent:text,onclick:action});
}
// Game rules belong to the current SugarCube save, display choices to the device.
const readerSettings=settings;
settings=function(inCampaign=false){
  readerSettings();
  if(inCampaign||campaign.inLife()&&!root.querySelector('[onclick="play()"]')){addCampaignRules()}
  const nav=root.querySelector('.prefs nav'), out=root.querySelector('#prefBody');
  const page=parent.SugarCube, setup=page?.setup;
  if(!page?.State||!setup?.kink_content)return;
  const fields=['kinkcontent','kinkcontentaware','kinkcontentwarning','kinkcontentboost'];
  const modes=['Off','On','Notify','Warn','More often'];
  const state=()=>page.State.variables;
  const section=buttonForStory('Content',()=>{
    const v=state();
    nav.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b===section)));
    out.innerHTML='<h2>Content</h2><p>These rules apply to this Redwater life. Save the life to keep changes.</p>';
    for(const [k,info] of Object.entries(setup.kink_content)){
      if(k==='children')continue;
      const row=document.createElement('label');row.className='ob-setting';
      const name=document.createElement('span');
      name.textContent=({groping:'Unwanted touching',dubcon:'Pressure after refusal',anal:'Anal sex',feet:'Foot fetish'})[k]||info.name;
      const select=document.createElement('select');
      const active=fields.map(x=>v[x]?.includes(k));
      const selected=!active[0]?0:active[3]?4:active[2]?3:active[1]?2:1;
      modes.forEach((label,i)=>select.add(new Option(label,String(i),false,i===selected)));
      if(info.prereq&&!setup.ob_kinkcontent_has(info.prereq)){
        select.disabled=true;
        name.textContent+=' · Requires '+setup.kink_content[info.prereq].name;
      }
      select.onchange=()=>{
        const choice=Number(select.value), values=state();
        fields.forEach((key,i)=>{
          values[key]=(values[key]||[]).filter(x=>x!==k);
          if([choice!==0,choice===2||choice===3,choice===3,choice===4][i])values[key].push(k);
        });
        const pos=out.scrollTop;section.click();out.scrollTop=pos;
      };
      row.append(name,select);out.append(row);
    }
  });
  nav.append(section);
  if(typeof setup.ob_limit_set==='function'){
    const limits=buttonForStory('Boundaries',()=>{
      nav.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b===limits)));
      out.innerHTML='<h2>Boundaries</h2><p>Block these activities with every partner in this life.</p>';
      for(const [id,title] of [['oral','Oral sex'],['inside','Penetration'],['anal','Anal sex'],['toys','Sex toys'],['rough','Rough play'],['feet','Feet'],['watersports','Watersports']]){
        const row=document.createElement('label');row.className='switchLine';
        const field=document.createElement('input');field.type='checkbox';field.checked=setup.ob_limits_for().includes(id);
        field.onchange=()=>{setup.ob_limit_set(id,field.checked);field.checked=setup.ob_limits_for().includes(id)};
        row.append(title,field);out.append(row);
      }
    });
    nav.append(limits);
  }
};
worldList=function(owned=false){
  const red=tile('Redwater College','City of Redwater · Campus & downtown',cityUrl,"launchStory('new')");
  const own=db.worlds.map((w,i)=>i?tile(w.name,w.places.length+' places · '+w.people.length+' residents',artFor(w),'worlds('+i+')'):'').join('');
  if(owned)return (own?'<div class="posters">'+own+'</div>':'<p>You haven’t created any worlds yet.</p>')+mainBtn('Create a world','editor()','Plus');
  return '<div class="split"><h3>Choose a world</h3>'+btn('Build a world','editor()','Plus','quiet')+'</div><div class="posters">'+red+own+'</div>';
};
window.localDistricts=()=>db.worlds.slice(1);
window.storeDistrictDraft=function(draft){
  const copy=structuredClone(draft);
  const names=new Set(db.worlds.map(w=>w.name.trim().toLowerCase()));
  const base=copy.name.slice(0,45);
  copy.name=base;
  for(let i=2;names.has(copy.name.toLowerCase());i++){
    const suffix=' ('+i+')';
    copy.name=base.slice(0,45-suffix.length)+suffix;
  }
  db.worlds.push(copy);
  save();
  if(temporary){db.worlds.pop();return null}
  return copy.name;
};

box.addEventListener('close',()=>{if(!box.open&&socket&&!shared)leaveRoom()});
function dismissPage(){
 if(root.querySelector('.prefs')&&root.querySelector('[onclick="play()"]'))return play();
 if(root.querySelector('.prefs')&&root.querySelector('[data-campaign-back]'))return campaign.close();
 enterHub();
}
document.addEventListener('click',e=>{
 if(e.target===box){
   const r=box.getBoundingClientRect();
   if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)box.close();
 }else if(!box.open&&e.target.matches('.workspace'))dismissPage();
});
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&!box.open&&root.querySelector('.workspace')&&!e.defaultPrevented)dismissPage();
});
