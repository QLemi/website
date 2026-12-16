'use strict';
const Simulation=(()=>{
 const fields={
   progress:['Generator (%)',75,0,100],elapsed:['Elapsed time (s)',30,0,3600],
   shrine:['Time until unhook (s)',40,0,70],heal:['Healing progress (%)',0,0,100],
   wiggle:['Wiggle progress (%)',50,0,100],distance:['Distance (m)',20,0,1000],killer:['Killer (m/s)',4.6,0.1,10],
   radius:['Base Terror Radius (m)',32,0,100],exhaust:['Exhausted (s)',40,1,600],
   drop:['Drop time (s)',1.5,0.1,10]
 };
 const options={};
 function restore(data){
   for(const [key,[,initial,min,max]] of Object.entries(fields)){
     const n=data?.[key];
     options[key]=Number.isFinite(n)&&n>=min&&n<=max?n:initial;
   }
 }
 restore();
 const regression=r=>r.effect.type.startsWith('regression-');
 const isHit=r=>r.effect.type==='regression-hit';
 const kicks=r=>regression(r)&&['K44P03','K27P02','pop_goes_the_weasel','GeneratorOvercharge'].includes(r.perkId);
 const sum=(rows,unit)=>Stacker.calculate(rows).reduce((a,g)=>a+(!unit||unit===g.unit?g.value:0),0);
 const miss=r=>r.perkId==='MadGrit'||(r.perkId==='Unrelenting'&&r.effect.id==='attack');
 const self=r=>r.perkId==='Self_Care';
 const ally=r=>['S28P02','WellMakeIt','S46P01','S30P02','No_One_Left_Behind','WereGonnaLiveForever'].includes(r.perkId)||r.perkId==='Dying_Light'&&r.effect.type==='heal-up';
 function generator(rows,manualKick=false){
   const kick=(manualKick||rows.some(kicks))?5:0;
   const hit=-sum(rows.filter(isHit));
   const after=Math.max(0,options.progress-kick-hit);
   const charges=after*0.9;
   const rates=rows.filter(r=>!isHit(r)).map(r=>{
     const v=r.effect.valuesByTier[r.tier-1];
     if(r.perkId==='K44P03')return {...r,stacks:1,effect:{...r.effect,valuesByTier:[1,2,3].map(()=>v*charges)}};
     return r;
   });
   const ends=r=>({K27P02:90,K40P01:60+10*r.tier,Monstrous_Shrine:options.shrine+15+5*r.tier})[r.perkId]??Infinity;
   function at(t){
     return rates.filter(r=>t<ends(r)).map(r=>{
       if(r.perkId!=='GeneratorOvercharge')return r;
       const peak=r.effect.valuesByTier[r.tier-1];
       const delta=-15+(peak-85)*Math.min(t/30,1);
       return {...r,effect:{...r.effect,operation:delta<0?'decrease':'increase',valueMode:'percentDelta',valuesByTier:Array(3).fill(Math.abs(delta))}};
     });
   }
   const speed=t=>0.25*Math.max(0,1+sum(at(t))/100);

   const cuts=new Set([0,options.elapsed,30,...rates.map(ends),Infinity]);
   const ramp=rates.find(r=>r.perkId==='GeneratorOvercharge');
   if(ramp){
     for(const v of [0,...rates.filter(r=>r!==ramp).map(r=>sum([r]))]){
       const t=30*(v+15)/(ramp.effect.valuesByTier[ramp.tier-1]-85);
       if(t>0&&t<30)cuts.add(t);
     }
   }
   const times=[...cuts].sort((a,b)=>a-b);
   let left=charges,zero=left?Infinity:0,remaining=left;
   for(let i=1;i<times.length&&left>0;i++){
     const a=times[i-1],b=times[i],dt=b-a,rate=speed(a);
     const slope=Number.isFinite(dt)?2*(speed(a+dt/2)-rate)/dt:0;
     if(!rate&&!slope)continue;
     const loss=Number.isFinite(dt)?dt*(rate+slope*dt/2):Infinity;
     if(loss>=left){
       zero=a+2*left/(rate+Math.sqrt(Math.max(0,rate*rate+2*slope*left)));
       left=0;
     }else left-=loss;
     if(b<=options.elapsed)remaining=left;
   }
   return {kick,hit,after,charges,zero,percent:remaining/0.9,rate:speed(0),initial:at(0)};
 }
 function prepare(rows){
   const gen=rows.filter(regression);
   return [...rows.filter(r=>!self(r)&&(!regression(r)||isHit(r))).map(r=>{
     const type=r.effect.type;
     const target=type==='attack'?(miss(r)?'Miss':'Hit'):type==='movespeed'?r.name:'';
     return target?{...r,effect:{...r.effect,target}}:r;
   }),...(gen.length?generator(gen).initial:[])];
 }
 return {fields,options,restore,generator,regression,prepare,miss,self,ally,sum};
})();
