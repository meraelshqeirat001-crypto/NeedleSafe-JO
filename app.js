const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
let lang=localStorage.getItem('ns_lang')||'en';
const labels={home:['Home','الرئيسية'],prevention:['Prevention','الوقاية'],response:['After injury','بعد الإصابة'],learning:['Learning','التعلم'],quiz:['Quiz','الاختبار'],survey:['Research survey','استبيان البحث'],dashboard:['Dashboard','لوحتي']};
function t(en,ar){return lang==='ar'?ar:en}
function renderLang(){
 document.documentElement.lang=lang;document.documentElement.dir=lang==='ar'?'rtl':'ltr';
 $('#langBtn').textContent=lang==='ar'?'English':'العربية';
 $('#subtitle').textContent=t('Prevent. Act. Report. Stay Safe.','قِ الوقاية. تصرّف بسرعة. أبلغ. حافظ على سلامتك.');
 $$('[data-en]').forEach(el=>{el.textContent=el.dataset[lang]||el.dataset.en});
 $$('[data-en-list]').forEach(el=>{let raw=el.dataset[lang+'List']||el.dataset.enList;el.innerHTML=raw.split('|').map(x=>'<li>'+x+'</li>').join('')});
 $$('#nav button').forEach(b=>b.textContent=labels[b.dataset.go][lang==='ar'?1:0]);
 if($('#quizArea').dataset.kind) renderQuiz($('#quizArea').dataset.kind);
}
function nav(){ $('#nav').innerHTML=Object.keys(labels).map((k,i)=>`<button data-go="${k}" class="${i===0?'active':''}">${labels[k][lang==='ar'?1:0]}</button>`).join('');}
function go(id){$$('.view').forEach(v=>v.classList.toggle('active',v.id===id));$$('#nav button').forEach(b=>b.classList.toggle('active',b.dataset.go===id));if(id==='dashboard')dashboard();window.scrollTo({top:0,behavior:'smooth'});}
document.addEventListener('click',e=>{let b=e.target.closest('[data-go]');if(b)go(b.dataset.go)});
$('#langBtn').onclick=()=>{lang=lang==='en'?'ar':'en';localStorage.setItem('ns_lang',lang);renderLang()};
nav();
const questions={
 prevention:[
 ['What should you do with a used needle after a procedure?',['Recap it carefully','Dispose of it immediately in an approved sharps container','Leave it on the tray','Carry it to another room'],1],
 ['Which practice should be avoided?',['Using safety devices','Preparing a sharps container before starting','Recapping a used needle','Keeping the work area organised'],2],
 ['Where should sharps be discarded?',['Regular waste bin','At the point of use in a puncture-resistant sharps container','On a bedside table','In a pocket until later'],1],
 ['When should the safety feature be activated?',['Immediately after use, if present','At the end of the shift','Before opening the device','Only if the needle looks contaminated'],0],
 ['What should you do if a sharps container reaches its fill line?',['Push items down','Continue until the lid will not close','Follow facility policy to replace/close it','Empty it by hand'],2],
 ['Which situation increases injury risk?',['Good lighting','Recapping used needles','Having supplies ready','Disposing immediately'],1],
 ['What is the safest preparation before a procedure?',['Place the sharps container within reach','Put the container outside the room','Prepare no disposal plan','Leave used sharps for later'],0],
 ['How should a used needle be handled?',['Bend it before disposal','Break it by hand','Avoid unnecessary handling and dispose promptly','Pass it uncovered to a colleague'],2],
 ['Which item belongs in a sharps container?',['Used needle','Paper towel','Glove wrapper','Food waste'],0],
 ['What is a safe approach during sharps procedures?',['Rush to finish','Stay focused and use approved technique','Recap when distracted','Pass exposed sharps hand-to-hand'],1]
 ],
 management:[
 ['What is the immediate first-aid action for a needlestick wound?',['Wash with soap and running water','Apply bleach','Scrub aggressively','Ignore it if small'],0],
 ['If blood splashes into the eye, what should you do?',['Rub the eye','Flush with clean water or saline','Apply skin antiseptic','Cover it and wait'],1],
 ['Who should be notified after an exposure?',['No one if wearing gloves','Clinical supervisor promptly','Only classmates','Only at the end of the month'],1],
 ['When should medical assessment be sought?',['Only if symptoms appear','Urgently/immediately according to protocol','After graduation','Only if the source is known'],1],
 ['Who determines whether post-exposure prophylaxis is indicated?',['The student independently','A qualified clinician after exposure assessment','A classmate','A social media group'],1],
 ['Why is formal incident reporting important?',['It replaces first aid','It enables assessment, documentation and follow-up','It is optional if the wound is small','It delays care'],1],
 ['What should you do after initial assessment?',['Skip follow-up if feeling well','Attend recommended testing and follow-up','Keep the event secret','Use leftover medication'],1],
 ['Which statement is correct?',['This app can prescribe PEP','All exposures have identical risk','Follow current local protocol and clinician advice','No exposure needs reporting'],2]
 ]};
