import {useEffect,useRef} from 'react';
import * as T from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {SIZE,neighbors,type Tile,type City,type Infrastructure} from './engine';
type Props={city:City;metrics:Infrastructure;night:boolean;selected:number;onPick:(i:number)=>void;onHover:(i:number)=>void;layer:'normal'|'power'|'roads';view:number;speed:number};
const palette={grass:['#8cae68','#91b06e','#9ab777','#95b274'],road:'#45565d',walk:'#c3c6b4',white:'#f7e7ca',stone:'#d9c9aa',roof:'#9a5746',window:'#497b85',trunk:'#886750',leaves:['#4e7958','#679a65','#87ac6a']};
const rnd=(i:number)=>{const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x)};
const box=new T.BoxGeometry(1,1,1),cyl=new T.CylinderGeometry(1,1,1,8),sphere=new T.IcosahedronGeometry(1,0);
const roofShape=new T.Shape();roofShape.moveTo(-.5,0);roofShape.lineTo(.5,0);roofShape.lineTo(0,.5);roofShape.closePath();
const gable=new T.ExtrudeGeometry(roofShape,{depth:1,bevelEnabled:false});gable.translate(0,0,-.5);gable.setIndex(Array.from({length:gable.attributes.position.count},(_,i)=>i));
const matrix=new T.Matrix4(),q=new T.Quaternion(),euler=new T.Euler(),v=new T.Vector3(),scale=new T.Vector3();
class Batch{
 items=new Map<string,{geo:T.BufferGeometry[];color:string;light:boolean}>();
 add(g:T.BufferGeometry,color:string,x:number,y:number,z:number,sx:number,sy:number,sz:number,ry=0,light=false,rz=0){
  const key=color+(light?'!':'');let entry=this.items.get(key);if(!entry){entry={geo:[],color,light};this.items.set(key,entry)}
  matrix.compose(v.set(x,y,z),q.setFromEuler(euler.set(0,ry,rz)),scale.set(sx,sy,sz));const clone=g.clone();clone.applyMatrix4(matrix);entry.geo.push(clone)
 }
 cube(c:string,x:number,y:number,z:number,sx:number,sy:number,sz:number,ry=0,light=false){this.add(box,c,x,y,z,sx,sy,sz,ry,light)}
 tree(x:number,z:number,s=1,seed=0){this.add(cyl,palette.trunk,x,.20*s,z,.045*s,.4*s,.045*s);this.add(sphere,palette.leaves[seed%3],x,.48*s,z,.21*s,.29*s,.21*s,seed);this.add(sphere,palette.leaves[(seed+1)%3],x+.11*s,.43*s,z+.02*s,.16*s,.18*s,.16*s,seed)}
 finish(night:boolean){const group=new T.Group();for(const entry of this.items.values()){const geom=mergeGeometries(entry.geo);entry.geo.forEach(g=>g.dispose());const mat=new T.MeshStandardMaterial({color:entry.color,roughness:.85,emissive:entry.light?'#ffbc62':'#000000',emissiveIntensity:entry.light?(night?1.5:0):0});const mesh=new T.Mesh(geom,mat);mesh.castShadow=!entry.light;mesh.receiveShadow=true;mesh.userData.lit=entry.light;group.add(mesh)}return group}
}
function disposeGroup(g:T.Group){g.traverse(o=>{if(o instanceof T.Mesh){o.geometry.dispose();(o.material as T.Material).dispose()}})}
function street(b:Batch,x:number,z:number,i:number,tiles:Tile[]){
 b.cube(palette.walk,x,.045,z,.99,.09,.99);b.cube(palette.road,x,.099,z,.74,.024,.74);
 const dirs=[[-1,0],[1,0],[0,-1],[0,1]];
 for(const [dx,dz] of dirs){const nx=i%SIZE+dx,nz=Math.floor(i/SIZE)+dz;if(nx<0||nx>=SIZE||nz<0||nz>=SIZE||tiles[nz*SIZE+nx]!=='road')continue;b.cube(palette.road,x+dx*.4,.099,z+dz*.4,dx?.20:.74,.024,dz?.20:.74);if(neighbors(i).filter(j=>tiles[j]==='road').length<=2)b.cube('#e8dba9',x+dx*.33,.115,z+dz*.33,dx?.23:.025,.008,dz?.23:.025)}
 if(i%3===0){b.add(cyl,'#405457',x-.42,.29,z-.42,.018,.38,.018);b.cube('#405457',x-.35,.49,z-.42,.16,.034,.035);b.cube('#ffdc98',x-.3,.465,z-.42,.07,.025,.055,0,true)}
}
function windows(b:Batch,x:number,z:number,y:number,w:number,d:number,rows:number,seed:number,powered:boolean){
 for(let r=0;r<rows;r++)for(let k=-1;k<=1;k++){const lit=powered&&(seed+r*5+k+12)%3!==0;const c=lit?'#e7c78e':palette.window;
 for(const side of [-1,1]){b.cube(c,x+k*w*.28,y+r*.19,z+side*(d/2+.009),w*.15,.095,.018,0,lit);b.cube(c,x+side*(w/2+.009),y+r*.19,z+k*d*.28,.018,.095,d*.15,0,lit)}}
}
function building(b:Batch,t:Tile,x:number,z:number,i:number,tiles:Tile[],powered:boolean){
 if(t==='empty'){if(rnd(i+91)>.82)b.tree(x+.23,z-.23,.65+rnd(i)*.35,i);else if(rnd(i+42)>.84){b.add(sphere,'#9d9f86',x+.15,.07,z-.13,.09,.06,.12)}return}
 if(t==='road'){street(b,x,z,i,tiles);return}
 if(t==='park'){b.cube('#7da36e',x,.065,z,.94,.09,.94);b.cube('#d7c9a5',x,.12,z,.13,.018,.92);b.cube('#d7c9a5',x,.12,z,.92,.018,.13);
 for(const [dx,dz] of [[-.27,-.27],[.27,.27],[-.27,.27],[.27,-.27]])b.tree(x+dx,z+dz,.82,i+Math.round((dx+dz)*10)+10);
 b.add(cyl,'#a8c3ba',x,.145,z,.16,.08,.16);b.add(cyl,'#54aebc',x,.19,z,.12,.022,.12);b.cube('#e4d4ad',x+.24,.15,z-.11,.25,.06,.07);return}
 b.cube(palette.walk,x,.065,z,.90,.09,.90);
 if(t==='home'){
 const h=.43+rnd(i)*.45,w=.6,d=.56,wall=['#e7d6b5','#e2b69e','#c9d6bf','#f1e3c8'][i%4],roof=['#b36e51','#4d7776','#845e50','#708a80'][i%4];
 b.cube(wall,x,.11+h/2,z,w,h,d);b.add(gable,roof,x,.11+h,z,w+.1,.43,d+.13);
 b.cube(roof,x,.11+h,z,w+.12,.04,d+.14);b.cube('#9b8772',x+.17,h+.30,z-.12,.08,.22,.09);
 windows(b,x,z,.28,w,d,Math.max(1,Math.floor((h-.15)/.19)),i,powered);b.cube('#59665c',x,.22,z+d/2+.017,.13,.22,.025);b.cube('#b49d80',x,.115,z+.42,.15,.03,.20);
 b.tree(x-.36,z+.32,.56,i);b.cube('#a6a58c',x+.25,.12,z-.36,.2,.04,.11);
 }else if(t==='shop'){
 const h=.75+rnd(i)*1.05,w=.69,d=.67;const wall=['#8fafb4','#c4d4ca','#b7c7d3'][i%3];b.cube(wall,x,h/2+.1,z,w,h,d);b.cube('#6c8587',x,h+.13,z,w+.05,.075,d+.05);b.cube('#718b8d',x-.13,h+.23,z-.1,.22,.15,.24);windows(b,x,z,.39,w,d,Math.max(1,Math.floor((h-.25)/.19)),i,powered);
 b.cube('#38666e',x,.24,z+d/2+.012,.52,.22,.025);b.cube('#d6b36d',x,.38,z+d/2+.05,.62,.065,.14);b.cube('#eae1bf',x,.43,z+d/2+.09,.37,.05,.015,0,powered);
 }else if(t==='factory'){
 const h=.48; b.cube('#b59d83',x-.05,.1+h/2,z,.73,h,.69);b.cube('#6d7471',x-.05,.64,z,.78,.11,.75);for(let k=0;k<3;k++)b.cube('#8b9a93',x-.27+k*.22,.72,z,.15,.1,.58);
 for(let k=0;k<2;k++){b.add(cyl,'#a87558',x+.24-k*.22,.82,z-.26,.075,1.25-k*.25,.075);b.add(cyl,'#ddd1b7',x+.24-k*.22,1.17-k*.12,z-.26,.08,.08,.08);b.add(cyl,'#625d58',x+.24-k*.22,1.45-k*.12,z-.26,.087,.09,.087)}
 b.cube('#656f70',x-.08,.25,z+.357,.34,.24,.035);b.cube('#e4c597',x+.24,.29,z+.357,.12,.09,.025,0,powered);
 }else if(t==='power'){
 b.cube('#c4c0a7',x,.23,z,.65,.25,.65);b.cube('#546d76',x,.40,z,.73,.10,.73);
 for(const dx of [-.23,.23]){b.add(cyl,'#d4c8a7',x+dx,.53,z-.17,.08,.45,.08);b.add(cyl,'#536f78',x+dx,.78,z-.17,.11,.08,.11)}
 b.cube('#769eb0',x,.43,z+.16,.52,.055,.28);for(let k=-2;k<=2;k++)b.cube('#c4d8dc',x+k*.095,.465,z+.16,.013,.009,.26);b.cube('#f4c963',x,.23,z+.338,.18,.17,.02,0,powered);
 }
}
const xy=(i:number)=>[i%SIZE-9.5,Math.floor(i/SIZE)-9.5] as const;
export default function Scene(props:Props){
 const root=useRef<HTMLDivElement>(null),api=useRef<{update:(p:Props)=>void}|null>(null),latest=useRef(props);latest.current=props;
 useEffect(()=>{
 const el=root.current!;let renderer:T.WebGLRenderer;try{renderer=new T.WebGLRenderer({antialias:true,alpha:true,powerPreference:'high-performance'})}catch{el.textContent='WebGL недоступен. Включите аппаратное ускорение браузера.';return}
 renderer.setPixelRatio(Math.min(devicePixelRatio,1.65));renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.0;el.appendChild(renderer.domElement);renderer.domElement.setAttribute('aria-label','Интерактивная карта города');renderer.domElement.tabIndex=0;
 const scene=new T.Scene();const camera=new T.PerspectiveCamera(35,1,.1,150);camera.position.set(22,24,26);
 const controls=new OrbitControls(camera,renderer.domElement);controls.enableDamping=true;controls.dampingFactor=.09;controls.target.set(0,0,0);controls.minDistance=13;controls.maxDistance=63;controls.maxPolarAngle=Math.PI*.47;controls.update();
 const hemi=new T.HemisphereLight('#f7f0d6','#44665e',2.0);scene.add(hemi);
 const sun=new T.DirectionalLight('#fff1d8',3.0);sun.position.set(-14,25,10);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-17,right:17,top:17,bottom:-17,near:1,far:65});sun.shadow.bias=-.00035;sun.shadow.normalBias=.025;scene.add(sun);
 const water=new T.Mesh(new T.PlaneGeometry(160,160),new T.MeshStandardMaterial({color:'#638f98',roughness:.65,metalness:.12}));water.rotation.x=-Math.PI/2;water.position.y=-.67;water.receiveShadow=true;scene.add(water);
 const base=new Batch();base.cube('#9c9d83',0,-.45,0,20.4,.43,20.4);base.cube('#d9c4a0',0,-.20,0,20.34,.18,20.34);base.cube('#9bb17a',0,-.06,0,20.05,.16,20.05);
 for(let i=0;i<400;i++){const [x,z]=xy(i);base.cube(palette.grass[Math.floor(rnd(i)*4)],x,.013,z,.993,.035,.993)}
 for(let i=0;i<112;i++){const a=rnd(i+800)*Math.PI*2,r=15+rnd(i+600)*18;const x=Math.cos(a)*r,z=Math.sin(a)*r;if(Math.abs(x)<10.8&&Math.abs(z)<10.8)continue;base.cube('#9fc3bd',x,-.635,z,1+rnd(i)*2,.015,.018,a)}
 for(let k=0;k<22;k++){const a=k%4,off=-9.8+Math.floor(k/4)*3.8;const x=a===0?-10.2:a===1?10.2:off,z=a===2?-10.2:a===3?10.2:off;base.add(sphere,'#aaa58e',x,-.26,z,.23,.24,.18,k)}
 const land=base.finish(false);scene.add(land);
 let cityGroup:T.Group|null=null,overlayGroup:T.Group|null=null,previousTiles:Tile[]|null=null,previousLayer='',previousNight=false,prevView=0;
 const marker=new T.Mesh(new T.BoxGeometry(.98,.045,.98),new T.MeshBasicMaterial({color:'#ffdc83',transparent:true,opacity:.35,depthWrite:false}));marker.position.y=.145;scene.add(marker);
 const hover=new T.Mesh(new T.RingGeometry(.37,.46,4,1,Math.PI/4),new T.MeshBasicMaterial({color:'#ffffff',side:T.DoubleSide,transparent:true,opacity:.7,depthTest:false}));hover.rotation.x=-Math.PI/2;hover.position.y=.15;hover.visible=false;scene.add(hover);
 const traffic=new T.Group();scene.add(traffic);let cars:{obj:T.Group;from:number;to:number;progress:number;seed:number}[]=[];let buildPulse:{i:number;age:number}[]=[];
 const pulse=new T.Mesh(new T.RingGeometry(.3,.45,4,1,Math.PI/4),new T.MeshBasicMaterial({color:'#ffdb88',side:T.DoubleSide,transparent:true,opacity:0,depthWrite:false}));pulse.rotation.x=-Math.PI/2;scene.add(pulse);
 function update(p:Props){
  if(previousTiles!==p.city.tiles){if(previousTiles){for(let i=0;i<400;i++)if(previousTiles[i]!==p.city.tiles[i]&&p.city.tiles[i]!=='empty')buildPulse.push({i,age:0})}
   if(cityGroup){scene.remove(cityGroup);disposeGroup(cityGroup)}const b=new Batch();p.city.tiles.forEach((t,i)=>{const [x,z]=xy(i);building(b,t,x,z,i,p.city.tiles,p.metrics.powered[i])});cityGroup=b.finish(p.night);scene.add(cityGroup);
   for(const o of [...traffic.children]){traffic.remove(o);disposeGroup(o as T.Group)}cars=[];const roads=p.city.tiles.map((t,i)=>t==='road'?i:-1).filter(i=>i>=0&&neighbors(i).some(n=>p.city.tiles[n]==='road'));for(let k=0;k<Math.min(18,Math.ceil(roads.length/4));k++){const from=roads[Math.floor(rnd(k+51)*roads.length)],to=neighbors(from).find(n=>p.city.tiles[n]==='road')!;const car=new T.Group(),mat=new T.MeshStandardMaterial({color:['#e3bd68','#e2e9dc','#bc695e','#5a8ba5'][k%4]});const body=new T.Mesh(new T.BoxGeometry(.15,.095,.27),mat);body.position.y=.09;body.castShadow=true;car.add(body);const cab=new T.Mesh(new T.BoxGeometry(.12,.07,.14),new T.MeshStandardMaterial({color:'#294b58'}));cab.position.set(0,.16,-.025);car.add(cab);traffic.add(car);cars.push({obj:car,from,to,progress:rnd(k+8),seed:k})}
   previousTiles=p.city.tiles;previousLayer='';
  }
  if(previousLayer!==p.layer){if(overlayGroup){scene.remove(overlayGroup);disposeGroup(overlayGroup)}overlayGroup=new T.Group();if(p.layer!=='normal'){const geometry=new T.PlaneGeometry(.94,.94);const ok=new T.MeshBasicMaterial({color:p.layer==='power'?'#59d6d0':'#91dc89',transparent:true,opacity:.32,side:T.DoubleSide,depthWrite:false}),bad=new T.MeshBasicMaterial({color:'#ed765a',transparent:true,opacity:.55,side:T.DoubleSide,depthWrite:false});p.city.tiles.forEach((t,i)=>{if(t==='empty')return;const good=p.layer==='power'?p.metrics.powered[i]:p.metrics.road[i];const m=new T.Mesh(geometry.clone(),(good?ok:bad).clone());const [x,z]=xy(i);m.rotation.x=-Math.PI/2;m.position.set(x,.135,z);overlayGroup!.add(m)});geometry.dispose();ok.dispose();bad.dispose()}scene.add(overlayGroup);previousLayer=p.layer}
  if(previousNight!==p.night||!scene.fog){scene.background=new T.Color(p.night?'#122e40':'#93bfc0');scene.fog=new T.FogExp2(p.night?'#122e40':'#93bfc0',.009);hemi.intensity=p.night?.72:1.35;hemi.color.set(p.night?'#8eafee':'#f7f0d6');sun.intensity=p.night?.55:2.45;sun.color.set(p.night?'#8da9e8':'#fff1d8');(water.material as T.MeshStandardMaterial).color.set(p.night?'#254d65':'#4e8391');cityGroup?.traverse(o=>{if(o instanceof T.Mesh&&o.userData.lit)(o.material as T.MeshStandardMaterial).emissiveIntensity=p.night?1.65:0});previousNight=p.night}
  const [x,z]=xy(p.selected);marker.position.set(x,.145,z);marker.visible=p.selected>=0;
  if(p.view!==prevView){camera.position.set(22,24,26);controls.target.set(0,0,0);controls.update();prevView=p.view}
 }
 api.current={update};update(latest.current);
 const plane=new T.Plane(new T.Vector3(0,1,0),0),ray=new T.Raycaster(),mouse=new T.Vector2(),point=new T.Vector3();
 function pick(ev:PointerEvent){const rect=renderer.domElement.getBoundingClientRect();mouse.set((ev.clientX-rect.left)/rect.width*2-1,-(ev.clientY-rect.top)/rect.height*2+1);ray.setFromCamera(mouse,camera);if(!ray.ray.intersectPlane(plane,point))return -1;const x=Math.floor(point.x+10),z=Math.floor(point.z+10);return x>=0&&x<20&&z>=0&&z<20?z*20+x:-1}
 let start={x:0,y:0},pointers=0,gesture=false,keyboardCell=210;const showHover=(i:number)=>{hover.visible=i>=0;if(i>=0){const [x,z]=xy(i);hover.position.set(x,.17,z)}latest.current.onHover(i)};
 const down=(ev:PointerEvent)=>{if(pointers===0){start={x:ev.clientX,y:ev.clientY};gesture=false}else gesture=true;pointers++};const up=(ev:PointerEvent)=>{if(pointers===1&&!gesture&&ev.button===0&&Math.hypot(ev.clientX-start.x,ev.clientY-start.y)<7){const i=pick(ev);if(i>=0){keyboardCell=i;latest.current.onPick(i)}}pointers=Math.max(0,pointers-1)};const move=(ev:PointerEvent)=>{if(pointers>0&&Math.hypot(ev.clientX-start.x,ev.clientY-start.y)>=7)gesture=true;if(ev.pointerType==='touch')return;showHover(pick(ev))};const leave=()=>{showHover(-1)};const cancel=()=>{pointers=0;gesture=true};
 const key=(ev:KeyboardEvent)=>{const dx=ev.key==='ArrowLeft'?-1:ev.key==='ArrowRight'?1:0,dz=ev.key==='ArrowUp'?-1:ev.key==='ArrowDown'?1:0;if(dx||dz){ev.preventDefault();keyboardCell=Math.max(0,Math.min(19,Math.floor(keyboardCell/20)+dz))*20+Math.max(0,Math.min(19,keyboardCell%20+dx));showHover(keyboardCell)}if(ev.key==='Enter'){ev.preventDefault();latest.current.onPick(keyboardCell)}};
 const canvas=renderer.domElement;canvas.addEventListener('pointerdown',down);canvas.addEventListener('pointerup',up);canvas.addEventListener('pointermove',move);canvas.addEventListener('pointerleave',leave);canvas.addEventListener('pointercancel',cancel);canvas.addEventListener('keydown',key);
 const resize=()=>{const w=el.clientWidth,h=el.clientHeight;if(!w||!h)return;renderer.setSize(w,h,false);camera.aspect=w/h;camera.fov=Math.max(35,Math.min(72,35*1.05/Math.max(.45,camera.aspect)));camera.updateProjectionMatrix()};const ro=new ResizeObserver(resize);ro.observe(el);resize();
 let frame=0,last=performance.now(),fpsStart=last,fpsFrames=0;const render=(now:number)=>{const dt=Math.min(.05,(now-last)/1000);last=now;controls.update();const p=latest.current;
 for(const car of cars){if(p.speed>0)car.progress+=dt*.46*Math.min(2,p.speed);if(car.progress>=1){const opts=neighbors(car.to).filter(n=>p.city.tiles[n]==='road'&&n!==car.from);const next=opts.length?opts[Math.floor(rnd(car.seed++)*opts.length)]:car.from;car.from=car.to;car.to=next;car.progress%=1}const [ax,az]=xy(car.from),[bx,bz]=xy(car.to),d=new T.Vector2(bx-ax,bz-az);car.obj.position.set(ax+(bx-ax)*car.progress-d.y*.15,.13,az+(bz-az)*car.progress+d.x*.15);car.obj.rotation.y=Math.atan2(d.x,d.y)}
 if(buildPulse.length){const a=buildPulse[0];a.age+=dt;const [x,z]=xy(a.i);pulse.position.set(x,.22,z);pulse.scale.setScalar(.7+a.age*1.2);(pulse.material as T.MeshBasicMaterial).opacity=Math.max(0,1-a.age*1.7);if(a.age>.62)buildPulse.shift()}else(pulse.material as T.MeshBasicMaterial).opacity=0;
 renderer.render(scene,camera);fpsFrames++;if(now-fpsStart>=1000){el.dataset.fps=String(Math.round(fpsFrames*1000/(now-fpsStart)));el.dataset.drawcalls=String(renderer.info.render.calls);fpsFrames=0;fpsStart=now}frame=requestAnimationFrame(render)};frame=requestAnimationFrame(render);
 return()=>{cancelAnimationFrame(frame);ro.disconnect();controls.dispose();scene.traverse(o=>{if(o instanceof T.Mesh){o.geometry.dispose();(o.material as T.Material).dispose()}});renderer.dispose();canvas.remove();api.current=null}
 },[]);
 useEffect(()=>{api.current?.update(props)},[props]);
 return <div className="scene" data-testid="scene" ref={root}/>;
}
