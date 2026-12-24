(function(){
"use strict";
var C=window.INVITE||{};
var GROOM=C.groom||'',BRIDE=C.bride||'',GROOM_PARENTS=C.groomParents||'',BRIDE_PARENTS=C.brideParents||'';
var WEDDING=new Date(C.weddingStart);
var FUNCTIONS=(Array.isArray(C.functions)?C.functions:[]).map(function(f){return [f.name,f.day,f.time,f.place,f.dress,f.swatch,f.scene,f.icon]});
var PHOTOS=(Array.isArray(C.photos)?C.photos:[]).map(function(p){return [p.src,p.caption]});
var A={hero:'assets/photos/hero.jpg',bouquet:'assets/art/bouquet.webp',hang:'assets/art/hang.webp',rose:'assets/art/rose.webp',jas:'assets/art/jas.webp',petal_pink:'assets/art/petal_pink.webp',petal_white:'assets/art/petal_white.webp',petal_red:'assets/art/petal_red.webp',lantern:'assets/art/lantern.webp',ganesh:'assets/art/ganesh.webp',medallion:'assets/art/medallion.webp',velvet:'assets/art/velvet.jpg',marigold:'assets/art/marigold.webp',bouquet_blur:'assets/art/bouquet_blur.webp',rose_blur:'assets/art/rose_blur.webp',pink_blur:'assets/art/pink_blur.webp'};
var $=function(s,r){return (r||document).querySelector(s)}, $$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
var esc=function(v){return String(v==null?'':v).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')};

document.documentElement.classList.add('lock');
try{history.scrollRestoration='manual'}catch(e){}
window.scrollTo(0,0);
$$('img[data-a]').forEach(function(i){var k=i.getAttribute('data-a');if(A[k])i.src=A[k]});

/* parents */
[[GROOM_PARENTS,'#p1'],[BRIDE_PARENTS,'#p2']].forEach(function(x){if(x[0]){var e=$(x[1]);if(e){e.textContent=x[0];e.hidden=false}}});
function letters(el,text){
  if(!el)return;
  el.textContent='';
  String(text||'').trim().split(/\s+/).filter(Boolean).forEach(function(w,k){
    if(k)el.appendChild(document.createTextNode(' '));
    var s=document.createElement('span');s.className='w';s.setAttribute('aria-hidden','true');
    w.split('').forEach(function(c){var i=document.createElement('i');i.textContent=c;s.appendChild(i)});
    el.appendChild(s);
  });
}
letters($('#n1'),GROOM);letters($('#n2'),BRIDE);

var firstG=(GROOM.split(/\s+/)[0]||'Groom'), firstB=(BRIDE.split(/\s+/)[0]||'Bride');
document.title=firstG+' weds '+firstB;
if($('#n1'))$('#n1').setAttribute('aria-label',GROOM);
if($('#n2'))$('#n2').setAttribute('aria-label',BRIDE);
var tx=function(id,t){var e=document.getElementById(id);if(e&&t!=null)e.textContent=t};
tx('invite',C.invite);
if(C.scroll){tx('sT1',C.scroll.line);tx('sDay',C.scroll.day);tx('sNum',C.scroll.date);tx('sMo',C.scroll.month);tx('sAt',C.scroll.note)}
if(C.reception){tx('rDate',C.reception.date);tx('rTime',C.reception.time);tx('rPlace',C.reception.place);if(C.reception.dress!=null)tx('rDress','Dress code: '+C.reception.dress)}
tx('fam',C.families);
tx('mono',(C.initials||'')+'  \u00b7  '+(C.monogramDate||''));
var ad=$('#addr');
if(ad&&C.venue){
  ad.textContent='';
  var st=document.createElement('strong');st.textContent=C.venue.name||'';
  ad.appendChild(st);
  ad.appendChild(document.createTextNode(C.venue.address||''));
}
['mapLink','dirLink'].forEach(function(id){var el=$('#'+id);if(el&&C.venue&&C.venue.mapsUrl)el.href=C.venue.mapsUrl});
if($('#mapLink')&&C.venue&&C.venue.name)$('#mapLink').setAttribute('aria-label','Open '+C.venue.name+' in Google Maps');

/* function cards */
var ICONS={
 bowl:'<path d="M3,17 Q16,36 29,17Z"/><ellipse cx="16" cy="17" rx="13" ry="3.4" fill="#f9b414"/><use class="t" href="#spark" x="11" y="3" width="10" height="10"/>',
 leaf:'<g class="a"><path d="M16,30 C2,22 5,7 17,2 C28,10 29,22 16,30Z"/><path d="M16,30 V8 M16,16 L10,11 M16,21 L23,14" stroke="#6e1230" stroke-width="1.6" fill="none"/></g>',
 note:'<g class="a"><path d="M11,6 L27,2 V22 a5,4 0 1 1 -3,-3.6 V9 L14,11.5 V26 a5,4 0 1 1 -3,-3.6Z"/></g>',
 fire:'<g class="f"><path d="M16,1 C20,9 27,12 26,20 C26,26 21,29 16,29 C10,29 6,25 7,19 C8,14 11,13 12,9 C15,12 15,14 15,16 C18,12 18,7 16,1Z"/></g><rect x="6" y="29" width="20" height="3" rx="1"/>',
 star:'<use class="t" href="#spark" x="4" y="4" width="24" height="24"/>'
};
var festTrack=$('#fest .track');
if(festTrack){
  festTrack.innerHTML=FUNCTIONS.map(function(f){
    var sw=String(f[5]||'#b8892f').replace(/[^#a-zA-Z0-9(),.\s-]/g,'');
    return '<article class="item card"><div class="arch"></div><div class="in2"><div class="scene"><img src="'+esc(f[6])+'" alt=""></div><div class="ico"><svg viewBox="0 0 32 32" aria-hidden="true">'+(ICONS[f[7]]||ICONS.star)+'</svg></div><h3>'+esc(f[0])+'</h3><p class="when">'+esc(f[1])+'</p><p class="time">'+esc(f[2])+'</p><p class="place">'+esc(f[3])+'</p><div class="dress"><span class="sw" style="background:'+esc(sw)+'"></span><span>Dress code: <b>'+esc(f[4])+'</b></span></div></div></article>';
  }).join('');
}
var storyTrack=$('#story .track');
if(storyTrack){
  storyTrack.innerHTML=PHOTOS.map(function(p){
    return '<figure class="item ph"><div class="arch"></div><div class="in2"><div class="pic"><img src="'+esc(p[0])+'" alt="'+esc(p[1])+'"><figcaption class="cap">'+esc(p[1])+'</figcaption></div></div></figure>';
  }).join('');
}

/* looping 3D carousel: one step per swipe */
function carousel(root){
  if(!root)return;
  var items=$$('.item',root), n=items.length;
  if(!n)return;
  var cur=0, dots=root.nextElementSibling, x0=null, y0=0, dx=0, axis='';
  if(!dots)return;
  dots.textContent='';
  var prev=document.createElement('button');prev.type='button';prev.className='nav';prev.textContent='‹';prev.setAttribute('aria-label','Previous');
  var next=document.createElement('button');next.type='button';next.className='nav';next.textContent='›';next.setAttribute('aria-label','Next');
  dots.appendChild(prev);
  var ds=items.map(function(_,i){
    var b=document.createElement('button');b.type='button';b.innerHTML='<span></span>';
    b.setAttribute('aria-label','Show '+(i+1)+' of '+n);
    b.onclick=function(){go(i)};
    dots.appendChild(b);return b;
  });
  dots.appendChild(next);
  function layout(drag){
    var w=items[0].offsetWidth||280;
    items.forEach(function(el,i){
      var d=((i-cur)%n+n)%n; if(d>n/2)d-=n;
      var p=d+(drag||0)/w, a=Math.min(Math.abs(p),2);
      var jump=el._d!==undefined&&Math.abs(el._d-d)>n/2;
      el.style.transition=(drag||jump)?'none':'';
      el.style.transform='translate3d('+(p*w*.82)+'px,'+(a*14)+'px,'+(-a*150)+'px) rotateY('+(-Math.max(-1,Math.min(1,p))*30)+'deg)';
      el.style.opacity=Math.abs(d)>1.35?0:1;
      el.style.zIndex=10-Math.round(a*3);
      el.classList.toggle('side',Math.round(d)!==0);
      el.setAttribute('aria-hidden',Math.round(d)!==0);
      el._d=d;
    });
    ds.forEach(function(b,i){b.setAttribute('aria-current',i===cur)});
  }
  function go(i){cur=((i%n)+n)%n;layout()}
  prev.onclick=function(){go(cur-1)};next.onclick=function(){go(cur+1)};
  root.addEventListener('keydown',function(e){if(e.key==='ArrowLeft')go(cur-1);if(e.key==='ArrowRight')go(cur+1)});
  root.addEventListener('pointerdown',function(e){x0=e.clientX;y0=e.clientY;dx=0;axis=''});
  root.addEventListener('pointermove',function(e){
    if(x0===null)return; var mx=e.clientX-x0,my=e.clientY-y0;
    if(!axis&&Math.abs(mx)+Math.abs(my)>8){axis=Math.abs(mx)>Math.abs(my)?'x':'y';if(axis==='x'){try{root.setPointerCapture(e.pointerId)}catch(_){}}}
    if(axis==='x'){var lim=(items[0].offsetWidth||280)*.55;dx=mx;layout(Math.max(-lim,Math.min(lim,dx)))}
  });
  function end(){if(x0===null)return;x0=null;if(axis==='x'){if(dx<-40)go(cur+1);else if(dx>40)go(cur-1);else layout()}}
  root.addEventListener('pointerup',end);root.addEventListener('pointercancel',end);
  window.addEventListener('resize',function(){layout()});
  layout();
}
carousel($('#fest'));carousel($('#story'));

/* scroll border (arabesque) */
(function(){
  var b=$('#border');if(!b)return;
  var s='<g fill="none" stroke="#b8892f"><rect x="1" y="1" width="274" height="382" stroke-width="2"/><rect x="9" y="9" width="258" height="366" stroke-width="1"/>';
  var i;
  for(i=22;i<256;i+=18){s+='<path d="M'+i+',9 q9,-12 18,0 M'+i+',375 q9,12 18,0"/>'}
  for(i=22;i<364;i+=18){s+='<path d="M9,'+i+' q-12,9 0,18 M267,'+i+' q12,9 0,18"/>'}
  b.innerHTML=s+'</g>';
})();

/* illustrative map */
(function(){
  var m=$('#mapart');if(!m||!C.venue)return;
  var v=C.venue;
  var s='<defs><pattern id="ab" width="32" height="32" patternUnits="userSpaceOnUse"><g fill="none" stroke="#d9c28c" stroke-width=".7"><circle cx="16" cy="16" r="11"/><circle cx="0" cy="0" r="11"/><circle cx="32" cy="0" r="11"/><circle cx="0" cy="32" r="11"/><circle cx="32" cy="32" r="11"/></g></pattern></defs><rect width="320" height="250" rx="12" fill="url(#ab)" opacity=".55"/>';
  s+='<g fill="none" stroke="#fffaf0" stroke-width="17"><path d="M-5,158 C70,150 190,128 325,112"/><path d="M92,-5 C98,70 80,160 96,255"/></g>';
  s+='<g fill="none" stroke="#b8892f" stroke-width="1.2"><path d="M-5,149 C70,141 190,119 325,103 M-5,167 C70,159 190,137 325,121 M83,-5 C89,70 71,160 87,255 M101,-5 C107,70 89,160 105,255"/></g>';
  s+='<text font-family="LatoW,sans-serif" font-size="11" font-weight="700" fill="#7d5a14" transform="translate(118,163) rotate(-9)">'+esc(v.mapRoad)+'</text>';
  s+='<g transform="translate(246,185)"><circle r="31" fill="#fffaf0" stroke="#b8892f"/><path d="M0,-17 q3,2 3,8 l0,4 15,9 v4 l-15,-4 v9 l5,4 v3 l-8,-2 -8,2 v-3 l5,-4 v-9 l-15,4 v-4 l15,-9 v-4 q0,-6 3,-8Z" fill="#6e1230"/></g><text x="246" y="231" text-anchor="middle" font-family="LatoW,sans-serif" font-size="11" fill="#2c3a33">'+esc(v.mapLandmark)+'</text>';
  s+='<path class="route" pathLength="100" d="M28,154 C70,150 130,141 176,133 C196,129 200,118 200,104" fill="none" stroke="#6e1230" stroke-width="3.5" stroke-linecap="round"/><circle cx="28" cy="154" r="6" fill="#d8a7a0" stroke="#6e1230" stroke-width="2"/>';
  s+='<g class="pin"><g transform="translate(200,64)"><path d="M0,-28 v7" stroke="#7d5a14" stroke-width="2"/><path d="M-13,-14 Q0,-28 13,-14Z" fill="url(#gg)"/><path d="M-13,-14 L-18,2 L-9,20 H9 L18,2 L13,-14Z" fill="#6e1230" stroke="#b8892f" stroke-width="2.5"/><path d="M-7,-8 L-10,3 L-4,13 H4 L10,3 L7,-8Z" fill="#ffdc8a"/><path d="M0,-8 V13 M-10,3 H10" stroke="#b8892f"/><path d="M-9,20 L0,40 L9,20Z" fill="url(#gg)"/></g><text x="228" y="58" font-family="Corm,serif" font-size="17" font-weight="600" fill="#6e1230">'+esc(v.line1)+'</text><text x="228" y="75" font-family="Corm,serif" font-size="17" font-weight="600" fill="#6e1230">'+esc(v.line2)+'</text></g>';
  s+='<text x="312" y="244" text-anchor="end" font-family="LatoW,sans-serif" font-size="8" fill="#7d5a14">Not to scale · tap for Google Maps</text>';
  m.innerHTML=s;
})();

/* calendar */
var cal=$('#cal');
if(cal&&C.venue){
  var fmt=function(d){return d.toISOString().replace(/[-:]/g,'').replace(/\.\d+/,'')};
  var s0=new Date(C.weddingStart), s1=new Date(C.calendarEnd||(+WEDDING+3600000*4));
  if(!isNaN(s0)&&!isNaN(s1)){
    var ctitle='Wedding of '+GROOM+' & '+BRIDE;
    var cloc=(C.venue.name||'')+(C.venue.address?', '+C.venue.address:'');
    var cdet=((C.scroll&&C.scroll.note)||'')+(C.venue.mapsUrl?'. Directions: '+C.venue.mapsUrl:'');
    if(/iPhone|iPad/.test(navigator.userAgent)||(navigator.maxTouchPoints>1&&/Macintosh/.test(navigator.userAgent))){
      var ics=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Wedding//EN','BEGIN:VEVENT','UID:'+fmt(s0)+'@wedding','DTSTAMP:'+fmt(new Date()),'DTSTART:'+fmt(s0),'DTEND:'+fmt(s1),'SUMMARY:'+ctitle,'LOCATION:'+cloc.replace(/,/g,'\\,'),'DESCRIPTION:'+cdet.replace(/,/g,'\\,'),'END:VEVENT','END:VCALENDAR'].join('\r\n');
      cal.href='data:text/calendar;charset=utf-8,'+encodeURIComponent(ics);cal.setAttribute('download','wedding.ics');cal.removeAttribute('target');
    }else{
      cal.href='https://calendar.google.com/calendar/render?action=TEMPLATE&text='+encodeURIComponent(ctitle)+'&dates='+fmt(s0)+'/'+fmt(s1)+'&location='+encodeURIComponent(cloc)+'&details='+encodeURIComponent(cdet);
    }
  }
}

/* countdown */
function tick(){
  var el=$('#count');if(!el)return;
  if(isNaN(WEDDING)){el.textContent='';return}
  var t=Math.floor((WEDDING-new Date())/1000);
  if(t<=0){el.innerHTML='<b>The celebrations have begun</b>';return}
  var d=Math.floor(t/86400),h=Math.floor(t%86400/3600),m=Math.floor(t%3600/60),s=t%60;
  var p=function(v){return v<10?'0'+v:v};
  el.innerHTML='<b>'+d+'</b> days · <b>'+p(h)+'</b> hrs · <b>'+p(m)+'</b> min · <b>'+p(s)+'</b> sec';
}
tick();setInterval(tick,1000);

/* copy address */
var copyBtn=$('#copy');
if(copyBtn&&C.venue){
  copyBtn.onclick=function(){
    var text=(C.venue.name||'')+(C.venue.address?', '+C.venue.address:'');
    var said=$('#said');
    var ok=function(){if(said)said.textContent='Address copied'};
    var fail=function(){
      var addrEl=$('#addr');if(!addrEl)return;
      var r=document.createRange();r.selectNodeContents(addrEl);
      var s=getSelection();s.removeAllRanges();s.addRange(r);
      var done=false;try{done=document.execCommand('copy')}catch(e){}
      if(done)ok();else if(said)said.textContent='Address selected. Press and hold to copy.';
    };
    if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(text).then(ok,fail);else fail();
  };
}

/* petals + gold dust (one canvas, runs only while particles exist) */
var cv=$('#fx'),cx=cv?cv.getContext('2d'):null,parts=[],running=false,last=0,W=window.innerWidth,H=window.innerHeight;
var sprites=['petal_pink','petal_white','petal_white','petal_red','jas','jas'].map(function(k){var i=new Image();i.src=A[k];return i});
function size(){
  if(!cv||!cx)return;
  var r=Math.min(window.devicePixelRatio||1,1.5);
  W=window.innerWidth;H=window.innerHeight;
  cv.width=W*r;cv.height=H*r;cx.setTransform(r,0,0,r,0,0);
}
size();window.addEventListener('resize',size);
function loop(t){
  if(!cx)return;
  var dt=Math.min((t-last)/1000,.05);last=t;cx.clearRect(0,0,W,H);
  parts=parts.filter(function(p){
    p.age+=dt;if(p.age<0)return true;
    p.vy+=p.g*dt;p.vx*=1-p.drag*dt;p.vy*=1-p.drag*dt;p.x+=(p.vx+Math.sin(p.age*2+p.ph)*p.sw)*dt;p.y+=p.vy*dt;p.rot+=p.vr*dt;
    var al=Math.min(1,(p.life-p.age)*1.4);if(al<=0||p.y>H+40)return false;
    cx.save();cx.globalAlpha=al;cx.translate(p.x,p.y);cx.rotate(p.rot);
    if(p.img){cx.scale(1,.55+.45*Math.abs(Math.cos(p.age*2.4+p.ph)));cx.drawImage(p.img,-p.s/2,-p.s/2,p.s,p.s)}
    else{cx.fillStyle=p.c;cx.fillRect(-p.s/2,-p.s/2,p.s,p.s)}
    cx.restore();return true;
  });
  if(parts.length&&!document.hidden)requestAnimationFrame(loop);else{running=false;cx.clearRect(0,0,W,H)}
}
function run(){if(!running&&parts.length){running=true;last=performance.now();requestAnimationFrame(loop)}}
function rnd(a,b){return a+Math.random()*(b-a)}
function fall(n){for(var i=0;i<n;i++)parts.push({x:rnd(0,W),y:rnd(-60,-20),vx:rnd(-14,14),vy:rnd(34,78),g:11,drag:.15,sw:rnd(12,42),ph:rnd(0,6),rot:rnd(0,6),vr:rnd(-1.3,1.3),s:rnd(13,25),img:sprites[i%sprites.length],age:-rnd(0,3.5),life:11.5});run()}
function burst(x,y){var i,a,v;
  for(i=0;i<46;i++){a=rnd(0,6.28);v=rnd(80,330);parts.push({x:x,y:y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-120,g:260,drag:1.2,sw:20,ph:rnd(0,6),rot:rnd(0,6),vr:rnd(-4,4),s:rnd(11,22),img:sprites[i%sprites.length],age:0,life:rnd(2,3.4)})}
  for(i=0;i<90;i++){a=rnd(0,6.28);v=rnd(60,380);parts.push({x:x,y:y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-80,g:150,drag:1.6,sw:6,ph:0,rot:rnd(0,6),vr:rnd(-6,6),s:rnd(2,4.5),c:['#e9cb85','#b8892f','#fff1c2'][i%3],age:0,life:rnd(1,2.4)})}
  run()}

/* pull-to-reveal scroll */
(function(){
  var std=$('#std'),clip=$('#clip'),paper=$('#paper'),roll=$('#roll'),t=$('#tassel'),dateSec=$('#date');
  if(!std||!clip||!paper||!roll||!t)return;
  var HH=clip.offsetHeight||400,p=0,y0=null,p0=0,moved=0,done=false,anim=0;
  function set(v){p=Math.max(0,Math.min(1,v));var o=(1-p)*HH;clip.style.transform='translate3d(0,'+(-o)+'px,0)';paper.style.transform='translate3d(0,'+o+'px,0)';roll.style.transform='translate3d(0,'+(p*HH-8)+'px,0)'}
  function to(end){cancelAnimationFrame(anim);var s=p,t0=null,dur=200+900*Math.abs(end-s);
    anim=requestAnimationFrame(function f(now){if(t0===null)t0=now;var k=Math.min(1,(now-t0)/dur),e=1-Math.pow(1-k,3);set(s+(end-s)*e);if(k<1)anim=requestAnimationFrame(f);else if(end===1)finish()})}
  function finish(){if(done)return;done=true;var r=std.getBoundingClientRect();burst(r.left+r.width/2,r.top+HH*.5)}
  function open(){if(dateSec)dateSec.classList.add('opened');to(1)}
  set(0);
  t.addEventListener('pointerdown',function(e){if(done)return;cancelAnimationFrame(anim);y0=e.clientY;p0=p;moved=0;try{t.setPointerCapture(e.pointerId)}catch(_){}});
  t.addEventListener('pointermove',function(e){if(y0===null)return;var d=e.clientY-y0;moved=Math.max(moved,Math.abs(d));set(p0+d/HH)});
  t.addEventListener('pointerup',function(){if(y0===null)return;y0=null;if(moved<6||p>.2)open();else to(0)});
  t.addEventListener('pointercancel',function(){if(y0===null)return;y0=null;if(p>.2)open();else to(0)});
  t.addEventListener('click',function(e){if(e.detail===0&&!done)open()});
})();

/* music: the fade-in and soft level are baked into the track, so it also works on iPhone */
var audio=document.getElementById("bgm"), musicBtn=$('#music');
var PLAY='<svg viewBox="0 0 24 24"><path d="M7,4 L20,12 L7,20Z"/></svg>', PAUSE='<svg viewBox="0 0 24 24"><path d="M6,4h4v16H6z M14,4h4v16h-4z"/></svg>', want=false;
if(audio){
  audio.loop=true;audio.preload='auto';
  var setBtn=function(){
    if(!musicBtn)return;
    var on=!audio.paused;
    musicBtn.innerHTML=on?PAUSE:PLAY;
    musicBtn.setAttribute('aria-label',on?'Pause music':'Play music');
  };
  audio.addEventListener('play',setBtn);audio.addEventListener('pause',setBtn);setBtn();
  if(musicBtn)musicBtn.onclick=function(){if(audio.paused){want=true;audio.play().catch(function(){})}else{want=false;audio.pause()}};
  document.addEventListener('visibilitychange',function(){if(document.hidden)audio.pause();else{if(want)audio.play().catch(function(){});run()}});
}

/* preload, then invite the tap */
function once(el,ev){return new Promise(function(res){if(!el)return res();el.addEventListener(ev,res,{once:true});el.addEventListener('error',res,{once:true})})}
function limit(p,ms){return Promise.race([p,new Promise(function(r){setTimeout(r,ms)})])}
var musicReady;
document.addEventListener('pointerdown',function(){if(audio&&want&&audio.paused)audio.play().catch(function(){})});
musicReady=audio?limit(once(audio,'canplay'),2500):Promise.resolve();
try{if(audio)audio.load()}catch(e){}
var PRE=Object.keys(A).map(function(k){return A[k]}).concat(PHOTOS.map(function(p){return p[0]}),FUNCTIONS.map(function(f){return f[6]})).filter(Boolean);
var imgs=PRE.map(function(u){var im=new Image();im.src=u;return im.decode?im.decode().catch(function(){}):once(im,'load')});
var fonts=document.fonts?Promise.all(['600 20px Corm','italic 600 20px Corm','400 14px LatoW','700 14px LatoW'].map(function(f){return document.fonts.load(f).catch(function(){})})):Promise.resolve();
var intro=$('#intro');
Promise.all([limit(Promise.all(imgs),9000),limit(fonts,5000),limit(musicReady,5000),new Promise(function(r){setTimeout(r,1600)})]).then(function(){
  if($('#loader'))$('#loader').classList.add('gone');
  if(intro)intro.classList.add('ready');
  if($('#boxhit'))$('#boxhit').disabled=false;
});

/* parallax of the intro flowers */
function par(x,y){$$('.depth').forEach(function(d){var z=+d.getAttribute('data-z')||0;d.style.transform='translate3d('+(x*z)+'px,'+(y*z)+'px,0)'})}
if(intro)intro.addEventListener('pointermove',function(e){par(e.clientX/(W||1)-.5,e.clientY/(H||1)-.5)});

function type(el,done){if(!el)return done&&done();var l=$$('i',el),k=0;(function next(){if(k>=l.length){if(done)done();return}l[k++].classList.add('on');setTimeout(next,95)})()}
function show(sel,ms){setTimeout(function(){$$(sel).forEach(function(e){e.classList.add('in')})},ms)}
function names(){
  show('.med',100);show('.shloka',350);show('.together',600);
  setTimeout(function(){type($('#n1'),function(){show('#p1',0);show('.amp',100);setTimeout(function(){type($('#n2'),function(){show('#p2',0);show('.invite',200);show('.arrow',900)})},450)})},1200);
}
var boxHit=$('#boxhit');
if(boxHit)boxHit.onclick=function(){
  this.disabled=true;
  if(audio){want=true;audio.play().catch(function(){want=false;if(typeof setBtn==='function')setBtn()})}
  if(intro)intro.classList.add('opening');
  if($('#boxbtn'))$('#boxbtn').classList.add('open');
  setTimeout(function(){
    if($('#stage'))$('#stage').classList.add('zoom');
    par(0,0);
    $$('.depth').forEach(function(d){d.style.transition='transform 1.4s ease, opacity 1s';d.style.transform='scale(1.7)';d.style.opacity=0});
  },1150);
  setTimeout(function(){if(intro)intro.classList.add('flash')},1700);
  setTimeout(function(){
    if(intro)intro.classList.add('gone');
    document.documentElement.classList.remove('lock');
    document.body.classList.add('bloomed');
    fall(46);names();
  },2550);
  setTimeout(function(){if(intro)intro.style.display='none'},3600);
};

/* reveal on scroll, pause what is off screen */
if('IntersectionObserver' in window){
  var rv=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');rv.unobserve(e.target)}})},{threshold:.2});
  $$('.rv').forEach(function(e){rv.observe(e)});
  var off=new IntersectionObserver(function(es){es.forEach(function(e){e.target.classList.toggle('off',!e.isIntersecting)})},{rootMargin:'60px'});
  $$('main>section').forEach(function(e){off.observe(e)});
}else $$('.rv').forEach(function(e){e.classList.add('in')});

/* scroll parallax + swinging lanterns */
var ly=window.scrollY||0,ang=0,vel=0,swinging=false,decos=$$('.deco'),l1=$('#l1'),l2=$('#l2');
function swing(){
  vel+=-ang*.012;vel*=.965;ang+=vel;
  if(l1)l1.style.transform='rotate('+ang+'deg)';
  if(l2)l2.style.transform='rotate('+(-ang*.8)+'deg)';
  if(Math.abs(ang)>.05||Math.abs(vel)>.05)requestAnimationFrame(swing);else swinging=false;
}
window.addEventListener('scroll',function(){
  var y=window.scrollY||window.pageYOffset||0,d=y-ly;ly=y;
  vel+=Math.max(-1.2,Math.min(1.2,d*.025));
  var s=Math.sin(y/260);
  decos.forEach(function(e){var k=+e.getAttribute('data-p')||0;e.style.transform='translate3d(0,'+(s*12*k)+'px,0) rotate('+(s*3*k)+'deg)'});
  if(!swinging){swinging=true;requestAnimationFrame(swing)}
},{passive:true});
})();