const explanations={
 prevention:['Used sharps should go directly into an approved sharps container at the point of use.','Do not recap used needles.','Use an approved puncture-resistant sharps container at the point of use.','Activate the safety feature immediately after use, if present.','Never overfill or manually empty sharps containers. Follow facility procedure.','Recapping is a recognised avoidable risk.','Prepare the work area and disposal container before starting.','Avoid unnecessary handling of used sharps.','Used needles are sharps and require approved disposal.','Focus and safe technique reduce avoidable risk.'],
 management:['Wash cuts or needlesticks with soap and running water.','Flush mucous membranes with clean water or saline.','Notify the supervisor and follow the formal pathway promptly.','Prompt medical assessment is essential; some decisions are time-sensitive.','A qualified clinician assesses exposure and decides indicated care.','Reporting supports documentation, risk assessment and follow-up.','Follow all clinician-recommended testing and follow-up.','Use current local protocols and qualified clinical advice.']
};
let currentKind='prevention';
function renderQuiz(kind){
 currentKind=kind;const qs=questions[kind],area=$('#quizArea');area.dataset.kind=kind;
 area.innerHTML=`<h3>${t(kind==='prevention'?'Prevention knowledge':'Post-incident management knowledge',kind==='prevention'?'معرفة الوقاية':'معرفة إدارة ما بعد الإصابة')}</h3><p class="muted">${t('Correct answer = 1 point. Wrong or “I don’t know” = 0.','الإجابة الصحيحة = نقطة واحدة. الإجابة الخاطئة أو «لا أعرف» = صفر.')}</p><form id="quizForm">${qs.map((q,i)=>`<fieldset class="q"><legend>${i+1}. ${q[0]}</legend>${q[1].map((o,j)=>`<label class="option"><input type="radio" name="q${i}" value="${j}"><span>${o}</span></label>`).join('')}<label class="option"><input type="radio" name="q${i}" value="-1"><span>${t("I don't know","لا أعرف")}</span></label></fieldset>`).join('')}<div class="actions"><button class="btn" type="submit">${t('Submit answers','إرسال الإجابات')}</button></div></form><div id="quizResult"></div>`;
 $('#quizForm').onsubmit=e=>{e.preventDefault();let data=new FormData(e.target),score=0;qs.forEach((q,i)=>{if(Number(data.get('q'+i))===q[2])score++});let attempt={kind,score,total:qs.length,date:new Date().toISOString()};let arr=JSON.parse(localStorage.getItem('ns_attempts')||'[]');arr.push(attempt);localStorage.setItem('ns_attempts',JSON.stringify(arr));let res=$('#quizResult');res.innerHTML=`<div class="notice good"><div class="score">${score} / ${qs.length}</div><b>${t('Your result','نتيجتك')}</b><p>${t('Review the explanations below and repeat the quiz to strengthen your knowledge.','راجع التفسيرات أدناه وأعد الاختبار لتعزيز معرفتك.')}</p></div>`+qs.map((q,i)=>`<div class="q"><b>${i+1}. ${q[0]}</b><p class="${Number(data.get('q'+i))===q[2]?'good':'notice'}">${t('Correct answer: ','الإجابة الصحيحة: ')}${q[1][q[2]]}<br>${explanations[kind][i]}</p></div>`).join('');dashboard();res.scrollIntoView({behavior:'smooth'})};
}
$('#prevQuiz').onclick=()=>renderQuiz('prevention');$('#postQuiz').onclick=()=>renderQuiz('management');renderQuiz('prevention');
$('#surveyForm').onsubmit=e=>{e.preventDefault();if(!$('#consent').checked){alert(t('Please confirm consent before saving.','يرجى تأكيد الموافقة قبل الحفظ.'));return}let obj=Object.fromEntries(new FormData(e.target).entries());delete obj.consent;obj.savedAt=new Date().toISOString();localStorage.setItem('ns_survey_draft',JSON.stringify(obj));$('#surveyMsg').textContent=t('Anonymous draft saved on this device only. It has not been submitted to the research team.','تم حفظ المسودة المجهّلة على هذا الجهاز فقط، ولم تُرسل إلى فريق البحث.');$('#surveyMsg').classList.remove('hidden')};
function dashboard(){let a=JSON.parse(localStorage.getItem('ns_attempts')||'[]');let latest=k=>a.filter(x=>x.kind===k).slice(-1)[0];let p=latest('prevention'),m=latest('management');$('#pScore').textContent=p?`${p.score} / 10`:'— / 10';$('#mScore').textContent=m?`${m.score} / 8`:'— / 8';$('#pBar').style.width=p?(p.score/10*100)+'%':'0';$('#mBar').style.width=m?(m.score/8*100)+'%':'0';$('#savedCount').textContent=a.length}
$('#exportData').onclick=()=>{let data={attempts:JSON.parse(localStorage.getItem('ns_attempts')||'[]'),surveyDraft:JSON.parse(localStorage.getItem('ns_survey_draft')||'null')};let blob=new Blob([JSON.stringify(data,null,2)],{type:'application/json'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='NeedleSafe-JO-my-data.json';a.click();URL.revokeObjectURL(url)};
$('#clearData').onclick=()=>{if(confirm(t('Delete all NeedleSafe-JO local scores and survey draft from this browser?','هل تريد حذف جميع درجات NeedleSafe-JO ومسودة الاستبيان من هذا المتصفح؟'))){localStorage.removeItem('ns_attempts');localStorage.removeItem('ns_survey_draft');dashboard()}};
dashboard();renderLang();
if('serviceWorker'in navigator)window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));
