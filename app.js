const $=id=>document.getElementById(id), cfg=window.CONFIG;
const sb=window.supabase&&cfg.url.startsWith('https://')?supabase.createClient(cfg.url,cfg.key):null;
const key=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const date=k=>new Date(k+'T12:00'), today=()=>key(new Date());
const shift=(k,n)=>{const d=date(k);d.setDate(d.getDate()+n);return key(d)};
const fmt=(k,o)=>date(k).toLocaleDateString(window.LOCALE||'en-GB',o);
const el=(tag,props,...kids)=>{const n=Object.assign(document.createElement(tag),props);n.append(...kids);return n};
let uid=null,items={},sel=today(),month=sel.slice(0,7),shown=20,running,again,timer,channel;
const status=s=>$('status').textContent=s;
const persist=()=>{try{localStorage.setItem('mp:'+uid,JSON.stringify(items))}catch(e){status('Device storage is full')}};
const later=()=>{clearTimeout(timer);timer=setTimeout(sync,500)};
function put(kind,id,data,deleted=false){
 items[id]={id,kind,data,deleted,updated_at:Math.max(Date.now(),(items[id]?.updated_at||0)+1),dirty:true};
 persist();render();later();
}
const drop=r=>put(r.kind,r.id,r.data,true);
const all=k=>Object.values(items).filter(r=>r.kind===k&&!r.deleted);
const get=id=>items[id]&&!items[id].deleted?items[id]:null;

/* Sync: push local changes, then pull. Newest change wins. */
async function once(){
 const u=uid,dirty=Object.values(items).filter(r=>r.dirty);
 if(dirty.length){
  const {error}=await sb.from('items').upsert(dirty.map(({dirty,...r})=>({...r,user_id:u})));
  if(error)throw error;if(u!==uid)return;
  dirty.forEach(r=>delete r.dirty);
 }
 for(let i=0;;i+=1000){
  const {data,error}=await sb.from('items').select('id,kind,data,deleted,updated_at').order('id').range(i,i+999);
  if(error)throw error;if(u!==uid)return;
  data.forEach(r=>{const l=items[r.id];if(!l||!l.dirty||r.updated_at>l.updated_at)items[r.id]=r});
  if(data.length<1000)break;
 }
 persist();render();status('Synced');
}
function sync(){
 if(!uid||!sb)return Promise.resolve();
 again=true;
 return running||=(async()=>{
  try{while(again&&uid){again=false;await once()}}
  catch(e){status(navigator.onLine?'Sync failed: '+e.message:'Offline. Changes are saved here')}
  finally{running=null}
 })();
}

/* Tasks */
function occurs(t,k){
 const d=t.data;if(k<d.date||(d.end&&k>d.end))return false;
 if(!d.repeat)return k===d.date;
 if(d.repeat==='daily')return true;
 const a=date(d.date),b=date(k);
 if(d.repeat==='weekly')return a.getDay()===b.getDay();
 return b.getDate()===Math.min(a.getDate(),new Date(b.getFullYear(),b.getMonth()+1,0).getDate());
}
const on=k=>all('task').filter(t=>occurs(t,k));
const isDone=(t,k)=>!!get(t.id+'_'+k);
const rate=days=>{let n=0,d=0;days.forEach(k=>on(k).forEach(t=>{n++;if(isDone(t,k))d++}));return n?Math.round(d/n*100):0};
function removeTask(t){
 if(t.data.repeat&&sel>t.data.date)return put('task',t.id,{...t.data,end:shift(sel,-1)});
 const c=get(t.id+'_'+sel);if(c)drop(c);drop(t);
}

