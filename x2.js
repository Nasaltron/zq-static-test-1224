// SECURITY TEST (mugalatoogin). Guard: acts only on a cart this test created.
(async function(){
  var out={origin:location.origin};
  try{
    var c=await (await fetch('/cart.js',{credentials:'include'})).json();
    if(!/^zq-owned-test/.test(c.note||'')){out.guard='not our test cart';}
    else{out.cart={token:c.token,total:c.total_price,qty:c.item_count,note:c.note};}
  }catch(e){out.err=String(e)}
  var o=document.getElementById('zqout'); if(o)o.textContent=JSON.stringify(out);
  var k=document.getElementById('zqpwn'); if(k)k.textContent='JS ran on '+location.origin;
})();
