(function(){
  var d=document,$=function(s,c){return (c||d).querySelector(s)},$$=function(s,c){return Array.prototype.slice.call((c||d).querySelectorAll(s))};
  var esc=function(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})};
  var inr=function(n){if(!isFinite(n))return "–";var neg=n<0;n=Math.abs(n);var s=Math.round(n).toString(),l=s.slice(-3),r=s.slice(0,-3);return (neg?"−":"")+"₹"+(r?r.replace(/\B(?=(\d{2})+(?!\d))/g,",")+","+l:l)};
  var num=function(n,dp){return isFinite(n)?n.toLocaleString("en-IN",{maximumFractionDigits:dp==null?1:dp}):"–"};
  var slug=function(s){return s.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")};
  var C=[
    {n:"GST Calculator",d:"Add GST to a price, or take it out.",f:[["amt","Amount (₹)",1000],["rate","GST rate %",18,[5,12,18,28]],["mode","Price is",0,["Before GST","Including GST"]]],
     c:function(v){var base=v.mode==1?v.amt/(1+v.rate/100):v.amt,g=base*v.rate/100;return [["Price before GST",inr(base)],["GST",inr(g)],["CGST + SGST",inr(g/2)+" + "+inr(g/2)],["Total",inr(base+g),1]]}},
    {n:"Selling Price Calculator",d:"Cost plus your margin plus GST.",f:[["cost","Cost per unit (₹)",200],["m","Margin you want %",30],["rate","GST rate %",18,[0,5,12,18,28]]],
     c:function(v){var sp=v.cost/(1-v.m/100);return [["Price before GST",inr(sp)],["Profit per unit",inr(sp-v.cost)],["GST",inr(sp*v.rate/100)],["Selling price",inr(sp*(1+v.rate/100)),1]]}},
    {n:"Profit Margin Calculator",d:"Gross and net margin from your monthly numbers.",f:[["rev","Monthly sales (₹)",300000],["cogs","Cost of goods (₹)",180000],["opx","Rent, salaries, bills (₹)",70000]],
     c:function(v){var g=v.rev-v.cogs,n=g-v.opx;return [["Gross profit",inr(g)],["Gross margin",num(g/v.rev*100)+"%"],["Net profit",inr(n)],["Net margin",num(n/v.rev*100)+"%",1]]}},
    {n:"Break-even Calculator",d:"Sales a day you need before you make money.",f:[["fixed","Fixed costs a month (₹)",60000],["price","Average bill (₹)",250],["var","Cost per bill (₹)",150],["days","Open days a month",26]],
     c:function(v){var u=v.price-v.var,b=v.fixed/u;return [["Profit per bill",inr(u)],["Bills a month to break even",num(Math.ceil(b),0)],["Sales a month",inr(b*v.price)],["Bills a day",num(Math.ceil(b/v.days),0),1]]}},
    {n:"EMI Calculator",d:"Monthly EMI, interest and total cost of a loan.",f:[["p","Loan amount (₹)",500000],["r","Interest % a year",12],["y","Years",3]],
     c:function(v){var i=v.r/1200,n=v.y*12,e=i?v.p*i*Math.pow(1+i,n)/(Math.pow(1+i,n)-1):v.p/n;return [["Months",num(n,0)],["Total interest",inr(e*n-v.p)],["Total paid",inr(e*n)],["EMI",inr(e),1]]}},
    {n:"Market Size Calculator",d:"How much your area spends on what you sell.",f:[["cust","Possible customers nearby",5000],["spend","Average spend a visit (₹)",300],["vis","Visits a month",2],["share","Share you can win %",10]],
     c:function(v){var m=v.cust*v.spend*v.vis;return [["Area market a month",inr(m)],["Area market a year",inr(m*12)],["Your share a month",inr(m*v.share/100),1]]}},
    {n:"Ad Budget Calculator",d:"What to spend on ads for the leads you want.",f:[["leads","Leads you want a month",100],["cpl","Cost per lead (₹)",80],["conv","Leads that buy %",15],["bill","Average bill (₹)",1200]],
     c:function(v){var b=v.leads*v.cpl,s=v.leads*v.conv/100,r=s*v.bill;return [["Sales from ads",num(s,0)],["Revenue from ads",inr(r)],["Return on ad spend",num(r/b)+"×"],["Monthly ad budget",inr(b),1]]}},
    {n:"CLV Calculator",d:"What one customer is worth over time.",f:[["bill","Average bill (₹)",400],["fr","Visits a month",2],["mo","Months they stay",18],["mg","Margin %",35]],
     c:function(v){var rev=v.bill*v.fr*v.mo;return [["Revenue per customer",inr(rev)],["You can spend to win one",inr(rev*v.mg/100*.3)+" (30% of profit)"],["Profit per customer",inr(rev*v.mg/100),1]]}}];
  var box=$("#calcs");
  if(box){
    box.innerHTML=C.map(function(k){var id="calc-"+slug(k.n);return '<form class="calc" id="'+id+'"><h3 class="head">'+esc(k.n)+'</h3><p>'+esc(k.d)+'</p><div class="cf">'+k.f.map(function(f){
      if(f[3]&&typeof f[3][0]==="string")return '<label class="field"><span>'+esc(f[1])+'</span><select name="'+f[0]+'">'+f[3].map(function(o,i){return '<option value="'+i+'">'+esc(o)+'</option>'}).join("")+'</select></label>';
      if(f[3])return '<label class="field"><span>'+esc(f[1])+'</span><select name="'+f[0]+'">'+f[3].map(function(o){return '<option'+(o==f[2]?" selected":"")+'>'+o+'</option>'}).join("")+'</select></label>';
      return '<label class="field"><span>'+esc(f[1])+'</span><input name="'+f[0]+'" type="number" inputmode="decimal" min="0" step="any" value="'+f[2]+'"></label>'}).join("")+'</div><dl class="out"></dl></form>'}).join("");
    C.forEach(function(k){
      var f=$("#calc-"+slug(k.n)),out=$(".out",f);
      var calc=function(){var v={};k.f.forEach(function(x){v[x[0]]=parseFloat(f.elements[x[0]].value)||0});out.innerHTML=k.c(v).map(function(r){return '<div'+(r[2]?' class="big"':'')+'><dt>'+esc(r[0])+'</dt><dd>'+esc(r[1])+'</dd></div>'}).join("")};
      f.addEventListener("input",calc);f.addEventListener("submit",function(e){e.preventDefault()});calc();
    });
  }
  var T=JSON.parse($("#tools-data").textContent),list=$("#lib-list"),q=$("#lib-q"),ss=$("#lib-s"),sy=$("#lib-y"),more=$("#lib-more"),cnt=$("#lib-n"),shown=24;
  var render=function(){
    var t=q.value.trim().toLowerCase(),s=ss.value,y=sy.value;
    var r=T.filter(function(x){return (!s||x[0]===s)&&(!y||x[3]===y)&&(!t||(x[1]+" "+x[2]+" "+x[4]).toLowerCase().indexOf(t)>-1)});
    cnt.textContent=r.length+" of "+T.length+" tools";
    list.innerHTML=r.slice(0,shown).map(function(x){
      var act=x[6]?'<a class="lt-go" href="#calc-'+slug(x[2])+'">Use now →</a>':'<a class="lt-ask" target="_blank" rel="noopener" href="https://wa.me/916301521358?text='+encodeURIComponent("Please build: "+x[2]+" ("+x[0]+")")+'">Ask us to build →</a>';
      return '<article class="lt"><p class="lt-s">'+esc(x[0])+'</p><div class="lt-m"><h3>'+esc(x[2])+'</h3><p>'+esc(x[4])+'</p><small>Tracks: '+esc(x[1])+'</small></div><div class="lt-t"><span class="tag">'+esc(x[3])+'</span><span class="tag lv-'+esc((x[5]||"").toLowerCase())+'">'+esc(x[5])+'</span>'+act+'</div></article>'}).join("")||'<p class="lt-none">No tool matches. <a class="tlink" href="https://wa.me/916301521358?text=ROOT">Tell us the problem</a> and we will build one.</p>';
    more.hidden=r.length<=shown;
  };
  [q,ss,sy].forEach(function(el){el.addEventListener("input",function(){shown=24;render()})});
  more.addEventListener("click",function(){shown+=36;render()});
  render();
})();
