/* Week strip, block buddy and sleep dial */
(()=>{
const mins=t=>{const [h,m]=t.split(':').map(Number);return h*60+m};
function score(k){
 const of=kind=>all(kind).filter(r=>r.data.date===k),t=on(k);
 return [['Tasks',t.length>0&&t.every(x=>isDone(x,k)),'Finish your tasks for today.'],
  ['Water',of('water').reduce((n,r)=>n+r.data.ml,0)>=(get('water-goal')?.data.goal||2000),'Add water until you reach your goal.'],
  ['Sport',of('sport').length>0,'Log an activity.'],
  ['Sleep',of('sleep').length>0,'Save last night’s sleep.']];
}
function extra(){
 if(!uid)return;
 const s=score(today()),done=s.filter(x=>x[1]).length,next=s.find(x=>!x[1]);
 $('day-score').textContent=done+' of 4 blocks';
 $('day-blocks').replaceChildren(...s.map(([name,ok])=>el('span',{className:ok?'on':'',textContent:(ok?'✓ ':'')+name})));
 $('day-next').textContent=next?'Next: '+next[2]:'Your day is complete. Come back tomorrow to build another.';
 $('day-week').replaceChildren(...Array.from({length:7},(_,i)=>{const k=shift(today(),i-6);return el('span',{},el('b',{textContent:score(k).filter(x=>x[1]).length}),el('small',{textContent:fmt(k,{weekday:'short'})}))}));
 $('week').replaceChildren(...Array.from({length:7},(_,i)=>{
  const k=shift(sel,i-3),n=on(k).length;
  return el('button',{type:'button',className:(k===sel?'sel':'')+(n&&rate([k])===100?' full':''),ariaLabel:fmt(k,{weekday:'long',day:'numeric',month:'long'}),onclick:()=>go(k)},el('small',{textContent:fmt(k,{weekday:'short'})}),el('b',{textContent:date(k).getDate()}));
 }));
 const a=on(today()),p=rate([today()]);
 $('buddy').dataset.mood=!a.length?'sleep':p===100?'party':'awake';
 const d=get('sleep-'+today())?.data,total=d?(mins(d.wake)-mins(d.bed)+1440)%1440:0;
 $('sleep-total').textContent=d?Math.floor(total/60)+'h '+total%60+'m':'–';
 $('moon').style.setProperty('--s',Math.min(100,total/480*100));
 $('sleep-note').textContent=d?Math.round(total/480*100)+'% of an 8 hour night':'Add last night’s sleep.';
 if(d&&!$('addsleep').contains(document.activeElement)){$('bed').value=d.bed;$('wake').value=d.wake}
}
$('addsleep').onsubmit=e=>{e.preventDefault();put('sleep','sleep-'+today(),{date:today(),bed:$('bed').value,wake:$('wake').value})};
const base=render;render=()=>{base();extra()};
})();
