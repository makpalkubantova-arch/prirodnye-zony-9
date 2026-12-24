/* Арал саяхаты: аялдамалар картасы (сызба, масштабсыз) */
const STOPS=[
['Арал қаласы','Бұрынғы порт қала. Саяхат осы жерден басталады.','Ізін табамын',200,250],
['Жалаңаш','Құмда қалған кемелерімен белгілі жер.','Кодты ашамын',370,430],
['Көкарал','2005 жылы салынған бөгет Кіші Аралды сақтауға көмектесті.','Тексеремін',550,280],
['Барсакелмес','Бұрынғы арал, қазір қорық.','Шешім қабылдаймын',730,470],
['Ақеспе','Ыстық су көзімен белгілі ауыл.','Дәлелдеймін',900,260],
['Бөген','Балықшылар ауылы.','Құрастырамын',1070,430],
['Құланды','Арал жағалауындағы ауыл.','Жеке сынаймын',1220,260],
['Кіші Арал','Су мен балық қайта оралып жатқан теңіз.','Болашаққа жазамын',1390,370]];
function mapScreen(n){const to=STOPS[n],from=STOPS[Math.max(0,n-1)];
const path=a=>a.map((s,i)=>i?`Q${(a[i-1][3]+s[3])/2} ${(a[i-1][4]+s[4])/2+(i%2?80:-80)} ${s[3]} ${s[4]}`:`M${s[3]} ${s[4]}`).join(' ');
const leg=n?path(STOPS.slice(n-1,n+1)).replace(/Q\S+ \S+/,`Q${(from[3]+to[3])/2} ${(from[4]+to[4])/2+(n%2?80:-80)}`):`M${to[3]} ${to[4]}l0 0`;
return `<h2 style="margin:0">${n+1}-аялдама: <em>${to[0]}</em> · «${to[2]}»</h2><p style="margin:6px 0 10px">${to[1]}</p>
<svg viewBox="0 0 1500 580" style="width:100%;border:3px solid #0D2A2B;border-radius:18px;background:#ecd7a3">
<path d="M90 300C80 110 330 90 470 190S690 110 900 150s320-90 470-20 150 260 10 330-290 0-430 80-330 40-460-10S100 480 90 300Z" fill="#59c3bb" stroke="#f7ead0" stroke-width="22"/>
<g stroke="#fff" stroke-width="4" fill="none" opacity=".6">${[[300,330],[560,200],[760,400],[960,210],[1150,480],[1300,330]].map(([x,y])=>`<path d="M${x} ${y}q18 -14 36 0t36 0"/>`).join('')}</g>
<text x="1480" y="28" text-anchor="end" font-size="20" fill="#0D2A2B">Ойын сызбасы: нақты карта емес</text>
<g font-size="40"><text x="40" y="70">🐪</text><text x="1420" y="540">🌿</text><text x="330" y="530">🚢</text><text x="1290" y="190">🐟</text><text x="700" y="520">🦢</text></g>
<path d="${path(STOPS)}" fill="none" stroke="#0D2A2B" stroke-width="4" stroke-dasharray="4 14" stroke-linecap="round"/>
${STOPS.map((s,i)=>`<g transform="translate(${s[3]} ${s[4]})"><circle r="${i===n?30:22}" fill="${i<n?'#1b9e77':i===n?'#F5B83D':'#fff'}" stroke="#0D2A2B" stroke-width="4"/><text y="8" text-anchor="middle" font-size="22" font-weight="800">${i<n?'✓':i+1}</text><text y="58" text-anchor="middle" font-size="24" font-weight="800" fill="#0D2A2B" stroke="#fff" stroke-width="6" paint-order="stroke">${s[0]}</text></g>`).join('')}
<g><animateMotion dur="2.4s" fill="freeze" begin="indefinite" path="${leg}"/><text x="-32" y="-30" font-size="62">⛵</text></g></svg>`}
