(function(){
  var d=document,$=function(s,c){return (c||d).querySelector(s)},$$=function(s,c){return Array.prototype.slice.call((c||d).querySelectorAll(s))};
  var root=$("#ai");if(!root)return;
  var P=d.body.getAttribute("data-p")||"",btn=$(".ai-open",root),panel=$(".ai-panel",root),log=$(".ai-log",root),chips=$(".ai-chips",root),form=$(".ai-form",root),inp=$("#ai-in");
  var WA="https://wa.me/916301521358?text=";
  var L=function(h,t){return '<a href="'+(h.indexOf("http")===0?h:P+h)+'">'+t+'</a>'};
  var K=[
    {k:["price","cost","charge","rate","fee","how much","entha","dhara","rupees","₹","budget","cheap"],a:function(){return "The AI Shop Scan is free. Monthly plans: <b>Fix ₹4,999</b> (Google profile, reviews, posts), <b>Grow ₹9,999</b> (plus WhatsApp receptionist and follow-ups) and <b>Scale from ₹19,999</b> (plus ads and video). A one-page website is ₹9,999 once. Prices exclude GST. "+L("services.html","See every price")+"."},c:["Which plan do I need?","Run the free scan"]},
    {k:["scan","audit","check","score","diagnos","report","80"],a:function(){return "Give your shop’s name, city and links. The AI checks your Google profile, reviews, website, Instagram and nearby competitors, and you tick a few boxes it can’t see. You get everything it found, a score out of 100, the root problem and ideas for your shop, in about 2 minutes. "+L("scan.html","Start the free scan")+"."},c:["What does it cost?","What are the agents?"]},
    {k:["which plan","what plan","plan do i","recommend","suggest","start with"],a:function(){return "If customers can’t find you on Google, start with <b>Fix</b>. If they find you but enquiries go unanswered or leads go cold, <b>Grow</b>. If you have several branches or run ads, <b>Scale</b>. The fastest way to know is the "+L("scan.html","free scan")+": it names the root and suggests the plan."},c:["Run the free scan","Talk to a person"]},
    {k:["agent","ai team","automat","bot do","who does","robot"],a:function(){return "20 agents each do one job: reply to reviews, answer WhatsApp, post on Instagram, follow up leads, run ads. You approve how they talk, and a person at RootFix checks their work before it goes out. "+L("agents.html","Meet the agents")+"."},c:["WhatsApp bot","What does it cost?"]},
    {k:["whatsapp","bot","receptionist","reply","chat","enquir","message"],a:function(){return "The WhatsApp Receptionist Agent answers prices, timings and bookings 24/7 in Telugu and English, and the Lead Follow-up Agent follows up anyone who didn’t buy. Both are in the <b>Grow</b> plan, ₹9,999 a month. A one-time bot setup is ₹14,999. "+L("agents.html#a10","See the agent")+"."},c:["Which plan do I need?","Talk to a person"]},
    {k:["website","site","web page","landing","online store","shop online","ecommerce","e-commerce"],a:function(){return "A fast phone-first one-page website with a WhatsApp button is ₹9,999 in 5 days. A 5 to 10 page site is ₹24,999, an online store ₹39,999 and an ad landing page ₹7,999. "+L("services.html#services","All services")+" · "+L("work/index.html","See the work")+"."},c:["What does it cost?","See the work"]},
    {k:["google","maps","review","rating","seo","near me","rank","search"],a:function(){return "The Google Profile Agent fixes your categories, description and photos and posts every week. The Review agents reply to every review and ask happy customers for one. Both are in <b>Fix</b>, ₹4,999 a month. A one-time Google profile fix is ₹2,999."},c:["Run the free scan","Which plan do I need?"]},
    {k:["instagram","post","reel","social","content","facebook","caption"],a:function(){return "The Content Planner, Post Creator and Social Scheduler agents plan, write and publish your posts in Telugu and English (Fix plan). The Reel Script Agent gives you scripts to film on a phone (Grow)."},c:["What does it cost?","What are the agents?"]},
    {k:["ads","advert","meta ads","facebook ads","google ads","boost","marketing"],a:function(){return "The Ads Agent writes and runs Meta and Google ads and tracks your cost per lead (Scale plan). A one-time Meta ads setup is ₹7,999. Ad spend is paid by you to the platform."},c:["Which plan do I need?","Use the ad budget tool"]},
    {k:["tool","calculator","gst","emi","margin","break even","break-even","free tool","khata","invoice","stock"],a:function(){return "There are 304 business problems with a tool or agent for each, and 8 calculators you can use free right now: GST, selling price, margin, break-even, EMI and more. "+L("tools.html","Open the tools")+"."},c:["Use the ad budget tool","Run the free scan"]},
    {k:["telugu","language","hindi","english"],a:function(){return "Yes. Posts, WhatsApp replies and reports can be in Telugu, English or both. <span lang=\"te\">తెలుగులో కూడా మాట్లాడవచ్చు.</span>"},c:["WhatsApp bot","Talk to a person"]},
    {k:["cancel","contract","lock","refund"],a:function(){return "Plans run month to month and you can cancel anytime. One-time work is 50% in advance and 50% before going live."},c:["What does it cost?"]},
    {k:["time","how long","days","fast","quick","when"],a:function(){return "A Google profile fix takes 2 days, a one-page site 5 days, a WhatsApp bot 7 days. On a monthly plan, your profile is fixed in 48 hours and the first posts go live within 7 days."},c:["What does it cost?","Talk to a person"]},
    {k:["work","portfolio","example","case","client","proof"],a:function(){return "There are 32 case files with screen recordings of the real builds. Concept projects are marked Concept. "+L("work/index.html","See the work")+"."},c:["What does it cost?"]},
    {k:["outside india","abroad","usa","uk","dollar","international","foreign"],a:function(){return "Yes. Work is done online and priced in US dollars for clients abroad. "+L("diagnosis.html","Send us a message")+"."},c:["Talk to a person"]},
    {k:["person","human","call","talk","contact","phone","number","seshu","owner"],a:function(){return "A person reads every message. "+L(WA+"ROOT","WhatsApp +91 63015 21358")+" or email hello@rootfix.in."},c:[]},
    {k:["hi","hello","hey","namaste","namaskaram","hai"],a:function(){return "Hello. I can answer questions about prices, the free scan, the AI agents and our work. What is going wrong in your business?"},c:["What does it cost?","Run the free scan"]}];
  var CH={"What does it cost?":"price","Run the free scan":"scan","Which plan do I need?":"which plan","What are the agents?":"agent","WhatsApp bot":"whatsapp","Talk to a person":"person","See the work":"portfolio","Use the ad budget tool":"tool"};
  var add=function(who,html){var p=d.createElement("div");p.className="ai-m "+who;p.innerHTML=html;log.appendChild(p);log.scrollTop=log.scrollHeight};
  var setChips=function(c){chips.innerHTML=c.map(function(x){return '<button type="button">'+x+'</button>'}).join("");$$("button",chips).forEach(function(b){b.addEventListener("click",function(){ask(b.textContent,CH[b.textContent])})})};
  var esc=function(s){return s.replace(/[&<>]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;"}[c]})};
  var ask=function(q,hint){
    add("me",esc(q));
    var t=(hint||q).toLowerCase(),best=null,bs=0;
    K.forEach(function(k){var s=0;k.k.forEach(function(w){if(t.indexOf(w)>-1)s+=w.length>3?2:1});if(s>bs){bs=s;best=k}});
    setTimeout(function(){
      if(best){add("bot",best.a());setChips(best.c.length?best.c:["Run the free scan","Talk to a person"])}
      else{add("bot","I don’t have a good answer for that one. A person will. "+L(WA+encodeURIComponent("RootFix question: "+q),"Send this question on WhatsApp")+".");setChips(["What does it cost?","Run the free scan"])}
    },260);
  };
  var open=function(o){panel.hidden=!o;btn.setAttribute("aria-expanded",String(o));root.classList.toggle("on",o);if(o){if(!log.children.length){add("bot","Hello, I’m the RootFix assistant. Ask about prices, the free AI Shop Scan, the agents or our work.");setChips(["What does it cost?","Run the free scan","Which plan do I need?","WhatsApp bot","Talk to a person"])}inp.focus()}else btn.focus()};
  btn.addEventListener("click",function(){open(panel.hidden)});
  $(".ai-x",root).addEventListener("click",function(){open(false)});
  d.addEventListener("keydown",function(e){if(e.key==="Escape"&&!panel.hidden)open(false)});
  form.addEventListener("submit",function(e){e.preventDefault();var v=inp.value.trim();if(!v)return;inp.value="";ask(v)});
})();
