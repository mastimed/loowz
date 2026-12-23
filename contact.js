const form=$('#form'),topic=$('#topic'),game=$('#game'),message=$('#message'),result=$('#result'),manual=$('#manual');
const fields=$$('.fields input,select,#message');
const gameParam=new URLSearchParams(location.search).get('game');
if(gameParam&&[...game.options].some(o=>o.value===gameParam)){
  topic.value='support';
  game.value=gameParam;
}
function syncTopic(){
  const needsGame=['support','feedback'].includes(topic.value);
  $('#gameLabel').hidden=!needsGame;
  $('#topicLabel').classList.toggle('wide',!needsGame);
  game.disabled=!needsGame;
  game.required=needsGame;
  if(!needsGame)validate(game);
}
function validate(el){
  let error='';
  if(el.required&&!el.value.trim())error=t('Please complete this field.','Ce champ est obligatoire.');
  else if(el.type==='email'&&(el.validity.typeMismatch||!/^\S+@[^\s@]+\.[^\s@]+$/.test(el.value)))error=t('Enter a valid email address.','Vérifiez votre adresse e-mail.');
  el.nextElementSibling.textContent=error;
  el.setAttribute('aria-invalid',String(!!error));
  return !error;
}
function resetStatus(){
  result.textContent='';
  manual.hidden=true;
  manual.value='';
  $('#count').textContent=message.value.length+' / '+message.maxLength;
}
function localize(){
  for(const field of fields){
    if(field.dataset.placeholder){
      field.dataset.original??=field.placeholder;
      field.placeholder=t(field.dataset.original,field.dataset.placeholder);
    }
    if(field.getAttribute('aria-invalid')==='true')validate(field);
  }
  resetStatus();
}
for(const field of fields){
  const id=field.id+'Error';
  field.nextElementSibling.id=id;
  field.setAttribute('aria-describedby',id);
  field.addEventListener('input',()=>{
    if(field.getAttribute('aria-invalid')==='true')validate(field);
    resetStatus();
  });
  field.addEventListener('blur',()=>{if(field.value)validate(field)});
}
topic.addEventListener('change',syncTopic);
document.addEventListener('languagechange',localize);
syncTopic();
localize();
function compose(){
  const errors=fields.filter(el=>!validate(el));
  if(errors.length){errors[0].focus();return}
  const heading=[topic.selectedOptions[0].textContent];
  if(game.required)heading.push(game.selectedOptions[0].textContent);
  const subject='['+heading.join(' · ')+'] '+$('#subject').value.trim();
  const body=[message.value.trim(),'',$('#person').value.trim(),$('#email').value.trim()].join('\r\n');
  return {subject,body};
}
const submitButton=form.querySelector('[type=submit]');
let sending=false;
form.addEventListener('submit',async event=>{
  event.preventDefault();
  if(sending || !compose())return;
  if(location.protocol==='file:'){
    window.open('https://loowz.com/contact.html?lang='+lang,'_blank','noopener');
    return;
  }
  const payload=Object.fromEntries(new FormData(form));
  const controller=new AbortController();
  const timer=setTimeout(()=>controller.abort(),20000);
  sending=true;
  result.textContent=t('Sending…','Envoi en cours…');
  form.setAttribute('aria-busy','true');
  const controls=[...fields,submitButton,$('#copy')];
  controls.forEach(el=>el.disabled=true);
  try{
    const res=await fetch(form.action,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload),signal:controller.signal,credentials:'omit'});
    if(res.status===429){
      result.textContent=t('Too many messages. Try again in a minute.','Trop de messages. Réessayez dans une minute.');
    }else if(res.ok && (await res.json()).ok===true){
      form.reset();
      resetStatus();
      result.textContent=t('Message sent. Thanks for getting in touch!','Message envoyé. Merci de nous avoir écrit !');
    }else if(res.status===400){
      result.textContent=t('Check your email address and the fields above.','Vérifiez votre adresse e-mail et les champs ci-dessus.');
    }else throw new Error();
  }catch{
    result.textContent=t('Delivery could not be confirmed. Your message is still here. Try again or contact us at contact@loowz.com.','Envoi non confirmé. Votre message est conservé ici. Réessayez ou contactez-nous à contact@loowz.com.');
  }finally{
    clearTimeout(timer);
    sending=false;
    controls.forEach(el=>el.disabled=false);
    syncTopic();
    form.removeAttribute('aria-busy');
  }
});

$('#copy').onclick=async()=>{
  const draft=compose();
  if(!draft)return;
  const text=draft.subject+'\n\n'+draft.body;
  try{
    await navigator.clipboard.writeText(text);
    result.textContent=t('Message copied.','Message copié.');
  }catch{
    manual.hidden=false;
    manual.value=text;
    manual.focus();
    manual.select();
    result.textContent=t('Copy the selected text and email it to contact@loowz.com.','Copiez le texte sélectionné et envoyez-le à contact@loowz.com.');
  }
};
