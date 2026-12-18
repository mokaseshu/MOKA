(function(){
  var d=document,$=function(s,c){return (c||d).querySelector(s)},$$=function(s,c){return Array.prototype.slice.call((c||d).querySelectorAll(s))};
  var D=JSON.parse($("#scan-data").textContent),cats=D.cats,AG=D.agents,MAP=D.map,SRC=D.src,SN=D.srcname,TK=D.ticks,DER=D.derived,IDEAS=D.ideas;
  var API=(D.api||"").replace(/\/+$/,"");
  var esc=function(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})};
  var VAL={y:1,p:.5,n:0},ICON={y:"✓",p:"~",n:"✕",u:"?"},WORD={y:"Yes",p:"Partly",n:"No",u:"Not checked"};
  var PRICE={"Fix":"₹4,999 / month","Grow":"₹9,999 / month","Scale":"₹19,999+ / month"},ORDER={"Free":0,"Fix":1,"One-time":1,"Grow":2,"Scale":3};
  var CHECK={};cats.forEach(function(c){c.q.forEach(function(q,j){CHECK[c.k+(j+1)]={q:q,k:c.k}})});
  var start=$("#sc-start"),pick=$("#sc-pick"),run=$("#sc-run"),res=$("#sc-res"),form=$("#sc-ticks"),steps=$("#sc-steps"),wait=$("#sc-wait");
  var shop={},scanP=null,data=null,touched={},timer=null,reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;

  var normUrl=function(u){u=(u||"").trim();if(!u)return "";if(!/^https?:\/\//i.test(u))u="https://"+u;try{return new URL(u).href}catch(e){return ""}};
  var handle=function(h){h=(h||"").trim();var m=h.match(/instagram\.com\/([A-Za-z0-9._]+)/i);if(m)h=m[1];return h.replace(/^@/,"").replace(/[^A-Za-z0-9._]/g,"")};
  var host=function(u){try{return new URL(u).hostname.replace(/^www\./,"")}catch(e){return u||""}};
  var post=function(path,body,ms){var c=new AbortController(),t=setTimeout(function(){c.abort()},ms||90000);return fetch(API+path,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(body),signal:c.signal}).then(function(r){clearTimeout(t);return r.json().then(function(j){if(!r.ok)throw new Error(j.error||("HTTP "+r.status));return j})})};
  var show=function(el){[start,pick,run,res].forEach(function(x){x.hidden=x!==el})};

  start.addEventListener("submit",function(e){
    e.preventDefault();var f=new FormData(start);
    shop={name:(f.get("name")||"").trim(),city:(f.get("city")||"").trim(),type:(f.get("type")||"").trim(),maps:(f.get("maps")||"").trim(),site:normUrl(f.get("site")),insta:handle(f.get("insta"))};
    if(!API){begin(null);return}
    show(pick);$("#sc-matches").innerHTML='<p class="sc-note">Searching Google Maps for '+esc(shop.name)+'…</p>';
    post("/find",shop,30000).then(function(j){
      var m=j.matches||[];
      if(!m.length){$("#sc-matches").innerHTML='<p class="sc-note">We couldn’t find '+esc(shop.name)+' on Google Maps. Check the spelling or paste your Maps link, or scan without Google.</p><button class="btn btn-line" type="button" id="sc-back">← Change details</button>';$("#sc-back").addEventListener("click",function(){show(start)});return}
      $("#sc-matches").innerHTML=m.map(function(x,i){return '<button class="sc-match" type="button" data-i="'+i+'"><strong>'+esc(x.name)+'</strong><span>'+esc(x.address)+'</span><em>'+esc(x.type)+'</em></button>'}).join("");
      $$(".sc-match").forEach(function(b){b.addEventListener("click",function(){begin(m[+b.dataset.i])})});
    }).catch(function(){$("#sc-matches").innerHTML='<p class="sc-note">Google search isn’t answering right now. You can still scan without it.</p>'});
  });
  $("#sc-none").addEventListener("click",function(){begin(null)});

  var STEPS=API?[["google","Finding your Google profile"],["reviews","Reading your reviews"],["rivals","Comparing nearby competitors"],["site","Checking your website"],["speed","Measuring mobile speed"],["insta","Reading your Instagram"],["web","Searching JustDial and other listings"],["ai","Writing ideas for your shop"]]:[["speed","Checking your website’s mobile speed"],["team","Google, reviews, Instagram and listings"]];
  var begin=function(place){
    if(place){shop.id=place.id;shop.gname=place.name}else{delete shop.id;delete shop.gname}
    show(run);d.body.classList.add("scanning");data=null;
    $("#sc-live-h").textContent="The AI is checking";
    steps.innerHTML=STEPS.map(function(s){return '<li data-k="'+s[0]+'"><i aria-hidden="true"></i><span>'+esc(s[1])+'</span><em></em></li>'}).join("");
    var lis=$$("li",steps),n=0;lis[0].classList.add("on");
    clearInterval(timer);timer=setInterval(function(){if(n<lis.length-1){lis[n].classList.remove("on");lis[n].classList.add("ok");n++;lis[n].classList.add("on")}},reduce?1500:4200);
    scanP=(API?post("/scan",shop,120000):quick(shop)).catch(function(err){return {mode:"error",error:String(err&&err.message||err),checks:{}}}).then(function(j){data=j;clearInterval(timer);mark(j);applyHints(j.hints||{});return j});
    run.scrollIntoView({behavior:reduce?"auto":"smooth",block:"start"});
  };
  var mark=function(j){
    var P=j.profile||{},g=P.google,s=P.site,sp=P.speed,ig=P.insta,w=P.web;
    var txt={google:g?g.name:"Not found",reviews:g?(g.rating?g.rating+"★ · "+g.reviews+" reviews":"No reviews yet"):"Skipped",rivals:P.rivals&&P.rivals.length?P.rivals.length+" found":"Skipped",site:s?(s.error?"Couldn’t open it":host(s.url)):"No website found",speed:sp?sp.score+" / 100":(shop.site?"Couldn’t measure":"No website"),insta:ig?(ig.found?"@"+ig.handle:(ig.error==="not connected"?"@"+ig.handle+" · our team checks it":"Not a business profile")):"Not found",web:w?((w.listings||[]).length+" listings found"):"Skipped",ai:(j.ideas||[]).length?(j.ideas.length+" ideas"):"Done",team:"Our team checks these when you send the report"};
    $$("li",steps).forEach(function(li){var k=li.dataset.k,bad=/^(Not found|Skipped|No website|Couldn|Not a|Our team)/.test(txt[k]||"");li.classList.remove("on");li.classList.add(bad?"skip":"ok");$("em",li).textContent=txt[k]||""});
    $("#sc-live-h").textContent=j.mode==="error"?"Some checks didn’t finish":"Scan finished";
    if(j.mode==="error"){var li=d.createElement("li");li.className="skip";li.innerHTML='<i aria-hidden="true"></i><span>We finish the missing checks by hand when you send the report.</span><em></em>';steps.appendChild(li)}
  };
  var applyHints=function(h){
    var say={w1:"We saw a WhatsApp Business link on your website",a1:"We saw a Meta Pixel on your website",a2:"We saw a Google Ads tag on your website"};
    Object.keys(h).forEach(function(k){if(!h[k])return;var inp=form.elements[k];if(!inp)return;if(!touched[k])inp.checked=true;var el=$("#hint-"+k);if(el){el.textContent=say[k]||"";el.hidden=false}});
  };
  $$("input",form).forEach(function(i){i.addEventListener("change",function(){touched[i.name]=true})});
  form.addEventListener("submit",function(e){
    e.preventDefault();var go=$("#sc-go");go.disabled=true;wait.hidden=!!data;
    scanP.then(function(){go.disabled=false;wait.hidden=true;finish()});
  });

  var quick=function(s){
    var out={mode:"quick",checks:{},profile:{}};
    if(!s.site)return Promise.resolve(out);
    var q=new URLSearchParams({url:s.site,strategy:"mobile"});["performance","seo","best-practices"].forEach(function(c){q.append("category",c)});if(D.psi)q.set("key",D.psi);
    var c=new AbortController(),t=setTimeout(function(){c.abort()},70000);
    return fetch("https://www.googleapis.com/pagespeedonline/v5/runPagespeed?"+q,{signal:c.signal}).then(function(r){clearTimeout(t);if(!r.ok)throw new Error("speed "+r.status);return r.json()}).then(function(j){
      var L=j.lighthouseResult||{},A=L.audits||{},C=L.categories||{},sc=Math.round(((C.performance||{}).score||0)*100);
      var ents=(((A["third-party-summary"]||{}).details||{}).items||[]).map(function(i){return typeof i.entity==="string"?i.entity:(i.entity&&i.entity.text)||""}).join(" | ");
      var ok=function(id){return (A[id]||{}).score===1};
      var site=out.profile.site={url:L.finalDisplayedUrl||L.finalUrl||s.site,https:ok("is-on-https"),map:/Google Maps/i.test(ents),analytics:/Google Analytics|Google Tag Manager/i.test(ents),pixel:/Facebook/i.test(ents)};
      out.profile.speed={score:sc,lcp:(A["largest-contentful-paint"]||{}).displayValue||""};
      var ch=out.checks;
      ch.B1=["y","Your website opens","site"];
      ch.B2=ok("viewport")?[sc>=50?"y":"p","Set up for phones; mobile speed "+sc+"/100","speed"]:["n","No mobile viewport set","speed"];
      ch.B3=[sc>=70?"y":sc>=50?"p":"n","Mobile speed score "+sc+"/100","speed"];
      ch.B4=site.https?["y","Uses HTTPS","site"]:["n","No HTTPS lock","site"];
      ch.B9=ok("document-title")&&ok("meta-description")?["p","Home page has a title and description","site"]:["n","Missing page title or description","site"];
      ch.B10=site.map?["y","Google map embedded","site"]:["n","No Google map found on the page","site"];
      ch.B12=site.analytics||site.pixel?["y",(site.analytics?"Google Analytics":"Meta Pixel")+" found","site"]:["n","No Analytics or Pixel found","site"];
      return out;
    }).catch(function(){clearTimeout(t);out.speedFailed=true;return out});
  };

  var finish=function(){
    d.body.classList.remove("scanning");
    var j=data||{checks:{}},A={},f=form.elements;
    Object.keys(CHECK).forEach(function(id){A[id]=["u","Not checked yet",SRC[id]]});
    Object.keys(j.checks||{}).forEach(function(id){var v=j.checks[id];if(CHECK[id]&&v&&VAL[v[0]]!=null)A[id]=[v[0],v[1]||"",v[2]||SRC[id]]});
    TK.forEach(function(g){g.items.forEach(function(it){var on=f[it.id]&&f[it.id].checked;it.c.forEach(function(c){A[c]=[on?"y":"n",on?"You ticked this":"You left this unticked","you"]})})});
    Object.keys(DER).forEach(function(c){var on=DER[c].some(function(k){return f[k]&&f[k].checked});A[c]=[on?"p":"n",on?"You run ads; we can’t see them yet":"No ads running","you"]});
    var rows=cats.map(function(c){
      var ids=c.q.map(function(_,i){return c.k+(i+1)}),known=ids.filter(function(id){return A[id][0]!=="u"});
      var avg=known.length?known.reduce(function(s,id){return s+VAL[A[id][0]]},0)/known.length:null;
      return {k:c.k,n:c.n,w:c.w,ids:ids,known:known.length,pts:avg==null?null:c.w*avg,ratio:avg==null?null:1-avg};
    });
    var scored=rows.filter(function(r){return r.pts!=null}),wsum=scored.reduce(function(s,r){return s+r.w},0);
    var score=wsum?Math.round(scored.reduce(function(s,r){return s+r.pts},0)/wsum*100):0;
    var band=score<=40?"Critical":score<=60?"Weak":score<=80?"Fair":"Strong";
    var pool=scored.filter(function(r){return r.known>=2});if(!pool.length)pool=scored;
    var root=pool.slice().sort(function(a,b){return ((b.w-b.pts)-(a.w-a.pts))||(b.ratio-a.ratio)})[0]||rows[0];
    var knownN=Object.keys(A).filter(function(id){return A[id][0]!=="u"}).length;
    var ags=(MAP[root.k]||[]).map(function(n){return {n:n,a:AG[String(n)]}});
    var plan=ags.filter(function(x){return x.a.plan!=="Free"}).reduce(function(m,x){var p=x.a.plan==="One-time"?"Fix":x.a.plan;return ORDER[p]<ORDER[m]?p:m},"Scale");
    var gaps=function(r){return r.ids.filter(function(id){return A[id][0]==="n"||A[id][0]==="p"})};
    var ai=(j.ideas||[]).slice(0,5),covered={};ai.forEach(function(x){(x.checks||[]).forEach(function(c){covered[c]=1})});
    var order=[root].concat(rows.filter(function(r){return r!==root}).sort(function(a,b){return b.w-a.w}));
    var stake=function(id){var r=rows.filter(function(x){return x.k===CHECK[id].k})[0];return r.w/r.ids.length*(1-VAL[A[id][0]])};var cand=[];rows.forEach(function(r){gaps(r).forEach(function(id){if(!covered[id]&&IDEAS[id]&&!(DER[id]&&A[id][0]==="n"))cand.push({id:id,k:r.k,s:stake(id)+(r===root?10:0)})})});cand.sort(function(a,b){return b.s-a.s});var per={},stat=[];cand.forEach(function(c){if(stat.length<8&&(per[c.k]||0)<2){per[c.k]=(per[c.k]||0)+1;stat.push(c)}});
    var ideas=ai.map(function(x){return {t:x.t,why:x.why,how:x.do,agent:x.agent}}).concat(stat.map(function(s){var a=A[s.id];return {t:IDEAS[s.id][0],why:a[2]!=="you"&&a[1]?a[1]+".":"",how:IDEAS[s.id][1],agent:(MAP[s.k]||[])[0]}})).slice(0,6);
    var P=j.profile||{};
    res.innerHTML=
      top(score,band,root,knownN,j)+
      glance(P,j)+
      '<div class="rs-ideas"><div class="rs-h"><p class="label">Ideas for your shop</p><h2 class="head h3">Do these first. They fit what we found.</h2></div><ol>'+ideas.map(function(x,i){var a=AG[String(x.agent)];return '<li><b>'+String(i+1).padStart(2,"0")+'</b><div><h3>'+esc(x.t)+'</h3>'+(x.why?'<p class="why">'+esc(x.why)+'</p>':"")+'<p>'+esc(x.how)+'</p>'+(a?'<a class="tlink" href="agents.html#a'+x.agent+'">'+esc(a.n)+' does this →</a>':"")+'</div></li>'}).join("")+'</ol></div>'+
      '<div class="rs-grid"><div><h2 class="head h3">Score by area</h2><ul class="rs-bars">'+rows.map(function(r){return '<li class="'+(r===root?"is-root":"")+(r.pts==null?" off":"")+'"><span>'+r.k+' · '+esc(r.n)+'</span><i><s style="transform:scaleX('+(r.pts==null?0:(r.pts/r.w).toFixed(3))+')"></s></i><em>'+(r.pts==null?"not checked":r.pts.toFixed(1)+" / "+r.w)+'</em></li>'}).join("")+'</ul></div>'+
      '<div><h2 class="head h3">Agents that fix '+esc(root.n)+'</h2><ul class="rs-ags">'+ags.map(function(x){return '<li><a href="agents.html#a'+x.n+'"><strong>'+esc(x.a.n)+'</strong><span>'+esc(x.a.d)+'</span><em>'+x.a.plan+'</em></a></li>'}).join("")+'</ul><div class="rs-plan"><p class="label">Suggested start</p><p class="rs-pn">'+(root.k==="B"?"One-page website · ₹9,999 once, then Fix":plan+" plan · "+PRICE[plan])+'</p><a class="tlink" href="services.html#plans">Compare plans →</a></div></div></div>'+
      '<div class="rs-find"><h2 class="head h3">Everything we checked</h2><p class="sc-note">✓ yes · ~ partly · ✕ no · ? not checked yet. Each line says where the answer came from.</p>'+rows.map(function(r){return '<details'+(r===root?" open":"")+'><summary><span>'+r.k+' · '+esc(r.n)+'</span><em>'+(r.pts==null?"not checked":r.pts.toFixed(1)+" / "+r.w)+'</em></summary><ul>'+r.ids.map(function(id){var a=A[id];return '<li class="v-'+a[0]+'"><i title="'+WORD[a[0]]+'">'+ICON[a[0]]+'</i><div><p>'+esc(CHECK[id].q)+'</p><small>'+esc(a[1])+'</small></div><em>'+esc(SN[a[2]]||"")+'</em></li>'}).join("")+'</ul></details>'}).join("")+'</div>'+
      plan90(order,gaps)+
      '<div class="rs-cta"><a class="btn btn-copper" id="rs-wa" target="_blank" rel="noopener">Send my report on WhatsApp <span class="arr" aria-hidden="true">→</span></a><button class="btn btn-line" type="button" id="rs-copy">Copy report</button><button class="btn btn-line" type="button" id="rs-again">Scan another shop</button></div>'+
      '<p class="rs-small">'+(j.mode==="quick"?"This was a quick scan of your website and your ticks. Send the report and we run the full AI scan of your Google profile, reviews, Instagram and competitors for free.":j.mode==="error"?"Part of the scan didn’t finish. Send the report and we complete it by hand for free.":"Found with Google Maps, your website, PageSpeed, Instagram and web search, then reviewed by AI. A person at RootFix checks every report you send us.")+'</p>';
    var g=P.google,sp=P.speed,ig=P.insta;
    var lines=["ROOT · AI Shop Scan","",(shop.gname||shop.name)+" ("+shop.type+", "+shop.city+")","Score: "+score+"/100 · "+band+" (from "+knownN+" of 80 checks)","Root: "+root.n];
    if(g)lines.push("Google: "+(g.rating?g.rating+"★ from "+g.reviews+" reviews":"no reviews yet"));
    if(sp)lines.push("Website speed: "+sp.score+"/100");
    if(ig&&ig.found)lines.push("Instagram: @"+ig.handle+", "+ig.posts30+" posts in 30 days");
    lines.push("","Top ideas:");ideas.slice(0,3).forEach(function(x,i){lines.push((i+1)+". "+x.t)});
    var txt=lines.join("\n");
    $("#rs-wa").href="https://wa.me/916301521358?text="+encodeURIComponent(txt);
    $("#rs-copy").addEventListener("click",function(){var b=this;try{navigator.clipboard.writeText(txt).then(function(){b.textContent="Copied"},function(){b.textContent="Copy failed"})}catch(e){b.textContent="Copy failed"}});
    $("#rs-again").addEventListener("click",function(){form.reset();touched={};$$(".tk-hint").forEach(function(h){h.hidden=true});start.reset();show(start);start.scrollIntoView({behavior:"smooth",block:"start"})});
    show(res);res.focus();res.scrollIntoView({behavior:reduce?"auto":"smooth",block:"start"});
    var b=$(".rs-num b",res),t0=performance.now();
    if(reduce)b.textContent=score;else(function tick(t){var k=Math.min(1,(t-t0)/1400);b.textContent=Math.round(score*(1-Math.pow(1-k,4)));if(k<1)requestAnimationFrame(tick)})(t0);
  };

  var top=function(score,band,root,knownN,j){
    return '<div class="rs-top"><div class="rs-score"><p class="label">'+esc(shop.gname||shop.name)+' · '+esc(shop.type)+' · '+esc(shop.city)+'</p><p class="rs-num"><b>0</b><span>/100</span></p><p class="rs-band b-'+band.toLowerCase()+'">'+band+'</p><p class="rs-note">From '+knownN+' of 80 checks'+(knownN<80?". The rest are checked when you send the report.":".")+'</p></div>'+
      '<div class="rs-root on-loam"><p class="label">Root found</p><p class="rs-rt">'+esc(root.n)+'</p><p>'+(root.pts==null?"":"You lose "+(root.w-root.pts).toFixed(1)+" of "+root.w+" points here, more than in any other area. ")+'Fix this first and the rest gets easier.</p>'+(j.summary?'<p class="rs-sum">'+esc(j.summary)+'</p>':"")+'</div></div>';
  };
  var row=function(k,v){return v==null||v===""?"":'<div><dt>'+esc(k)+'</dt><dd>'+v+'</dd></div>'};
  var yes=function(b){return b?'<span class="ok">Yes</span>':'<span class="no">No</span>'};
  var glance=function(P,j){
    var g=P.google,s=P.site,sp=P.speed,ig=P.insta,w=P.web,rv=P.rivals||[],cards=[];
    cards.push('<article class="pc"><h3>Google profile</h3>'+(g?'<dl>'+row("Name",esc(g.name))+row("Category",esc(g.category))+row("Address",esc(g.address))+row("Phone",esc(g.phone))+row("Rating",g.rating?esc(g.rating)+"★ from "+esc(g.reviews)+" reviews":"No reviews yet")+row("Photos",g.photos>=10?"10 or more":esc(g.photos))+row("Hours",g.hours&&g.hours.length?"Set":'<span class="no">Not set</span>')+'</dl>'+(g.maps?'<a class="tlink" href="'+esc(g.maps)+'" target="_blank" rel="noopener">Open on Google Maps →</a>':""):'<p class="pc-none">'+(API?"We didn’t find a Google profile for this shop.":"Checked in the full scan.")+'</p>')+'</article>');
    cards.push('<article class="pc"><h3>Website</h3>'+(s||sp?'<dl>'+row("Address",s&&s.url?'<a href="'+esc(s.url)+'" target="_blank" rel="noopener">'+esc(host(s.url))+'</a>':"")+row("Mobile speed",sp?'<span class="'+(sp.score>=70?"ok":sp.score>=50?"mid":"no")+'">'+sp.score+' / 100</span>'+(sp.lcp?" · loads in "+esc(sp.lcp):""):"")+(s&&!s.error?row("HTTPS",yes(s.https))+(s.wa!=null?row("WhatsApp button",yes(s.wa)):"")+(s.prices!=null?row("Prices shown",yes(s.prices)):"")+row("Analytics or Pixel",yes(s.analytics||s.pixel)):"")+'</dl>':'<p class="pc-none">'+(shop.site?"We couldn’t open the website.":"No website found.")+'</p>')+'</article>');
    cards.push('<article class="pc"><h3>Instagram</h3>'+(ig&&ig.found?'<dl>'+row("Profile",'<a href="https://instagram.com/'+esc(ig.handle)+'" target="_blank" rel="noopener">@'+esc(ig.handle)+'</a>')+row("Followers",esc(Number(ig.followers).toLocaleString("en-IN")))+row("Posts in 30 days",esc(ig.posts30))+row("Reels",Math.round(ig.reelsShare*100)+"% of recent posts")+row("Likes and comments",Math.round(ig.engagement)+" per post")+'</dl>':'<p class="pc-none">'+(ig&&ig.handle?"@"+esc(ig.handle)+(ig.error==="not connected"?" · checked in the full scan.":" isn’t a business profile, or we couldn’t open it."):(API?"No Instagram found for this shop.":"Checked in the full scan."))+'</p>')+'</article>');
    var links=w?(w.listings||[]).concat(w.mentions||[]).slice(0,6):[];
    cards.push('<article class="pc"><h3>Found online</h3>'+(w?(links.length||w.youtube?'<ul class="pc-links">'+links.map(function(x){return '<li><a href="'+esc(x.url)+'" target="_blank" rel="noopener">'+esc(x.site||host(x.url))+'</a></li>'}).join("")+(w.youtube?'<li><a href="'+esc(w.youtube)+'" target="_blank" rel="noopener">YouTube</a></li>':"")+'</ul>':'<p class="pc-none">No listings on JustDial, IndiaMART or similar sites found.</p>'):'<p class="pc-none">'+(API?"Web search didn’t finish.":"Checked in the full scan.")+'</p>')+'</article>');
    cards.push('<article class="pc pc-wide"><h3>Nearby competitors</h3>'+(rv.length?'<div class="pc-tw"><table><thead><tr><th>Business</th><th>Rating</th><th>Reviews</th><th>Distance</th></tr></thead><tbody>'+(g?'<tr class="me"><td>'+esc(g.name)+' (you)</td><td>'+(g.rating?esc(g.rating)+"★":"–")+'</td><td>'+esc(g.reviews||0)+'</td><td>–</td></tr>':"")+rv.map(function(r){return '<tr><td>'+esc(r.name)+'</td><td>'+(r.rating?esc(r.rating)+"★":"–")+'</td><td>'+esc(r.reviews||0)+'</td><td>'+(r.km!=null?esc(r.km)+" km":"–")+'</td></tr>'}).join("")+'</tbody></table></div>':'<p class="pc-none">'+(API?"No competitors found nearby.":"Checked in the full scan.")+'</p>')+'</article>');
    var str=(j.strengths||[]).length?'<div class="rs-str"><p class="label">What’s already working</p><ul>'+j.strengths.map(function(x){return '<li>'+esc(x)+'</li>'}).join("")+'</ul></div>':"";
    return '<div class="rs-shop"><div class="rs-h"><p class="label">Your shop at a glance</p><h2 class="head h3">Everything we found</h2></div><div class="pcs">'+cards.join("")+'</div>'+str+'</div>';
  };
  var plan90=function(order,gaps){
    var three=order.filter(function(r){return gaps(r).length}).slice(0,3);
    var head=["Days 1–30","Days 31–60","Days 61–90"],lead=["Fix the root: ","Next: ","Then: "];
    return '<div class="rs-90"><h2 class="head h3">Your 90-day plan</h2><ol class="r90">'+three.map(function(r,i){return '<li><b>'+head[i]+'</b><p>'+lead[i]+esc(r.n)+'</p><ul>'+gaps(r).slice(0,i?3:4).map(function(id){return '<li>'+esc((IDEAS[id]||[CHECK[id].q])[0])+'</li>'}).join("")+(i===2||i===three.length-1?'<li>Run the scan again and compare</li>':"")+'</ul></li>'}).join("")+'</ol></div>';
  };
})();
