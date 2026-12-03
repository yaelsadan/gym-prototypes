/* Review entry animation shared by the desktop and mobile Main Room.
   Markup and timings: assets/review-intro 2/review-ball-arrow-demo.html. Look: review-intro.css.
   "Fedra" is the rooms' existing @font-face for Fedra Serif PRO HL Bold.

   ReviewIntro.sync(stageEl, part)  call after every render of the teacher video.
     Plays once when part.type==='review' is entered, keeps the docked word for the rest
     of the part, and fades it out (300ms) when the part ends. A re-render that replaces
     stageEl remounts the overlay at the time already played, so nothing replays.
   ReviewIntro.replay(stageEl)      plays it again (dev).
   ReviewIntro.isReview(part) */
(function(global){
  function t(s){ return 'calc('+s+'s - var(--rv-t, 0s))'; }
  var MARKUP=''
    +'<div class="ra-scrim"></div>'
    +'<div class="ra-word">'
    +'<span class="ra-l" style="animation: raRise .55s cubic-bezier(.34,1.75,.64,1) '+t(0.12)+' forwards, raHop .32s ease-out '+t(1.09)+'">R</span>'
    +'<span class="ra-l" style="animation: raRise .55s cubic-bezier(.34,1.75,.64,1) '+t(0.17)+' forwards, raHop .32s ease-out '+t(0.98)+'">e</span>'
    +'<span class="ra-l" style="animation: raRise .55s cubic-bezier(.34,1.75,.64,1) '+t(0.22)+' forwards, raHop .32s ease-out '+t(0.87)+'">v</span>'
    +'<span class="ra-l" style="animation: raRise .55s cubic-bezier(.34,1.75,.64,1) '+t(0.27)+' forwards, raHop .32s ease-out '+t(0.77)+', raSquash .32s ease-out '+t(1.90)+'">ı</span>'
    +'<span class="ra-l" style="animation: raRise .55s cubic-bezier(.34,1.75,.64,1) '+t(0.32)+' forwards, raHop .32s ease-out '+t(0.70)+'">e</span>'
    +'<span class="ra-l" style="animation: raRise .55s cubic-bezier(.34,1.75,.64,1) '+t(0.37)+' forwards, raHop .32s ease-out '+t(0.55)+'">w</span>'
    +'<svg class="ra-svg" width="1" height="1" aria-hidden="true"><path class="ra-trail" d="M 420.0 -40.0 C 373.2 -36.4, 333.6 -43.6, 308.4 -65.2 C 283.2 -90.4, 290.4 -126.4, 319.2 -122.8 C 348.0 -119.2, 340.8 -72.4, 304.8 -56.2 C 268.8 -40.0, 229.2 -43.6, 196.8 -61.6 C 168.0 -81.4, 175.2 -124.6, 204.0 -121.0 C 232.8 -117.4, 225.6 -70.6, 189.6 -54.4 C 142.8 -36.4, 49.2 -43.6, -33.6 -65.2" pathLength="100" fill="none" stroke="#FFE300" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"></path>'
    +'<path class="ra-tick" style="animation: raTick .45s ease-out '+t(1.91)+' forwards" d="M 236 8 L 247 -3" pathLength="100" stroke="#F7F6EF" stroke-width="3" stroke-linecap="round" fill="none"></path>'
    +'<path class="ra-tick" style="animation: raTick .45s ease-out '+t(1.91)+' forwards" d="M 241 20 L 255 19" pathLength="100" stroke="#F7F6EF" stroke-width="3" stroke-linecap="round" fill="none"></path>'
    +'<path class="ra-tick" style="animation: raTick .45s ease-out '+t(1.91)+' forwards" d="M 206 8 L 196 -2" pathLength="100" stroke="#F7F6EF" stroke-width="3" stroke-linecap="round" fill="none"></path></svg>'
    +'<div class="ra-ballpos"><div class="ra-bounce"><div class="ra-ball"></div></div></div>'
    +'</div>';
  var FONT='700 1em "Fedra"';
  var LEAVE_MS=300;

  var fonts=null;
  function whenFonts(){
    if(!fonts){
      var f=document.fonts;
      fonts=f?f.load(FONT).then(function(){ return f.ready; }).catch(function(){}):Promise.resolve();
    }
    return fonts;
  }

  var key=null, start=0, leaveStart=0, leaveT=null, seq=0, node=null, host=null;

  function now(){ return performance.now(); }
  function secs(t0){ return Math.max(0,(now()-t0)/1000); }
  function isReview(part){ return !!(part && part.type==='review'); }
  function partKey(part){ return part.id!=null?String(part.id):part.name; }

  function removeNode(){ if(node && node.parentNode) node.parentNode.removeChild(node); node=null; }
  function mount(stageEl,t){
    removeNode();
    node=document.createElement('div');
    node.className='rv-overlay';
    node.innerHTML=MARKUP;
    node.style.setProperty('--rv-t',t.toFixed(3)+'s');
    stageEl.appendChild(node);
  }
  function markLeaving(){
    if(!node) return;
    node.style.setProperty('--rv-lt',secs(leaveStart).toFixed(3)+'s');
    node.classList.add('is-leaving');
  }
  function finishLeave(){
    clearTimeout(leaveT); leaveT=null;
    leaveStart=0; start=0;
    removeNode();
  }
  function begin(){
    var my=++seq;
    whenFonts().then(function(){
      if(my!==seq) return;
      start=now();
      if(host && host.isConnected) mount(host,0);
    });
  }
  function leave(stageEl){
    key=null; seq++;
    if(!start){ finishLeave(); return; }
    leaveStart=now();
    if(stageEl && !(node && node.parentNode===stageEl)) mount(stageEl,secs(start));
    markLeaving();
    leaveT=setTimeout(finishLeave,LEAVE_MS);
  }

  function sync(stageEl,part){
    host=stageEl||null;
    if(isReview(part)){
      var k=partKey(part);
      if(k!==key){
        finishLeave();
        key=k;
        begin();
        return;
      }
      if(start && host && !(node && node.parentNode===host)) mount(host,secs(start));
      return;
    }
    if(key!==null){ leave(host); return; }
    if(leaveStart && host && !(node && node.parentNode===host)){
      mount(host,secs(start));
      markLeaving();
    }
  }

  function replay(stageEl){
    if(key===null) return false;
    host=stageEl||host;
    finishLeave();
    begin();
    return true;
  }

  global.ReviewIntro={sync:sync,replay:replay,isReview:isReview};
})(window);
