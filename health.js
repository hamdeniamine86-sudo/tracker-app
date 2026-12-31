/* Water, food and sport. Saved and synced through the same items table. */
(()=>{
const entries=kind=>all(kind).filter(r=>r.data.date===today()).sort((a,b)=>a.data.created-b.data.created);
const add=(kind,data)=>put(kind,crypto.randomUUID(),{...data,date:today(),created:Date.now()});
const row=(r,title,note)=>el('li',{},el('span',{className:'grow',textContent:title}),el('small',{textContent:note}),delBtn('Delete '+title,()=>drop(r)));
function health(){
 if(!uid)return;
 const water=entries('water'),ml=water.reduce((n,r)=>n+r.data.ml,0),goal=get('water-goal')?.data.goal||2000;
 $('water-total').textContent=ml+' ml';
 $('water-note').textContent=ml<goal?'💧 Drink more water. '+(goal-ml)+' ml to go.':'Well done, you reached your water goal.';
 if(document.activeElement!==$('water-goal'))$('water-goal').value=goal;
 $('water-bar').replaceChildren(bar(Math.min(ml,goal),goal,'Water today'));
 $('water-undo').disabled=!water.length;
 const sport=entries('sport');
 $('sport-total').textContent=sport.reduce((n,r)=>n+r.data.minutes,0)+' min';
 fill('sports',sport.map(r=>row(r,r.data.name,r.data.minutes+' min')),'No activity logged today. Add a walk, a game or a workout.');
}
document.querySelectorAll('[data-ml]').forEach(b=>b.onclick=()=>add('water',{ml:+b.dataset.ml}));
$('water-undo').onclick=()=>{const last=entries('water').pop();if(last){drop(last);$('water-done').textContent=''}};
$('addwater').onsubmit=e=>{
 e.preventDefault();
 const ml=Math.round(+$('water-ml').value);
 if(!(ml>=1&&ml<=5000))return;
 add('water',{ml});$('water-ml').value='';$('water-done').textContent=ml+' ml added.';
};
$('water-goal').onchange=e=>put('water','water-goal',{goal:Math.min(10000,Math.max(250,+e.target.value||2000))});
form('addsport','sport-name',name=>add('sport',{name,minutes:Math.min(1440,Math.max(1,Math.round(+$('sport-min').value)||30))}));
function remind(){
 if(!uid||document.hidden||document.getElementById('water-toast'))return;
 if(entries('water').reduce((n,r)=>n+r.data.ml,0)>=(get('water-goal')?.data.goal||2000))return;
 const toast=el('div',{id:'water-toast',role:'alert'},el('span',{textContent:'💧 You need to drink more water.'}),el('button',{type:'button',textContent:'OK',onclick:()=>toast.remove()}));
 document.body.append(toast);
}
setTimeout(remind,4000);setInterval(remind,2*60*60*1000);
const base=render;render=()=>{base();health()};
})();
