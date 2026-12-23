/* 3D-рельеф Казахстана: высоты и цвета из открытых данных, зоны — упрощённая схема */
function Terrain(box, onZone){
  const W=16, H=W*MAP.H/MAP.W;
  const load=src=>new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=no;i.src=src});
  let renderer;
  try{renderer=new THREE.WebGLRenderer({antialias:true,alpha:true})}catch(e){box.innerHTML='<img src="img/map.jpg" style="width:100%;height:100%;object-fit:contain">';return {zone(){},stop(){}}}
  renderer.setPixelRatio(Math.min(devicePixelRatio*1.3,2));
  box.append(renderer.domElement);
  const scene=new THREE.Scene(), cam=new THREE.PerspectiveCamera(38,1,.1,100);
  scene.add(new THREE.HemisphereLight(0xfff4dd,0x1a3b4a,1.5));
  const sun=new THREE.DirectionalLight(0xffe2b0,2.2);sun.position.set(-7,6,3);scene.add(sun);
  const cv=document.createElement('canvas');cv.width=MAP.W;cv.height=MAP.H;const cx=cv.getContext('2d');
  const kz=new Path2D(MAP.kz), bands=MAP.bands.map(d=>new Path2D(d));
  let img, hdata, sel=-1, alive=true;
  const view={az:0,el:.85,d:17,tx:0,tz:.7}, goal={...view};
  function paint(){
    cx.clearRect(0,0,MAP.W,MAP.H);cx.drawImage(img,0,0,MAP.W,MAP.H);
    cx.save();cx.clip(kz);
    bands.forEach((p,i)=>{cx.globalAlpha=sel<0?.42:i===sel?.72:.12;cx.fillStyle=ZONES[i].c;cx.fill(p)});
    cx.restore();cx.globalAlpha=1;
    const out=new Path2D();out.rect(0,0,MAP.W,MAP.H);out.addPath(kz);cx.fillStyle='rgba(6,20,28,.55)';cx.fill(out,'evenodd');
    cx.lineJoin='round';cx.strokeStyle='#ffd36b';cx.lineWidth=6;cx.shadowColor='#ffb300';cx.shadowBlur=22;cx.stroke(kz);cx.shadowBlur=0;
  }
  const hAt=(x,y)=>{if(!hdata)return 0;const i=Math.min(hdata.width-1,Math.max(0,Math.round(x/MAP.W*(hdata.width-1)))),j=Math.min(hdata.height-1,Math.max(0,Math.round(y/MAP.H*(hdata.height-1))));return Math.pow(hdata.data[(j*hdata.width+i)*4]/255,.85)*2.6};
  const to3=(x,y)=>new THREE.Vector3((x/MAP.W-.5)*W,hAt(x,y),(y/MAP.H-.5)*H);
  const labels=MAP.cities.map(c=>{const d=document.createElement('div');d.className='city';d.textContent=c[0];box.append(d);return {d,c}});
  let tex, mesh;
  Promise.all([load('img/map.jpg'),load('img/height.png')]).then(([m,h])=>{
    img=m;const c=document.createElement('canvas');c.width=h.width;c.height=h.height;const g=c.getContext('2d');g.drawImage(h,0,0);hdata=g.getImageData(0,0,h.width,h.height);
    paint();tex=new THREE.CanvasTexture(cv);tex.colorSpace=THREE.SRGBColorSpace;tex.anisotropy=8;
    const geo=new THREE.PlaneGeometry(W,H,h.width-1,h.height-1);geo.rotateX(-Math.PI/2);
    const p=geo.attributes.position;for(let k=0;k<p.count;k++)p.setY(k,hAt((p.getX(k)/W+.5)*MAP.W,(p.getZ(k)/H+.5)*MAP.H));
    geo.computeVertexNormals();
    mesh=new THREE.Mesh(geo,new THREE.MeshStandardMaterial({map:tex,roughness:.95}));scene.add(mesh);
    /* миниатюрная растительность по зонам */
    let seed=7;const rnd=()=>(seed=seed*16807%2147483647)/2147483647;
    const kinds=[[new THREE.IcosahedronGeometry(.11,0),0x2e8b3d,230],[new THREE.ConeGeometry(.04,.14,4),0xf0d26a,330],[new THREE.IcosahedronGeometry(.05,0),0x93a77c,280],[new THREE.ConeGeometry(.09,.06,5),0xe7b36b,260]];
    const O=new THREE.Object3D();kinds.forEach(([g,col,n],z)=>{const im=new THREE.InstancedMesh(g,new THREE.MeshStandardMaterial({color:col,flatShading:true}),n);let k=0,tries=0;while(k<n&&tries++<40000){const x=rnd()*MAP.W,y=rnd()*MAP.H;if(!cx.isPointInPath(kz,x,y)||!cx.isPointInPath(bands[z],x,y)||hAt(x,y)>.55)continue;O.position.copy(to3(x,y));O.position.y+=.05;O.scale.setScalar(.6+rnd()*.7);O.updateMatrix();im.setMatrixAt(k++,O.matrix)}im.count=k;scene.add(im)});
    const base=new THREE.Mesh(new THREE.BoxGeometry(W,.5,H),new THREE.MeshStandardMaterial({color:0x4a3322}));base.position.y=-.27;scene.add(base);
  });
  let drag=null,moved=0,touched=false;
  const el=renderer.domElement;el.style.touchAction='none';
  el.onpointerdown=e=>{drag=[e.clientX,e.clientY];moved=0;touched=true;el.setPointerCapture(e.pointerId)};
  el.onpointermove=e=>{if(!drag)return;const dx=e.clientX-drag[0],dy=e.clientY-drag[1];moved+=Math.abs(dx)+Math.abs(dy);goal.az-=dx*.006;goal.el=Math.min(1.45,Math.max(.3,goal.el+dy*.005));drag=[e.clientX,e.clientY]};
  el.onpointerup=e=>{drag=null;if(moved<6&&mesh){const r=el.getBoundingClientRect(),ray=new THREE.Raycaster();ray.setFromCamera(new THREE.Vector2((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1),cam);const hit=ray.intersectObject(mesh)[0];if(hit){const x=(hit.point.x/W+.5)*MAP.W,y=(hit.point.z/H+.5)*MAP.H;if(cx.isPointInPath(kz,x,y)){const i=bands.findIndex(b=>cx.isPointInPath(b,x,y));if(i>=0)onZone(i)}}}};
  el.onwheel=e=>{e.preventDefault();goal.d=Math.min(24,Math.max(8,goal.d+e.deltaY*.01))};
  const t0=performance.now();
  (function frame(t){
    if(!alive)return;requestAnimationFrame(frame);
    const w=box.clientWidth,h=box.clientHeight;if(!w)return;
    if(el.width!==Math.floor(w*renderer.getPixelRatio())){renderer.setSize(w,h,false);el.style.width='100%';el.style.height='100%';cam.aspect=w/h;cam.updateProjectionMatrix()}
    for(const k in view)view[k]+=(goal[k]-view[k])*.07;
    const az=view.az+(touched?0:Math.sin((t-t0)/3500)*.18);
    cam.position.set(view.tx+view.d*Math.cos(view.el)*Math.sin(az),view.d*Math.sin(view.el),view.tz+view.d*Math.cos(view.el)*Math.cos(az));
    cam.lookAt(view.tx,0,view.tz);renderer.render(scene,cam);
    labels.forEach(({d,c})=>{const v=to3(c[1],c[2]);v.y+=.25;v.project(cam);d.style.left=(v.x+1)/2*100+'%';d.style.top=(1-v.y)/2*100+'%'});
  })(t0);
  const center=[[0,-2.6],[0,-1.4],[-.5,.3],[-1.2,1.7]];
  return {
    zone(i){sel=i;if(tex){paint();tex.needsUpdate=true}const c=i<0?[0,0]:center[i];goal.tx=c[0];goal.tz=c[1]+.7;goal.d=i<0?17:13;},
    reset(){touched=false;Object.assign(goal,{az:0,el:.85,d:17,tx:0,tz:.7});this.zone(-1)},
    stop(){alive=false;renderer.dispose();renderer.forceContextLoss()}
  };
}