function options(select,first){
 const list=[['',first],...all('cat').map(c=>[c.id,c.data.name])],sig=JSON.stringify(list);
 if(select.dataset.sig===sig)return;
 const v=select.value;select.dataset.sig=sig;
 select.replaceChildren(...list.map(([value,text])=>new Option(text,value)));
 select.value=list.some(x=>x[0]===v)?v:'';
}
const bar=(value,max,label)=>{
 const meter=el('div',{className:'meter goal-meter',role:'progressbar',ariaLabel:label});
 meter.setAttribute('aria-valuemin','0');meter.setAttribute('aria-valuemax',String(max));meter.setAttribute('aria-valuenow',String(value));
 const i=el('i');i.style.width=(max?Math.min(100,value/max*100):0)+'%';meter.append(i);return meter;
};
function ask(text){
 const box=el('dialog',{className:'confirm'}),form=el('form',{method:'dialog'},
  el('div',{className:'trash',textContent:'🗑️',ariaHidden:'true'}),el('h2',{textContent:'Confirm deleting'}),el('p',{textContent:text}),
  el('button',{value:'no',textContent:'Cancel',autofocus:true}),el('button',{value:'yes',className:'danger',textContent:'Delete'}));
 box.append(form);document.body.append(box);box.showModal();
 return new Promise(done=>box.onclose=()=>{box.remove();done(box.returnValue==='yes')});
}
const delBtn=(label,onclick,text=label+'?')=>el('button',{type:'button',className:'x',textContent:'×',ariaLabel:label,onclick:async()=>{if(await ask(text))onclick()}});
const empty=text=>el('li',{className:'mute',textContent:text});
const fill=(id,rows,text)=>$(id).replaceChildren(...(rows.length?rows:[empty(text)]));

function renderList(){
 fill('list',on(sel).sort((a,b)=>a.data.created-b.data.created).map(t=>{
  const done=isDone(t,sel),cat=get(t.data.cat);
  const box=el('input',{type:'checkbox',checked:done,ariaLabel:done?'Mark '+t.data.title+' as not done':'Mark '+t.data.title+' complete',onchange:()=>put('check',t.id+'_'+sel,{task:t.id,date:sel,title:t.data.title,cat:t.data.cat},!box.checked)});
  const name=el('input',{type:'text',value:t.data.title,maxLength:200,ariaLabel:'Task name',onkeydown:e=>{if(e.key==='Enter')e.target.blur()},onchange:()=>{const v=name.value.trim();v?put('task',t.id,{...items[t.id].data,title:v}):name.value=t.data.title}});
  const li=el('li',{className:done?'done':''},el('label',{className:'task-check'},box,el('span',{textContent:done?'Done':'Complete'})),name,el('small',{className:'task-repeat',textContent:t.data.repeat||''}),delBtn('Delete '+t.data.title,()=>removeTask(t),t.data.repeat?'Stop repeating “'+t.data.title+'” from this day?':'Delete “'+t.data.title+'”?'));
  li.style.borderLeftColor=cat?cat.data.color:'transparent';return li;
 }),'No tasks for this day yet. Add one action above to get started.');
}
function render(){
 if(!uid)return;
 options($('cat'),'No category');
 const now=today(),a=on(sel),n=a.filter(t=>isDone(t,sel)).length;
 $('day').textContent=sel===now?'Today':fmt(sel,{weekday:'short',day:'numeric',month:'short'});
 $('jump').value=sel;$('today').hidden=sel===now;
 $('task-progress').hidden=!a.length;
 $('meter').style.width=rate([sel])+'%';$('count').textContent=n+' of '+a.length+' complete';
 $('task-meter').setAttribute('aria-valuemin','0');$('task-meter').setAttribute('aria-valuemax',String(a.length||1));$('task-meter').setAttribute('aria-valuenow',String(n));
 if(!document.activeElement?.matches('#list input[type=text]'))renderList();

 const first=date(month+'-01'),len=new Date(first.getFullYear(),first.getMonth()+1,0).getDate();
 $('month').textContent=fmt(month+'-01',{month:'long',year:'numeric'});
 $('cal').replaceChildren(...Array.from({length:7},(_,i)=>el('small',{textContent:fmt(shift('2024-01-01',i),{weekday:'short'})})),
  ...Array.from({length:(first.getDay()+6)%7},()=>el('span')),
  ...Array.from({length:len},(_,i)=>{
   const k=month+'-'+String(i+1).padStart(2,'0'),t=on(k),p=rate([k]);
   const b=el('button',{textContent:i+1,className:[t.length&&'has',k===now&&'today',k===sel&&'sel'].filter(Boolean).join(' '),ariaLabel:fmt(k,{day:'numeric',month:'long'})+', '+t.length+' tasks, '+p+'% done',onclick:()=>{tab('tasks');go(k)}});
   b.style.setProperty('--p',p+'%');return b}));

 const checks=all('check').sort((x,y)=>y.data.date.localeCompare(x.data.date));
 fill('goals-list',all('goal').sort((a,b)=>!!a.data.done-!!b.data.done||(a.data.due||'9').localeCompare(b.data.due||'9')).map(g=>{
  const d=g.data,left=d.due?Math.round((date(d.due)-date(now))/864e5):null;
  const note=d.done?'Done':left===null?'No date':(left<0?'Late: was due ':'By ')+fmt(d.due,{day:'numeric',month:'short',year:'numeric'});
  const box=el('input',{type:'checkbox',checked:!!d.done,ariaLabel:'Mark goal done: '+d.title,onchange:()=>put('goal',g.id,{...d,done:box.checked})});
  return el('li',{className:d.done?'done':''},el('label',{},box),el('span',{className:'grow'},el('b',{textContent:d.title}),el('br',{}),el('small',{textContent:note})),delBtn('Delete goal: '+d.title,()=>drop(g)));
 }),'No goals yet. Add your first one above.');
 fill('cats',all('cat').map(c=>{
  const dot=el('span',{className:'dot'});dot.style.background=c.data.color;
  return el('li',{},dot,el('span',{className:'grow',textContent:c.data.name}),delBtn('Delete category '+c.data.name,()=>drop(c)));
 }),'No categories yet.');

 const days=new Set(checks.map(c=>c.data.date));
 let d=days.has(now)?now:shift(now,-1),streak=0;while(days.has(d)){streak++;d=shift(d,-1)}
 if(!$('streak-note'))$('day').after(el('small',{id:'streak-note'}));
 $('streak-note').textContent=streak+' day streak';
 const week=Array.from({length:7},(_,i)=>shift(now,i-6));
 const flame=document.createElementNS('http://www.w3.org/2000/svg','svg');
 flame.setAttribute('viewBox','0 0 24 24');flame.setAttribute('aria-hidden','true');
 flame.setAttribute('class','streak-flame'+(streak?' active':''));
 const flamePath=document.createElementNS('http://www.w3.org/2000/svg','path');
 flamePath.setAttribute('d','M12 22a7.5 7.5 0 0 0 7.5-7.4c0-3.4-1.9-6.6-5.4-10.3.2 2.9-1 4.3-2.3 5.3-.1-2.2-.9-4.3-2.7-6.4C8.5 6.5 4.5 10 4.5 14.6A7.5 7.5 0 0 0 12 22Z');
 flame.append(flamePath);
 const streakStat=el('div',{className:'streak-stat'},el('div',{className:'streak-value'},el('span',{className:'big',textContent:streak}),flame),el('small',{textContent:'day streak'}));
 $('stats').replaceChildren(streakStat,...[[rate(week)+'%','this week'],[checks.length,'tasks done']].map(([v,l])=>el('div',{},el('span',{className:'big',textContent:v}),el('small',{textContent:l}))));
 $('bars').replaceChildren(...week.map(k=>{const i=el('i');i.style.height=rate([k])+'%';return el('div',{},el('div',{className:'bar'},i),el('small',{textContent:fmt(k,{weekday:'narrow'})}))}));
 fill('history',checks.slice(0,shown).map(c=>el('li',{},el('span',{className:'grow',textContent:get(c.data.task)?.data.title||c.data.title}),el('small',{textContent:fmt(c.data.date,{day:'numeric',month:'short',year:'numeric'})}))),'Finished tasks appear here.');
 $('more').hidden=checks.length<=shown;
}

