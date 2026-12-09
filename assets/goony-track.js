/* GOONY Studio : notifications ntfy des pages prospects.
   Usage : balise script avec src="/assets/goony-track.js", data-page="Nom du prospect" et defer, juste avant la fin du body
   Exclure ses propres visites : ouvrir une fois la page avec ?moi */
(function(){try{
var me=document.currentScript,PAGE=(me&&me.dataset.page)||document.title.split('×')[0].trim()||location.pathname;
var U='https://ntfy.sh/'+((me&&me.dataset.topic)||'goony-spc-db405befc321');
if(navigator.webdriver)return;
if(/[?&]moi\b/.test(location.search)){localStorage.setItem('goony_me','1');return}
if(localStorage.getItem('goony_me'))return;
function send(t,m,g){try{var u=U+'?title='+encodeURIComponent(PAGE+' : '+t)+'&tags='+encodeURIComponent(g||'eyes')+(/hourglass|movie|loud/.test(g||'')?'':'&priority=high');if(!(navigator.sendBeacon&&navigator.sendBeacon(u,m)))fetch(u,{method:'POST',body:m,keepalive:true,mode:'no-cors'})}catch(e){}}
var dev=/Mobi|Android|iPhone/i.test(navigator.userAgent)?'mobile':'ordinateur';
var ref=document.referrer?new URL(document.referrer).hostname:'lien direct ou e-mail';
var t0=Date.now(),maxS=0,done=0,seen=[],sent={};
function once(k,t,m,g){if(sent[k])return;sent[k]=1;send(t,m,g)}
send('page ouverte','Visite sur '+dev+', depuis '+ref+'.','eyes');
addEventListener('scroll',function(){var h=document.documentElement;var p=Math.round(100*(scrollY+innerHeight)/h.scrollHeight);if(p>maxS)maxS=p},{passive:true});
function init(){
 if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;var s=e.target,h=s.querySelector('h2');var n=h?h.textContent.replace(/\s+/g,' ').trim():s.id;if(n&&seen.indexOf(n)<0)seen.push(n);if(/chiffrage|tarif|prix|proposition/i.test(s.id+' '+n))once('ch','partie tarifs consultée',n,'moneybag');io.unobserve(s)})},{threshold:.35});document.querySelectorAll('section').forEach(function(s){io.observe(s)})}
 document.querySelectorAll('video').forEach(function(v){var n=((v.querySelector('source')||{}).getAttribute?v.querySelector('source').getAttribute('src'):'')||'vidéo';
  v.addEventListener('volumechange',function(){if(!v.muted)once('snd'+n,'son activé',n,'loud_sound')});
  if(v.hasAttribute('controls')&&!v.autoplay)v.addEventListener('play',function(){once('v'+n,'vidéo lancée',n,'movie_camera')})});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a');if(!a)return;var h=a.getAttribute('href')||'';
 if(/\.pdf($|\?)/i.test(h))send('PDF téléchargé',h.split('/').pop(),'page_facing_up,tada');
 else if(/calendar\.app|calendly/.test(h))send('clic sur Réserver un appel','Ton agenda de réservation a été ouvert.','calendar,fire');
 else if(/^mailto:|^tel:/.test(h))send('clic contact',h.replace(/^(mailto|tel):/,''),'telephone_receiver,fire');
 else if(/goonystudio\.com/.test(h))once('pf','clic portfolio','Ouverture de goonystudio.com.','art')},true);
document.addEventListener('visibilitychange',function(){if(document.visibilityState!=='hidden'||done)return;var s=Math.round((Date.now()-t0)/1000);if(s<15)return;done=1;send('fin de visite',Math.floor(s/60)+' min '+(s%60)+' s sur la page, lue à '+Math.min(maxS,100)+' %.'+(seen.length?' Parties vues : '+seen.join(', ')+'.':''),'hourglass')});
}catch(e){}})();
