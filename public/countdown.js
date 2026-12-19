(function(){
"use strict";
var fmt=new Intl.DateTimeFormat("zh-CN",{timeZone:"Asia/Shanghai",month:"numeric",day:"numeric",hour:"2-digit",minute:"2-digit",hour12:false});
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function hm(d){return fmt.format(d).split(" ").pop()}
function md(d){return fmt.format(d).split(" ")[0]}
function p2(n){return n<10?"0"+n:""+n}
if("serviceWorker" in navigator)window.addEventListener("load",function(){navigator.serviceWorker.register("sw.js").catch(function(){})});
fetch("trip-data.json").then(function(r){return r.json()}).then(function(data){
var list=data.trainCountdowns||[],root=document.getElementById("trains");if(!root||!list.length)return;
root.innerHTML='<div class="trains__track" id="trains-track" role="list" aria-label="车票行程倒计时,可左右滑动"></div><div class="trains__dots" id="trains-dots"></div><p class="trains__tz">左右滑动查看4趟车 · 所有时间为北京时间(UTC+8)</p>';
var track=document.getElementById("trains-track"),dots=document.getElementById("trains-dots");
list.forEach(function(c,i){
var a=document.createElement("article"),dep=new Date(c.dep),arr=new Date(c.arr);
a.className="tcard"+(c.accent==="terra"?" tcard--terra":"");a.id="tc-"+c.id;a.setAttribute("role","listitem");
a.innerHTML='<div class="tcard__head"><span>车票 '+p2(i+1)+' / '+p2(list.length)+'</span><span class="tcard__who">'+esc(c.who)+' · '+esc(c.dir)+'</span></div>'+
'<div class="tcard__line"><span class="tcard__st">'+esc(c.from)+'</span><span class="tcard__no">'+esc(c.train)+'<i></i></span><span class="tcard__st">'+esc(c.to)+'</span></div>'+
'<div class="tcard__times"><span>'+md(dep)+' <b>'+hm(dep)+'</b> 发车</span><span><b>'+hm(arr)+'</b> 到站</span></div>'+
'<p class="tcard__seat">'+esc(c.seat)+'</p><hr><p class="tcard__label" data-l></p><p class="tcard__cd" data-cd></p>';
track.appendChild(a);
var b=document.createElement("button");b.type="button";b.setAttribute("aria-label","第"+(i+1)+"趟");b.onclick=function(){a.scrollIntoView({behavior:"smooth",inline:"center",block:"nearest"})};dots.appendChild(b)});
function tick(){var now=Date.now();list.forEach(function(c){var el=document.getElementById("tc-"+c.id),t0=new Date(c.dep).getTime(),t1=new Date(c.arr).getTime(),lb,ms;
if(now<t0){lb="距离发车还剩";ms=t0-now;el.classList.remove("is-done")}else if(now<t1){lb="行驶中,距离到站还剩";ms=t1-now;el.classList.remove("is-done")}else{lb="已到站";ms=0;el.classList.add("is-done")}
var s=Math.floor(ms/1000);el.querySelector("[data-l]").textContent=lb;el.querySelector("[data-cd]").textContent=Math.floor(s/86400)+"天 "+p2(Math.floor(s%86400/3600))+":"+p2(Math.floor(s%3600/60))+":"+p2(s%60)})}
function mark(){var w=track.clientWidth,i=0,best=1e9;Array.prototype.forEach.call(track.children,function(k,j){var d=Math.abs(k.offsetLeft-track.scrollLeft-(w-k.offsetWidth)/2);if(d<best){best=d;i=j}});Array.prototype.forEach.call(dots.children,function(b,j){b.setAttribute("aria-current",j===i?"true":"false")})}
track.addEventListener("scroll",function(){window.requestAnimationFrame(mark)},{passive:true});
tick();setInterval(tick,1000);
var f=list.findIndex(function(c){return Date.now()<new Date(c.arr).getTime()});if(f<0)f=0;
var t=track.children[f];track.scrollLeft=t.offsetLeft-(track.clientWidth-t.offsetWidth)/2;mark();
}).catch(function(){});
})();
