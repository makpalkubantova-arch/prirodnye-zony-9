const sl=[...document.querySelectorAll('.s')],$=i=>document.getElementById(i);let c=0;
function show(i){c=Math.max(0,Math.min(sl.length-1,i));sl.forEach((s,j)=>{s.classList.toggle('on',j===c);s.querySelectorAll('iframe[data-src]').forEach(f=>{if(j===c){if(!f.src)f.src=f.dataset.src}else f.removeAttribute('src')})});$('note').innerHTML=SPEECH[c][1].map(x=>`<p>${x}</p>`).join('');history.replaceState(null,'','#'+(c+1))}
const full=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen(),note=()=>$('note').hidden=!$('note').hidden;
$('pv').onclick=()=>show(c-1);$('nx').onclick=()=>show(c+1);$('nb').onclick=note;$('fs').onclick=full;
addEventListener('keydown',e=>{if(e.target.isContentEditable)return;if(['ArrowRight','PageDown',' '].includes(e.key)){e.preventDefault();show(c+1)}else if(['ArrowLeft','PageUp'].includes(e.key))show(c-1);else if(e.code==='KeyS')note();else if(e.code==='KeyF')full()});
let x=null;addEventListener('touchstart',e=>x=e.touches[0].clientX);addEventListener('touchend',e=>{if(x===null)return;const d=e.changedTouches[0].clientX-x;if(Math.abs(d)>50)show(c+(d<0?1:-1));x=null});
document.querySelectorAll('.fill').forEach(f=>{const k='sem_'+f.dataset.k;try{f.textContent=localStorage.getItem(k)||''}catch(e){}f.oninput=()=>{try{localStorage.setItem(k,f.textContent.trim())}catch(e){}if(!f.textContent.trim())f.textContent=''}});
const fit=()=>{$('st').style.transform=`scale(${Math.min(innerWidth/1920,innerHeight/1080)}) translate(-50%,-50%)`};addEventListener('resize',fit);fit();show((parseInt(location.hash.slice(1))||1)-1);









