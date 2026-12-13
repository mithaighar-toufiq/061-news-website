
(function(){
"use strict";
var $=function(id){return document.getElementById(id);};
var LS_BM="tousi061.bookmarks",LS_SET="tousi061.settings",LS_NL="tousi061.newsletter";
var CATS=["All","Technology","Science","Business","Sports","Culture","Local"];
var CAT_COLOR={Technology:"#0f4c81",Science:"#166534",Business:"#92400e",Sports:"#b91c1c",Culture:"#7c2d12",Local:"#155e75"};
function art(id,cat,title,lede,author,daysAgo,views,body){return{id:id,cat:cat,title:title,lede:lede,author:author,daysAgo:daysAgo,views:views,body:body};}
var ARTICLES=[
art("a1","Technology","Small Teams, Big Software: The Rise of the One-Person Studio","Independent developers are shipping products that once needed whole departments — sample story.","Sample Reporter",0,4820,[
 "In this fictional sample report, a two-person studio describes how modern frameworks, cloud hosting and AI-assisted tooling let them maintain a product used by thousands of customers.",
 "Analysts quoted in this invented piece say the bottleneck has shifted from writing code to understanding users. Distribution, support and trust now decide which small products survive.",
 "The article closes by noting that the trend cuts both ways: lower barriers mean more competition, and the winners tend to be those who pick a narrow problem and solve it completely."]),
art("a2","Science","Astronomers Map a River of Stars Across the Milky Way","A sample survey traces a stellar stream 30,000 light-years long.","Sample Reporter",1,3910,[
 "This sample science story describes a fictional survey that followed a ribbon of ancient stars torn from a dwarf galaxy long ago.",
 "By measuring positions and velocities, the team in this invented account reconstructs the galaxy's gravitational field, much as a stream reveals the shape of a valley.",
 "Future sample surveys, the piece says, could turn dozens of such streams into a three-dimensional map of dark matter around our galaxy."]),
art("a3","Business","Local Shops Find New Life in Neighbourhood Delivery Apps","Sample analysis: small retailers are quietly winning the convenience race.","Sample Reporter",1,2740,[
 "In this fictional business piece, kirana-style neighbourhood stores use simple ordering apps to deliver in minutes, beating large warehouses on speed within a few streets.",
 "Owners interviewed for this sample say the margin is thin but loyalty is high, especially among elderly customers who value a familiar voice on the phone.",
 "The report warns that platform fees and delivery costs remain the swing factor for whether the model lasts."]),
art("a4","Sports","Underdogs Stun Champions in a Final-Over Thriller","A sample match report of a fictional cricket final decided on the last ball.","Sample Reporter",2,6105,[
 "This invented match report recounts a final in which the underdogs needed fourteen runs from the last over and got them with a ball to spare.",
 "The fictional captain credited a fearless young finisher, while the losing side pointed to two dropped catches as the turning point.",
 "Fans in this sample story celebrated long into the night, and ticket demand for the next season reportedly doubled by morning."]),
art("a5","Culture","The Quiet Return of the Neighbourhood Library","Reading rooms are full again — a sample culture feature.","Sample Reporter",3,1980,[
 "This sample feature visits a fictional public library where students, job-seekers and retirees share long tables from opening to closing.",
 "Librarians in the piece describe lending far more than books: board games, tools, and a quiet place to think in a noisy city.",
 "Funding remains fragile, the article notes, but every seat taken is an argument that the library still matters."]),
art("a6","Local","Town Council Approves New Bus Routes in Sample Vote","Fictional local news: three new routes connect outlying areas to the centre.","Sample Reporter",0,1540,[
 "In this sample local report, a fictional town council voted to add three bus routes linking outlying neighbourhoods with the market and hospital.",
 "Residents quoted in the invented piece welcomed shorter waits, while traders hoped easier access would bring more shoppers into town.",
 "The routes would begin next quarter in this fictional timeline, with a review after six months of ridership data."]),
art("a7","Technology","Offline-First Apps Win Users Where Networks Fail","Sample tech analysis on software designed for patchy connectivity.","Sample Reporter",4,3215,[
 "This fictional analysis argues that the most resilient apps assume the network will disappear — and treat sync as a bonus, not a requirement.",
 "Examples in the sample include field-data tools for health workers and classroom apps that run entirely on a single device.",
 "The design lesson, the piece concludes, is simple: store locally, sync politely, and never lose the user's work."]),
art("a8","Science","A Cheaper Way to Clean Water, Inspired by Mangroves","Sample research story on a fictional low-cost filtration membrane.","Sample Reporter",5,2875,[
 "Researchers in this invented study copied the salt-filtering roots of mangrove trees to build a membrane from inexpensive materials.",
 "In fictional trials the filter removed most salt and bacteria using only gravity, a combination the team says could suit rural households.",
 "Independent replication is still needed, the sample article cautions, before any real-world claims can be made."]),
art("a9","Business","Freelancers Are the New Export Engine, Sample Data Suggests","A fictional economics brief on remote services income.","Sample Reporter",6,2430,[
 "This sample brief imagines statistics showing freelance digital services growing faster than traditional exports in several regions.",
 "The invented analysis credits cheap broadband, global payment rails and portfolios that speak louder than degrees.",
 "It also flags the risks: income volatility, platform dependence and the absence of safety nets for independent workers."]),
art("a10","Sports","Marathon Personal Bests Fall on a Cool Morning","Sample race report from a fictional city marathon.","Sample Reporter",7,1760,[
 "Cool, still weather in this fictional race helped thousands of runners set personal bests, according to the sample report.",
 "The invented winner negative-split the second half, while the crowd favourite finished to the loudest cheer of the day.",
 "Organisers in the piece promised more water stations and earlier starts for next year's edition."]),
art("a11","Culture","Street Food Festivals Turn Chefs into Storytellers","A sample feature on food, memory and migration.","Sample Reporter",8,2290,[
 "This fictional feature follows sample vendors whose stalls carry recipes across three generations and two countries.",
 "Each dish, the piece suggests, is a short autobiography: a spice remembered, a technique adapted, a hometown kept alive.",
 "Festival crowds in the sample story queue as much for the stories as for the food itself."]),
art("a12","Local","Volunteers Plant 500 Saplings Along the Riverbank","Sample community report on a fictional plantation drive.","Sample Reporter",9,1325,[
 "In this invented local story, school students and residents planted five hundred native saplings along a fictional riverbank.",
 "Organisers in the sample emphasised aftercare — watering rotas and guards against grazing — as the difference between planting and growing.",
 "A follow-up count next year, the piece says, will show how many of the saplings survived their first summer."])
];
var state={cat:"All",query:"",sort:"new",openId:null};
function msg(t,k){var m=$("msg");m.textContent=t;m.className=k||"";}
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
function bookmarks(){try{return JSON.parse(localStorage.getItem(LS_BM)||"[]");}catch(e){return[];}}
function saveBookmarks(b){try{localStorage.setItem(LS_BM,JSON.stringify(b));}catch(e){}}
function dateOf(a){var d=new Date();d.setDate(d.getDate()-a.daysAgo);
 return d.toLocaleDateString(undefined,{day:"numeric",month:"short",year:"numeric"});}
function readMins(a){var words=a.body.join(" ").split(/\s+/).length;return Math.max(1,Math.round(words/180));}
function thumb(a){
 return '<div class="thumb" style="background:'+CAT_COLOR[a.cat]+'">'+
 '<svg width="54" height="54" viewBox="0 0 54 54" aria-hidden="true" style="position:absolute;opacity:.35">'+
 '<circle cx="16" cy="16" r="10" fill="#fff"/><rect x="6" y="34" width="42" height="5" fill="#fff"/><rect x="6" y="43" width="28" height="5" fill="#fff"/></svg>'+
 "<span>"+esc(a.cat.toUpperCase())+" · SAMPLE</span></div>";
}
function filtered(){
 var q=state.query.toLowerCase();
 var list=ARTICLES.filter(function(a){
   return (state.cat==="All"||a.cat===state.cat)&&
     (!q||(a.title+" "+a.lede+" "+a.cat).toLowerCase().indexOf(q)>=0);});
 list.sort(function(x,y){
   if(state.sort==="old")return y.daysAgo-x.daysAgo;
   if(state.sort==="read")return y.views-x.views;
   if(state.sort==="title")return x.title<y.title?-1:1;
   return x.daysAgo-y.daysAgo;});
 return list;
}
function renderNav(){
 $("catNav").innerHTML=CATS.concat(["Bookmarks"]).map(function(c){
  return '<button data-cat="'+c+'" class="'+(state.cat===c?"active":"")+'">'+c+"</button>";}).join("");
 Array.prototype.forEach.call(document.querySelectorAll("[data-cat]"),function(b){
  b.addEventListener("click",function(){state.cat=b.getAttribute("data-cat");closeArticle();render();});});
}
function render(){
 renderNav();
 var bm=bookmarks();
 var list=state.cat==="Bookmarks"?ARTICLES.filter(function(a){return bm.indexOf(a.id)>=0;}):filtered();
 $("empty").hidden=list.length>0;
 if(state.cat==="Bookmarks"&&!list.length)
   $("empty").innerHTML="<h2>No bookmarks yet</h2><p>Tap Bookmark on any sample article to save it here.</p>";
 else if(!list.length)
   $("empty").innerHTML="<h2>No sample articles found</h2><p>Try a different search word or category.</p>";
 $("cards").innerHTML=list.map(function(a){
  var saved=bm.indexOf(a.id)>=0;
  return '<article class="card" data-open="'+a.id+'" style="position:relative">'+thumb(a)+
   '<div class="body"><span class="cat">'+esc(a.cat)+'</span><h2>'+esc(a.title)+"</h2><p>"+esc(a.lede)+"</p>"+
   '<div class="meta"><span>'+esc(a.author)+"</span><span>"+dateOf(a)+"</span><span>"+readMins(a)+" min read</span><span>"+a.views.toLocaleString("en-IN")+" sample reads</span>"+
   '<button class="bm'+(saved?" saved":"")+'" data-bm="'+a.id+'">'+(saved?"Bookmarked":"Bookmark")+"</button></div></div></article>";}).join("");
 Array.prototype.forEach.call(document.querySelectorAll("[data-open]"),function(el){
  el.addEventListener("click",function(e){
    if(e.target.hasAttribute("data-bm"))return;
    openArticle(el.getAttribute("data-open"));});});
 Array.prototype.forEach.call(document.querySelectorAll("[data-bm]"),function(b){
  b.addEventListener("click",function(e){e.stopPropagation();toggleBookmark(b.getAttribute("data-bm"));});});
 // trending + bookmark sidebar
 $("trending").innerHTML=ARTICLES.slice().sort(function(x,y){return y.views-x.views;}).slice(0,5)
   .map(function(a){return '<li data-trend="'+a.id+'">'+esc(a.title)+"</li>";}).join("");
 Array.prototype.forEach.call(document.querySelectorAll("[data-trend]"),function(li){
  li.addEventListener("click",function(){openArticle(li.getAttribute("data-trend"));});});
 $("bmList").innerHTML=bm.length?bm.map(function(id){
   var a=ARTICLES.find(function(x){return x.id===id;});
   return a?'<p style="margin:0 0 8px;cursor:pointer" data-bmopen="'+a.id+'"><svg width="13" height="13" viewBox="0 0 24 24" aria-hidden="true" style="vertical-align:-2px"><path d="M12 2l2.9 6.3 6.9.8-5.1 4.7 1.4 6.8L12 17.2 5.9 20.6l1.4-6.8L2.2 9.1l6.9-.8z" fill="currentColor"/></svg> '+esc(a.title)+"</p>":"";}).join("")
   :'<p style="color:var(--mut);font-size:13.5px">Nothing bookmarked yet.</p>';
 Array.prototype.forEach.call(document.querySelectorAll("[data-bmopen]"),function(el){
  el.addEventListener("click",function(){openArticle(el.getAttribute("data-bmopen"));});});
}
function toggleBookmark(id){
 var bm=bookmarks(),i=bm.indexOf(id);
 if(i>=0){bm.splice(i,1);msg("Bookmark removed.","ok");}
 else{bm.push(id);msg("Bookmarked — find it under the Bookmarks tab.","ok");}
 saveBookmarks(bm);render();
 if(state.openId===id)openArticle(id,true);
}
function openArticle(id,keep){
 var a=ARTICLES.find(function(x){return x.id===id;});if(!a)return;
 state.openId=id;
 $("listView").hidden=true;$("articleView").hidden=false;
 var saved=bookmarks().indexOf(id)>=0;
 $("articleBody").innerHTML='<span class="cat">'+esc(a.cat)+" · Sample article</span>"+
  "<h2>"+esc(a.title)+'</h2><p class="lede">'+esc(a.lede)+"</p>"+
  '<div class="meta"><span>By '+esc(a.author)+"</span><span>"+dateOf(a)+"</span><span>"+readMins(a)+" min read</span>"+
  '<button class="bm'+(saved?" saved":"")+'" id="artBm">'+(saved?"Bookmarked":"Bookmark")+"</button></div>"+
  a.body.map(function(p){return "<p>"+esc(p)+"</p>";}).join("")+
  '<p style="color:var(--mut);font-style:italic">— End of sample article. This story is fictional and written only to demonstrate the news layout.</p>';
 $("artBm").addEventListener("click",function(){toggleBookmark(id);});
 if(!keep)window.scrollTo(0,0);
}
function closeArticle(){state.openId=null;$("articleView").hidden=true;$("listView").hidden=false;}
$("backBtn").addEventListener("click",function(){closeArticle();render();});
$("search").addEventListener("input",function(){state.query=$("search").value;closeArticle();render();});
$("sort").addEventListener("change",function(){state.sort=$("sort").value;render();});
$("themeBtn").addEventListener("click",function(){
 var dark=document.body.classList.toggle("dark");
 $("themeBtn").textContent=dark?"Light mode":"Dark mode";
 try{localStorage.setItem(LS_SET,JSON.stringify({dark:dark}));}catch(e){}});
$("nlBtn").addEventListener("click",function(){
 var email=$("nlEmail").value.trim().toLowerCase();
 if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)){msg("Enter a valid email address for the demo newsletter.","err");return;}
 try{localStorage.setItem(LS_NL,email);}catch(e){}
 $("nlState").textContent="Subscribed (demo): "+email+" — stored only in this browser, nothing sent.";
 msg("Demo newsletter signup saved locally.","ok");});
(function init(){
 $("todayLine").textContent=new Date().toLocaleDateString(undefined,{weekday:"long",day:"numeric",month:"long",year:"numeric"});
 try{var s=JSON.parse(localStorage.getItem(LS_SET)||"null");
   if(s&&s.dark){document.body.classList.add("dark");$("themeBtn").textContent="Light mode";}}catch(e){}
 try{var nl=localStorage.getItem(LS_NL);
   if(nl)$("nlState").textContent="Subscribed (demo): "+nl+" — stored only in this browser.";}catch(e){}
 render();
})();
window.__tousi061={getState:function(){return state;},openArticle:openArticle,articles:ARTICLES,filtered:filtered};
})();
