const form=$('#form'),topic=$('#topic'),game=$('#game'),message=$('#message'),result=$('#result'),manual=$('#manual');
const fields=$$('input,select,#message');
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
form.addEventListener('submit',event=>{
  event.preventDefault();
  const draft=compose();
  if(!draft)return;
  result.textContent=t('If your email app doesn’t open, copy your message and email contact@loowz.com.','Si votre messagerie ne s’ouvre pas, copiez le texte et écrivez à contact@loowz.com.');
  location.href='mailto:contact@loowz.com?subject='+encodeURIComponent(draft.subject)+'&body='+encodeURIComponent(draft.body);
});
$('#copy').onclick=async()=>{
  const draft=compose();
  if(!draft)return;
  const text=draft.subject+'\n\n'+draft.body;
  try{
    await navigator.clipboard.writeText(text);
    result.textContent=t('Copied. Paste into your email to contact@loowz.com.','Texte copié. Collez-le dans votre e-mail à contact@loowz.com.');
  }catch{
    manual.hidden=false;
    manual.value=text;
    manual.focus();
    manual.select();
    result.textContent=t('Copy the selected text and email it to contact@loowz.com.','Copiez le texte sélectionné et envoyez-le à contact@loowz.com.');
  }
};
