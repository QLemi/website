'use strict';
function actionComparison(rows,esc){
 const {fields,options:o,generator,regression,miss,self,ally,sum}=Simulation;
 const show=new Set(),sections=[];
 let params=[];
 const n=(v,d=2)=>Number.isFinite(v)?v.toLocaleString('en-US',{maximumFractionDigits:d}):'∞';
 const secs=v=>Number.isFinite(v)?n(v)+' s':'Unavailable';
 const pct=v=>n(v)+'%';
 const rate=v=>n(v,4)+' charges/s';
 const select=ids=>rows.filter(r=>ids.split(' ').includes(r.effect.type));
 const use=(...keys)=>{params.push(...keys);keys.forEach(k=>show.add(k))};
 function table(title,list,heads,values,note='',extra=[]){
   if(!list.length)return;
   const ids=[...new Set(list.map(r=>r.perkId))];
   const types=new Map();
   for(const r of list){
     if(!types.has(r.effect.type))types.set(r.effect.type,new Set());
     types.get(r.effect.type).add(r.perkId);
   }
   const variants=new Map();
   for(const group of types.values()){
     const subsets=[[]];
     for(const id of group)subsets.push(...subsets.map(set=>[...set,id]));
     for(const set of subsets.slice(1)){
       const ordered=ids.filter(id=>set.includes(id));
       variants.set(JSON.stringify(ordered),ordered);
     }
   }
   const cases=[...variants.values()].sort((a,b)=>a.length-b.length);
   const lines=[renderRow('No perks',values([]))];
   for(const set of cases){
     const active=list.filter(r=>set.includes(r.perkId));
     const name=set.map(id=>esc(active.find(r=>r.perkId===id).name)).join(' + ');
     lines.push(renderRow(name,values(active)));
   }
   const footer=variants.has(JSON.stringify(ids))?'':'<tfoot>'+renderRow('Full build · mixed effects',values(list))+'</tfoot>';
   function renderRow(name,cells){
     return '<tr><th scope="row">'+name+'</th>'+cells.map(v=>'<td>'+v+'</td>').join('')+'</tr>';
   }
   lines.splice(1,0,...extra.map(([name,cells])=>renderRow(name,cells)));
   const table='<article><h3>'+title+'</h3><div class="scroll"><table><thead><tr><th>Setup</th>'+heads.map(h=>'<th>'+h+'</th>').join('')+'</tr></thead><tbody>'+lines.join('')+'</tbody>'+footer+'</table></div>'+(note?'<p>'+note+'</p>':'')+'</article>';
   sections.push({title,list,heads,base:values([]),final:values(list),table,params});
   params=[];
 }
 const factor=list=>Math.max(0,1+sum(list)/100);
 function timed(title,list,base,mode='speed',note=''){
   table(title,list,['Time','Change'],a=>{
     const v=base===0?0:mode==='duration'?base*factor(a):base/factor(a);
     return [secs(v),(v>base?'+':'')+secs(v-base)];
   },note);
 }
 const gen=rows.filter(regression);
 if(gen.length){
   use('progress','elapsed');
   const g=generator(gen);
   const has=id=>gen.some(r=>r.perkId===id);
   if(has('Monstrous_Shrine'))use('shrine');
   const notes=['Timing starts after the initial loss and excludes the kick animation.'];
   if(g.kick)notes.push('A kick removes 5 percentage points once, even when several perks trigger.');
   if(g.hit)notes.push('Instant loss from perks −'+n(g.hit)+' pp. All selected perks trigger together.');
   if(has('K44P03'))notes.push('For the full build, Lay Waste uses the remaining '+n(g.charges,3)+' charges after the initial loss. Its bonus stays fixed.');
   if(has('K27P02'))notes.push('Call of Brine expires after 90 s.');
   if(has('GeneratorOvercharge'))notes.push('Overcharge ramps up from 85% to 130% over 30 s.');
   if(has('Monstrous_Shrine'))notes.push('Monstrous Shrine lasts another '+(15+5*gen.find(r=>r.perkId==='Monstrous_Shrine').tier)+' s after the unhook.');
   if(has('K40P01'))notes.push('Help Wanted expires after '+(60+10*gen.find(r=>r.perkId==='K40P01').tier)+' s.');
   notes.push('The simulation assumes base regression continues after timed bonuses expire. If selected, Ruin stays active.');
   if(g.kick&&(has('Hex_Ruin')||has('Monstrous_Shrine')))notes.push('The kick occurs before automatic regression starts. You cannot kick a generator that is already regressing.');
   const cells=x=>[pct(x.after),rate(x.rate),pct(x.percent),secs(x.zero)];
   table('Generator regression · '+pct(o.progress)+' / '+n(o.progress*.9)+' charges',gen,
     ['After initial loss','Initial rate','After '+secs(o.elapsed),'Time to zero'],a=>cells(generator(a)),notes.join(' '),
     [['Kick only',cells(generator([],true))]]);
 }
 const heals=select('heal-up heal-down');
 if(heals.length){
   use('heal');
   const left=1-o.heal/100;
   const care=heals.find(self);
   table('Healing · one health state',heals,['Heal another','Self · Med-Kit',...(care?['Self-Care']:[])],a=>{
     const other=a.filter(r=>!self(r)),personal=other.filter(r=>!ally(r));
     const time=(base,list)=>secs(left?base*left/factor(list):0);
     return [time(16,other),time(24,personal),...(care?[a.some(self)?time(1600/care.effect.valuesByTier[care.tier-1],personal):'—']:[])];
   },'Healing another Survivor assumes no Med-Kit. Self-healing uses a full Med-Kit without add-ons or Self-Care. Bonuses that only affect teammates are excluded from self-healing.');
 }
 table('Merciless Storm · interrupted repair',select('check-block'),['Blocked for'],a=>[secs(sum(a))],'Once per generator at 90% progress, on a miss or interruption.');
 table('Oppression · remote regression',select('remote-regress'),['Additional generators'],a=>[n(sum(a))],'Maximum targets. No kick loss on remote generators.');
 for(const r of select('special-zone')){
   table(r.perkId==='K22P02'?'Oppression · special check':'Overcharge · special check',[r],['Success zone','Full turn'],a=>a.length?[
     pct(sum(a)),secs(r.perkId==='K22P02'?1:1.3-.1*r.tier)
   ]:['No check','-'],'Applies only to the special check. Basic Good zone modifiers are excluded.');
 }
 table('Join an Invocation',select('invocation-join'),['Time','Helper contribution'],a=>{
   const helper=a.length?Math.max(...a.map(r=>sum([r]))):50;
   return [secs(60/(1+helper/100)),pct(helper)];
 },'One leader and one helper. Equipping two Invocations does not double the contribution.');
 table('First hook in the basement',select('basement-escape'),['One attempt'],a=>[pct(a.length?sum(a):4)],'Requires another Survivor to be alive.');
 table('Recovery while crawling',select('crawl-recovery'),['Recovery rate'],a=>[pct(sum(a))]);
 table('Repair sound range',select('repair-sound-distance'),['Change'],a=>[n(sum(a))+' m']);
 const cue=r=>r.effect.drGroup==='skill-check.warning'||r.perkId==='Hex_HuntressLullaby';
 table('Skill Check audio warning',select('skilldifficulty').filter(cue),['Warning time','Audio cue'],a=>{
   const left=Math.max(0,100+sum(a));
   return [pct(left),left?'Audible':'Silent'];
 },'Repair and healing. Each hook shortens the warning by 14% of its original duration. At 5 tokens there is no sound. The Good zone stays the same.');
 table('Open an exit gate',select('gate'),['Time','Added time'],a=>[
   secs((20+sum(a,'s'))/factor(a.filter(r=>r.effect.valueMode!=='seconds'))),secs(sum(a,'s'))
 ]);
 table('New Scratch Marks',select('scratch').filter(r=>r.effect.operation==='decrease'&&r.effect.valueMode==='percentDelta'),['Visible'],a=>[a.length?'No':'Yes'],'Existing marks fade normally.');
 table('Wiggle pause per hit',select('wiggle-pause'),['Pause'],a=>[secs(sum(a))]);
 if(select('wiggle-progress').length)use('wiggle');
 table('Wiggle progress after a fall',select('wiggle-progress'),['Progress'],a=>[pct(Math.min(100,o.wiggle*factor(a)))]);
 table('Healing gained per full heal',select('healing-transfer'),['Self-healing'],a=>[pct(Math.min(100,sum(a)))],'Assumes a full health state healed on another Survivor.');
 if(select('heal-progress').length)use('heal');
 table('Instant healing',select('heal-progress'),['After bonus','Remaining charges'],a=>{
   const progress=Math.min(100,o.heal+sum(a));
   return [pct(progress),n((100-progress)*.16)];
 });
 if(select('heal-regression').length)use('heal');
 table('Interrupted healing',select('heal-regression'),['Loss per second','Time to zero'],a=>{
   const speed=7*factor(a);
   return [pct(speed),secs(o.heal/speed)];
 },'Compared with standard Haemorrhage. Assumes partial progress and no further healing.');
 table('Exhaustion recovery while running',select('run-recovery'),['Active window'],a=>[secs(sum(a))]);
 table('Generator charge requirement',select('gen-charges'),['Required charges','Solo at 1 charge/s'],a=>[
   n(90+sum(a)),secs(90+sum(a))
 ],'After activation. Other tables use a standard 90-charge generator.');
 const repair=select('repair-up repair-down');
 const prove=r=>r.perkId==='Prove_Thyself';
 const coop=r=>prove(r)||['S50P03','S51P03'].includes(r.perkId);
 const solo=repair.filter(r=>!coop(r));
 const partners=Math.max(0,...repair.filter(coop).map(r=>r.stacks));
 const remaining=90*(1-o.progress/100);
 if(solo.length){
   use('progress');
   timed('Solo repair to 100%',solo,remaining,'speed','Base rate of 1 charge/s. Excludes Skill Checks.');
 }
 if(partners){
   use('progress');
   const efficiency=1-.15*partners;
   table('Co-op repair · '+(partners+1)+' Survivors',repair,['Time','Team rate','Your rate'],a=>{
     const personal=efficiency*factor(a);
     const team=personal+partners*efficiency*factor(a.filter(prove));
     return [secs(remaining/team),rate(team),rate(personal)];
   },'Same team size in every row. Each additional repairer reduces efficiency by 15 percentage points. Prove Thyself applies to everyone. Other modifiers apply to you only. All nearby teammates are assumed to be repairing.');
 }
 table('Recovery from the Dying State',select('recover'),['To 95%','To 100% unaided'],a=>[
   secs(30.4/factor(a)),a.some(r=>['S29P03','SelfSufficient','NoMither'].includes(r.perkId))?secs(32/factor(a)):'Unavailable'
 ],'Assumes Resolve is not full and any limited-use recovery is available.');
 for(const [id,title,base,mode] of [
   ['cleanse','Cleanse a Totem',14],['bless','Bless a Dull Totem',14],['bless','Bless a Hex Totem',28],
   ['unlock','Open a chest',10],['rummage','Rummage through a chest',10],
   ['unhook','Unhook a Survivor',1],['sabotage','Sabotage a hook',3],['break','Kick a generator',1.8],['break','Break a pallet or wall',2.34],
   ['pickup','Pick up a Survivor',3],['drop','Drop a Survivor (estimate)',o.drop],['hook','Hook a Survivor',1.5],['wiggle','Wiggle free',16],
   ['stun','Pallet stun',2,'duration'],['status','Exhaustion recovery',o.exhaust],['invocation','Invocation',60]
 ]){
   const list=select(id);
   if(list.length&&['status','drop'].includes(id))use(id==='status'?'exhaust':id);
   timed(title,list,base,mode);
 }
 const sprint=select('haste').filter(r=>r.effect.valueMode==='seconds');
 table('On-hit sprint',sprint,['Duration','Distance'],a=>{
   const duration=1.8+sum(a,'s');
   return [secs(duration),n(duration*6.6)+' m'];
 },'At 6.6 m/s without other movement modifiers.');
 function movement(title,list,base,adjustable=false){
   if(!list.length)return;
   use('distance');if(adjustable)use('killer');
   table(title,list,['Speed','Time for '+n(o.distance)+' m'],a=>{
     const v=base*factor(a);
     return [n(v,4)+' m/s',!o.distance?'0 s':v?secs(o.distance/v):'Immobile'];
   },'Assumes constant speed and active effects over the entire distance.');
 }
 const carry=r=>['Agitation','K41P01'].includes(r.perkId);
 for(const r of ['killer','survivor']){
   timed(r==='killer'?'Killer vault':'Survivor fast vault',select('vault').filter(x=>(x.effect.target||x.role)===r),r==='killer'?1.7:.5);
   const moving=select('haste hindered').filter(x=>x.effect.valueMode!=='seconds'&&(x.effect.target||(x.effect.type==='haste'?x.role:x.role==='killer'?'survivor':'killer'))===r);
   if(r==='killer'){
     movement('Killer movement',moving.filter(x=>!carry(x)),o.killer,true);
     if(moving.some(carry))movement('Carrying a Survivor',moving,3.68);
   }else{
     movement('Survivor running',moving.filter(x=>x.perkId!=='S40P01'),4);
     table('Flashlight movement',moving.filter(x=>x.perkId==='S40P01'),['Relative to aiming speed'],a=>[pct(100*factor(a))]);
   }
 }
 for(const r of select('movespeed')){
   const [label,v]=({Fixated:['Walking',2.26],Tenacity:['Crawling at initial speed',.7],Urban_Evasion:['Crouching',1.13]})[r.perkId]||['Movement',4];
   movement(label,[r],v);
 }
 timed('Successful attack cooldown',select('attack').filter(r=>!miss(r)),2.7,'duration');
 timed('Missed attack cooldown',select('attack').filter(miss),1.5,'duration');
 table('Scratch Mark duration',select('scratch').filter(r=>r.effect.operation==='increase'||r.effect.valueMode==='seconds'),['Time'],a=>[secs(Math.max(0,10+sum(a,'s'))/(1+sum(a,'%')/100))]);
 if(select('terror').length)use('radius');
 table('Terror Radius',select('terror'),['Range'],a=>[n(a.some(r=>r.perkId==='FurtiveChase')?0:Math.max(0,o.radius*(1+sum(a,'%')/100)+sum(a,'m')))+' m']);
 const bonuses=select('skillbonus');
 const basic=bonuses.filter(r=>r.perkId!=='StakeOut');
 const special=bonuses.filter(r=>r.perkId==='StakeOut');
 const signedPoints=v=>(v>0?'+':'')+n(v,4)+' pp';
 for(const [action,label,charges,greatBase] of [['repair','Repair',90,1],['heal','Healing',16,3]]){
   const applicable=basic.filter(r=>r.perkId!==(action==='repair'?'S46P01':'S25P01'));
   const equivalent=progress=>n(progress*charges/100,4)+' s';
   const notes=['Good starts at 0%. Great starts at '+greatBase+'%. Times use 1 charge/s.'];
   if(applicable.some(r=>r.perkId==='S33P03'))notes.push('Hyperfocus scales only the base Great reward. Use the tokens held before the check. A Good resets them.');
   if(applicable.some(r=>r.perkId==='S46P01'))notes.push('Do No Harm applies only when healing another Survivor.');
   table('Skill Check progress · '+label,applicable,['Good','Good time','Great bonus','Great total','Great time'],a=>{
     const good=sum(a.filter(r=>r.perkId==='S42P02'),'pp');
     const bonus=greatBase*sum(a,'%')/100+sum(a,'pp');
     const great=greatBase+bonus;
     return [pct(good),equivalent(good),signedPoints(bonus),pct(great),equivalent(great)];
   },notes.join(' '));
   const eligible=r=>action==='repair'?r.perkId!=='S46P01':r.perkId!=='S50P03';
   const chance=select('skillchance').filter(eligible);
   const odds=(base,a)=>pct(Math.min(100,Math.max(0,base+sum(a))));
   if(action==='repair'){
     table('Skill Check chance · Repair',chance,['Per eligible second'],a=>[odds(8,a)]);
   }else{
     table('Skill Check chance · Healing',chance,['Heal another','Self · Med-Kit','Self · Perk'],a=>{
       const own=a.filter(r=>r.perkId!=='S46P01');
       return [odds(15,a),odds(12.5,own),odds(10.5,own)];
     },'Per eligible second.');
   }
   const rotation=action==='repair'?1.1:1.2;
   const zone=action==='repair'?13:15;
   table('Skill Check pointer · '+label,select('skillspeed').filter(r=>action==='heal'||r.perkId!=='Coulrophobia'),['Full turn','Relative speed'],a=>[
     n(rotation/factor(a),4)+' s',pct(100*factor(a))
   ]);
   table('Good Skill Check zone · '+label,select('skilldifficulty').filter(r=>!cue(r)&&eligible(r)),['Share of dial','Arc'],a=>[
     pct(zone*factor(a)),n(3.6*zone*factor(a))+'°'
   ],'Excludes the Great zone.');
   function failure(title,list){
     table(title,list,['Total loss','Loss change','Time change','Total charges','Total time'],a=>{
       const base=a.some(r=>r.effect.operation==='set')?0:10;
       const total=(base+sum(a,'pp'))*(1+sum(a,'%')/100),extra=total-10;
       return [pct(total),signedPoints(extra),equivalent(extra),n(total*charges/100,4),equivalent(total)];
     },'Compared with the normal 10% penalty. Times use 1 charge/s and exclude interruptions. Loss is limited by available progress in play.');
   }
   const penalties=select('skillpenalty');
   failure('Failed Skill Check · '+label,penalties.filter(r=>r.perkId!=='GeneratorOvercharge'&&r.perkId!==(action==='repair'?'S27P01':'Technician')));
   if(action==='repair')failure('Failed Overcharge check · Repair',penalties.filter(r=>r.perkId==='GeneratorOvercharge'));
 }
 table('Stake Out · special Skill Check',special,['Progress','Repair','Healing'],a=>{
   const amount=sum(a,'pp');
   return [pct(amount),n(amount*.9,4)+' s',n(amount*.16,4)+' s'];
 },'Replaces basic Skill Checks while a token is available. Basic Skill Check bonuses are excluded. Times use 1 charge/s.');
 const relative={'pallet-delay':'Movement delay after dropping a pallet','item-rarity':'Chance of finding rarer items','scream-suppression':'Scream frequency','blind-duration':'Killer blindness duration','landing-stagger':'Landing stagger duration','scratch-spawn':'Scratch Mark spawn chance','repair-noise':'Repair noise range',blood:'Blood pool frequency',grunts:'Grunts of pain volume',breathing:'Breathing volume',footstep:'Footstep volume',lunge:'Lunge distance','wiggle-strength':'Wiggle strength'};
 for(const [id,title] of Object.entries(relative))table(title,select(id),['Relative to base'],a=>[pct(id==='blood'&&a.some(r=>r.effect.operation==='decrease')?0:100*factor(a))]);
 table('Self-unhook chance',select('luck'),['One attempt','Up to 3 attempts'],a=>{
   const p=Math.min(1,(4+sum(a))/100);
   return [pct(100*p),pct(100*(1-(1-p)**3))];
 },'Assumes three independent attempts are available and Luck stays constant.');
 const inputs=Object.entries(fields).filter(([k])=>show.has(k)).map(([k,[label,,min,max]])=>'<label>'+label+'<input type="number" step="any" min="'+min+'" max="'+max+'" data-param="'+k+'" value="'+o[k]+'"></label>').join('');
 return {inputs,sections};
}
