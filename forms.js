/* Bethel Pawn quote/contact forms -> Web3Forms (emails the shop).
   The access key lives in each form's hidden "access_key" field.
   To change where emails go, change the email on the Web3Forms key, not this file. */
(function(){
  var PHONE='(513) 427-4705';
  var forms=document.querySelectorAll('form.qform');
  Array.prototype.forEach.call(forms,function(form){
    var status=form.querySelector('.form-status'),
        btn=form.querySelector('button[type=submit]'),
        label=btn?btn.textContent:'';
    var show=function(msg,ok){if(!status)return;status.textContent=msg;status.className='form-status '+(ok?'ok':'err')};
    form.addEventListener('submit',function(e){
      e.preventDefault();
      var missing=Array.prototype.filter.call(form.querySelectorAll('[required]'),function(f){return !f.value.trim()});
      if(missing.length){show('Please fill in your name, phone, and a short description so we can help you.',false);missing[0].focus();return}
      var key=form.querySelector('[name=access_key]');
      if(!key||key.value.indexOf('-KEY')!==-1){show('Online requests are not connected yet. Please call us at '+PHONE+'.',false);return}
      if(btn){btn.disabled=true;btn.textContent='Sending…'}
      fetch(form.action,{method:'POST',headers:{'Accept':'application/json'},body:new FormData(form)})
        .then(function(r){return r.json()})
        .then(function(d){
          if(d.success){form.reset();show('Thanks! Your request was sent. We’ll be in touch soon.',true)}
          else{show('Your request didn’t go through. Please call us at '+PHONE+'.',false)}
        })
        .catch(function(){show('Your request didn’t go through. Please call us at '+PHONE+'.',false)})
        .finally(function(){if(btn){btn.disabled=false;btn.textContent=label}});
    });
  });
})();
