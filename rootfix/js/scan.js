(function(){
  var d=document,$=function(s,c){return (c||d).querySelector(s)},$$=function(s,c){return Array.prototype.slice.call((c||d).querySelectorAll(s))};
  var data=JSON.parse($("#scan-data").textContent),cats=data.cats,AG=data.agents,MAP=data.map;
  var start=$("#sc-start"),run=$("#sc-run"),res=$("#sc-res"),qs=$("#sc-qs"),tabs=$("#sc-tabs");
  var biz={},ans={},cur=0,TOTAL=cats.reduce(function(a,c){return a+c.q.length},0);
  var OPTS=[["y","Yes",1],["p","Partly",.5],["n","No",0],["u","Not sure",0]];
  var esc=function(s){return String(s).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})};
  var ORDER={"Free":0,"Fix":1,"Grow":2,"Scale":3,"One-time":1};
  var PRICE={"Fix":"₹4,999 / month","Grow":"₹9,999 / month","Scale":"₹19,999+ / month"};

  var count=function(){return Object.keys(ans).length};
  var catDone=function(i){return cats[i].q.filter(function(_,j){return ans[cats[i].k+(j+1)]}).length};
  var paintTabs=function(){
    tabs.innerHTML=cats.map(function(c,i){var n=catDone(i);return '<li><button type="button" data-i="'+i+'"'+(i===cur?' aria-current="step"':'')+' class="'+(n===c.q.length?"full":n?"part":"")+'"><b>'+c.k+'</b><span>'+esc(c.n)+'</span></button></li>'}).join("");
    $$("button",tabs).forEach(function(b){b.addEventListener("click",function(){go(+b.dataset.i)})});
    $("#sc-done").textContent=count();
    $("#sc-fill").style.transform="scaleX("+count()/TOTAL+")";
  };
  var show=function(){
    var c=cats[cur];
    $("#sc-step").textContent=c.k+" · "+c.n+" · "+c.w+" points";
    qs.innerHTML='<div class="sc-cat">'+c.q.map(function(q,j){
      var id=c.k+(j+1),v=ans[id];
      return '<fieldset class="sc-q"><legend><span>'+id+'</span>'+esc(q)+'</legend><div class="seg">'+OPTS.map(function(o){
        return '<label><input type="radio" name="'+id+'" value="'+o[0]+'"'+(v===o[0]?" checked":"")+'><span>'+o[1]+'</span></label>'}).join("")+'</div></fieldset>'}).join("")+
      '<p class="sc-all">Mark every check in this area as <button type="button" data-all="y">Yes</button> <button type="button" data-all="n">No</button></p></div>';
    $$("input",qs).forEach(function(r){r.addEventListener("change",function(){ans[r.name]=r.value;paintTabs()})});
    $$("[data-all]",qs).forEach(function(b){b.addEventListener("click",function(){c.q.forEach(function(_,j){ans[c.k+(j+1)]=b.dataset.all});show();paintTabs()})});
    $("#sc-prev").disabled=cur===0;
    $("#sc-next").textContent=cur===cats.length-1?"See my score →":"Next area →";
    paintTabs();
  };
  var go=function(i){cur=i;show();run.scrollIntoView({behavior:"smooth",block:"start"})};
  start.addEventListener("submit",function(e){
    e.preventDefault();var f=new FormData(start);
    biz={name:f.get("biz"),type:f.get("type"),city:f.get("city")};
    start.hidden=true;run.hidden=false;d.body.classList.add("scanning");show();
  });
  $("#sc-prev").addEventListener("click",function(){if(cur>0)go(cur-1)});
  $("#sc-next").addEventListener("click",function(){if(cur<cats.length-1)go(cur+1);else finish()});

  var finish=function(){
    var rows=cats.map(function(c){
      var got=0,gaps=[];
      c.q.forEach(function(q,j){var id=c.k+(j+1),v=ans[id]||"u",o=OPTS.filter(function(x){return x[0]===v})[0];got+=o[2];if(o[2]<1)gaps.push({id:id,q:q,v:v})});
      var pts=c.w*got/c.q.length;
      return {k:c.k,n:c.n,w:c.w,pts:pts,lost:c.w-pts,ratio:(c.w-pts)/c.w,gaps:gaps};
    });
    var score=Math.round(rows.reduce(function(a,r){return a+r.pts},0));
    var band=score<=40?"Critical":score<=60?"Weak":score<=80?"Fair":"Strong";
    var worst=rows.slice().sort(function(a,b){return (b.ratio-a.ratio)||(b.w-a.w)});
    var root=worst[0];
    var ids=MAP[root.k]||[],ags=ids.map(function(n){return {n:n,a:AG[String(n)]}});
    var paid=ags.filter(function(x){return x.a.plan!=="Free"});
    var plan=paid.reduce(function(m,x){var p=x.a.plan==="One-time"?"Fix":x.a.plan;return ORDER[p]<ORDER[m]?p:m},"Scale");
    var site=root.k==="B";
    var unans=TOTAL-count();
    var phase=function(r,n){return r.gaps.slice(0,n).map(function(g){return "<li>"+esc(g.q)+"</li>"}).join("")};
    res.innerHTML=
      '<div class="rs-top"><div class="rs-score"><p class="label">'+esc(biz.name)+' · '+esc(biz.type)+' · '+esc(biz.city)+'</p><p class="rs-num"><b data-n="'+score+'">0</b><span>/100</span></p><p class="rs-band b-'+band.toLowerCase()+'">'+band+'</p>'+(unans?'<p class="rs-note">'+unans+' checks left blank were counted as “Not sure”.</p>':'')+'</div>'+
      '<div class="rs-root on-loam"><p class="label">Root found</p><p class="rs-rt">'+esc(root.n)+'</p><p>You are losing '+root.lost.toFixed(1)+' of '+root.w+' points here, more than in any other area for its weight. Fix this first and the rest gets easier.</p></div></div>'+
      '<div class="rs-grid"><div><h2 class="head h3">Score by area</h2><ul class="rs-bars">'+rows.map(function(r){return '<li'+(r.k===root.k?' class="is-root"':'')+'><span>'+r.k+' · '+esc(r.n)+'</span><i><s style="transform:scaleX('+(r.pts/r.w).toFixed(3)+')"></s></i><em>'+r.pts.toFixed(1)+' / '+r.w+'</em></li>'}).join("")+'</ul></div>'+
      '<div><h2 class="head h3">What fixes it</h2><ul class="rs-ags">'+ags.map(function(x){return '<li><a href="agents.html#a'+x.n+'"><strong>'+esc(x.a.n)+'</strong><span>'+esc(x.a.d)+'</span><em>'+x.a.plan+'</em></a></li>'}).join("")+'</ul>'+
      '<div class="rs-plan"><p class="label">Suggested start</p><p class="rs-pn">'+(site?"One-page website · ₹9,999 once, then Fix":plan+" plan · "+PRICE[plan])+'</p><a class="tlink" href="services.html#plans">Compare plans →</a></div></div></div>'+
      '<div class="rs-90"><h2 class="head h3">Your 90-day plan</h2><ol class="r90"><li><b>Days 1–30</b><p>Fix the root: '+esc(root.n)+'</p><ul>'+phase(worst[0],4)+'</ul></li><li><b>Days 31–60</b><p>Next: '+esc(worst[1].n)+'</p><ul>'+phase(worst[1],3)+'</ul></li><li><b>Days 61–90</b><p>Then: '+esc(worst[2].n)+'</p><ul>'+phase(worst[2],3)+'<li>Run the scan again and compare</li></ul></li></ol></div>'+
      '<div class="rs-cta"><a class="btn btn-copper" id="rs-wa" target="_blank" rel="noopener">Send my report on WhatsApp <span class="arr" aria-hidden="true">→</span></a><button class="btn btn-line" type="button" id="rs-copy">Copy report</button><button class="btn btn-line" type="button" id="rs-again">Change answers</button></div>'+
      '<p class="rs-small">This is the self-check version of the scan, based on your answers. The full AI scan checks your Google listing, website and competitors automatically. Send your report and we run it for free.</p>';
    var txt=["ROOT · AI Shop Scan","",biz.name+" ("+biz.type+", "+biz.city+")","Score: "+score+"/100 · "+band,"Root problem: "+root.n+" ("+root.pts.toFixed(1)+"/"+root.w+")","","By area:"].concat(rows.map(function(r){return r.k+" "+r.n+": "+r.pts.toFixed(1)+"/"+r.w})).concat(["","Top gaps:"]).concat(root.gaps.slice(0,5).map(function(g){return "- "+g.q})).join("\n");
    $("#rs-wa").href="https://wa.me/916301521358?text="+encodeURIComponent(txt);
    $("#rs-copy").addEventListener("click",function(){var b=this;try{navigator.clipboard.writeText(txt).then(function(){b.textContent="Copied"},function(){b.textContent="Copy failed"})}catch(e){b.textContent="Copy failed"}});
    $("#rs-again").addEventListener("click",function(){res.hidden=true;run.hidden=false;d.body.classList.add("scanning");go(0)});
    run.hidden=true;res.hidden=false;d.body.classList.remove("scanning");res.focus();res.scrollIntoView({behavior:"smooth",block:"start"});
    var b=$(".rs-num b",res),t0=performance.now(),reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
    if(reduce){b.textContent=score}else{(function tick(t){var k=Math.min(1,(t-t0)/1400);b.textContent=Math.round(score*(1-Math.pow(1-k,4)));if(k<1)requestAnimationFrame(tick)})(t0)}
  };
})();
