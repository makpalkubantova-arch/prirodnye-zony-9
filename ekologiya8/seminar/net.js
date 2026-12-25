const TOPIC='https://ntfy.sh/sem-aral-fs-7q2m9x4k';
const BASE='https://makpalkubantova-arch.github.io/prirodnye-zony-9/ekologiya8/seminar/';
const GROUPS=['Зерде','Өрнек','Самғау','Талап'];
const FIELDS=['1. Жағдай (оқушыға таныс өмірлік оқиға)','2. Дерек (сан, карта, кесте не мәтін)','3. Оқушыға сұрақ («Не істер едің? Неге?»)','4. Дескриптор (не үшін балл қоясыз)'];
const CRIT=['Тақырыпқа сай: функционалдық, Арал дерегі бар','Креативті: идеясы тың, оқушыны қызықтырады','Жағдай өмірден алынған','Оқушы шешім қабылдап, дәлелдейді','Дескриптор түсінікті, бағалауға болады'];
const grade=x=>x>=9?'Өте жақсы':x>=7?'Жақсы':'Толықтыруға болады';
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
async function send(o){const r=await fetch(TOPIC,{method:'POST',body:JSON.stringify(o)});if(!r.ok)throw new Error(r.status)}
/* соңғы жіберілген нұсқа есептеледі */
async function load(){const r=await fetch(TOPIC+'/json?poll=1&since=all',{cache:'no-store'});if(!r.ok)throw new Error(r.status);
 const tasks={},scores={},fb=[];
 for(const line of (await r.text()).split('\n')){try{const m=JSON.parse(line);if(m.event!=='message')continue;const d=JSON.parse(m.message);
  if(d.t==='task'&&GROUPS[d.g]&&Array.isArray(d.v))tasks[d.g]=d.v;
  else if(d.t==='score'&&GROUPS[d.g]&&Array.isArray(d.s))(scores[d.g]=scores[d.g]||{})[d.j]=d.s.reduce((a,b)=>a+Math.max(0,Math.min(2,+b||0)),0);
  else if(d.t==='fb')fb.push(String(d.x))}catch(e){}}
 return {tasks,scores,fb}}
