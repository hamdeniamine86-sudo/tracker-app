/* Shows on screen why the app stopped, including a file that failed to load. */
addEventListener('error',e=>{
 if(e.target!==window&&e.target.tagName!=='SCRIPT')return;
 const file=(e.target!==window?e.target.src:e.filename)||'';
 if(!file)return;
 let box=document.getElementById('error-box');
 if(!box){
  box=document.createElement('p');box.id='error-box';box.setAttribute('role','alert');
  box.style.cssText='position:fixed;top:0;left:0;right:0;z-index:99;margin:0;padding:12px;background:#b00020;color:#fff;font:14px/1.4 sans-serif';
  document.documentElement.append(box);
 }
 box.textContent+='Problem in '+file.split('/').pop()+(e.message?' line '+e.lineno+': '+e.message:' (did not load)')+'. ';
},true);
