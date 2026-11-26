import {describe,it,expect} from 'vitest';
import {analyze,build,decode,encode,cityLink,emptyCity,demoCity,tick,undo,neighbors,SIZE,BUILD,type City,type Tile} from './engine';
const idx=(x:number,z:number)=>z*SIZE+x;
function place(c:City,x:number,z:number,t:Tile){const result=build(c,idx(x,z),t);expect(result.error).toBeUndefined();return result.city}
function connected(){let c=emptyCity();for(let x=2;x<8;x++)c=place(c,x,5,'road');c=place(c,2,4,'power');c=place(c,3,4,'home');c=place(c,4,4,'shop');return c}
describe('construction',()=>{
 it('initial grid and demo use 400 tiles',()=>{expect(emptyCity().tiles).toHaveLength(400);expect(demoCity().tiles).toHaveLength(400);expect(new Set(demoCity().tiles).size).toBe(7)});
 it('debits the correct price without mutating input',()=>{const c=emptyCity(),r=build(c,0,'home');expect(r.city.budget).toBe(c.budget-BUILD.home.cost);expect(c.tiles[0]).toBe('empty');expect(r.city.tiles[0]).toBe('home')});
 it('rejects invalid and occupied cells',()=>{const c=place(emptyCity(),0,0,'road');expect(build(c,-1,'home').error).toBeTruthy();expect(build(c,400,'home').error).toBeTruthy();expect(build(c,0,'home').error).toBeTruthy();expect(build(c,0,'road').error).toBeTruthy()});
 it('rejects insufficient funds',()=>{const c={...emptyCity(),budget:10};expect(build(c,0,'home').city).toBe(c)});
 it('demolition and undo retain correct budget',()=>{const c=place(emptyCity(),0,0,'home');const r=build(c,0,'empty');expect(r.city.tiles[0]).toBe('empty');expect(r.city.budget).toBe(c.budget-20);expect(undo(r.city,r.undo!)).toEqual(c)});
 it('construction undo preserves subsequent elapsed time and tax',()=>{const c=emptyCity(),r=build(c,0,'road');const later={...r.city,hour:11,tax:15,budget:r.city.budget+500};const u=undo(later,r.undo!);expect(u.hour).toBe(11);expect(u.tax).toBe(15);expect(u.budget).toBe(c.budget+500)});
 it('edge neighbors never wrap between rows',()=>{expect(neighbors(19)).not.toContain(20);expect(neighbors(20)).not.toContain(19);expect(neighbors(0)).toEqual([1,20])});
});
describe('infrastructure',()=>{
 it('unconnected residences have no capacity',()=>{const c=place(emptyCity(),0,0,'home'),m=analyze(c);expect(m.unconnected).toBe(1);expect(m.capacity).toBe(0);expect(m.powered[0]).toBe(false)});
 it('road alone is insufficient for electricity',()=>{let c=place(emptyCity(),2,2,'road');c=place(c,2,3,'home');const m=analyze(c);expect(m.road[idx(2,3)]).toBe(true);expect(m.unpowered).toBe(1);expect(m.capacity).toBe(0)});
 it('connected power activates housing and jobs',()=>{const m=analyze(connected());expect(m.generation).toBe(120);expect(m.served).toBe(10);expect(m.capacity).toBe(24);expect(m.jobs).toBe(26);expect(m.unpowered).toBe(0)});
 it('power does not teleport to disconnected networks',()=>{let c=connected();c=place(c,12,10,'road');c=place(c,12,9,'home');const m=analyze(c);expect(m.powered[idx(12,9)]).toBe(false);expect(m.unpowered).toBe(1)});
 it('cutting the road disconnects power and jobs',()=>{const c=connected(),r=build(c,idx(3,5),'empty');expect(analyze(r.city).powered[idx(4,4)]).toBe(false);expect(analyze(r.city).jobs).toBeLessThan(analyze(c).jobs)});
 it('power allocation respects capacity',()=>{let c=emptyCity();for(let x=0;x<20;x++)c=place({...c,budget:100000},x,5,'road');c=place(c,0,4,'power');for(let x=1;x<20;x++)c=place({...c,budget:100000},x,4,'factory');const m=analyze(c);expect(m.demand).toBe(190);expect(m.served).toBe(120);expect(m.unpowered).toBe(7)});
 it('parks improve ecology and powered factories reduce it',()=>{const c=connected();const a=analyze(c);const p=analyze(place(c,5,4,'park'));const f=analyze(place(c,5,4,'factory'));expect(p.ecology).toBeGreaterThan(a.ecology);expect(f.ecology).toBeLessThan(a.ecology)});
});
describe('economy',()=>{
 it('tax affects happiness and revenue',()=>{const c={...connected(),population:20};const low=analyze({...c,tax:3}),high=analyze({...c,tax:18});expect(high.income).toBeGreaterThan(low.income);expect(high.happiness).toBeLessThan(low.happiness)});
 it('ticks deterministically and applies revenue minus expense',()=>{const c={...connected(),population:12};const m=analyze(c),a=tick(c),b=tick(c);expect(a).toEqual(b);expect(a.budget).toBe(c.budget+m.income-m.expense);expect(a.hour).toBe(c.hour+1);expect(a.history.at(-1)?.hour).toBe(a.hour)});
 it('population cannot exceed powered capacity',()=>{let c=connected();for(let i=0;i<100;i++)c=tick(c);expect(c.population).toBeGreaterThan(0);expect(c.population).toBeLessThanOrEqual(analyze(c).capacity);expect(c.history).toHaveLength(48)});
 it('loss of infrastructure reduces population',()=>{let c={...connected(),population:24};c=build(c,idx(2,4),'empty').city;expect(tick(c).population).toBe(0)});
});
describe('persistence',()=>{
 it('round trips full snapshot and history',()=>{let c=demoCity();for(let i=0;i<80;i++)c=tick(c);expect(decode(encode(c))).toEqual(c)});
 it('encodes an independent URL copy',()=>{const c=demoCity(),link=cityLink(c,'https://example.test/game/#x');const copy=decode(new URL(link).hash.slice(6));copy.tiles[0]='home';expect(c.tiles[0]).toBe('empty');expect(copy.budget).toBe(c.budget)});
 it('rejects invalid length/version/range/tiles/history',()=>{const good=JSON.parse(atob(encode(emptyCity()).replace(/-/g,'+').replace(/_/g,'/')));for(const bad of [{...good,v:2},{...good,t:'0'},{...good,t:'7'.repeat(400)},{...good,b:1e15},{...good,p:-1},{...good,r:21},{...good,s:[[1,2,3,999]]}])expect(()=>decode(btoa(JSON.stringify(bad)).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,''))).toThrow();expect(()=>decode('%%%')).toThrow();expect(()=>decode('a'.repeat(12001))).toThrow()});
});