export const SIZE=20, N=SIZE*SIZE;
export type Tile='empty'|'road'|'home'|'shop'|'factory'|'park'|'power';
export const TILES=['empty','road','home','shop','factory','park','power'] as const;
export const BUILD={
 empty:{name:'Пусто',cost:0,maintenance:0,demand:0,capacity:0,jobs:0,color:'#8ba66b',description:'Свободная земля'},
 road:{name:'Дорога',cost:90,maintenance:1,demand:0,capacity:0,jobs:0,color:'#929d9b',description:'Связь районов и передача энергии'},
 home:{name:'Жильё',cost:850,maintenance:2,demand:4,capacity:24,jobs:0,color:'#81c2a4',description:'До 24 жителей'},
 shop:{name:'Коммерция',cost:1250,maintenance:3,demand:6,capacity:0,jobs:18,color:'#6bb5dd',description:'18 рабочих мест'},
 factory:{name:'Промышленность',cost:1800,maintenance:4,demand:10,capacity:0,jobs:36,color:'#e49b69',description:'36 мест, но загрязняет воздух'},
 park:{name:'Парк',cost:350,maintenance:2,demand:0,capacity:0,jobs:0,color:'#a0c66e',description:'Улучшает экологию и комфорт'},
 power:{name:'Электростанция',cost:2300,maintenance:8,demand:0,capacity:0,jobs:8,color:'#e6c76a',description:'120 единиц энергии через дороги'}
} satisfies Record<Tile,{name:string;cost:number;maintenance:number;demand:number;capacity:number;jobs:number;color:string;description:string}>;
export type Sample={hour:number;budget:number;population:number;happiness:number};
export type City={version:1;tiles:Tile[];budget:number;population:number;hour:number;tax:number;history:Sample[]};
export type Undo={index:number;before:Tile;after:Tile;delta:number};
export type Infrastructure={road:boolean[];powered:boolean[];demand:number;generation:number;connectedDemand:number;served:number;capacity:number;jobs:number;ecology:number;happiness:number;income:number;expense:number;unconnected:number;unpowered:number;counts:Record<Tile,number>};
export function neighbors(i:number){const x=i%SIZE,z=Math.floor(i/SIZE);return [x>0?i-1:-1,x<SIZE-1?i+1:-1,z>0?i-SIZE:-1,z<SIZE-1?i+SIZE:-1].filter(k=>k>=0)}
export function analyze(city:City):Infrastructure{
 const {tiles}=city, component=Array<number>(N).fill(-1), supply:number[]=[], demandBy:number[]=[];
 const road=Array<boolean>(N).fill(false),powered=Array<boolean>(N).fill(false);
 for(let i=0;i<N;i++){if(tiles[i]!=='road'||component[i]!==-1)continue;const id=supply.length;supply.push(0);demandBy.push(0);const queue=[i];component[i]=id;for(let q=0;q<queue.length;q++)for(const n of neighbors(queue[q]))if(tiles[n]==='road'&&component[n]===-1){component[n]=id;queue.push(n)}}
 const ids=tiles.map((t,i)=>t==='road'?component[i]:neighbors(i).map(n=>component[n]).find(c=>c>=0)??-1);
 const counts=Object.fromEntries(TILES.map(t=>[t,0])) as Record<Tile,number>;
 let demand=0,generation=0,connectedDemand=0,served=0,capacity=0,jobs=0,unconnected=0,unpowered=0,expense=0;
 for(let i=0;i<N;i++){const t=tiles[i],b=BUILD[t],id=ids[i];counts[t]++;road[i]=id>=0;expense+=b.maintenance;demand+=b.demand;if(t==='power'&&id>=0){supply[id]+=120;generation+=120}if(id>=0){demandBy[id]+=b.demand;connectedDemand+=b.demand}}
 const left=[...supply];for(let i=0;i<N;i++){const t=tiles[i],b=BUILD[t],id=ids[i];if(t==='empty')continue;if(t!=='road'&&id<0)unconnected++;
 powered[i]=id>=0&&(b.demand===0?(t==='power'||supply[id]>0):left[id]>=b.demand);if(b.demand&&powered[i]){left[id]-=b.demand;served+=b.demand}else if(b.demand&&id>=0)unpowered++;
 if(t==='park'&&road[i])powered[i]=true;
 if(road[i]&&powered[i]){capacity+=b.capacity;jobs+=b.jobs}}
 const activeFactories=tiles.filter((t,i)=>t==='factory'&&powered[i]).length;
 const activeParks=tiles.filter((t,i)=>t==='park'&&road[i]).length;
 let parkBonus=0,homeCount=0;for(let i=0;i<N;i++)if(tiles[i]==='home'&&powered[i]){homeCount++;const x=i%SIZE,z=Math.floor(i/SIZE);if(tiles.some((t,j)=>t==='park'&&road[j]&&Math.abs(j%SIZE-x)+Math.abs(Math.floor(j/SIZE)-z)<=3))parkBonus++}
 const ecology=Math.max(0,Math.min(100,85+activeParks*2-activeFactories*4-counts.road*.15));
 const employment=city.population?Math.min(1,jobs/Math.max(1,city.population*.52)):1;
 const happiness=Math.round(Math.max(0,Math.min(100,45+ecology*.32+employment*20+(homeCount?parkBonus/homeCount*10:0)-(city.tax-8)*2-unconnected*1.5-unpowered*2)));
 const activeBusiness=tiles.filter((t,i)=>(t==='shop'||t==='factory')&&powered[i]).length;
 const income=Math.round(city.population*city.tax/100*8+Math.min(jobs,Math.round(city.population*.52))*2+activeBusiness*9);
 return {road,powered,demand,generation,connectedDemand,served,capacity,jobs,ecology:Math.round(ecology),happiness,income,expense,unconnected,unpowered,counts};
}
export function emptyCity():City{return {version:1,tiles:Array<Tile>(N).fill('empty'),budget:40000,population:0,hour:8,tax:8,history:[]}}
export function demoCity():City{
 const c=emptyCity();const set=(x:number,z:number,t:Tile)=>{c.tiles[z*SIZE+x]=t};
 for(let x=2;x<=17;x++){set(x,6,'road');set(x,12,'road')}for(let z=2;z<=16;z++){set(6,z,'road');set(13,z,'road')}
 for(const x of [3,4,5,7,8,9,10,11,12,14,15,16]){set(x,5,x%4===0?'park':'home');set(x,7,x%3===0?'shop':'home');set(x,11,x>=14?'factory':'shop');set(x,13,x>=14?'factory':x%2?'home':'park')}
 for(const z of [3,4,8,9,10,14,15]){set(5,z,z%3===0?'park':'home');set(7,z,z%2?'home':'shop');set(12,z,z<7?'home':'shop');set(14,z,z>=8?'factory':'home')}
 set(3,6,'road');set(2,5,'power');set(17,7,'power');set(17,13,'power');set(13,16,'road');set(12,16,'power');set(6,2,'road');set(5,2,'power');
 c.budget=58200;c.population=312;c.hour=10;c.history=Array.from({length:8},(_,i)=>({hour:i+2,budget:55000+i*400,population:256+i*8,happiness:74+i%4}));return c;
}
export function tick(c:City):City{
 const m=analyze(c);const target=Math.floor(m.capacity*(.45+m.happiness/200)*Math.min(1,.45+m.jobs/Math.max(1,m.capacity*.52)));
 const change=Math.sign(target-c.population)*Math.min(Math.abs(target-c.population),Math.max(1,Math.ceil(Math.abs(target-c.population)*.065)));
 const population=Math.max(0,Math.min(m.capacity,c.population+change));const hour=c.hour+1,budget=Math.max(-1e9,Math.min(1e9,c.budget+m.income-m.expense));
 const next={...c,population,budget,hour};return {...next,history:[...c.history,{hour,budget,population,happiness:analyze(next).happiness}].slice(-48)};
}
export function build(c:City,i:number,t:Tile):{city:City;undo?:Undo;error?:string}{
 if(!Number.isInteger(i)||i<0||i>=N||!TILES.includes(t))return {city:c,error:'Недопустимая клетка'};
 const before=c.tiles[i];if(before===t)return {city:c,error:'Здесь уже находится этот объект'};
 if(t!=='empty'&&before!=='empty')return {city:c,error:'Сначала снесите существующий объект'};
 const delta=t==='empty'?-20:-BUILD[t].cost;if(c.budget+delta<0&&t!=='empty')return {city:c,error:'Недостаточно средств'};
 const tiles=[...c.tiles];tiles[i]=t;return {city:{...c,tiles,budget:c.budget+delta},undo:{index:i,before,after:t,delta}};
}
export function undo(c:City,u:Undo):City{if(c.tiles[u.index]!==u.after)return c;const tiles=[...c.tiles];tiles[u.index]=u.before;return {...c,tiles,budget:c.budget-u.delta}}
const validNum=(n:unknown,min:number,max:number):n is number=>typeof n==='number'&&Number.isFinite(n)&&n>=min&&n<=max&&Number.isInteger(n);
export function encode(c:City):string{const packed={v:1,t:c.tiles.map(t=>TILES.indexOf(t)).join(''),b:c.budget,p:c.population,h:c.hour,r:c.tax,s:c.history.map(x=>[x.hour,x.budget,x.population,x.happiness])};return btoa(JSON.stringify(packed)).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')}
export function decode(raw:string):City{
 if(typeof raw!=='string'||raw.length>12000||!/^[A-Za-z0-9_-]+$/.test(raw))throw new Error('Некорректное сохранение');
 const v=JSON.parse(atob(raw.replace(/-/g,'+').replace(/_/g,'/')));
 if(!v||v.v!==1||typeof v.t!=='string'||v.t.length!==N||!/^[0-6]+$/.test(v.t)||!validNum(v.b,-1e9,1e9)||!validNum(v.p,0,N*24)||!validNum(v.h,0,1e9)||!validNum(v.r,0,20)||!Array.isArray(v.s)||v.s.length>48)throw new Error('Некорректное сохранение');
 const history=v.s.map((s:unknown)=>{if(!Array.isArray(s)||s.length!==4||!validNum(s[0],0,1e9)||!validNum(s[1],-1e9,1e9)||!validNum(s[2],0,N*24)||!validNum(s[3],0,100))throw new Error('Повреждена история');return {hour:s[0],budget:s[1],population:s[2],happiness:s[3]}});
 return {version:1,tiles:[...v.t].map(t=>TILES[Number(t)]),budget:v.b,population:v.p,hour:v.h,tax:v.r,history};
}
export function cityLink(c:City,base:string){const u=new URL(base);u.hash='city='+encode(c);return u.href}
