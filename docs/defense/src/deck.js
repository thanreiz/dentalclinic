(function(){
  var stage=document.getElementById('stage');
  var slides=[].slice.call(document.querySelectorAll('.slide'));
  var bar=document.getElementById('bar'),sec=document.getElementById('sec'),count=document.getElementById('count');
  var i=0;
  function fitStage(){var s=Math.min(innerWidth/1920,innerHeight/1080);stage.style.transform='translate(-50%,-50%) scale('+s+')';}
  function show(n){
    i=Math.max(0,Math.min(slides.length-1,n));
    slides.forEach(function(s,k){s.classList.toggle('active',k===i);});
    bar.style.width=((i+1)/slides.length*100)+'%';
    sec.textContent=slides[i].dataset.section||'';
    count.textContent=(i+1)+' / '+slides.length;
    if(location.hash!=='#'+(i+1))history.replaceState(null,'','#'+(i+1));
    try{localStorage.setItem('molar-deck-slide',i);}catch(e){}
  }
  addEventListener('resize',fitStage);
  addEventListener('keydown',function(e){
    if(e.target.tagName==='VIDEO')return;
    var k=e.key;
    if(k==='ArrowRight'||k==='PageDown'||k===' '||k==='Enter'){e.preventDefault();show(i+1);}
    else if(k==='ArrowLeft'||k==='PageUp'||k==='Backspace'){e.preventDefault();show(i-1);}
    else if(k==='Home')show(0);else if(k==='End')show(slides.length-1);
    else if(k==='f'||k==='F'){if(document.fullscreenElement)document.exitFullscreen();else document.documentElement.requestFullscreen();}
  });
  addEventListener('click',function(e){
    if(e.target.closest('video,a,button'))return;
    show(e.clientX>innerWidth/3?i+1:i-1);
  });
  var tx=null;
  addEventListener('touchstart',function(e){tx=e.touches[0].clientX;},{passive:true});
  addEventListener('touchend',function(e){if(tx===null)return;var d=e.changedTouches[0].clientX-tx;if(Math.abs(d)>40)show(d<0?i+1:i-1);tx=null;});
  // overview video: show player only if file exists
  var v=document.querySelector('.vid video,.video video');
  if(v){var on=function(){v.closest('.vid,.video').classList.add('has');};v.addEventListener('loadedmetadata',on);if(v.readyState>=1)on();else{v.preload='metadata';v.load();}}
  fitStage();
  var start=parseInt(location.hash.slice(1),10)-1;
  if(isNaN(start)){try{start=parseInt(localStorage.getItem('molar-deck-slide'),10);}catch(e){}}
  show(isNaN(start)?0:start);
})();
