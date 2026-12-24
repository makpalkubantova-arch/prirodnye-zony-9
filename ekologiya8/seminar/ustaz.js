/* Ұстаздарға арналған екі интерактивті слайд */
(()=>{const st=document.createElement('style');st.textContent='.qb{font:800 22px Manrope,sans-serif;padding:11px 18px;border-radius:8px;border:3px solid #0D2A2B;background:#fff;color:#0D2A2B;cursor:pointer}.qb.qok{background:#1b9e77;border-color:#1b9e77;color:#fff}.qb.qno{background:#d9480f;border-color:#d9480f;color:#fff}button.btn{border:0;cursor:pointer;font-family:Manrope,sans-serif}button.btn.o{border:3px solid var(--sea)}';document.head.append(st);
let ok=0,done=0;document.querySelectorAll('.q').forEach(c=>c.querySelectorAll('.qb').forEach(b=>b.onclick=()=>{if(c.dataset.done)return;c.dataset.done=1;const r=b.dataset.v===c.dataset.a;b.classList.add(r?'qok':'qno');if(!r)c.querySelector(`.qb[data-v="${c.dataset.a}"]`).classList.add('qok');ok+=r;done++;document.getElementById('qs').textContent=ok+' / 6'+(done===6?' · ойын аяқталды':'')}));
const E=[['Математика','Отбасы бір айда 8 м³ су жұмсайды.','Чек пен тариф: 1 м³ бағасы.','Шығынды 20% азайтудың жолын есептеп ұсын.'],
['Қазақ тілі','Ауылда су үнемдеуге шақыратын хабарландыру керек.','Екі түрлі үлгі мәтін.','Қайсысы адамға көбірек әсер етеді? Өзіңдікін жаз.'],
['Тарих','Ауылға музей бұрышы ашылмақ.','Екі естелік пен бір фото.','Қайсысын сенімді дерек деп қоясың? Неге?'],
['Биология','Сынып бөлмесіндегі гүлдер сарғайып жатыр.','Жарық пен суару кестесі.','Себебін тауып, күтім жоспарын ұсын.'],
['Физика','Үйде электр ақысы көбейіп кетті.','Құралдардың қуаты мен жұмыс уақыты.','Қай құралды үнемдесе, көбірек пайда? Дәлелде.'],
['Информатика','Сыныпқа кезекшілік кестесі керек.','Оқушылар саны мен апта күндері (атсыз).','Әділ кесте құрып, ережесін түсіндір.'],
['Ағылшын тілі','Шетелдік қонақ мектепке келеді.','Мектеп жоспары мен сабақ кестесі.','Қонаққа маршрут құрып, ағылшынша түсіндір.'],
['Бастауыш','Асханада 3 түрлі түскі ас бар.','Бағалары мен 500 теңге.','Нені алар едің? Қайтарым қанша?']];
const $=i=>document.getElementById(i);let cur=-1;
const def=['Оқушыға таныс нақты мәселе ойлаңыз.','Кесте, карта, мәтін не чек беріңіз.','«Сен не істер едің? Неге?» деп сұраңыз.'];
$('spin').onclick=()=>{let n=0,k;const t=setInterval(()=>{let j;do j=Math.random()*E.length|0;while(j===k);k=j;$('subj').textContent=E[k][0];if(++n>14){clearInterval(t);cur=k;def.forEach((x,i)=>$('t'+i).textContent=x)}},90)};
$('ex').onclick=()=>{if(cur<0){cur=0;$('subj').textContent=E[0][0]}[1,2,3].forEach(i=>$('t'+(i-1)).textContent=E[cur][i])};
let left=180,iv=null;const sh=()=>$('tmr').textContent=(left?'⏱ '+(left/60|0)+':'+String(left%60).padStart(2,'0'):'Уақыт бітті!');
$('tmr').onclick=()=>{if(iv){clearInterval(iv);iv=null;return}if(!left)left=180;sh();iv=setInterval(()=>{if(!--left){clearInterval(iv);iv=null}sh()},1000)}})();
