/* Review entry animation shared by the desktop and mobile Main Room.
   Markup and timings: review-intro 3/review-copies-demo.html. Look: review-intro.css.
   "Fedra" is the rooms' existing @font-face for Fedra Serif PRO HL Bold.
   Copy 1 is "Let’s review!", 2 is "A quick reminder!", 3 is "Recap time!".
   A session with more than three Review parts cycles 1, 2, 3.

   ReviewIntro.sync(stageEl, part, copy)  call after every render of the teacher video.
     copy is 1, 2 or 3. Plays once when part.type==='review' is entered, keeps the docked
     word for the rest of the part, and fades it out (300ms) when the part ends.
     A re-render that replaces stageEl remounts the overlay at the time already played,
     so nothing replays. Changing copy plays that copy from the start.
   ReviewIntro.replay(stageEl)            plays the current copy again (dev).
   ReviewIntro.reviewIndex(parts, part)   1, 2 or 3 from the part's place among Review parts.
   ReviewIntro.isReview(part)
   ReviewIntro.activeCopy() */
(function(global){
  var MARKUP={
    1:"<div class=\"r1-scrim\"></div><div class=\"r1-word\"><span class=\"r1-l\" style=\"animation:r1Rise .55s cubic-bezier(.34,1.75,.64,1) calc(0.12s - var(--rv-t, 0s)) forwards, r1Hop .32s ease-out calc(1.37s - var(--rv-t, 0s))\">L</span><span class=\"r1-l\" style=\"animation:r1Rise .55s cubic-bezier(.34,1.75,.64,1) calc(0.15s - var(--rv-t, 0s)) forwards, r1Hop .32s ease-out calc(1.28s - var(--rv-t, 0s))\">e</span><span class=\"r1-l\" style=\"animation:r1Rise .55s cubic-bezier(.34,1.75,.64,1) calc(0.19s - var(--rv-t, 0s)) forwards, r1Hop .32s ease-out calc(1.21s - var(--rv-t, 0s))\">t</span><span class=\"r1-l\" style=\"animation:r1Rise .55s cubic-bezier(.34,1.75,.64,1) calc(0.23s - var(--rv-t, 0s)) forwards, r1Hop .32s ease-out calc(1.15s - var(--rv-t, 0s))\">’</span><span class=\"r1-l\" style=\"animation:r1Rise .55s cubic-bezier(.34,1.75,.64,1) calc(0.26s - var(--rv-t, 0s)) forwards, r1Hop .32s ease-out calc(1.10s - var(--rv-t, 0s))\">s</span><span class=\"r1-l\" style=\"width: 0.2170em; animation:r1Rise .55s cubic-bezier(.34,1.75,.64,1) calc(0.30s - var(--rv-t, 0s)) forwards\"></span><span class=\"r1-l\" style=\"animation:r1Rise .55s cubic-bezier(.34,1.75,.64,1) calc(0.33s - var(--rv-t, 0s)) forwards, r1Hop .32s ease-out calc(0.99s - var(--rv-t, 0s))\">r</span><span class=\"r1-l\" style=\"animation:r1Rise .55s cubic-bezier(.34,1.75,.64,1) calc(0.36s - var(--rv-t, 0s)) forwards, r1Hop .32s ease-out calc(0.91s - var(--rv-t, 0s))\">e</span><span class=\"r1-l\" style=\"animation:r1Rise .55s cubic-bezier(.34,1.75,.64,1) calc(0.40s - var(--rv-t, 0s)) forwards, r1Hop .32s ease-out calc(0.82s - var(--rv-t, 0s))\">v</span><span class=\"r1-l\" data-target=\"1\" data-expected=\"389.52\" style=\"animation:r1Rise .55s cubic-bezier(.34,1.75,.64,1) calc(0.44s - var(--rv-t, 0s)) forwards, r1Hop .32s ease-out calc(0.76s - var(--rv-t, 0s)), r1Squash .32s ease-out calc(2.15s - var(--rv-t, 0s))\">ı</span><span class=\"r1-l\" style=\"animation:r1Rise .55s cubic-bezier(.34,1.75,.64,1) calc(0.47s - var(--rv-t, 0s)) forwards, r1Hop .32s ease-out calc(0.69s - var(--rv-t, 0s))\">e</span><span class=\"r1-l\" style=\"animation:r1Rise .55s cubic-bezier(.34,1.75,.64,1) calc(0.51s - var(--rv-t, 0s)) forwards, r1Hop .32s ease-out calc(0.58s - var(--rv-t, 0s))\">w</span><span class=\"r1-l\" style=\"animation:r1Rise .55s cubic-bezier(.34,1.75,.64,1) calc(0.54s - var(--rv-t, 0s)) forwards, r1Hop .32s ease-out calc(0.50s - var(--rv-t, 0s))\">!</span><div class=\"r1-layer\" style=\"position: absolute; left: 0; top: 0; \"><svg class=\"r1-svg\" width=\"1\" height=\"1\" aria-hidden=\"true\"><path class=\"r1-trail\" d=\"M 610.6 -34.6 C 576.9 -32.0, 548.3 -37.2, 530.2 -52.8 C 512.0 -70.9, 517.2 -96.8, 538.0 -94.2 C 558.7 -91.6, 553.5 -57.9, 527.6 -46.3 C 501.7 -34.6, 473.1 -37.2, 449.8 -50.2 C 429.1 -64.4, 434.3 -95.5, 455.0 -92.9 C 475.7 -90.3, 470.5 -56.6, 444.6 -45.0 C 345.2 -32.0, 146.3 -37.2, -29.7 -52.8\" pathLength=\"100\" fill=\"none\" stroke=\"#FFE300\" stroke-width=\"3.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"></path><path class=\"r1-tick\" style=\"animation:r1Tick .45s ease-out calc(2.16s - var(--rv-t, 0s)) forwards\" d=\"M 416.9 6.8 L 426.4 -2.7\" pathLength=\"100\" stroke=\"#F7F6EF\" stroke-width=\"2.6\" stroke-linecap=\"round\" fill=\"none\"></path><path class=\"r1-tick\" style=\"animation:r1Tick .45s ease-out calc(2.16s - var(--rv-t, 0s)) forwards\" d=\"M 421.2 17.2 L 433.3 16.3\" pathLength=\"100\" stroke=\"#F7F6EF\" stroke-width=\"2.6\" stroke-linecap=\"round\" fill=\"none\"></path><path class=\"r1-tick\" style=\"animation:r1Tick .45s ease-out calc(2.16s - var(--rv-t, 0s)) forwards\" d=\"M 390.9 6.8 L 382.3 -1.9\" pathLength=\"100\" stroke=\"#F7F6EF\" stroke-width=\"2.6\" stroke-linecap=\"round\" fill=\"none\"></path></svg><div class=\"r1-ballpos\"><div class=\"r1-bounce\"><div class=\"r1-ball\"></div></div></div></div></div>",
    2:"<div class=\"r2-scrim\"></div><div class=\"r2-word\"><span class=\"r2-l\" style=\"animation:r2Rise .55s cubic-bezier(.34,1.75,.64,1) calc(0.12s - var(--rv-t, 0s)) forwards, r2Hop .32s ease-out calc(1.40s - var(--rv-t, 0s))\">A</span><span class=\"r2-l\" style=\"width: 0.2170em; animation:r2Rise .55s cubic-bezier(.34,1.75,.64,1) calc(0.15s - var(--rv-t, 0s)) forwards\"></span><span class=\"r2-l\" style=\"animation:r2Rise .55s cubic-bezier(.34,1.75,.64,1) calc(0.19s - var(--rv-t, 0s)) forwards, r2Hop .32s ease-out calc(1.30s - var(--rv-t, 0s))\">q</span><span class=\"r2-l\" style=\"animation:r2Rise .55s cubic-bezier(.34,1.75,.64,1) calc(0.23s - var(--rv-t, 0s)) forwards, r2Hop .32s ease-out calc(1.24s - var(--rv-t, 0s))\">u</span><span class=\"r2-l\" style=\"animation:r2Rise .55s cubic-bezier(.34,1.75,.64,1) calc(0.26s - var(--rv-t, 0s)) forwards, r2Hop .32s ease-out calc(1.18s - var(--rv-t, 0s))\">i</span><span class=\"r2-l\" style=\"animation:r2Rise .55s cubic-bezier(.34,1.75,.64,1) calc(0.30s - var(--rv-t, 0s)) forwards, r2Hop .32s ease-out calc(1.13s - var(--rv-t, 0s))\">c</span><span class=\"r2-l\" style=\"animation:r2Rise .55s cubic-bezier(.34,1.75,.64,1) calc(0.33s - var(--rv-t, 0s)) forwards, r2Hop .32s ease-out calc(1.07s - var(--rv-t, 0s))\">k</span><span class=\"r2-l\" style=\"width: 0.2170em; animation:r2Rise .55s cubic-bezier(.34,1.75,.64,1) calc(0.36s - var(--rv-t, 0s)) forwards\"></span><span class=\"r2-l\" style=\"animation:r2Rise .55s cubic-bezier(.34,1.75,.64,1) calc(0.40s - var(--rv-t, 0s)) forwards, r2Hop .32s ease-out calc(0.99s - var(--rv-t, 0s))\">r</span><span class=\"r2-l\" style=\"animation:r2Rise .55s cubic-bezier(.34,1.75,.64,1) calc(0.44s - var(--rv-t, 0s)) forwards, r2Hop .32s ease-out calc(0.93s - var(--rv-t, 0s))\">e</span><span class=\"r2-l\" style=\"animation:r2Rise .55s cubic-bezier(.34,1.75,.64,1) calc(0.47s - var(--rv-t, 0s)) forwards, r2Hop .32s ease-out calc(0.84s - var(--rv-t, 0s))\">m</span><span class=\"r2-l\" data-target=\"1\" data-expected=\"383.71\" style=\"animation:r2Rise .55s cubic-bezier(.34,1.75,.64,1) calc(0.51s - var(--rv-t, 0s)) forwards, r2Hop .32s ease-out calc(0.77s - var(--rv-t, 0s)), r2Squash .32s ease-out calc(2.15s - var(--rv-t, 0s))\">ı</span><span class=\"r2-l\" style=\"animation:r2Rise .55s cubic-bezier(.34,1.75,.64,1) calc(0.54s - var(--rv-t, 0s)) forwards, r2Hop .32s ease-out calc(0.71s - var(--rv-t, 0s))\">n</span><span class=\"r2-l\" style=\"animation:r2Rise .55s cubic-bezier(.34,1.75,.64,1) calc(0.58s - var(--rv-t, 0s)) forwards, r2Hop .32s ease-out calc(0.64s - var(--rv-t, 0s))\">d</span><span class=\"r2-l\" style=\"animation:r2Rise .55s cubic-bezier(.34,1.75,.64,1) calc(0.61s - var(--rv-t, 0s)) forwards, r2Hop .32s ease-out calc(0.58s - var(--rv-t, 0s))\">e</span><span class=\"r2-l\" style=\"animation:r2Rise .55s cubic-bezier(.34,1.75,.64,1) calc(0.65s - var(--rv-t, 0s)) forwards, r2Hop .32s ease-out calc(0.52s - var(--rv-t, 0s))\">r</span><span class=\"r2-l\" style=\"animation:r2Rise .55s cubic-bezier(.34,1.75,.64,1) calc(0.68s - var(--rv-t, 0s)) forwards, r2Hop .32s ease-out calc(0.47s - var(--rv-t, 0s))\">!</span><div class=\"r2-layer\" style=\"position: absolute; left: 0; top: 0; \"><svg class=\"r2-svg\" width=\"1\" height=\"1\" aria-hidden=\"true\"><path class=\"r2-trail\" d=\"M 601.1 -23.9 C 577.8 -22.1, 558.2 -25.7, 545.6 -36.4 C 533.1 -48.9, 536.7 -66.8, 551.0 -65.0 C 565.3 -63.2, 561.7 -40.0, 543.8 -31.9 C 526.0 -23.9, 506.3 -25.7, 490.2 -34.6 C 475.9 -44.4, 479.4 -65.9, 493.8 -64.1 C 508.1 -62.3, 504.5 -39.1, 486.6 -31.0 C 380.3 -22.1, 167.6 -25.7, -20.5 -36.4\" pathLength=\"100\" fill=\"none\" stroke=\"#FFE300\" stroke-width=\"2.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"></path><path class=\"r2-tick\" style=\"animation:r2Tick .45s ease-out calc(2.16s - var(--rv-t, 0s)) forwards\" d=\"M 402.6 4.7 L 409.1 -1.9\" pathLength=\"100\" stroke=\"#F7F6EF\" stroke-width=\"1.8\" stroke-linecap=\"round\" fill=\"none\"></path><path class=\"r2-tick\" style=\"animation:r2Tick .45s ease-out calc(2.16s - var(--rv-t, 0s)) forwards\" d=\"M 405.6 11.8 L 413.9 11.2\" pathLength=\"100\" stroke=\"#F7F6EF\" stroke-width=\"1.8\" stroke-linecap=\"round\" fill=\"none\"></path><path class=\"r2-tick\" style=\"animation:r2Tick .45s ease-out calc(2.16s - var(--rv-t, 0s)) forwards\" d=\"M 384.7 4.7 L 378.7 -1.3\" pathLength=\"100\" stroke=\"#F7F6EF\" stroke-width=\"1.8\" stroke-linecap=\"round\" fill=\"none\"></path></svg><div class=\"r2-ballpos\"><div class=\"r2-bounce\"><div class=\"r2-ball\"></div></div></div></div></div>",
    3:"<div class=\"r3-scrim\"></div><div class=\"r3-word\"><span class=\"r3-l\" style=\"animation:r3Rise .55s cubic-bezier(.34,1.75,.64,1) calc(0.12s - var(--rv-t, 0s)) forwards, r3Hop .32s ease-out calc(1.36s - var(--rv-t, 0s))\">R</span><span class=\"r3-l\" style=\"animation:r3Rise .55s cubic-bezier(.34,1.75,.64,1) calc(0.15s - var(--rv-t, 0s)) forwards, r3Hop .32s ease-out calc(1.25s - var(--rv-t, 0s))\">e</span><span class=\"r3-l\" style=\"animation:r3Rise .55s cubic-bezier(.34,1.75,.64,1) calc(0.19s - var(--rv-t, 0s)) forwards, r3Hop .32s ease-out calc(1.17s - var(--rv-t, 0s))\">c</span><span class=\"r3-l\" style=\"animation:r3Rise .55s cubic-bezier(.34,1.75,.64,1) calc(0.23s - var(--rv-t, 0s)) forwards, r3Hop .32s ease-out calc(1.08s - var(--rv-t, 0s))\">a</span><span class=\"r3-l\" style=\"animation:r3Rise .55s cubic-bezier(.34,1.75,.64,1) calc(0.26s - var(--rv-t, 0s)) forwards, r3Hop .32s ease-out calc(0.99s - var(--rv-t, 0s))\">p</span><span class=\"r3-l\" style=\"width: 0.2170em; animation:r3Rise .55s cubic-bezier(.34,1.75,.64,1) calc(0.30s - var(--rv-t, 0s)) forwards\"></span><span class=\"r3-l\" style=\"animation:r3Rise .55s cubic-bezier(.34,1.75,.64,1) calc(0.33s - var(--rv-t, 0s)) forwards, r3Hop .32s ease-out calc(0.87s - var(--rv-t, 0s))\">t</span><span class=\"r3-l\" data-target=\"1\" data-expected=\"358.55\" style=\"animation:r3Rise .55s cubic-bezier(.34,1.75,.64,1) calc(0.36s - var(--rv-t, 0s)) forwards, r3Hop .32s ease-out calc(0.81s - var(--rv-t, 0s)), r3Squash .32s ease-out calc(2.15s - var(--rv-t, 0s))\">ı</span><span class=\"r3-l\" style=\"animation:r3Rise .55s cubic-bezier(.34,1.75,.64,1) calc(0.40s - var(--rv-t, 0s)) forwards, r3Hop .32s ease-out calc(0.70s - var(--rv-t, 0s))\">m</span><span class=\"r3-l\" style=\"animation:r3Rise .55s cubic-bezier(.34,1.75,.64,1) calc(0.44s - var(--rv-t, 0s)) forwards, r3Hop .32s ease-out calc(0.57s - var(--rv-t, 0s))\">e</span><span class=\"r3-l\" style=\"animation:r3Rise .55s cubic-bezier(.34,1.75,.64,1) calc(0.47s - var(--rv-t, 0s)) forwards, r3Hop .32s ease-out calc(0.50s - var(--rv-t, 0s))\">!</span><div class=\"r3-layer\" style=\"position: absolute; left: 0; top: 0; \"><svg class=\"r3-svg\" width=\"1\" height=\"1\" aria-hidden=\"true\"><path class=\"r3-trail\" d=\"M 612.0 -36.2 C 576.7 -33.5, 546.9 -38.9, 527.9 -55.2 C 508.9 -74.2, 514.3 -101.3, 536.0 -98.6 C 557.7 -95.9, 552.3 -60.6, 525.2 -48.4 C 498.1 -36.2, 468.2 -38.9, 443.8 -52.5 C 422.1 -67.4, 427.5 -99.9, 449.2 -97.2 C 470.9 -94.5, 465.5 -59.3, 438.4 -47.0 C 340.0 -33.5, 143.1 -38.9, -31.0 -55.2\" pathLength=\"100\" fill=\"none\" stroke=\"#FFE300\" stroke-width=\"3.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"></path><path class=\"r3-tick\" style=\"animation:r3Tick .45s ease-out calc(2.16s - var(--rv-t, 0s)) forwards\" d=\"M 387.2 7.1 L 397.1 -2.8\" pathLength=\"100\" stroke=\"#F7F6EF\" stroke-width=\"2.7\" stroke-linecap=\"round\" fill=\"none\"></path><path class=\"r3-tick\" style=\"animation:r3Tick .45s ease-out calc(2.16s - var(--rv-t, 0s)) forwards\" d=\"M 391.7 18.0 L 404.3 17.0\" pathLength=\"100\" stroke=\"#F7F6EF\" stroke-width=\"2.7\" stroke-linecap=\"round\" fill=\"none\"></path><path class=\"r3-tick\" style=\"animation:r3Tick .45s ease-out calc(2.16s - var(--rv-t, 0s)) forwards\" d=\"M 360.0 7.1 L 351.0 -1.9\" pathLength=\"100\" stroke=\"#F7F6EF\" stroke-width=\"2.7\" stroke-linecap=\"round\" fill=\"none\"></path></svg><div class=\"r3-ballpos\"><div class=\"r3-bounce\"><div class=\"r3-ball\"></div></div></div></div></div>"
  };
  var FONT='700 1em "Fedra"';
  var LEAVE_MS=300;

  var fonts=null;
  function whenFonts(){
    if(!fonts){
      var f=document.fonts;
      fonts=f?f.load(FONT).catch(function(){}).then(function(){ return f.ready; }):Promise.resolve();
    }
    return fonts;
  }

  var key=null, start=0, leaveStart=0, leaveT=null, seq=0, node=null, host=null, copy=1;

  function now(){ return performance.now(); }
  function secs(t0){ return Math.max(0,(now()-t0)/1000); }
  function isReview(part){ return !!(part && part.type==='review'); }
  function partKey(part){ return part.id!=null?String(part.id):part.name; }
  function normCopy(n){ n=Number(n); return (n===1||n===2||n===3)?n:1; }
  function reviewIndex(parts, part){
    var n=0, found=1;
    if(!parts) return 1;
    for(var i=0;i<parts.length;i++){
      if(!isReview(parts[i])) continue;
      var idx=(n%3)+1;
      n++;
      if(parts[i]===part) found=idx;
    }
    return found;
  }

  function removeNode(){ if(node && node.parentNode) node.parentNode.removeChild(node); node=null; }
  function align(root){
    var target=root.querySelector('[data-target]');
    var layer=root.querySelector('[class$="-layer"]');
    if(!target||!layer) return;
    layer.style.transform='translateX('+(target.offsetLeft-parseFloat(target.dataset.expected))+'px)';
  }
  function mount(stageEl,t){
    removeNode();
    node=document.createElement('div');
    node.className='rv-overlay';
    node.innerHTML=MARKUP[copy];
    node.style.setProperty('--rv-t',t.toFixed(3)+'s');
    stageEl.appendChild(node);
    align(node);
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

  function sync(stageEl,part,copyIndex){
    host=stageEl||null;
    if(isReview(part)){
      var c=normCopy(copyIndex);
      var k=partKey(part)+'#'+c;
      if(k!==key){
        finishLeave();
        key=k;
        copy=c;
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

  global.ReviewIntro={sync:sync,replay:replay,isReview:isReview,reviewIndex:reviewIndex,activeCopy:function(){return copy;}};
})(window);
