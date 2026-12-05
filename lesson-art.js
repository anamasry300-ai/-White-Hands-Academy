/* White Hands Academy — original art for lesson headers.
   Every shape below is drawn here in code as SVG. No photographs, no third-party
   assets, nothing borrowed: the only licence involved is this repository's own.
   Each lesson key (A1-1, B2-3, …) maps deterministically to its own composition,
   so every lesson gets a visual of its own and the same lesson always looks the same. */
(function(){
  var GOLD='#d4a85a';

  function hash(str){
    var h=2166136261,i;
    for(i=0;i<str.length;i++){ h^=str.charCodeAt(i); h=Math.imul(h,16777619); }
    return h>>>0;
  }
  function maker(seed){
    var x=seed||1;
    return function(){ x^=x<<13; x>>>=0; x^=x>>>17; x^=x<<5; x>>>=0; return x/4294967296; };
  }
  function g(x,y,s,inner){ return '<g transform="translate('+x+' '+y+') scale('+s+')">'+inner+'</g>'; }

  var PAL={
    A:{sky1:'#191310',sky2:'#2b1e13',glow:'#e0b34a',acc:'#d4a85a',acc2:'#8a5f2a',ground:'#110c08',soft:'rgba(212,168,90,.16)'},
    B:{sky1:'#171210',sky2:'#26190f',glow:'#e08a4a',acc:'#c98d4a',acc2:'#7a4a22',ground:'#0f0b07',soft:'rgba(224,138,74,.15)'},
    C:{sky1:'#10171a',sky2:'#172528',glow:'#5fbf8a',acc:'#8fbfa0',acc2:'#3f6b57',ground:'#0b1012',soft:'rgba(95,191,138,.14)'},
    D:{sky1:'#141318',sky2:'#221f2a',glow:'#b9a0e0',acc:'#c2b0d8',acc2:'#5d4b7a',ground:'#0d0c11',soft:'rgba(185,160,224,.14)'}
  };

  /* ---------- props: each drawn standing on y=0, about 150 tall ---------- */
  function cupSide(p){
    return '<ellipse cx="0" cy="2" rx="72" ry="10" fill="rgba(0,0,0,.35)"/>'+
      '<path d="M-62 0 h124 l-12 -46 q-2 -8 -10 -8 h-80 q-8 0 -10 8 z" fill="#1d2128" stroke="'+p.acc+'" stroke-opacity=".45"/>'+
      '<path d="M62 -6 q26 2 24 16 q-2 12 -22 12" fill="none" stroke="'+p.acc+'" stroke-opacity=".5" stroke-width="4"/>'+
      '<ellipse cx="0" cy="-50" rx="60" ry="9" fill="#0d0f13"/>'+
      '<ellipse cx="0" cy="-50" rx="52" ry="7" fill="'+p.acc2+'"/>'+
      '<ellipse cx="0" cy="-50" rx="40" ry="5" fill="'+p.acc+'" opacity=".55"/>'+
      '<g class="la-steam" opacity=".5" stroke="#fff" stroke-opacity=".28" stroke-width="3" fill="none" stroke-linecap="round">'+
      '<path d="M-18 -66 q8 -18 -2 -30 q-8 -12 2 -24"/><path d="M6 -66 q8 -18 -2 -30 q-8 -12 2 -24"/></g>';
  }
  function machine(p){
    return '<ellipse cx="0" cy="2" rx="86" ry="10" fill="rgba(0,0,0,.35)"/>'+
      '<rect x="-78" y="-150" width="156" height="150" rx="10" fill="#1b2027" stroke="'+p.acc+'" stroke-opacity=".35"/>'+
      '<rect x="-70" y="-142" width="140" height="34" rx="6" fill="#101419"/>'+
      '<circle cx="-40" cy="-125" r="9" fill="none" stroke="'+p.acc+'" stroke-width="2.5"/>'+
      '<path d="M-40 -125 l5 -6" stroke="'+p.acc+'" stroke-width="2.5"/>'+
      '<rect x="10" y="-136" width="46" height="8" rx="4" fill="'+p.acc+'" opacity=".5"/>'+
      '<rect x="-34" y="-96" width="68" height="16" rx="4" fill="#2a3038"/>'+
      '<path d="M-16 -80 h32 v12 h-32z" fill="'+p.acc2+'"/>'+
      '<rect x="-58" y="-58" width="116" height="10" rx="3" fill="#2a3038"/>'+
      '<path d="M-22 -46 h44 l-6 -18 h-32z" fill="#12161b" stroke="'+p.acc+'" stroke-opacity=".4"/>'+
      '<g class="la-steam" opacity=".55" stroke="#fff" stroke-opacity=".22" stroke-width="3" fill="none" stroke-linecap="round">'+
      '<path d="M0 -100 q8 -14 0 -24"/><path d="M-18 -100 q8 -14 0 -24"/><path d="M18 -100 q8 -14 0 -24"/></g>';
  }
  function portafilter(p){
    return '<ellipse cx="0" cy="2" rx="80" ry="9" fill="rgba(0,0,0,.32)"/>'+
      '<g transform="translate(-10 0) rotate(-6)">'+
      '<rect x="-46" y="-18" width="92" height="16" rx="4" fill="#20262e" stroke="'+p.acc+'" stroke-opacity=".35"/>'+
      '<path d="M-40 -18 l6 -22 h68 l6 22z" fill="#171c22" stroke="'+p.acc+'" stroke-opacity=".3"/>'+
      '<ellipse cx="0" cy="-40" rx="40" ry="7" fill="'+p.acc2+'"/>'+
      '<ellipse cx="0" cy="-41" rx="30" ry="5" fill="'+p.acc+'" opacity=".5"/>'+
      '<rect x="46" y="-14" width="66" height="8" rx="4" fill="#2a3038"/>'+
      '<rect x="104" y="-16" width="18" height="12" rx="4" fill="'+p.acc+'" opacity=".6"/>'+
      '</g>';
  }
  function beans(p){
    var out='<ellipse cx="0" cy="2" rx="78" ry="9" fill="rgba(0,0,0,.32)"/>';
    var pos=[[-46,-14,1],[-14,-22,1.1],[20,-14,.95],[46,-26,.8],[-2,-44,.85]];
    pos.forEach(function(b){
      out+='<g transform="translate('+b[0]+' '+b[1]+') scale('+b[2]+') rotate(-14)">'+
        '<ellipse rx="20" ry="14" fill="'+p.acc+'"/>'+
        '<path d="M-16 2 q16 -14 32 0" fill="none" stroke="'+p.acc2+'" stroke-width="2.6"/></g>';
    });
    return out;
  }
  function drum(p){
    return '<ellipse cx="0" cy="2" rx="90" ry="10" fill="rgba(0,0,0,.34)"/>'+
      '<path d="M-76 -78 h152 a10 10 0 0 1 10 10 v34 a10 10 0 0 1 -10 10 h-152 a10 10 0 0 1 -10 -10 v-34 a10 10 0 0 1 10 -10z" fill="#1b2027" stroke="'+p.acc+'" stroke-opacity=".35"/>'+
      '<circle cx="0" cy="-56" r="26" fill="#12161b" stroke="'+p.acc+'" stroke-opacity=".45"/>'+
      '<g class="la-spin-slow" style="transform-origin:0px -56px"><path d="M0 -56 l18 -10" stroke="'+p.acc+'" stroke-width="3"/><circle cx="0" cy="-56" r="4" fill="'+p.acc+'"/></g>'+
      '<path d="M-26 -88 h52 l-10 -26 h-32z" fill="#22282f" stroke="'+p.acc+'" stroke-opacity=".3"/>'+
      '<rect x="-58" y="-18" width="116" height="12" rx="4" fill="#2a3038"/>'+
      '<g class="la-flicker"><path d="M0 -18 q10 -18 0 -34 q-10 16 0 34z" fill="'+p.glow+'" opacity=".85"/></g>'+
      '<g class="la-steam" opacity=".4" stroke="#fff" stroke-opacity=".2" stroke-width="3" fill="none" stroke-linecap="round"><path d="M-30 -104 q10 -16 0 -28"/><path d="M10 -104 q10 -16 0 -28"/></g>';
  }
  function dripper(p){
    return '<ellipse cx="0" cy="2" rx="76" ry="9" fill="rgba(0,0,0,.3)"/>'+
      '<path d="M-56 -46 h112 l-46 -58 h-20z" fill="#1d232a" stroke="'+p.acc+'" stroke-opacity=".4"/>'+
      '<path d="M-46 -52 h92 l-38 -46 h-16z" fill="'+p.acc2+'" opacity=".8"/>'+
      '<rect x="-40" y="-46" width="80" height="46" rx="8" fill="#161a20" stroke="'+p.acc+'" stroke-opacity=".3"/>'+
      '<path d="M-30 -40 h60 v14 h-60z" fill="'+p.acc2+'" opacity=".55"/>'+
      '<g class="la-drip" stroke="'+p.acc+'" stroke-width="2.4" stroke-linecap="round"><path d="M0 -108 v-8"/><path d="M0 -96 v-6"/></g>';
  }
  function bowl(p){
    return '<ellipse cx="0" cy="2" rx="76" ry="9" fill="rgba(0,0,0,.3)"/>'+
      '<path d="M-56 0 a56 42 0 0 0 112 0 z" fill="#1c2128" stroke="'+p.acc+'" stroke-opacity=".4"/>'+
      '<ellipse cx="0" cy="0" rx="56" ry="12" fill="#0f1318"/>'+
      '<ellipse cx="0" cy="-2" rx="48" ry="9" fill="'+p.acc2+'"/>'+
      '<ellipse cx="-12" cy="-4" rx="18" ry="4" fill="'+p.acc+'" opacity=".45"/>'+
      '<g transform="translate(46 -34) rotate(24)"><rect x="0" y="-3" width="56" height="5" rx="2.5" fill="'+p.acc+'" opacity=".8"/><ellipse cx="60" cy="-1" rx="12" ry="8" fill="'+p.acc+'" opacity=".6"/></g>';
  }
  function wheel(p){
    var out='<circle cx="0" cy="-70" r="70" fill="none" stroke="'+p.acc+'" stroke-opacity=".18" stroke-width="18"/>';
    var seg=[[0,40,'.55'],[60,30,'.4'],[110,50,'.3'],[190,40,'.45'],[250,50,'.35'],[320,30,'.5']];
    seg.forEach(function(s){
      out+='<circle cx="0" cy="-70" r="70" fill="none" stroke="'+p.acc+'" stroke-opacity="'+s[2]+'" stroke-width="18" '+
        'stroke-dasharray="'+(70*Math.PI*2*(s[1]/360)).toFixed(1)+' 999" transform="rotate('+s[0]+' 0 -70)"/>';
    });
    out+='<g class="la-spin-slow" style="transform-origin:0px -70px"><circle cx="0" cy="-70" r="46" fill="none" stroke="'+p.acc+'" stroke-opacity=".35" stroke-dasharray="6 10"/></g>';
    return out;
  }
  function chart(p){
    var out='<rect x="-74" y="-146" width="148" height="146" rx="10" fill="#171c22" stroke="'+p.acc+'" stroke-opacity=".3"/>';
    var hs=[46,74,58,96,66];
    hs.forEach(function(h,i){
      out+='<rect class="la-grow" x="'+(-58+i*26)+'" y="'+(-16-h)+'" width="16" height="'+h+'" rx="4" fill="'+p.acc+'" opacity="'+(0.35+i*0.11).toFixed(2)+'" style="animation-delay:'+(i*0.25).toFixed(2)+'s"/>';
    });
    out+='<path d="M-64 -14 h128" stroke="'+p.acc+'" stroke-opacity=".35" stroke-width="2"/>';
    return out;
  }
  function coins(p){
    var out='<ellipse cx="0" cy="2" rx="70" ry="9" fill="rgba(0,0,0,.3)"/>';
    for(var i=0;i<4;i++){
      out+='<ellipse cx="'+(-26+i*2)+'" cy="'+(-8-i*11)+'" rx="30" ry="8" fill="'+p.acc+'" opacity="'+(0.9-i*0.12).toFixed(2)+'"/>'+
           '<ellipse cx="'+(-26+i*2)+'" cy="'+(-11-i*11)+'" rx="30" ry="8" fill="'+p.acc2+'"/>';
    }
    out+='<g transform="translate(46 -60) rotate(6)"><rect x="-26" y="-40" width="52" height="80" rx="4" fill="#1b2027" stroke="'+p.acc+'" stroke-opacity=".4"/>'+
      '<path d="M-16 -24 h32 M-16 -10 h32 M-16 4 h20" stroke="'+p.acc+'" stroke-opacity=".55" stroke-width="2.4"/></g>';
    return out;
  }
  function pitcher(p){
    return '<ellipse cx="0" cy="2" rx="70" ry="9" fill="rgba(0,0,0,.3)"/>'+
      '<path d="M-40 0 h80 l-8 -70 h-64z" fill="#1e242b" stroke="'+p.acc+'" stroke-opacity=".45"/>'+
      '<path d="M40 -66 l16 -8 l-2 14z" fill="#1e242b" stroke="'+p.acc+'" stroke-opacity=".45"/>'+
      '<path d="M-34 -70 h68" stroke="'+p.acc+'" stroke-opacity=".5" stroke-width="3"/>'+
      '<g class="la-pour" stroke="#fff" stroke-opacity=".35" stroke-width="4" stroke-linecap="round" fill="none"><path d="M56 -80 q10 12 4 26"/></g>'+
      '<path d="M-16 -34 h32 M-16 -18 h32" stroke="'+p.acc+'" stroke-opacity=".3" stroke-width="2"/>';
  }
  function leaf(p){
    return '<ellipse cx="0" cy="2" rx="70" ry="9" fill="rgba(0,0,0,.28)"/>'+
      '<path d="M-4 0 C-6 -46 -2 -80 10 -116" stroke="'+p.acc2+'" stroke-width="6" fill="none" stroke-linecap="round"/>'+
      '<path d="M6 -86 C-22 -92 -38 -78 -44 -60 C-18 -56 -2 -66 6 -86z" fill="'+p.acc+'" opacity=".55"/>'+
      '<path d="M8 -60 C36 -66 52 -52 58 -34 C32 -30 16 -40 8 -60z" fill="'+p.acc+'" opacity=".42"/>'+
      '<circle cx="-30" cy="-48" r="9" fill="'+p.acc+'"/><circle cx="34" cy="-30" r="8" fill="'+p.acc+'" opacity=".9"/>'+
      '<circle cx="-14" cy="-30" r="7" fill="'+p.acc2+'"/>';
  }
  function sack(p){
    return '<ellipse cx="0" cy="2" rx="76" ry="9" fill="rgba(0,0,0,.3)"/>'+
      '<path d="M-46 0 q-6 -54 14 -74 q-8 -14 4 -22 h56 q12 8 4 22 q20 20 14 74z" fill="#20262e" stroke="'+p.acc+'" stroke-opacity=".35"/>'+
      '<path d="M-30 -74 q30 -10 60 0" stroke="'+p.acc+'" stroke-opacity=".5" stroke-width="3" fill="none"/>'+
      '<g opacity=".9">'+g(56,-2,.45,beans(p))+'</g>';
  }
  function route(p){
    return '<path d="M-140 -30 C-80 -96 -10 -8 60 -66 C110 -106 150 -60 190 -96" fill="none" stroke="'+p.acc+'" stroke-opacity=".55" stroke-width="3" stroke-dasharray="8 10" class="la-dash"/>'+
      '<g><circle cx="-140" cy="-30" r="7" fill="'+p.acc+'"/><circle cx="60" cy="-66" r="7" fill="'+p.acc+'"/><circle cx="190" cy="-96" r="7" fill="'+p.acc+'"/></g>'+
      '<g class="la-bob"><path d="M60 -104 a10 10 0 1 0 .1 0z" fill="'+p.acc2+'"/></g>';
  }

  var POOL={
    A:[cupSide,portafilter,machine,beans,leaf,pitcher],
    B:[drum,dripper,beans,cupSide,sack,leaf],
    C:[bowl,wheel,chart,coins,cupSide,pitcher],
    D:[route,cupSide,beans,leaf,chart]
  };

  function bg(p,seed){
    var r=maker(seed);
    var gx=140+Math.floor(r()*520);
    var out='<defs><linearGradient id="laSky'+seed+'" x1="0" y1="0" x2="0" y2="1">'+
      '<stop offset="0" stop-color="'+p.sky1+'"/><stop offset="1" stop-color="'+p.sky2+'"/></linearGradient>'+
      '<radialGradient id="laGlow'+seed+'"><stop offset="0" stop-color="'+p.glow+'" stop-opacity=".30"/><stop offset="1" stop-color="'+p.glow+'" stop-opacity="0"/></radialGradient>'+
      '<pattern id="laDots'+seed+'" width="26" height="26" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.1" fill="'+p.acc+'" opacity=".12"/></pattern></defs>'+
      '<rect width="800" height="420" fill="url(#laSky'+seed+')"/>'+
      '<rect width="800" height="420" fill="url(#laDots'+seed+')"/>'+
      '<circle class="la-pulse" cx="'+gx+'" cy="96" r="170" fill="url(#laGlow'+seed+')"/>'+
      '<path d="M0 246 q120 -26 240 -4 t280 -8 t280 6 v186 H0z" fill="'+p.ground+'" opacity=".9"/>'+
      '<path d="M0 246 q120 -26 240 -4 t280 -8 t280 6" fill="none" stroke="'+p.acc+'" stroke-opacity=".28" stroke-width="2"/>';
    return out;
  }

  /* Lighter skies for small cards: at card size the dark scenes read as an empty panel. */
  var BRI={
    A:['#2e2318','#553c22','#2a1d12'],
    B:['#2c2016','#523520','#291d11'],
    C:['#1e2d2e','#35514a','#182322'],
    D:['#262433','#403857','#1e1c27']
  };
  function sceneInner(key,opts){
    opts=opts||{};
    var a0=(key||'A')[0];
    var p=PAL[a0]||PAL.A;
    if(opts.bright&&BRI[a0]){
      p={sky1:BRI[a0][0],sky2:BRI[a0][1],glow:p.glow,acc:p.acc,acc2:p.acc2,ground:BRI[a0][2],soft:p.soft};
    }
    var seed=hash(key||'A1-1');
    var r=maker(seed);
    var pool=POOL[(key||'A')[0]]||POOL.A;
    var used=[], props='';
    var xs=[170,400,630];
    for(var i=0;i<3;i++){
      var idx=Math.floor(r()*pool.length), guard=0;
      while(used.indexOf(idx)>=0 && guard++<12){ idx=Math.floor(r()*pool.length); }
      used.push(idx);
      var scale=(0.72+r()*0.3)*(opts.scale||1);
      props+=g(xs[i]+(r()*36-18),244-(opts.lift||0)+(r()*6-3),scale,pool[idx](p));
    }
    var floaters='';
    for(var j=0;j<(opts.plain?0:3);j++){
      floaters+=g(90+r()*620,50+r()*110,0.3+r()*0.22,
        '<g class="la-bob" style="animation-delay:'+(j*0.7).toFixed(1)+'s"><ellipse rx="18" ry="12" fill="'+p.acc+'" opacity=".22"/><path d="M-14 2 q14 -12 28 0" stroke="'+p.acc2+'" stroke-opacity=".35" stroke-width="2" fill="none"/></g>');
    }
    return {p:p, seed:seed, body:bg(p,seed)+floaters+props};
  }

  function art(key, lang){
    var sc=sceneInner(key);
    var svg='<svg viewBox="0 0 800 420" preserveAspectRatio="xMidYMid slice" aria-hidden="true">'+sc.body+'</svg>';
    var credit=(lang==='en')?'Original illustration · White Hands Academy':'رسم أصلي · أكاديمية الأيادي البيضاء';
    return '<div class="ls-hero-art">'+svg+'<span class="la-credit">'+credit+'</span></div>';
  }

  /* A standalone SVG as a data URI, for every place the app used to load a photo.
     Same art system, so cards and figures stop borrowing images nobody licensed. */
  var URIKEY={};
  function build(key,mode){
    var card=(mode==='card');
    var k=key||'A1-1';
    var sc=sceneInner(k, card?{bright:true,scale:1.3,lift:34,plain:true}:null);
    var svg='<svg xmlns="http://www.w3.org/2000/svg" width="800" height="420" viewBox="0 0 800 420" '+
      'preserveAspectRatio="xMidYMid slice">'+sc.body+'</svg>';
    var uri='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg)
      .replace(/\(/g,'%28').replace(/\)/g,'%29').replace(/'/g,'%27');
    URIKEY[uri]=k;
    return uri;
  }
  window.artURI=function(key,mode){ return build(key,mode); };
  /* A data URI handed back in keeps its original key, so a card can re-render the
     same picture at card size instead of inventing a new one. */
  window.artRekey=function(uri,mode){ return build(URIKEY[uri]||'A1-1',mode); };

  window.lessonArt=art;
})();
