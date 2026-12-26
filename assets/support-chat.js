(function(){
  var API='https://forgelab-leads.mikellaly1520.workers.dev/ansivo-chat';
  var css=document.createElement('style');
  css.textContent=[
  '#ansivoChatBtn{position:fixed;right:18px;bottom:18px;z-index:90;background:#0a0a0a;color:#f3ead8;border:1px solid #8f1d1d;border-radius:999px;padding:12px 18px;font:600 12px/1 Inter,system-ui,sans-serif;letter-spacing:.18em;text-transform:uppercase;cursor:pointer;box-shadow:0 8px 30px rgba(0,0,0,.6)}',
  '#ansivoChatBtn:hover{border-color:#e33;color:#fff}',
  '#ansivoChat{position:fixed;right:18px;bottom:74px;z-index:91;width:min(380px,calc(100vw - 24px));height:min(560px,calc(100dvh - 110px));display:none;flex-direction:column;background:#0b0906;border:1px solid #3a1515;border-radius:14px;overflow:hidden;box-shadow:0 18px 60px rgba(0,0,0,.75);font-family:Inter,system-ui,sans-serif}',
  '#ansivoChat.open{display:flex}',
  '.ac-head{background:linear-gradient(90deg,#0a0a0a,#1a0505);color:#f3ead8;padding:14px 16px;display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #3a1515}',
  '.ac-head b{letter-spacing:.28em;font-size:13px}.ac-head span{display:block;font-size:11px;color:#b8a888;letter-spacing:.08em;margin-top:3px;text-transform:none}',
  '.ac-x{background:none;border:0;color:#f3ead8;font-size:20px;cursor:pointer;line-height:1}',
  '.ac-msgs{flex:1;overflow-y:auto;padding:14px;display:flex;flex-direction:column;gap:10px;background:#070505}',
  '.ac-m{max-width:86%;padding:10px 13px;border-radius:12px;font-size:14px;line-height:1.55;white-space:pre-wrap;word-break:break-word}',
  '.ac-a{align-self:flex-start;background:#17110c;color:#f3ead8;border:1px solid #2c2118;border-bottom-left-radius:4px}',
  '.ac-u{align-self:flex-end;background:#5c1010;color:#fff;border-bottom-right-radius:4px}',
  '.ac-note{align-self:center;color:#b8a888;font-size:12px;text-align:center}',
  '.ac-form{display:flex;gap:8px;padding:12px;border-top:1px solid #3a1515;background:#0b0906}',
  '.ac-form input{flex:1;background:#120d09;border:1px solid #3a2a1a;border-radius:10px;color:#f3ead8;padding:11px 12px;font-size:14px;outline:none;min-width:0}',
  '.ac-form input:focus{border-color:#e33}',
  '.ac-form button{background:#c1121f;color:#fff;border:0;border-radius:10px;padding:0 16px;font-weight:700;cursor:pointer}',
  '.ac-form button:disabled{opacity:.5}',
  '@media(max-width:680px){#ansivoChat{right:12px;bottom:70px}#ansivoChatBtn{right:12px;bottom:14px}}'
  ].join('');
  document.head.appendChild(css);
  var btn=document.createElement('button');btn.id='ansivoChatBtn';btn.type='button';btn.textContent='Support';
  btn.setAttribute('aria-label','Open ANSIVO support chat');
  var box=document.createElement('div');box.id='ansivoChat';box.setAttribute('role','dialog');box.setAttribute('aria-label','ANSIVO support chat');
  box.innerHTML='<div class="ac-head"><div><b>ANSIVO</b><span>Ask about sizing, shipping, returns — we reply here.</span></div><button class="ac-x" type="button" aria-label="Close chat">&times;</button></div>'+
    '<div class="ac-msgs"></div>'+
    '<form class="ac-form"><input type="text" autocomplete="off" placeholder="Type your question…" aria-label="Your question"><button type="submit">Send</button></form>';
  document.body.appendChild(btn);document.body.appendChild(box);
  var msgsEl=box.querySelector('.ac-msgs'),form=box.querySelector('.ac-form'),input=box.querySelector('input'),sendBtn=form.querySelector('button');
  var history=[],busy=false,greeted=false;
  function bubble(cls,text){var d=document.createElement('div');d.className='ac-m '+cls;d.textContent=text;msgsEl.appendChild(d);msgsEl.scrollTop=msgsEl.scrollHeight;return d;}
  function note(text){var d=document.createElement('div');d.className='ac-note';d.textContent=text;msgsEl.appendChild(d);msgsEl.scrollTop=msgsEl.scrollHeight;}
  btn.onclick=function(){box.classList.toggle('open');if(box.classList.contains('open')){if(!greeted){greeted=true;bubble('ac-a','Welcome to ANSIVO. Ask me anything about Drop 001 — sizing, shipping, returns.');}input.focus();}};
  box.querySelector('.ac-x').onclick=function(){box.classList.remove('open');};
  form.addEventListener('submit',function(e){
    e.preventDefault();
    var text=input.value.trim();if(!text||busy)return;
    input.value='';busy=true;sendBtn.disabled=true;
    bubble('ac-u',text);history.push({role:'user',content:text});
    var out=bubble('ac-a','…'),acc='',handoff=false;
    var ctrl=('AbortController' in window)?new AbortController():null;
    var timer=ctrl?setTimeout(function(){ctrl.abort();},75000):null;
    fetch(API,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({messages:history.slice(-20)}),signal:ctrl?ctrl.signal:undefined})
    .then(function(r){return r.json().catch(function(){return{};}).then(function(d){
      if(!r.ok||!d.ok)throw new Error(d.fallback||'unavailable');
      acc=d.reply||'';handoff=!!d.handoffCaptured;out.textContent=acc;msgsEl.scrollTop=msgsEl.scrollHeight;
    });})
    .then(function(){
      if(!acc)throw new Error('empty');
      history.push({role:'assistant',content:acc});
      if(handoff)note('✓ Passed to the team — they will reply to your email.');
    })
    .catch(function(err){
      out.textContent=(err&&err.message&&err.message!=='empty'&&err.message!=='unavailable')?err.message:'Sorry, we could not reply just now. Email hello@ansivo.pro and we will help you there.';
    })
    .finally(function(){if(timer)clearTimeout(timer);busy=false;sendBtn.disabled=false;input.focus();});
  });
})();
