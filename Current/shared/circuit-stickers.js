/* Circuit stickers shared by the desktop and mobile practice rooms.
   To add a teacher: drop the PNG in
   student-practice-rooms-desktop/assets/gym-stickers and append its path to one pool. */
(function(global){
  var script=document.currentScript;
  var ROOT=new URL('../student-practice-rooms-desktop/assets/gym-stickers/', script.src).href;
  var POOLS={
    '{question_feminine_singular}':[
      'singles/female-01_RAS0726.png',
      'singles/female-02_RAS1120.png',
      'singles/female-03_RAS1159.png',
      'singles/female-04_RAS1192.png',
      'singles/female-05_RAS1266.png',
      'singles/female-06_RAS1292.png'
    ],
    '{question_masculine_singular}':[
      'singles/male-01_RAS0699.png',
      'singles/male-02_RAS2173.png',
      'singles/male-03_RAS2254.png',
      'singles/male-04_RAS1429.png'
    ],
    '{question_feminine_plural}':[
      'plurals/atten-2-women.png'
    ],
    '{question_masculine_plural}':[
      'plurals/atem-2-men.png',
      'plurals/atem-mixed-3.png'
    ],
    '{question_mixed_plural}':[
      'plurals/atem-mixed-3.png'
    ]
  };
  var VARIANTS=[
    {id:'man', label:'Man', question:'{question_masculine_singular}', alt:'Talk to him (masculine singular)'},
    {id:'woman', label:'Woman', question:'{question_feminine_singular}', alt:'Talk to her (feminine singular)'},
    {id:'men', label:'Men', question:'{question_masculine_plural}', alt:'Talk to them (masculine plural)'},
    {id:'women', label:'Women', question:'{question_feminine_plural}', alt:'Talk to them (feminine plural)'},
    {id:'pair', label:'Man and woman', question:'{question_mixed_plural}', alt:'Talk to them (mixed plural)'}
  ];
  var preloaded={};
  function variant(id){
    var i;
    for(i=0;i<VARIANTS.length;i++) if(VARIANTS[i].id===id) return VARIANTS[i];
    return VARIANTS[0];
  }
  function preload(src){
    if(!src||preloaded[src]) return;
    preloaded[src]=1;
    var img=new Image();
    img.src=src;
  }
  function choices(question, lastSrc){
    var pool=POOLS[question]||[], urls=[], fresh=[], i, src;
    for(i=0;i<pool.length;i++){
      src=ROOT+pool[i];
      urls.push(src);
      if(src!==lastSrc) fresh.push(src);
    }
    return fresh.length?fresh:urls;
  }
  /* count turns. forceId locks every turn to one question. Never repeat a question,
     and never repeat a sticker file, unless that question was forced and its pool has one file. */
  function plan(count, forceId){
    var ids=[], stickers=[], last='', lastSrc='', guard, id, v, options, i;
    count=count|0;
    for(i=0;i<count;i++){
      guard=0;
      do{
        if(forceId) id=forceId;
        else id=VARIANTS[Math.floor(Math.random()*VARIANTS.length)].id;
        v=variant(id);
        options=choices(v.question, lastSrc);
        guard++;
      }while(!forceId && (id===last || (options.length===1 && options[0]===lastSrc)) && guard<12);
      ids.push(v.id);
      last=v.id;
      lastSrc=options[Math.floor(Math.random()*options.length)];
      stickers.push(lastSrc);
      preload(lastSrc);
    }
    var key, pool;
    for(key in POOLS){
      pool=POOLS[key];
      for(i=0;i<pool.length;i++) preload(ROOT+pool[i]);
    }
    return {ids:ids, stickers:stickers};
  }
  function memory(){ return {src:'', tilt:'-3deg', plural:false}; }
  function reset(mem){
    if(!mem) return;
    mem.src=''; mem.tilt='-3deg'; mem.plural=false;
  }
  /* Current sticker only. The previous one is a 120ms fade while the new one slaps in. */
  function card(mem, slot, ids, stickers){
    var v=variant((ids||[])[slot]);
    var src=(stickers||[])[slot]||'';
    var tilt=(slot%2?3:-3)+'deg';
    var plural=v.question.indexOf('plural')!==-1;
    var slap=!mem.src||mem.src!==src;
    var ghost='';
    if(mem.src&&mem.src!==src){
      ghost='<img class="ckt-sticker is-out'+(mem.plural?' is-plural':'')+'" style="--tilt:'+mem.tilt+'" alt="" src="'+mem.src+'">';
    }
    mem.src=src; mem.tilt=tilt; mem.plural=plural;
    return '<div class="ckt"><div class="ckt-stage" style="--tilt:'+tilt+'">'
      +ghost
      +'<img class="ckt-sticker'+(plural?' is-plural':'')+(slap?' is-in':'')+'" style="--tilt:'+tilt+'" alt="'+v.alt+'" src="'+src+'">'
      +'</div></div>';
  }
  global.GymStickers={
    variant:variant, plan:plan, card:card, memory:memory, reset:reset
  };
})(window);
