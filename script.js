(function(){
  var EMAIL = "kumarrajnishsingh1245@gmail.com";
  var $ = function(s,c){return (c||document).querySelector(s)};
  var $$ = function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  $("#yr").textContent = new Date().getFullYear();

  /* theme (remembered when storage is available) */
  var root = document.documentElement;
  try{ var t = localStorage.getItem("theme"); if(t) root.setAttribute("data-theme",t); }catch(e){}
  function syncIcon(){ $("#themeBtn").textContent = root.getAttribute("data-theme")==="dark" ? "☀" : "☾"; }
  syncIcon();
  $("#themeBtn").onclick = function(){
    var n = root.getAttribute("data-theme")==="dark" ? "light" : "dark";
    root.setAttribute("data-theme",n); syncIcon();
    try{ localStorage.setItem("theme",n); }catch(e){}
  };

  /* mobile menu */
  $("#menuBtn").onclick = function(){ $("#menu").classList.toggle("open"); };
  $$("#menu a").forEach(function(a){ a.onclick=function(){ $("#menu").classList.remove("open"); }; });

  /* toast */
  var tt;
  function toast(msg){ var el=$("#toast"); el.textContent=msg; el.classList.add("show"); clearTimeout(tt); tt=setTimeout(function(){el.classList.remove("show")},2400); }

  /* typing effect */
  var roles = ["Data Analyst","Business Analyst","Power BI Dashboard Builder","SQL & Python Problem Solver"];
  var ri=0, ci=0, del=false, tEl=$("#typed");
  function tick(){
    var w = roles[ri];
    tEl.innerHTML = "<b>" + w.slice(0,ci) + "</b>";
    if(!del && ci===w.length){ del=true; return setTimeout(tick,1500); }
    if(del && ci===0){ del=false; ri=(ri+1)%roles.length; }
    ci += del ? -1 : 1;
    setTimeout(tick, del ? 35 : 75);
  }
  if(reduce){ tEl.innerHTML="<b>"+roles[0]+"</b>"; } else { tick(); }

  /* hero network canvas */
  var cv=$("#net"), cx=cv.getContext("2d"), pts=[], W=0, H=0, mouse={x:-999,y:-999};
  function size(){ var r=cv.getBoundingClientRect(); W=cv.width=r.width; H=cv.height=r.height;
    var n=Math.min(70,Math.floor(W*H/16000)); pts=[];
    for(var i=0;i<n;i++) pts.push({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.4,vy:(Math.random()-.5)*.4}); }
  function col(){ return getComputedStyle(root).getPropertyValue("--a1").trim() || "#5b8cff"; }
  function draw(){
    cx.clearRect(0,0,W,H); var c=col();
    for(var i=0;i<pts.length;i++){
      var p=pts[i]; p.x+=p.vx; p.y+=p.vy;
      if(p.x<0||p.x>W) p.vx*=-1; if(p.y<0||p.y>H) p.vy*=-1;
      var dx=p.x-mouse.x, dy=p.y-mouse.y, d=Math.sqrt(dx*dx+dy*dy);
      if(d<110){ p.x+=dx/d*1.2; p.y+=dy/d*1.2; }
      cx.beginPath(); cx.arc(p.x,p.y,2,0,6.283); cx.fillStyle=c; cx.globalAlpha=.8; cx.fill();
      for(var j=i+1;j<pts.length;j++){
        var q=pts[j], ex=p.x-q.x, ey=p.y-q.y, dd=Math.sqrt(ex*ex+ey*ey);
        if(dd<120){ cx.beginPath(); cx.moveTo(p.x,p.y); cx.lineTo(q.x,q.y); cx.strokeStyle=c; cx.globalAlpha=(1-dd/120)*.35; cx.stroke(); }
      }
    }
    cx.globalAlpha=1; requestAnimationFrame(draw);
  }
  size(); window.addEventListener("resize",size);
  $("#home").addEventListener("mousemove",function(e){ var r=cv.getBoundingClientRect(); mouse.x=e.clientX-r.left; mouse.y=e.clientY-r.top; });
  $("#home").addEventListener("mouseleave",function(){ mouse.x=mouse.y=-999; });
  if(!reduce) draw();

  /* scroll reveal + counters */
  function count(el){
    var target=+el.dataset.count, suf=el.dataset.suffix||"", t0=null, dur=1400;
    function step(ts){ if(!t0) t0=ts; var p=Math.min((ts-t0)/dur,1), e=1-Math.pow(1-p,3);
      el.textContent=Math.round(target*e).toLocaleString("en-US")+(p===1?suf:""); if(p<1) requestAnimationFrame(step); }
    if(reduce){ el.textContent=target.toLocaleString("en-US")+suf; } else requestAnimationFrame(step);
  }
  var io = new IntersectionObserver(function(es){
    es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add("in");
      $$("[data-count]",e.target).forEach(count); if(e.target.hasAttribute("data-count")) count(e.target);
      io.unobserve(e.target); } });
  },{threshold:.15});
  $$(".reveal").forEach(function(el,i){ el.style.transitionDelay=(i%4)*70+"ms"; io.observe(el); });

  /* progress bar, back-to-top, active nav */
  var secs=$$("main section[id]"), links=$$("#menu a");
  function onScroll(){
    var h=document.documentElement, p=h.scrollTop/(h.scrollHeight-h.clientHeight);
    $("#progress").style.width=(p*100)+"%";
    $("#top").classList.toggle("show",h.scrollTop>600);
    var cur=""; secs.forEach(function(s){ if(s.getBoundingClientRect().top<140) cur=s.id; });
    links.forEach(function(a){ a.classList.toggle("active",a.getAttribute("href")==="#"+cur); });
  }
  window.addEventListener("scroll",onScroll,{passive:true}); onScroll();
  $("#top").onclick=function(){ window.scrollTo({top:0,behavior:"smooth"}); };

  /* project filters */
  $$("#filters .chip").forEach(function(b){
    b.onclick=function(){
      $$("#filters .chip").forEach(function(x){x.classList.remove("on")}); b.classList.add("on");
      var f=b.dataset.f;
      $$(".proj").forEach(function(c){ c.classList.toggle("hide", f!=="all" && c.dataset.cat.split(" ").indexOf(f)<0); });
    };
  });

  /* 3D tilt on project cards */
  if(!reduce && window.matchMedia("(hover:hover)").matches){
    $$(".proj").forEach(function(c){
      c.addEventListener("mousemove",function(e){
        var r=c.getBoundingClientRect(), x=(e.clientX-r.left)/r.width-.5, y=(e.clientY-r.top)/r.height-.5;
        c.style.transform="perspective(800px) rotateY("+(x*8)+"deg) rotateX("+(-y*8)+"deg) translateY(-4px)";
        c.style.borderColor="var(--a1)";
      });
      c.addEventListener("mouseleave",function(){ c.style.transform=""; c.style.borderColor=""; });
    });
  }

  /* copy email */
  $("#copyMail").onclick=function(){
    if(navigator.clipboard){ navigator.clipboard.writeText(EMAIL).then(function(){toast("Email copied ✓")},function(){location.href="mailto:"+EMAIL}); }
    else{ location.href="mailto:"+EMAIL; }
  };

  /* contact form -> opens email app */
  $("#contactForm").addEventListener("submit",function(e){
    e.preventDefault();
    var n=$("#n").value.trim(), em=$("#e").value.trim(), m=$("#m").value.trim();
    var subject=encodeURIComponent("Portfolio enquiry from "+n);
    var body=encodeURIComponent(m+"\n\n— "+n+" ("+em+")");
    location.href="mailto:"+EMAIL+"?subject="+subject+"&body="+body;
    toast("Opening your email app…");
  });
})();
