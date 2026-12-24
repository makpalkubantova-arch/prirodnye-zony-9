/* Арал теңізінің 3D сызбасы. Биіктіктер мен жағалау шамамен алынған (оқу моделі). */
const YEARS=[
 {y:1960,n:53,s:53,f:'Бір тұтас теңіз. Арал қаласы мен Мойнақ — порт қалалар.',cot:0},
 {y:1989,n:40,s:40,f:'Теңіз екіге бөлінді: Кіші (Солтүстік) және Үлкен (Оңтүстік) Арал.',cot:.6},
 {y:2005,n:42,s:31,f:'Көкарал бөгеті салынды: Сырдария суы Кіші Аралда қалды.',cot:.8,dam:1},
 {y:2025,n:42.5,s:22,f:'Кіші Арал жанданды, ал Оңтүстік Арал негізінен тартылып қалды.',cot:.7,dam:1,green:1}];
function Aral3D(box,opt={}){
 const T=THREE;let r;
 try{r=new T.WebGLRenderer({antialias:true,alpha:true})}catch(e){box.innerHTML='<p style="padding:30px;text-align:center">Бұл құрылғы 3D көрсете алмайды.</p>';return{year(){},level(){},stop(){}}}
 r.setPixelRatio(Math.min(devicePixelRatio,2));r.shadowMap.enabled=!opt.light;box.append(r.domElement);
 const scene=new T.Scene(),cam=new T.PerspectiveCamera(36,1,.1,200);
 scene.add(new T.HemisphereLight(0xcfe8ff,0x8a6a3a,1.5));
 const sun=new T.DirectionalLight(0xffd9a0,2.3);sun.position.set(8,9,5);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);Object.assign(sun.shadow.camera,{left:-9,right:9,top:9,bottom:-9});scene.add(sun);
 let seed=5;const rnd=()=>(seed=seed*16807%2147483647)/2147483647;
 const noise=(x,z)=>Math.sin(x*2.1+z*.7)*Math.cos(z*1.9-x*.8)+.5*Math.sin(x*4.7-z*3.9);
 const bowl=(x,z,cx,cz,rx,rz,bot)=>{const q=Math.hypot((x-cx)/rx,(z-cz)/rz)+noise(x,z)*.07;return q<1?bot+(54-bot)*q**3:54+(q-1)*13};
 const H=(x,z)=>{let h=Math.min(bowl(x,z,.9,-3.3,2.5,1.45,24),bowl(x,z,1.2,1.5,2.9,3,29),bowl(x,z,-2.3,1.2,1.25,3.5,2),bowl(x,z,.1,-1.6,.85,1.1,40.6));
  const i=Math.hypot((x+.85)/.6,(z-.9)/1.3);if(i<1)h=Math.max(h,56-i*i*9);return h+(h>54?noise(x*1.4,z*1.4)*2.2:noise(x*2,z*2)*.7)};
 const Y=h=>(h-53)*.024;
 const N=opt.light?120:190,W=12,D=12;
 const g=new T.PlaneGeometry(W,D,N,N);g.rotateX(-Math.PI/2);
 const p=g.attributes.position,col=new Float32Array(p.count*3),C=new T.Color(),c2=new T.Color();
 for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i),h=H(x,z);p.setY(i,Y(h));
  if(h<53.6){C.set(0xe6dcc4).lerp(c2.set(0x8d7050),Math.min(1,(53.6-h)/40));if(noise(x*5,z*5)>.75)C.lerp(c2.set(0xffffff),.55)}
  else{C.set(0xd2a862).lerp(c2.set(0xa8793f),Math.min(1,(h-54)/12));if(noise(x*3.3,z*3.3)>.9)C.set(0xb9a55a)}
  C.toArray(col,i*3)}
 g.setAttribute('color',new T.BufferAttribute(col,3));g.computeVertexNormals();
 const ground=new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true,roughness:.95}));ground.receiveShadow=true;scene.add(ground);
 const M=c=>new T.MeshStandardMaterial({color:c,flatShading:true,roughness:.85});
 const add=(geo,c,x,y,z,par)=>{const m=new T.Mesh(geo,M(c));m.position.set(x,y,z);m.castShadow=true;(par||scene).add(m);return m};
 add(new T.BoxGeometry(W,.5,D),0x5a3a22,0,-1.62,0);
 /* бүйір қабырғалар */
 [[1,-6,null],[1,6,null],[0,null,-6],[0,null,6]].forEach(([ax,fx,fz])=>{const v=[];for(let i=0;i<80;i++){const q=t=>fx!==null?[fx,t]:[t,fz],a=q(-6+i*.15),b=q(-6+(i+1)*.15),ya=Y(H(...a)),yb=Y(H(...b));v.push(a[0],ya,a[1],a[0],-1.4,a[1],b[0],yb,b[1],b[0],yb,b[1],a[0],-1.4,a[1],b[0],-1.4,b[1])}const s=new T.BufferGeometry();s.setAttribute('position',new T.Float32BufferAttribute(v,3));s.computeVertexNormals();scene.add(new T.Mesh(s,new T.MeshStandardMaterial({color:0x8a6238,side:T.DoubleSide})))});
 /* су: солтүстік және оңтүстік бөлек */
 function water(z0,z1){const n=110,q=new T.PlaneGeometry(W-.02,z1-z0,n,n);q.rotateX(-Math.PI/2);q.translate(0,0,(z0+z1)/2);
  const a=q.attributes.position,cc=new Float32Array(a.count*3),hs=[];for(let i=0;i<a.count;i++)hs.push(H(a.getX(i),a.getZ(i)));
  q.setAttribute('color',new T.BufferAttribute(cc,3));
  const m=new T.Mesh(q,new T.MeshStandardMaterial({vertexColors:true,transparent:true,opacity:.92,roughness:.22,metalness:.1}));scene.add(m);
  return{set(l,t){for(let i=0;i<a.count;i++){const d=l-hs[i];a.setY(i,d>0?Y(l)+Math.sin(t/700+a.getX(i)*3+a.getZ(i)*2)*.012:Y(Math.min(l,hs[i]-1.5)));C.set(0x5fe0d0).lerp(c2.set(0x0a4f7a),Math.min(1,Math.max(0,d/22)));C.toArray(cc,i*3)}a.needsUpdate=q.attributes.color.needsUpdate=true}}}
 const wn=water(-6,-1.62),ws=water(-1.62,6);
 /* өзендер мен егіс */
 const river=(pts)=>{const curve=new T.CatmullRomCurve3(pts.map(([x,z])=>new T.Vector3(x,Math.max(Y(H(x,z)),-.05)+.04,z)));const m=new T.Mesh(new T.TubeGeometry(curve,80,.06,6),new T.MeshStandardMaterial({color:0x2aa9d6,roughness:.3}));scene.add(m);return m};
 river([[6,-1.6],[5,-2.2],[4.2,-2.7],[3.4,-3.1],[2.6,-3.2]]);river([[2.2,6],[1.6,5.2],[.8,4.8],[0,4.4],[-.6,3.8],[-1.4,3.4]]);
 const fields=[];[[4.6,-1.5],[5.2,-1.2],[4.4,-.8],[5.1,-.4],[4.7,.1],[3.6,4.7],[4.2,4.4],[3.2,5.3],[3.9,5.2],[4.8,5],[-.2,5.5],[-1,5.1]].forEach(([x,z],i)=>{const m=add(new T.BoxGeometry(.5,.05,.4),i%3?0x67a83c:0xe9e4d0,x,Y(H(x,z))+.05,z);fields.push(m)});
 /* қала, кеме, бөгет, сексеуіл */
 const town=(x,z)=>{for(let i=0;i<7;i++){const a=x+rnd()*.8-.4,b=z+rnd()*.5-.25,y=Y(H(a,b));add(new T.BoxGeometry(.14,.13,.14),0xf3ead8,a,y+.07,b);add(new T.ConeGeometry(.12,.09,4),0xb8432f,a,y+.18,b).rotation.y=.78}};
 const aralsk=[2.4,-4.9],muynak=[.6,4.75];town(...aralsk);town(...muynak);
 const ship=(x,z)=>{const s=new T.Group();add(new T.BoxGeometry(.62,.14,.2),0x9a3f24,0,.07,0,s);const bow=add(new T.ConeGeometry(.12,.22,4),0x9a3f24,.41,.07,0,s);bow.rotation.z=-Math.PI/2;add(new T.BoxGeometry(.2,.14,.14),0xf2ede0,-.12,.21,0,s);add(new T.CylinderGeometry(.03,.03,.16),0x222222,-.14,.34,0,s);add(new T.CylinderGeometry(.008,.008,.4),0x333333,.14,.33,0,s);s.position.set(x,0,z);s.userData={x,z};scene.add(s);return s};
 const ships=[[ship(2.3,-4.15),'n'],[ship(.2,-3.6),'n'],[ship(1.0,3.75),'s'],[ship(2.4,2.4),'s']];
 const dam=add(new T.BoxGeometry(1.9,.22,.14),0xd9d2c4,.15,Y(42.5)-.02,-1.62);
 const sax=new T.InstancedMesh(new T.IcosahedronGeometry(.055,0),M(0x6e8b3d),260);sax.castShadow=true;scene.add(sax);
 {const O=new T.Object3D();let k=0,t=0;while(k<260&&t++<9000){const x=rnd()*9-4.5,z=rnd()*8-2,h=H(x,z);if(h<38||h>53)continue;O.position.set(x,Y(h)+.05,z);O.scale.setScalar(.6+rnd()*.8);O.updateMatrix();sax.setMatrixAt(k++,O.matrix)}sax.count=k}
 const dn=500,dg=new T.BufferGeometry(),dp=new Float32Array(dn*3);for(let i=0;i<dn;i++){dp.set([rnd()*5-1.5,rnd(),rnd()*6-1],i*3)}dg.setAttribute('position',new T.BufferAttribute(dp,3));const dust=new T.Points(dg,new T.PointsMaterial({color:0xfff3d6,size:.045,transparent:true,opacity:0}));scene.add(dust);
 const labels=(opt.labels===false?[]:[['Арал қаласы',...aralsk],['Мойнақ',...muynak],['Сырдария',4.6,-2.45],['Әмудария',-1.6,3.5],['Кіші Арал',.9,-3.2],['Үлкен Арал',-.2,2.2],['Көкарал бөгеті',.15,-1.62,'dam']]).map(([t,x,z,k])=>{const d=document.createElement('div');d.className='lb3'+(k?' dm':'');d.textContent=t;box.append(d);return{d,v:new T.Vector3(x,Math.max(Y(H(x,z)),Y(45))+.3,z),k}});
 let goal={n:53,s:53,cot:0,dam:0,green:0},cur={n:53,s:53,cot:0};
 let az=.35,el=.86,dist=opt.dist||19,drag=null,auto=true,alive=true;
 const c=r.domElement;c.style.touchAction='pan-y';c.style.cursor='grab';
 c.onpointerdown=e=>{drag=[e.clientX,e.clientY];auto=false;c.setPointerCapture(e.pointerId)};c.onpointerup=c.onpointercancel=()=>drag=null;
 c.onpointermove=e=>{if(!drag)return;az-=(e.clientX-drag[0])*.008;el=Math.min(1.45,Math.max(.3,el+(e.clientY-drag[1])*.006));drag=[e.clientX,e.clientY]};
 let prev=0;
 (function frame(t){if(!alive)return;requestAnimationFrame(frame);const w=box.clientWidth,h=box.clientHeight;if(!w||!h)return;
  if(c.width!==Math.floor(w*r.getPixelRatio())||c.height!==Math.floor(h*r.getPixelRatio())){r.setSize(w,h,false);c.style.width='100%';c.style.height='100%';cam.aspect=w/h;cam.updateProjectionMatrix()}
  const dt=Math.min(.05,(t-prev)/1000||0);prev=t;
  for(const k of ['n','s','cot'])cur[k]+=(goal[k]-cur[k])*.035;
  wn.set(cur.n,t);ws.set(cur.s,t);
  ships.forEach(([s,k])=>{const{x,z}=s.userData,b=H(x,z),l=cur[k];const float=l>b+1;s.position.y=float?Y(l)+Math.sin(t/500+x)*.015:Y(b)-.01;s.rotation.z=float?Math.sin(t/900+z)*.04:.28});
  fields.forEach((f,i)=>f.visible=i/fields.length<cur.cot);dam.visible=!!goal.dam;sax.visible=!!goal.green;
  dust.material.opacity=Math.min(.85,Math.max(0,(50-cur.s)/22));for(let i=0;i<dn;i++){let x=dp[i*3]+dt*(.5+(i%5)*.12),y=dp[i*3+1]+Math.sin(t/300+i)*.003;if(x>5)x=-1.5;dp[i*3]=x;dp[i*3+1]=Math.min(1.1,Math.max(-.2,y))}dg.attributes.position.needsUpdate=true;
  if(auto)az=.35+Math.sin(t/5000)*.3;
  const fit=Math.max(1,1.15/(w/h));cam.position.set(dist*fit*Math.cos(el)*Math.sin(az),dist*fit*Math.sin(el),dist*fit*Math.cos(el)*Math.cos(az));cam.lookAt(0,-.9,.1);r.render(scene,cam);
  labels.forEach(({d,v,k})=>{const q=v.clone().project(cam);d.style.left=(q.x+1)/2*100+'%';d.style.top=(1-q.y)/2*100+'%';d.style.display=k&&!goal.dam?'none':''})})(0);
 return{year(i){Object.assign(goal,{dam:0,green:0},YEARS[i])},level(n,s,extra={}){Object.assign(goal,{n,s},extra)},stop(){alive=false;r.dispose();r.forceContextLoss()}};
}
