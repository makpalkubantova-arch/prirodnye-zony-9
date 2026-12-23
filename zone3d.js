/* 3D-миниатюры природных зон. 0 лесостепь, 1 степь, 2 полупустыня, 3 пустыня, 4 горы */
function Zone3D(box, type){
  let renderer;
  try{renderer=new THREE.WebGLRenderer({antialias:true,alpha:true})}catch(e){box.innerHTML=`<img src="img/${['forest','steppe','semi','desert','mount'][type]}.jpg" style="width:100%;height:100%;object-fit:cover">`;return {alt(){},stop(){}}}
  renderer.setPixelRatio(Math.min(devicePixelRatio*1.3,2));renderer.shadowMap.enabled=true;box.append(renderer.domElement);
  const T=THREE,scene=new T.Scene(),cam=new T.PerspectiveCamera(36,1,.1,100),world=new T.Group();scene.add(world);
  scene.add(new T.HemisphereLight(0xdcefff,0x6b4a2a,1.5));
  const sun=new T.DirectionalLight(0xffdfae,2.4);sun.position.set(6,9,4);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-9,right:9,top:9,bottom:-9});scene.add(sun);
  let seed=11+type;const rnd=()=>(seed=seed*16807%2147483647)/2147483647, R=(a,b)=>a+rnd()*(b-a);
  const M={};const mat=c=>M[c]||(M[c]=new T.MeshStandardMaterial({color:c,flatShading:true,roughness:.9}));
  const mesh=(g,c,x=0,y=0,z=0,parent)=>{const m=new T.Mesh(g,mat(c));m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;(parent||world).add(m);return m};
  const boxG=(a,b,c)=>new T.BoxGeometry(a,b,c), cyl=(a,b,h,s=6)=>new T.CylinderGeometry(a,b,h,s), ico=(r,d=0)=>new T.IcosahedronGeometry(r,d), cone=(r,h,s=7)=>new T.ConeGeometry(r,h,s);
  const noise=(x,z)=>Math.sin(x*1.3+z*.4)*Math.cos(z*1.1-x*.3);
  const pond={x:2.4,z:1.6,r:1.5};
  const ground=(x,z)=>{
    if(type===4){const r=Math.hypot(x,z+.6);return 4.3*Math.exp(-r*r/8)+.5*Math.exp(-((x-2.6)**2+(z+2.6)**2))+.3*Math.exp(-((x+3)**2+(z+2)**2)/1.4)+noise(x*2.2,z*2.2)*.1*Math.min(1,r/2)}
    if(type===3)return .55*Math.abs(Math.sin(x*.75+z*.45))*(1+.3*noise(x,z))-.05;
    let h=noise(x*.8,z*.8)*(type===2?.14:.22);
    if(type===0){const d=Math.hypot(x-pond.x,z-pond.z);if(d<pond.r)h-=.35*(1-d/pond.r)}
    return h};
  const col=(x,z,h)=>{
    if(type===4)return h<.38?0xc9b64e:h<.85?0x78a83f:h<2.1?0x3f6f3d:h<3.1?0x8fbf6f:h<3.45?0x8a8580:0xf4f9ff;
    const v=noise(x*3,z*2.6);
    return [v>.2?0x5f9e3c:0x74b045,v>.2?0xc9b45a:0xa9a94f,v>.25?0xbfa074:0xd0b184,v>.3?0xe3b56c:0xecc47c][type]};
  /* земля */
  const N=type===4?110:70,g=new T.PlaneGeometry(10,10,N,N).toNonIndexed();g.rotateX(-Math.PI/2);
  const p=g.attributes.position,cols=new Float32Array(p.count*3),C=new T.Color();
  for(let i=0;i<p.count;i++)p.setY(i,ground(p.getX(i),p.getZ(i)));
  for(let i=0;i<p.count;i+=3){const x=(p.getX(i)+p.getX(i+1)+p.getX(i+2))/3,z=(p.getZ(i)+p.getZ(i+1)+p.getZ(i+2))/3,y=(p.getY(i)+p.getY(i+1)+p.getY(i+2))/3;C.set(col(x,z,y));for(let k=0;k<3;k++)C.toArray(cols,(i+k)*3)}
  g.setAttribute('color',new T.BufferAttribute(cols,3));g.computeVertexNormals();
  const gm=new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true,flatShading:true,roughness:.95}));gm.receiveShadow=true;world.add(gm);
  /* боковой разрез почвы */
  const soil=[0x241710,0x5a3420,0x9a7650,0xc99a5c,0x6e5a48][type];
  [[-5,null],[5,null],[null,-5],[null,5]].forEach(([fx,fz])=>{const v=[];for(let i=0;i<70;i++){const a=-5+i/7,b=-5+(i+1)/7,q=t=>fx!==null?[fx,t]:[t,fz],[x1,z1]=q(a),[x2,z2]=q(b),y1=ground(x1,z1),y2=ground(x2,z2);v.push(x1,y1,z1,x1,-1.3,z1,x2,y2,z2,x2,y2,z2,x1,-1.3,z1,x2,-1.3,z2)}const s=new T.BufferGeometry();s.setAttribute('position',new T.Float32BufferAttribute(v,3));s.computeVertexNormals();world.add(new T.Mesh(s,new T.MeshStandardMaterial({color:soil,side:T.DoubleSide,roughness:1})))});
  mesh(boxG(10.5,.3,10.5),0x5b3a1f,0,-1.45,0);
  const scatter=(n,fn,ok)=>{let k=0,t=0;while(k<n&&t++<n*40){const x=R(-4.7,4.7),z=R(-4.7,4.7),y=ground(x,z);if(ok&&!ok(x,z,y))continue;fn(x,y,z);k++}};
  const grp=(x,y,z,s=1,ry=R(0,6.3))=>{const q=new T.Group();q.position.set(x,y,z);q.scale.setScalar(s);q.rotation.y=ry;world.add(q);return q};
  const sway=[];
  const tufts=(n,color,h,w,ok)=>{const im=new T.InstancedMesh(cone(w,h,4),mat(color),n),data=[];let k=0;scatter(n,(x,y,z)=>{data.push([x,y+h/2,z,R(.6,1.3),R(0,6)]);k++},ok);im.count=k;world.add(im);sway.push({im,data})};
  /* растения */
  const birch=(x,y,z)=>{const q=grp(x,y,z,R(.75,1.15));mesh(cyl(.05,.08,1.3),0xf1efe6,0,.65,0,q);[.35,.7,.95].forEach(v=>mesh(cyl(.072,.072,.05),0x2b2b2b,0,v,0,q));for(let i=0;i<4;i++)mesh(ico(R(.24,.36)),rnd()>.5?0x4f9a35:0x72b53f,R(-.22,.22),R(1.15,1.65),R(-.22,.22),q)};
  const spruce=(x,y,z,s=R(.5,.85))=>{const q=grp(x,y,z,s);mesh(cyl(.05,.07,.3),0x4a2f1b,0,.15,0,q);[[.34,.6,.5],[.27,.55,.82],[.18,.45,1.12]].forEach(a=>mesh(cone(a[0],a[1]),0x1f5a3a,0,a[2],0,q))};
  const saxaul=(x,y,z)=>{const q=grp(x,y,z,R(.8,1.2));for(let i=0;i<5;i++){const b=mesh(cyl(.02,.05,.75,5),0x7a5a3c,0,.3,0,q);b.rotation.set(R(-.8,.8),0,R(-.8,.8));mesh(ico(R(.1,.18)),0x8f9a5e,Math.sin(-b.rotation.z)*.4,R(.55,.75),Math.sin(b.rotation.x)*.4,q)}};
  const wormwood=(x,y,z)=>{const q=grp(x,y,z,R(.7,1.2));for(let i=0;i<4;i++)mesh(ico(R(.07,.13)),rnd()>.5?0x8fa384:0xa9b894,R(-.12,.12),R(.05,.14),R(-.12,.12),q)};
  /* животные */
  const movers=[];
  const legs=(q,c,dx,dz,h,r=.028)=>[-dx,dx].forEach(a=>[-dz,dz].forEach(b=>mesh(cyl(r,r,h,5),c,a,h/2,b,q)));
  const walker=(q,r,speed)=>movers.push({q,cx:q.position.x,cz:q.position.z,r,speed,a:R(0,6)});
  const deer=(x,z,c,saiga)=>{const q=grp(x,ground(x,z),z,1,0);legs(q,c,.09,.2,.34);mesh(boxG(.25,.24,.55),c,0,.45,0,q);const n=mesh(cyl(.05,.07,.3),c,0,.65,.27,q);n.rotation.x=.6;mesh(boxG(.14,.14,.2),c,0,.78,.4,q);if(saiga){const nose=mesh(cyl(.075,.05,.16),0xb98e68,0,.72,.54,q);nose.rotation.x=2.1}[-.05,.05].forEach(a=>mesh(cone(.018,.2,4),0x3a2a1a,a,.94,.37,q));mesh(boxG(.2,.16,.04),0xf5ecdc,0,.47,-.29,q);return q};
  const camel=(x,z)=>{const q=grp(x,ground(x,z),z,1.15,0),c=0xa9743f;legs(q,c,.12,.27,.55,.04);mesh(boxG(.34,.32,.8),c,0,.7,0,q);[-.18,.18].forEach(a=>mesh(cone(.17,.32,6),0x8a5a2e,0,1.0,a,q));const n=mesh(cyl(.07,.1,.55),c,0,1.0,.48,q);n.rotation.x=.55;mesh(boxG(.16,.16,.28),c,0,1.25,.68,q);return q};
  const marmot=(x,z)=>{const q=grp(x,ground(x,z),z);mesh(cone(.3,.14),0x8b6b43,0,.05,0,q);mesh(new T.CapsuleGeometry(.11,.22,3,8),0xb9874c,0,.3,0,q);mesh(ico(.11,1),0xc49257,0,.55,.02,q);return q};
  const bird=(x,z)=>{const q=grp(x,ground(x,z),z);legs(q,0xc99b4a,.06,0,.22,.018);const b=mesh(ico(.2,1),0xa06a35,0,.34,0,q);b.scale.set(.8,.8,1.4);mesh(cyl(.04,.05,.28),0xd9d2c4,0,.55,.2,q);mesh(ico(.08,1),0xd9d2c4,0,.71,.22,q);return q};
  const lizard=(x,z)=>{const q=grp(x,ground(x,z)+.07,z,1.4);const b=mesh(new T.CapsuleGeometry(.07,.34,3,6),0x7d7a45,0,0,0,q);b.rotation.x=Math.PI/2;mesh(ico(.085),0x8d8a55,0,.02,.3,q);const t=mesh(cone(.05,.55,5),0x7d7a45,0,0,-.5,q);t.rotation.x=-Math.PI/2;[-.1,.1].forEach(a=>[-.14,.14].forEach(c=>mesh(boxG(.11,.03,.04),0x6d6a3a,a,-.04,c,q)));return q};
  const yurt=(x,z)=>{const q=grp(x,ground(x,z),z);mesh(cyl(.55,.55,.45,14),0xf3ead8,0,.22,0,q);mesh(cone(.62,.4,14),0xe4d7bd,0,.64,0,q);mesh(cyl(.562,.562,.07,14),0xb23b2a,0,.38,0,q);mesh(boxG(.2,.3,.06),0x8a3a22,0,.17,.54,q)};
  const flowers=()=>[0xffffff,0xffd93d,0xb48cff].forEach(c=>scatter(45,(x,y,z)=>mesh(ico(.035),c,x,y+.1,z),(x,z,y)=>y>-.1));
  if(type===0){
    const w=mesh(new T.CircleGeometry(1.15,24),0x3aa7c9,pond.x,-.12,pond.z);w.rotation.x=-Math.PI/2;
    [[-2.8,-2],[1.4,-2.8],[-2.6,2.4]].forEach(([a,b])=>{for(let i=0;i<13;i++){const x=a+R(-1.1,1.1),z=b+R(-1,1);birch(x,ground(x,z),z)}});
    tufts(700,0x5d9c38,.2,.035,(x,z,y)=>y>-.1);flowers();walker(deer(-.3,.4,0xc47a3a),.9,.25);walker(deer(.6,-.6,0xb86d30),.6,.35);
  }else if(type===1){
    tufts(1100,0xefe6c4,.34,.022,(x,z)=>!(x>1&&z<-.8));tufts(500,0x9aa34a,.2,.03,(x,z)=>!(x>1&&z<-.8));
    for(let a=1.2;a<4.8;a+=.17)for(let b=-4.7;b<-1;b+=.17)mesh(cone(.05,.34,4),0xf0b429,a,ground(a,b)+.17,b);
    flowers();marmot(-1.4,1.6);marmot(-.7,2.3);marmot(-2.2,2.6);walker(bird(1.2,1.2),.7,.3);walker(bird(2.6,2.6),.5,.25);yurt(-2.8,-2.4);
  }else if(type===2){
    scatter(150,wormwood);tufts(260,0xc3ad72,.18,.03);scatter(60,(x,y,z)=>mesh(ico(R(.03,.09)),0x9b8a74,x,y+.02,z));
    for(let i=0;i<8;i++)walker(deer(R(-2.5,2.5),R(-1.5,2.5),0xd2a56b,true),R(.3,.9),.22);
  }else if(type===3){
    [[-3,-2],[-2.4,2.2],[2.8,-2.6],[3.2,2.8],[0,-3.4],[-.6,3.4]].forEach(([a,b])=>{for(let i=0;i<3;i++){const x=a+R(-.8,.8),z=b+R(-.8,.8);saxaul(x,ground(x,z),z)}});
    tufts(150,0xb89a55,.2,.03);[[-1.4,0],[0,.4],[1.4,.8]].forEach(([a,b])=>walker(camel(a,b),.7,.18));walker(lizard(1,2.8),.9,.5);walker(lizard(-2.8,.4),.6,.4);
  }else{
    scatter(130,birch4,(x,z,y)=>y>.42&&y<.82);scatter(420,(x,y,z)=>spruce(x,y,z,R(.22,.42)),(x,z,y)=>y>.9&&y<2.05);
    tufts(420,0xc9b64e,.16,.025,(x,z,y)=>y<.36);[0xffffff,0xffd93d,0xff6b9a,0x9a7bff].forEach(c=>scatter(60,(x,y,z)=>mesh(ico(.035),c,x,y+.05,z),(x,z,y)=>y>2.15&&y<3));
    yurt(3.4,3.4);walker(deer(-3.2,3.4,0x9a7a52),.5,.2);
  }
  function birch4(x,y,z){const q=grp(x,y,z,R(.28,.42));mesh(cyl(.05,.07,.7),0xe9e4d6,0,.35,0,q);mesh(ico(.42),rnd()>.5?0x6fae3c:0x88bd45,0,.95,0,q)}
  /* альпинист */
  let man=null,goalH=0,curH=0;
  const climbPos=h=>{let lo=-.6,hi=4.9;for(let i=0;i<30;i++){const m=(lo+hi)/2;if(ground(Math.sin(m*1.8)*.35,m)>h)lo=m;else hi=m}const z=(lo+hi)/2,x=Math.sin(z*1.8)*.35;return [x,ground(x,z),z]};
  if(type===4){man=new T.Group();mesh(new T.CapsuleGeometry(.1,.18,3,8),0xff3b30,0,.25,0,man);mesh(ico(.09,1),0xffd2a8,0,.52,0,man);mesh(cyl(.015,.015,.7),0x222222,.16,.35,0,man);mesh(boxG(.34,.2,.02),0xffc53d,.33,.6,0,man);world.add(man);
    for(const v of [.38,.85,2.1,3.1,3.45]){const pts=[];for(let z=4.9;z>-.6;z-=.05){const x=Math.sin(z*1.8)*.35;if(Math.abs(ground(x,z)-v)<.05){const f=mesh(boxG(1,.03,.04),0xffffff,x,ground(x,z)+.03,z);break}}}}
  let az=type===4?.25:.6,el=type===4?.42:.62,d=type===4?18:14.5,drag=null,auto=true;
  const c=renderer.domElement;c.style.touchAction='none';c.style.cursor='grab';
  c.onpointerdown=e=>{drag=[e.clientX,e.clientY];auto=false;c.setPointerCapture(e.pointerId)};c.onpointerup=()=>drag=null;
  c.onpointermove=e=>{if(!drag)return;az-=(e.clientX-drag[0])*.008;el=Math.min(1.4,Math.max(.15,el+(e.clientY-drag[1])*.006));drag=[e.clientX,e.clientY]};
  c.onwheel=e=>{e.preventDefault();d=Math.min(26,Math.max(8,d+e.deltaY*.01))};
  let alive=true,prev=performance.now(),born=prev;const O=new T.Object3D();
  (function frame(t){
    if(!alive)return;requestAnimationFrame(frame);const w=box.clientWidth,h=box.clientHeight;if(!w||!h)return;
    const dt=Math.min(.05,Math.max(0,(t-prev)/1000));prev=t;
    if(c.width!==Math.floor(w*renderer.getPixelRatio())||c.height!==Math.floor(h*renderer.getPixelRatio())){renderer.setSize(w,h,false);c.style.width='100%';c.style.height='100%';cam.aspect=w/h;cam.updateProjectionMatrix()}
    const k=Math.min(1,Math.max(0,(t-born)/900));world.scale.setScalar(.6+.4*(1-(1-k)**3));
    if(auto&&type!==4)az+=dt*.12;
    movers.forEach(m=>{m.a+=dt*m.speed/m.r;const x=m.cx+Math.cos(m.a)*m.r,z=m.cz+Math.sin(m.a)*m.r;m.q.position.set(x,ground(x,z),z);m.q.rotation.y=-m.a});
    sway.forEach(s=>{s.data.forEach(([x,y,z,sc,ph],i)=>{O.position.set(x,y,z);O.scale.setScalar(sc);O.rotation.set(0,0,Math.sin(t/600+ph+x)*.16);O.updateMatrix();s.im.setMatrixAt(i,O.matrix)});s.im.instanceMatrix.needsUpdate=true});
    if(man){curH+=(goalH-curH)*.08;const q=climbPos(Math.max(.02,curH));man.position.set(...q)}
    const fit=Math.max(1,1.35/(w/h));
    cam.position.set(d*fit*Math.cos(el)*Math.sin(az),d*fit*Math.sin(el),d*fit*Math.cos(el)*Math.cos(az));cam.lookAt(0,type===4?(box.id==="peak3d"?1:.4):-1,0);renderer.render(scene,cam)
  })(prev);
  return {alt(m){goalH=(m-800)/3200*4.1+.02},stop(){alive=false;renderer.dispose();renderer.forceContextLoss()}};
}
