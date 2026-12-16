'use strict';
const Stacker=(()=>{
 const finite=Number.isFinite;
 const same=(a,b)=>a===b;
 const ops={eq:same,neq:(a,b)=>a!==b,gt:(a,b)=>a>b,gte:(a,b)=>a>=b,lt:(a,b)=>a<b,lte:(a,b)=>a<=b};
 function active(effect,facts){
   return (effect.conditions||[]).every(({fact,operator,value})=>Object.hasOwn(facts,fact)&&Object.hasOwn(ops,operator)&&ops[operator](facts[fact],value));
 }
function stackRange(effect,tier){
  if(![1,2,3].includes(tier))throw Error('Invalid perk tier.');
  const min=effect.minStacksByTier?.[tier-1]??effect.minStacks??1;
  const max=effect.maxStacksByTier?.[tier-1]??effect.maxStacks??1;
  if(!Number.isInteger(min)||!Number.isInteger(max)||min<0||max<min||max>999)throw Error('Invalid counter range.');
  const start=Math.min(max,Math.max(min,effect.defaultStacks??1));
  if(!Number.isInteger(start))throw Error('Invalid starting value.');
  return {min,max,start};
}
function stackAmount(effect,tier,stacks){
  const {min,max,start}=stackRange(effect,tier);
  const count=stacks??start;
  if(!Number.isInteger(count)||count<min||count>max)throw Error('Allowed range '+min+'–'+max);
  let v=effect.valuesByTier?.[tier-1];
  if(!Number.isFinite(v))throw Error('Missing values for one or more tiers.');
  if(count===0)return 0;
  if(effect.operation==='set'||effect.operation==='cap')return v;
  if(!['increase','decrease'].includes(effect.operation))throw Error('Unknown operation');
  if(effect.valueMode==='percentOfBase')v-=100;
  if(effect.valueMode==='multiplier')v=(v-1)*100;
  let total=Math.abs(v)*count;
  if(effect.initialValue!=null)total=effect.initialValue+Math.abs(v)*(count-1);
  if(effect.extraPerStack!=null)total=Math.abs(v)+effect.extraPerStack*(count-1);
  if(count===max)total+=effect.bonusAtMax??0;
  if(!Number.isFinite(total))throw Error('Invalid effect value.');
  return (effect.operation==='decrease'?-1:1)*total;
}
 function magnitude(effect,tier,stacks){
   if(effect.status!=='ready')throw Error('Effect pending review');
   return stackAmount(effect,tier,stacks);
 }
 const unit=e=>['skillchance','luck'].includes(e.type)?'pp':['percentDelta','percentOfBase','multiplier'].includes(e.valueMode)?'%':({seconds:'s',metres:'m',percentagePoints:'pp',charges:'charges',count:'items'})[e.valueMode]||e.valueMode;
 function calculate(rows){
   const buckets=new Map(),totals=new Map(),seen=new Set(),exclusive=new Set();
   for(const row of rows){
     const {effect:e,type:t,role,tier,stacks}=row;
     if(!t||t.id!==e.type)throw Error('Effect type mismatch');
     if(!active(e,row.facts||{}))continue;
     const id=[role,row.perkId,e.id].join('/');
     if(seen.has(id)&&!e.allowDuplicates)throw Error('This effect is already active');
     seen.add(id);
     if(e.exclusiveGroup&&exclusive.has(e.exclusiveGroup))throw Error('These effects cannot be active together');
     if(e.exclusiveGroup)exclusive.add(e.exclusiveGroup);
     const value=magnitude(e,tier,stacks), dr=t.diminishingReturns;
     if((stacks??stackRange(e,tier).start)===0)continue;
     const dir=value<0?'minus':'plus';
     const split=dr?.roleSplit||'';
     const byRole=(split.startsWith('negative')&&value<0)||(split.startsWith('positive')&&value>0)||split==='always';
     const target=e.target||(['haste','hindered','vault','movespeed'].includes(e.type)?(e.type==='hindered'?(role==='killer'?'survivor':'killer'):role):'');
     const key=[e.drGroup||dr?.group||t.mechanic||t.id,target,unit(e)].join('|');
     const op=['set','cap'].includes(e.operation)?e.operation:'delta';
     const standalone=op!=='delta'||e.stackingMode==='additive'||!dr||!Array.isArray(dr.weights);
     const bucket=[key,dir,byRole?role:'',standalone?id:'dr'].join('|');
     if(!buckets.has(bucket))buckets.set(bucket,[]);
     buckets.get(bucket).push({...row,key,op,value,standalone,target});
   }
   for(const group of buckets.values()){
     group.sort((a,b)=>Math.abs(b.value)-Math.abs(a.value));
     group.forEach((item,i)=>{
       const {type:t,standalone,key,value,op,target}=item,d=t.diminishingReturns;
       const weight=standalone?1:d.weights[i]??(d.repeatLast?d.weights.at(-1):0);
       if(!finite(weight)||weight<0||weight>1)throw Error('Invalid DR weight');
       if(!totals.has(key))totals.set(key,{key,target,unit:unit(item.effect),raw:0,delta:0,lines:[]});
       const result=totals.get(key);
       if(op==='set'){if(result.set!==undefined)throw Error('Conflicting base values'); result.set=value}
       else if(op==='cap')result.cap=Math.min(result.cap??Infinity,value);
       else {result.raw+=value; result.delta+=weight*value}
       result.lines.push({...item,weight,net:value*weight});
     });
   }
   for(const result of totals.values()){
     const speeds=result.unit==='%' && result.lines.every(l=>
       l.op==='delta' && l.type.diminishingReturns?.roleSplit==='negative-action-speed-by-source-role');
     if(speeds && result.lines.length>1 && result.lines.some(l=>l.value<0)){
       const factors=field=>{
         const values=result.lines.map(l=>l[field]);
         const bonus=values.reduce((sum,v)=>sum+Math.max(0,v),0);
         return [1+bonus/100,...values.filter(v=>v<0).map(v=>Math.max(0,1+v/100))];
       };
       const delta=parts=>Number(((parts.reduce((a,b)=>a*b,1)-1)*100).toFixed(10));
       result.factors=factors('net');
       result.raw=delta(factors('value'));
       result.delta=delta(result.factors);
     }
     result.value=Math.min(result.cap??Infinity,(result.set??0)+result.delta);
     result.saved=result.lines.reduce((a,l)=>a+Math.abs(l.value-l.net),0);
   }
   return [...totals.values()];
 }
 return {calculate,magnitude,active,unit,range:stackRange};
})();
