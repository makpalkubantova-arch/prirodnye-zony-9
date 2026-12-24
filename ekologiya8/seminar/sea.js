/* «Аралды қайтарамыз»: әр ұпай теңізге су құяды */
(()=>{const st=document.getElementById('st'),MAX=40;
const css=document.createElement('style');css.textContent=`
#sea{position:absolute;left:0;right:0;bottom:0;height:900px;pointer-events:none;z-index:0;overflow:hidden}
#sand{position:absolute;left:0;right:0;bottom:0;height:96px;background:linear-gradient(#efd9a7,#dfc083)}
#water{position:absolute;left:0;right:0;bottom:0;height:0;background:linear-gradient(#5cd6c4cc,#1b7f86f2);transition:height 1.6s cubic-bezier(.3,1.4,.5,1)}
#water:before{content:'';position:absolute;left:-200px;right:-200px;top:-17px;height:18px;background:radial-gradient(40px 18px at 50% 100%,#5cd6c4cc 98%,#0000) 0 0/80px 18px repeat-x;animation:wv 3s linear infinite}
@keyframes wv{to{transform:translateX(80px)}}
#boat{position:absolute;right:34px;width:150px;bottom:74px;transform:rotate(-13deg);transition:bottom 1.6s cubic-bezier(.3,1.4,.5,1),transform 1.6s}
#boat.fl{animation:bob 2.6s ease-in-out infinite}@keyframes bob{0%,100%{transform:rotate(-3deg)}50%{transform:rotate(4deg) translateY(-5px)}}
#lvl{position:absolute;left:30px;bottom:92px;font:800 20px Manrope,sans-serif;background:#0D2A2B;color:#fff;padding:7px 14px;border-radius:20px;z-index:2}
#st header,#st main,#st nav,#st aside{z-index:1}#st aside{z-index:5}
.drop{position:absolute;font-size:44px;z-index:9;pointer-events:none;animation:dr 1.1s ease-in forwards}@keyframes dr{from{transform:translateY(0);opacity:1}to{transform:translateY(520px);opacity:0}}
.pop{position:absolute;left:50%;top:40%;transform:translate(-50%,-50%);z-index:8;pointer-events:none;background:#0D2A2B;color:#fff;border-radius:22px;padding:26px 46px;font:800 40px Unbounded,sans-serif;text-align:center;box-shadow:12px 12px 0 #34BFA8;animation:pp 2.8s forwards}
@keyframes pp{0%{opacity:0;transform:translate(-50%,-30%) scale(.7)}12%,80%{opacity:1;transform:translate(-50%,-50%) scale(1)}100%{opacity:0}}`;
document.head.append(css);
st.insertAdjacentHTML('afterbegin',`<div id="sea"><div id="sand"></div><div id="water"></div><svg id="boat" viewBox="0 0 150 120" aria-hidden="true"><path d="M8 78H142L120 108H34Z" fill="#8a4b2a" stroke="#0D2A2B" stroke-width="4"/><path d="M74 8V76" stroke="#0D2A2B" stroke-width="5"/><path d="M80 14L126 70H80Z" fill="#F5B83D" stroke="#0D2A2B" stroke-width="3"/><path d="M68 24L34 70H68Z" fill="#fff" stroke="#0D2A2B" stroke-width="3"/></svg></div><div id="lvl"></div>`);
let prev=null;const marks=[[10,'Алғашқы өзен Аралға жетті!'],[20,'Балық қайта келді! 🐟'],[30,'Кеме қозғалды! ⛵'],[36,'Теңіз қайтты! Білім жеңді 🌊']];
window.seaBoom=t=>{const p=document.createElement('div');p.className='pop';p.textContent=t;st.append(p);setTimeout(()=>p.remove(),2900)};
window.seaSet=n=>{const k=Math.min(1,n/MAX),h=Math.round(k*250),w=document.getElementById('water'),b=document.getElementById('boat');w.style.height=h+'px';const fl=h>80;b.style.bottom=(fl?h-28:74)+'px';b.classList.toggle('fl',fl);b.style.transform=fl?'':'rotate(-13deg)';
document.getElementById('lvl').textContent=`🌊 Арал: ${Math.round(k*100)}% толды`;
if(prev!==null&&n>prev){for(let i=0;i<7;i++){const d=document.createElement('span');d.className='drop';d.textContent='💧';d.style.cssText=`left:${200+Math.random()*1200}px;top:${90+Math.random()*120}px;animation-delay:${i*.08}s`;st.append(d);setTimeout(()=>d.remove(),2200)}
const m=marks.find(([v])=>prev<v&&n>=v);if(m){const p=document.createElement('div');p.className='pop';p.textContent=m[1];st.append(p);setTimeout(()=>p.remove(),2900)}}prev=n}})();
