/* Apply the saved theme and colors on the profile and privacy pages. */
try{
 const d=document.documentElement.dataset;
 d.theme=localStorage.getItem('mp:theme')==='light'?'light':'dark';
 d.palette=localStorage.getItem('mp:palette')==='woman'?'woman':'men';
}catch(e){}