/* Navigation and forms */
function tab(v){
 document.querySelectorAll('.view').forEach(s=>s.classList.toggle('on',s.id===v));
 document.querySelectorAll('nav button').forEach(b=>b.setAttribute('aria-current',b.dataset.v===v));
 scrollTo(0,0);
}
document.querySelectorAll('nav button').forEach(b=>b.onclick=()=>tab(b.dataset.v));
const go=k=>{document.activeElement?.blur();sel=k;month=k.slice(0,7);render()};
$('prev').onclick=()=>go(shift(sel,-1));$('next').onclick=()=>go(shift(sel,1));$('today').onclick=()=>go(today());
$('jump').onchange=e=>e.target.value&&go(e.target.value);
const turn=n=>{const d=date(month+'-01');d.setMonth(d.getMonth()+n);month=key(d).slice(0,7);render()};
$('pm').onclick=()=>turn(-1);$('nm').onclick=()=>turn(1);
$('more').onclick=()=>{shown+=50;render()};
const form=(id,field,save)=>$(id).onsubmit=e=>{e.preventDefault();const v=$(field).value.trim();if(!v)return;save(v,crypto.randomUUID());$(field).value=''};
form('add','new',(title,id)=>put('task',id,{title,date:sel,cat:$('cat').value,repeat:$('repeat').value,created:Date.now()}));
form('addcat','cname',(name,id)=>put('cat',id,{name,color:$('color').value}));
form('addgoal','gname',(title,id)=>put('goal',id,{title,due:$('gdue').value,done:false}));
$('gdue').value=(new Date().getFullYear()+(new Date().getMonth()===11?1:0))+'-12-31';

