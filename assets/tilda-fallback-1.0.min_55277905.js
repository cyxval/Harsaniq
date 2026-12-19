/* Offline-safe fallback for the archived invitation. */
(function(){
  function revealRecords(){
    var nodes=document.querySelectorAll('.t-records');
    Array.prototype.forEach.call(nodes,function(node){
      node.classList.add('t-records_animated');
      node.classList.add('t-records_visible');
      node.style.opacity='1';
    });
  }
  if(document.readyState==='loading'){
    document.addEventListener('DOMContentLoaded',revealRecords,{once:true});
  }else{revealRecords();}
  window.addEventListener('load',revealRecords,{once:true});
  window.setTimeout(revealRecords,5000);
})();
