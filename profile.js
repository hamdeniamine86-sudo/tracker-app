const $=id=>document.getElementById(id);
const cfg=window.CONFIG;
const client=window.supabase&&cfg.url.startsWith('https://')?supabase.createClient(cfg.url,cfg.key):null;
let currentUser=null;

const setStatus=(id,text)=>$(id).textContent=text;
function populate(user){
 const metadata=user.user_metadata||{};
 $('profile-email-current').textContent=user.email?'Signed in as '+user.email:'';
 $('profile-name').value=typeof metadata.full_name==='string'?metadata.full_name:'';
 $('profile-username').value=typeof metadata.username==='string'?metadata.username:'';
 $('profile-age').value=typeof metadata.age==='number'||typeof metadata.age==='string'?String(metadata.age):'';
 $('profile-phone').value=typeof metadata.phone==='string'?metadata.phone:'';
 $('profile-about').value=typeof metadata.personal_info==='string'?metadata.personal_info:'';
}
function setBusy(form,busy){
 form.querySelectorAll('button,input,textarea').forEach(control=>{control.disabled=busy});
}
const message=error=>error instanceof Error?error.message:String(error);

$('profile-info').onsubmit=async e=>{
 e.preventDefault();
 const form=e.currentTarget;
 setBusy(form,true);
 setStatus('profile-msg','Saving changes…');
 try{
  const {data,error}=await client.auth.updateUser({data:{
   full_name:$('profile-name').value.trim(),
   username:$('profile-username').value.trim(),
   age:$('profile-age').value?Number($('profile-age').value):null,
   phone:$('profile-phone').value.trim(),
   personal_info:$('profile-about').value.trim()
  }});
  if(error){setStatus('profile-msg',error.message);return}
  currentUser=data.user;populate(currentUser);setStatus('profile-msg','Your profile has been saved.');
 }catch(error){setStatus('profile-msg',message(error))}
 finally{setBusy(form,false)}
};

$('profile-email-form').onsubmit=async e=>{
 e.preventDefault();
 const form=e.currentTarget;
 setBusy(form,true);
 setStatus('profile-email-msg','Updating email…');
 try{
  const {error}=await client.auth.updateUser({email:$('profile-new-email').value.trim()});
  if(error){setStatus('profile-email-msg',error.message);return}
  form.reset();
  setStatus('profile-email-msg','Check your inbox to confirm the new email address.');
 }catch(error){setStatus('profile-email-msg',message(error))}
 finally{setBusy(form,false)}
};

$('profile-password-form').onsubmit=async e=>{
 e.preventDefault();
 const form=e.currentTarget;
 const password=$('profile-new-password').value;
 if(password!==$('profile-confirm-password').value){
  setStatus('profile-password-msg','The passwords do not match.');
  return;
 }
 setBusy(form,true);
 setStatus('profile-password-msg','Updating password…');
 try{
  const {error}=await client.auth.updateUser({password});
  if(error){setStatus('profile-password-msg',error.message);return}
  form.reset();
  setStatus('profile-password-msg','Your password has been updated.');
 }catch(error){setStatus('profile-password-msg',message(error))}
 finally{setBusy(form,false)}
};

$('profile-delete-form').onsubmit=async e=>{
 e.preventDefault();
 const form=e.currentTarget;
 if($('profile-delete-confirm').value.trim()!=='DELETE'){setStatus('profile-delete-msg','Type DELETE in capital letters to confirm.');return}
 setBusy(form,true);
 setStatus('profile-delete-msg','Deleting your account…');
 try{
  const {error}=await client.rpc('delete_own_account');
  if(error){setStatus('profile-delete-msg',error.message);return}
  localStorage.removeItem('mp:'+currentUser.id);localStorage.removeItem('mp:uid');
  await client.auth.signOut({scope:'local'});
  location.replace('index.html');
 }catch(error){setStatus('profile-delete-msg',message(error))}
 finally{setBusy(form,false)}
};

async function loadProfile(){
 if(!client){
  setStatus('profile-load-status','Account services are not configured. Return to the dashboard for setup instructions.');
  return;
 }
 try{
  const {data:sessionData,error:sessionError}=await client.auth.getSession();
  if(sessionError){setStatus('profile-load-status',sessionError.message);return}
  if(!sessionData.session){location.replace('index.html');return}
  const {data,error}=await client.auth.getUser();
  if(error){setStatus('profile-load-status',error.message);return}
  if(!data.user){location.replace('index.html');return}
  currentUser=data.user;populate(currentUser);
  $('profile-content').hidden=false;
  $('profile-load-status').hidden=true;
  document.querySelector('meta[name="theme-color"]').content=document.documentElement.dataset.theme==='light'?'#f4f3ff':'#0a0840';
 }catch(error){setStatus('profile-load-status',message(error))}
}

if(client){
 client.auth.onAuthStateChange((event,session)=>{
  if(event==='SIGNED_OUT'){location.replace('index.html');return}
  if(event==='USER_UPDATED'&&session&&session.user){
   currentUser=session.user;
   $('profile-email-current').textContent=currentUser.email?'Signed in as '+currentUser.email:'';
  }
 });
}
loadProfile();