const setTheme=t=>{document.documentElement.dataset.theme=t;document.querySelector('meta[name="theme-color"]')?.setAttribute('content',t==='dark'?'#0a0840':'#f4f3ff');try{localStorage.setItem('mp:theme',t)}catch(e){}};
setTheme(localStorage.getItem('mp:theme')||'dark');
$('theme').onclick=()=>setTheme(document.documentElement.dataset.theme==='dark'?'light':'dark');
const setPalette=p=>{const palette=p==='woman'?'woman':'men';document.documentElement.dataset.palette=palette;$('palette').value=palette;try{localStorage.setItem('mp:palette',palette)}catch(e){}};
setPalette(localStorage.getItem('mp:palette')||'men');
$('palette').onchange=e=>setPalette(e.target.value);

const setSettingsOpen=open=>{
 $('settings-layer').hidden=!open;
 $('settings-toggle').setAttribute('aria-expanded',String(open));
 if(open)$('settings-profile').focus();
 else if(!$('app').hidden)$('settings-toggle').focus();
};
$('settings-toggle').onclick=()=>setSettingsOpen($('settings-layer').hidden);
$('settings-close').onclick=()=>setSettingsOpen(false);
$('settings-profile').onclick=()=>setSettingsOpen(false);
$('settings-backdrop').onclick=()=>setSettingsOpen(false);
document.addEventListener('keydown',e=>{
 if($('settings-layer').hidden)return;
 if(e.key==='Escape'){setSettingsOpen(false);return}
 if(e.key!=='Tab')return;
 const buttons=[...$('settings-menu').querySelectorAll('button:not(:disabled),a[href],select')],first=buttons[0],last=buttons[buttons.length-1];
 if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}
 else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}
});

/* Accounts */
function show(id){
 if(id===uid)return;
 uid=id;items={};shown=20;
 if(channel){sb.removeChannel(channel);channel=null}
 $('auth').hidden=!!id;$('app').hidden=$('nav').hidden=!id;
 if(!id){setSettingsOpen(false);return}
 localStorage.setItem('mp:uid',id);
 try{items=JSON.parse(localStorage.getItem('mp:'+id))||{}}catch(e){}
 go(today());sync();
 channel=sb.channel('items-'+id+'-'+Date.now()).on('postgres_changes',{event:'*',schema:'public',table:'items',filter:'user_id=eq.'+id},later).subscribe();
}
const msg=s=>$('msg').textContent=s;
document.querySelectorAll('[data-mode]').forEach(tabButton=>tabButton.onclick=()=>{
 const mode=tabButton.dataset.mode;
 document.querySelectorAll('[data-mode]').forEach(b=>b.setAttribute('aria-pressed',String(b===tabButton)));
 $('auth-go').value=mode;$('auth-go').textContent=mode==='register'?'Create account':'Log in';
 $('password').autocomplete=mode==='register'?'new-password':'current-password';
 msg('');
});
$('login').onsubmit=async e=>{
 e.preventDefault();if(!sb)return;
 const creds={email:$('email').value.trim(),password:$('password').value};
 msg('Please wait…');
 const {data,error}=e.submitter?.value==='register'?await sb.auth.signUp(creds):await sb.auth.signInWithPassword(creds);
 msg(error?error.message:data.session?'':'Check your email to confirm your account.');
 if(!error)$('password').value='';
};
$('out').onclick=async()=>{
 await sync();
 if(Object.values(items).some(r=>r.dirty)&&!confirm(T('Some changes aren’t synced and will be lost. Log out?')))return;
 const u=uid;await sb.auth.signOut({scope:'local'});
 localStorage.removeItem('mp:'+u);localStorage.removeItem('mp:uid');show(null);
};
if(!sb)msg('Setup needed: add your Supabase URL and key to config.js, then reload.');
else sb.auth.onAuthStateChange((event,session)=>setTimeout(()=>{
 if(session){show(session.user.id);later()}
 else if(event==='SIGNED_OUT'){localStorage.removeItem('mp:uid');show(null)}
 else if(!navigator.onLine)show(localStorage.getItem('mp:uid'));
}));
addEventListener('online',sync);
addEventListener('visibilitychange',()=>{if(!document.hidden&&uid){render();sync()}});
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
