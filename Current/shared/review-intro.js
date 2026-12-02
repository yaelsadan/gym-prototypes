/* Review entry animation shared by the desktop and mobile Main Room.
   Markup and timings: assets/review-intro/review-intro-demo.html. Look: review-intro.css.

   ReviewIntro.sync(stageEl, part)  call after every render of the teacher video.
     Plays once when part.type==='review' is entered, keeps the docked word for the rest
     of the part, and fades it out (300ms) when the part ends. A re-render that replaces
     stageEl remounts the overlay at the time already played, so nothing replays.
   ReviewIntro.replay(stageEl)      plays it again (dev).
   ReviewIntro.isReview(part) */
(function(global){
  var MARKUP='<div class="rv-scrim"></div><div class="rv-lock"><div class="rv-arrowwrap"><svg width="320" height="93" viewBox="-8 0 290 84" fill="none" aria-hidden="true" style="overflow: visible; display: block"><g><path class="rv-path" d="M276 54 C250 56 228 52 214 40 C200 26 204 6 220 8 C236 10 232 36 212 45 C192 54 170 52 152 42 C136 31 140 7 156 9 C172 11 168 37 148 46 C122 56 70 52 24 40" pathLength="100" stroke="#FFE300" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"></path><path class="rv-head" d="M38 29 L22 40 L38 50" stroke="#FFE300" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"></path></g><path class="rv-tick" d="M12 26 L3 19" pathLength="100" stroke="#F7F6EF" stroke-width="3.5" stroke-linecap="round" fill="none"></path><path class="rv-tick" d="M8 40 L-3 40" pathLength="100" stroke="#F7F6EF" stroke-width="3.5" stroke-linecap="round" fill="none"></path><path class="rv-tick" d="M12 54 L3 61" pathLength="100" stroke="#F7F6EF" stroke-width="3.5" stroke-linecap="round" fill="none"></path></svg></div><div class="rv-word"><span class="rv-l" style="--d: 0.500s">R</span><span class="rv-l" style="--d: 0.560s">e</span><span class="rv-l" style="--d: 0.620s">v</span><span class="rv-l" style="--d: 0.680s">i</span><span class="rv-l" style="--d: 0.740s">e</span><span class="rv-l" style="--d: 0.800s">w</span></div></div>';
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
