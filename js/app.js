(function(){
"use strict";
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};

// click-to-embed
$$("a.play").forEach(function(a){a.addEventListener("click",function(e){
  e.preventDefault();var f=document.createElement("iframe");
  f.src="https://www.youtube-nocookie.com/embed/"+a.getAttribute("data-yt")+"?autoplay=1&rel=0";
  f.title="Film player";f.allow="autoplay; encrypted-media; picture-in-picture";f.allowFullscreen=true;
  a.parentNode.replaceChild(f,a);f.focus();});});

// map
var svg=$("#usmap");
if(svg){
  var card=$("#mapcard"),base=svg.getAttribute("viewBox").split(" ").map(Number);
  function setView(v){svg.setAttribute("viewBox",v);var p=v.split(" ").map(Number),k=p[2]/base[2];
    $$(".marker",svg).forEach(function(m){var x=+m.getAttribute("data-x"),y=+m.getAttribute("data-y"),mk=$(".mk",m),h=$(".hit",m),s=Math.max(k,.06);
      h.setAttribute("r",22*s);if(mk.tagName==="circle"){mk.setAttribute("r",9*s)}else{mk.setAttribute("x",x-8*s);mk.setAttribute("y",y-8*s);mk.setAttribute("width",16*s);mk.setAttribute("height",16*s)}
      mk.setAttribute("stroke-width",2.5*s);});
    $$(".slabel",svg).forEach(function(t){t.style.fontSize=(20*Math.max(k,.15))+"px";t.style.display=k<.15?"none":""});}
  $$(".viewbtn").forEach(function(b){b.addEventListener("click",function(){
    $$(".viewbtn").forEach(function(o){o.setAttribute("aria-pressed","false")});b.setAttribute("aria-pressed","true");setView(b.getAttribute("data-vb"));});});
  function show(id){var src=document.getElementById("e-"+id);if(!src)return;
    card.innerHTML="";var c=src.cloneNode(true);c.removeAttribute("id");card.appendChild(c);
    $$(".marker",svg).forEach(function(m){m.classList.toggle("sel",m.getAttribute("data-id")===id)});
    card.scrollIntoView({block:"nearest",behavior:"smooth"});}
  $$(".marker",svg).forEach(function(m){m.addEventListener("click",function(e){e.preventDefault();show(m.getAttribute("data-id"));});});
  setView(svg.getAttribute("viewBox"));
}

// films filter
var grid=$("#filmgrid");
if(grid){
  var q=$("#q"),chips=$$(".chip[data-tag]"),sel={};
  function apply(){var t=q.value.trim().toLowerCase(),n=0,tags=Object.keys(sel).filter(function(k){return sel[k]});
    $$(".card",grid).forEach(function(c){var ok=(!t||c.getAttribute("data-title").indexOf(t)>-1);
      var ct=c.getAttribute("data-tags").split("|");tags.forEach(function(g){if(ct.indexOf(g)<0)ok=false});
      c.hidden=!ok;if(ok)n++;});
    $("#count").textContent=(n===$$(".card",grid).length?"Showing all "+n+" films.":"Showing "+n+" of "+$$(".card",grid).length+" films.");
    $("#none").hidden=n>0;}
  q.addEventListener("input",apply);
  chips.forEach(function(c){c.addEventListener("click",function(){var t=c.getAttribute("data-tag");sel[t]=!sel[t];c.setAttribute("aria-pressed",sel[t]?"true":"false");apply();});});
  $("#clear").addEventListener("click",function(){sel={};q.value="";chips.forEach(function(c){c.setAttribute("aria-pressed","false")});apply();});
}

// survived / lost filter
var sl=$("#sl");
if(sl){$$(".chip[data-status]").forEach(function(b){b.addEventListener("click",function(){
  var s=b.getAttribute("data-status");
  $$(".chip[data-status]").forEach(function(o){var on=o===b;o.setAttribute("aria-pressed",on?"true":"false");o.classList.toggle("on",on)});
  $$(".card",sl).forEach(function(c){c.hidden=!(s==="all"||c.getAttribute("data-status")===s)});});});}

// quiz
var quiz=$("#quiz");
if(quiz){
  var total=$$(".q",quiz).length,answered=0,right=0,score=$("#score");
  $$(".q",quiz).forEach(function(f){$$("input",f).forEach(function(i){i.addEventListener("change",function(){
    if(f.classList.contains("done"))return;f.classList.add("done");answered++;
    $$(".opt",f).forEach(function(l){var inp=$("input",l);inp.disabled=true;if(inp.getAttribute("data-ok")==="1")l.classList.add("right");else if(inp.checked)l.classList.add("wrong")});
    if(i.getAttribute("data-ok")==="1")right++;
    score.textContent="Answered "+answered+" of "+total+". Correct: "+right+(answered===total?". Quiz complete.":".");});});});
  $("#reset").addEventListener("click",function(){answered=0;right=0;score.textContent="";
    $$(".q",quiz).forEach(function(f){f.classList.remove("done");$$(".opt",f).forEach(function(l){l.classList.remove("right","wrong");var i=$("input",l);i.disabled=false;i.checked=false})});
    window.scrollTo({top:0,behavior:"smooth"});});
}
})();
