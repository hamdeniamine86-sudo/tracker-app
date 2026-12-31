/* English, French and Arabic. Choices are saved on this device. */
(()=>{
const get=k=>{try{return localStorage.getItem(k)}catch(e){return null}};
const auto=(navigator.language||'en').slice(0,2),saved=get('mp:lang')||auto;
const L=['en','fr','ar'].includes(saved)?saved:'en',region=get('mp:region')||'';
window.LOCALE=L+'-'+(region||{en:'GB',fr:'FR',ar:'TN'}[L])+'-u-nu-latn';
document.documentElement.lang=L;document.documentElement.dir=L==='ar'?'rtl':'ltr';
const exact=new Map(),patterns=[],col=L==='fr'?1:2;
if(L!=='en')`Plan your day and watch it add up.|Planifiez votre journée et voyez-la avancer.|خطط ليومك وشاهد إنجازك يكبر.
Log in|Se connecter|تسجيل الدخول
Create account|Créer un compte|إنشاء حساب
Email|E-mail|البريد الإلكتروني
Password (6+ characters)|Mot de passe (6 caractères min.)|كلمة المرور (6 أحرف على الأقل)
Privacy policy|Confidentialité|سياسة الخصوصية
Palette|Palette|الألوان
Men|Hommes|رجال
Women|Femmes|نساء
Log out|Quitter|خروج
Settings|Réglages|الإعدادات
Profile|Profil|الملف الشخصي
Personal information and security|Informations et sécurité|المعلومات والأمان
Good morning|Bonjour|صباح الخير
Good afternoon|Bon après-midi|نهارك سعيد
Good evening|Bonsoir|مساء الخير
Add a task|Ajouter une tâche|أضف مهمة
Tasks|Tâches|المهام
Choose a day, then add an action you want to complete.|Choisissez un jour, puis ajoutez une action.|اختر يومًا ثم أضف عملًا تريد إنجازه.
Planning for|Planning du|التخطيط ليوم
Today|Aujourd’hui|اليوم
New task|Nouvelle tâche|مهمة جديدة
e.g. Read for 15 minutes|ex. Lire 15 minutes|مثال: القراءة 15 دقيقة
Add task|Ajouter|إضافة
Optional: category or repeat|Option : catégorie ou répétition|اختياري: الفئة أو التكرار
Category|Catégorie|الفئة
No category|Sans catégorie|بدون فئة
Repeat|Répéter|التكرار
Once|Une fois|مرة واحدة
Daily|Chaque jour|يوميًا
Weekly|Chaque semaine|أسبوعيًا
Monthly|Chaque mois|شهريًا
daily|quotidien|يومي
weekly|hebdo|أسبوعي
monthly|mensuel|شهري
Manage task categories|Gérer les catégories|إدارة الفئات
Categories help group similar tasks, like Reading, Health, or Home.|Les catégories regroupent les tâches similaires : lecture, santé, maison.|تجمع الفئات المهام المتشابهة مثل القراءة والصحة والمنزل.
Category name|Nom de la catégorie|اسم الفئة
e.g. Reading|ex. Lecture|مثال: القراءة
Color|Couleur|اللون
Add category|Ajouter la catégorie|إضافة فئة
No categories yet.|Aucune catégorie.|لا توجد فئات بعد.
Calendar|Calendrier|التقويم
Goals|Objectifs|الأهداف
Write a goal, pick when you want to finish it, and tick it when it’s done.|Écrivez un objectif, fixez une date, puis cochez-le.|اكتب هدفًا وحدد موعده ثم ضع علامة عند إنجازه.
e.g. Read 10 books|ex. Lire 10 livres|مثال: قراءة 10 كتب
Finish by|À finir le|الموعد النهائي
Add goal|Ajouter l’objectif|إضافة هدف
No goals yet. Add your first one above.|Aucun objectif. Ajoutez le premier.|لا توجد أهداف بعد. أضف أول هدف.
No date|Sans date|بدون تاريخ
Progress|Progrès|التقدم
History|Historique|السجل
Show more|Voir plus|المزيد
Finished tasks appear here.|Les tâches terminées apparaissent ici.|تظهر المهام المنجزة هنا.
day streak|jours de suite|أيام متتالية
this week|cette semaine|هذا الأسبوع
tasks done|tâches faites|مهام منجزة
Health|Santé|الصحة
Today’s result|Résultat du jour|نتيجة اليوم
Blocks earned in the last 7 days|Blocs gagnés sur 7 jours|المربعات خلال 7 أيام
Water|Eau|الماء
Sport|Sport|الرياضة
Sleep|Sommeil|النوم
How much did you drink? (ml)|Quantité bue (ml)|كم شربت؟ (مل)
✓ Confirm water|✓ Confirmer|✓ تأكيد
💧 I drank a glass (+250 ml)|💧 J’ai bu un verre (+250 ml)|💧 شربت كأسًا (+250 مل)
Undo|Annuler|تراجع
Daily goal (ml)|Objectif du jour (ml)|الهدف اليومي (مل)
e.g. Football, walking|ex. Football, marche|مثال: كرة القدم، المشي
Add activity|Ajouter l’activité|إضافة نشاط
No activity logged today. Add a walk, a game or a workout.|Aucune activité aujourd’hui.|لا يوجد نشاط اليوم.
Bedtime|Coucher|وقت النوم
Wake up|Réveil|الاستيقاظ
Save sleep|Enregistrer|حفظ النوم
Add last night’s sleep.|Ajoutez votre nuit.|أضف نوم الليلة الماضية.
Complete|Terminer|إنجاز
Done|Fait|تم
No tasks for this day yet. Add one action above to get started.|Aucune tâche ce jour. Ajoutez-en une.|لا توجد مهام لهذا اليوم. أضف مهمة للبدء.
Nothing planned for today yet.|Rien de prévu aujourd’hui.|لا شيء مخطط لليوم بعد.
Everything for today is done.|Tout est fait pour aujourd’hui.|أنجزت كل مهام اليوم.
Finish your tasks for today.|Terminez vos tâches du jour.|أنجز مهام اليوم.
Add water until you reach your goal.|Buvez jusqu’à votre objectif.|اشرب حتى تبلغ هدفك.
Log an activity.|Notez une activité.|سجل نشاطًا.
Save last night’s sleep.|Enregistrez votre nuit.|سجل نومك.
Your day is complete. Come back tomorrow to build another.|Journée complète. À demain !|اكتمل يومك. نراك غدًا.
Well done, you reached your water goal.|Bravo, objectif d’eau atteint.|أحسنت، بلغت هدف الماء.
💧 You need to drink more water.|💧 Buvez plus d’eau.|💧 عليك شرب المزيد من الماء.
OK|OK|حسنًا
Cancel|Annuler|إلغاء
Delete|Supprimer|حذف
Confirm deleting|Confirmer la suppression|تأكيد الحذف
Synced|Synchronisé|تمت المزامنة
Offline. Changes are saved here|Hors ligne. Changements enregistrés ici|غير متصل. التغييرات محفوظة هنا
Please wait…|Patientez…|يرجى الانتظار…
Check your email to confirm your account.|Vérifiez votre e-mail pour confirmer.|تحقق من بريدك لتأكيد الحساب.
Invalid login credentials|Identifiants incorrects|بيانات الدخول غير صحيحة
Some changes aren’t synced and will be lost. Log out?|Des changements non synchronisés seront perdus. Quitter ?|ستضيع تغييرات غير متزامنة. هل تريد الخروج؟
Back to dashboard|Retour|العودة
ACCOUNT SETTINGS|COMPTE|إعدادات الحساب
Your profile|Votre profil|ملفك الشخصي
Manage your personal information and keep your sign-in details up to date.|Gérez vos informations et vos identifiants.|أدر معلوماتك وبيانات الدخول.
Loading your profile…|Chargement…|جارٍ التحميل…
Personal information|Informations personnelles|المعلومات الشخصية
These details are saved to your account.|Enregistrées dans votre compte.|تُحفظ في حسابك.
Full name|Nom complet|الاسم الكامل
Username|Nom d’utilisateur|اسم المستخدم
Age|Âge|العمر
Phone|Téléphone|الهاتف
Personal description or details|Description personnelle|وصف شخصي
Anything you’d like to remember about yourself|Ce que vous voulez noter sur vous|ما تود تذكره عن نفسك
Save changes|Enregistrer|حفظ التغييرات
Security|Sécurité|الأمان
Update the email and password used to sign in.|Modifiez l’e-mail et le mot de passe.|حدّث البريد وكلمة المرور.
Change email|Changer d’e-mail|تغيير البريد
A confirmation link may be sent to your new address.|Un lien de confirmation peut être envoyé.|قد يُرسل رابط تأكيد إلى العنوان الجديد.
New email|Nouvel e-mail|البريد الجديد
Update email|Mettre à jour|تحديث البريد
Change password|Changer le mot de passe|تغيير كلمة المرور
New password|Nouveau mot de passe|كلمة المرور الجديدة
Confirm new password|Confirmer le mot de passe|تأكيد كلمة المرور
Update password|Mettre à jour|تحديث كلمة المرور
Delete account|Supprimer le compte|حذف الحساب
This permanently deletes your account and everything saved in it. It can’t be undone.|Supprime définitivement votre compte et ses données.|يحذف حسابك وكل بياناته نهائيًا.
Type DELETE to confirm|Tapez DELETE pour confirmer|اكتب DELETE للتأكيد
Delete my account|Supprimer mon compte|احذف حسابي
Saving changes…|Enregistrement…|جارٍ الحفظ…
Your profile has been saved.|Profil enregistré.|تم حفظ ملفك.
Updating email…|Mise à jour…|جارٍ التحديث…
Updating password…|Mise à jour…|جارٍ التحديث…
Check your inbox to confirm the new email address.|Confirmez le nouvel e-mail dans votre boîte.|أكد البريد الجديد من صندوق الوارد.
Your password has been updated.|Mot de passe modifié.|تم تحديث كلمة المرور.
The passwords do not match.|Les mots de passe diffèrent.|كلمتا المرور غير متطابقتين.
Language|Langue|اللغة
Country|Pays|البلد
Automatic|Automatique|تلقائي
{} task left today.|Encore {} tâche aujourd’hui.|المهام المتبقية اليوم: {}
{} tasks left today.|Encore {} tâches aujourd’hui.|المهام المتبقية اليوم: {}
{} of {} complete|{} sur {} terminées|{} من {} مكتملة
{} of 4 blocks|{} blocs sur 4|{} من 4 مربعات
{} day streak|{} jours de suite|أيام متتالية: {}
✓ {}|✓ {}|✓ {}
Next: {}|Ensuite : {}|التالي: {}
💧 Drink more water. {} ml to go.|💧 Buvez plus d’eau. Encore {} ml.|💧 اشرب أكثر. بقي {} مل.
{} ml added.|{} ml ajoutés.|تمت إضافة {} مل.
{} ml|{} ml|{} مل
{} min|{} min|{} د
{}h {}m|{} h {} min|{} س {} د
{}% of an 8 hour night|{} % d’une nuit de 8 h|{}% من ليلة 8 ساعات
Late: was due {}|En retard : prévu le {}|متأخر: كان موعده {}
By {}|Avant le {}|قبل {}
Signed in as {}|Connecté : {}|مسجل باسم {}
Sync failed: {}|Échec de synchro : {}|فشلت المزامنة: {}
Stop repeating “{}” from this day?|Ne plus répéter « {} » dès ce jour ?|إيقاف تكرار «{}» من هذا اليوم؟
Delete goal: {}?|Supprimer l’objectif « {} » ?|حذف الهدف «{}»؟
Delete category {}?|Supprimer la catégorie « {} » ?|حذف الفئة «{}»؟
Delete “{}”?|Supprimer « {} » ?|حذف «{}»؟
Delete {}?|Supprimer {} ?|حذف {}؟`.split('\n').forEach(line=>{const p=line.split('|');
 if(!p[0].includes('{}'))return exact.set(p[0],p[col]);
 patterns.push([new RegExp('^'+p[0].replace(/[.*+?^$()[\]\\]/g,'\\$&').replaceAll('{}','(.+?)')+'$'),p[col]]);
});
const T=window.T=s=>{
 if(exact.has(s))return exact.get(s);
 for(const [re,out] of patterns){const m=s.match(re);if(m){let i=1;return out.replace(/\{\}/g,()=>T(m[i++]))}}
 return s;
};
/* Never translate what the person typed. */
const SKIP='#goals-list b,#cats .grow,#sports .grow,#history .grow,#cat option:not([value=""]),textarea,script';
const walk=n=>{
 if(n.nodeType===3){const v=n.nodeValue,k=v.trim();if(!k||n.parentElement?.closest(SKIP))return;const r=T(k);if(r!==k)n.nodeValue=v.replace(k,()=>r);return}
 if(n.nodeType!==1)return;
 for(const a of ['placeholder','aria-label']){const v=n.getAttribute(a);if(v&&T(v)!==v)n.setAttribute(a,T(v))}
 n.childNodes.forEach(walk);
};
const pick=(label,key,value,list)=>{
 const s=document.createElement('select');s.append(...list.map(([v,t])=>new Option(t,v)));s.value=value;
 s.onchange=()=>{try{localStorage.setItem(key,s.value)}catch(e){}location.reload()};
 const l=document.createElement('label');l.append(label,s);return l;
};
const codes='TN DZ MA LY EG SA AE QA KW JO LB IQ FR BE CH CA US GB DE IT ES NL SE TR IN PK CN JP BR MX NG SN CI ZA AU'.split(' ');
const names=new Intl.DisplayNames([L],{type:'region'});
for(const host of document.querySelectorAll('#settings-menu,#auth,.profile-intro')){
 const box=document.createElement('div');box.className='lang-box';
 box.append(pick('Language','mp:lang',L,[['en','English'],['fr','Français'],['ar','العربية']]),
  pick('Country','mp:region',region,[['','Automatic'],...codes.map(c=>[c,names.of(c)])]));
 host.append(box);
}
if(L!=='en'){
 walk(document.body);
 new MutationObserver(list=>list.forEach(m=>m.type==='childList'?m.addedNodes.forEach(walk):walk(m.target)))
  .observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['placeholder','aria-label']});
}
})();
