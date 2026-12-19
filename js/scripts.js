/* Scroll reveal animation */
var rev=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');rev.unobserve(e.target)}})},{threshold:.15});
document.querySelectorAll('.reveal').forEach(function(el){rev.observe(el)});

/* Sparkle trail that follows the pointer */
if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
  var last=0,gl=['✦','♡','✧','♥','☆'];
  addEventListener('pointermove',function(e){var t=Date.now();if(t-last<70)return;last=t;
    var s=document.createElement('span');s.className='spark';s.textContent=gl[Math.floor(Math.random()*gl.length)];
    s.style.left=e.clientX+'px';s.style.top=e.clientY+'px';document.body.appendChild(s);setTimeout(function(){s.remove()},900)});
}

/* Dismiss the pop-up message */
var px=document.getElementById('popx');
if(px)px.onclick=function(){document.getElementById('pop').hidden=true};

// fake live chat and live overlay
var v=1204,f=9998;
setInterval(function(){v=Math.max(900,v+Math.round((Math.random()-.45)*40));document.getElementById('viewers').textContent='👁 '+v.toLocaleString()+' watching'},2500);
setInterval(function(){f++;document.getElementById('fol').textContent='♡ '+f.toLocaleString()+' followers'},4200);
