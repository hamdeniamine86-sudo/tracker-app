/* Visual behaviour only. Data and sync stay in app.js. */
(()=>{
const views=[...document.querySelectorAll('.view')],buttons=document.querySelectorAll('#nav button');
const wide=matchMedia('(min-width:700px)'),calm=matchMedia('(prefers-reduced-motion:reduce)');
let current='tasks',lock=0;
const mark=v=>{current=v;buttons.forEach(b=>b.setAttribute('aria-current',b.dataset.v===v))};
tab=v=>{
 $('app').dataset.view=v;views.forEach(s=>s.classList.toggle('on',s.id===v));mark(v);lock=Date.now()+900;
 const behavior=calm.matches?'auto':'smooth';
 wide.matches?$(v).scrollIntoView({behavior}):scrollTo({top:0,behavior});
};
addEventListener('scroll',()=>{
 if(!wide.matches||Date.now()<lock)return;
 if(scrollY>0&&scrollY+innerHeight>=document.documentElement.scrollHeight-4)return mark(views[views.length-1].id);
 const marker=innerHeight*.38;
 const sections=views.filter(s=>s.getClientRects().length).map(s=>({id:s.id,rect:s.getBoundingClientRect()}));
 const active=sections.find(s=>s.rect.top<=marker&&s.rect.bottom>marker);
 if(active)return mark(active.id);
 const visible=sections.filter(s=>s.rect.bottom>0&&s.rect.top<innerHeight);
 if(!visible.length)return mark('tasks');
 visible.sort((a,b)=>{
  const distance=s=>marker<s.rect.top?s.rect.top-marker:marker-s.rect.bottom;
  return distance(a)-distance(b);
 });
 mark(visible[0].id);
},{passive:true});

function hero(){
 if(!uid)return;
 const now=today(),a=on(now),left=a.filter(t=>!isDone(t,now)).length,p=rate([now]),h=new Date().getHours();
 $('hello').textContent=h<12?'Good morning':h<18?'Good afternoon':'Good evening';
 $('summary').textContent=!a.length?'Nothing planned for today yet.':!left?'Everything for today is done.':left+(left===1?' task':' tasks')+' left today.';
 $('pct').textContent=p+'%';
 const size=a.length?Math.min(a.length,6):3,filled=Math.floor((a.length-left)/(a.length||1)*size);
 $('stack').replaceChildren(...Array.from({length:size},(_,i)=>el('i',{className:i<filled?'on':''})));$('ring').style.setProperty('--r',p);$('ring').classList.toggle('full',p===100);
}
const base=render;render=()=>{base();hero()};
$('quick').onclick=()=>{go(today());tab('tasks');$('new').focus({preventScroll:true})};

const pop=li=>li&&li.classList.add('pop');
$('list').addEventListener('change',e=>{
 if(e.target.type!=='checkbox')return;
 const i=[...$('list').children].indexOf(e.target.closest('li'));
 setTimeout(()=>pop($('list').children[i]));
},true);
$('add').addEventListener('submit',()=>{if($('new').value.trim())setTimeout(()=>pop($('list').lastElementChild))},true);

addEventListener('pointerdown',e=>{
 const b=e.target.closest('button');if(!b||calm.matches)return;
 const r=b.getBoundingClientRect(),s=document.createElement('span');
 s.className='ripple';s.style.left=e.clientX-r.left+'px';s.style.top=e.clientY-r.top+'px';
 b.append(s);setTimeout(()=>s.remove(),600);
});
views.forEach(v=>v.addEventListener('pointermove',e=>{
 const r=v.getBoundingClientRect();v.style.setProperty('--mx',e.clientX-r.left+'px');v.style.setProperty('--my',e.clientY-r.top+'px');
}));
render();
})();
