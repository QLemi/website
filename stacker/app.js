(function stackerPage(){
  'use strict';
  const $ = id => document.getElementById(id);
  const roles = ['survivor','killer'];
  const names = {survivor:'Survivor',killer:'Killer'};
  const builds = {survivor:Array(4).fill(null),killer:Array(4).fill(null)};
  const catalog = {};
  const types = new Map();
  const esc = s => String(s ?? '').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const norm = s => String(s).normalize('NFD').toLowerCase().replace(/[^a-z0-9]/g,'');
  const number = n => n.toLocaleString('en-US',{maximumFractionDigits:4});
  const fmt = (n,u) => (n>0?'+':'')+number(n)+(u==='%'?'%':' '+esc(u));
  const label = e => e.label || types.get(e.type)?.label || e.type;
  const group = e => e.stackGroup || e.id;
  const clamp = (n,r) => Number.isInteger(n)?Math.min(r.max,Math.max(r.min,n)):r.start;
  const count = (slot,e) => clamp(slot.tokens.get(group(e)),Stacker.range(e,slot.tier));
  const slots = () => roles.flatMap(role=>builds[role].filter(Boolean));
  let selection;

  async function get(name){
    const res = await fetch('../SharedFiles/perks/'+name+'.json',{cache:'no-store'});
    if(!res.ok) throw Error(name+' · HTTP '+res.status);
    const data = await res.json();
    if(!Array.isArray(data.entries)) throw Error('Invalid data in '+name);
    return data;
  }

  function register(role,perks,data){
    const byId = new Map(data.entries.map(p=>[p.perkId,p.effects]));
    catalog[role] = perks.entries.map(p=>{
      const all = byId.get(p.id) || [];
      const effects = all.filter(e=>e.status==='ready' && types.has(e.type)).map(e=>withStackRules(p,e));
      const search = norm([p.name,p.id,...(p.aliases||[]),...all.map(label)].join(' '));
      const omitted = all.filter(e=>e.status!=='ready' || !types.has(e.type)).map(label);
      return {...p,role,effects,search,review:omitted.join(', ')};
    }).sort((a,b)=>a.name.localeCompare(b.name,'en'));
  }

  function enable(slot,e,on){
    if(on && e.exclusiveGroup){
      for(const s of slots()){
        for(const other of s.perk.effects){
          if(other.exclusiveGroup===e.exclusiveGroup) s.active.delete(other.id);
        }
      }
    }
    if(on && slot.perk.id==='Dying_Light'){
      const obsession=x=>['heal-up','unhook'].includes(x.type);
      for(const other of slot.perk.effects)if(obsession(other)!==obsession(e))slot.active.delete(other.id);
    }
    if(on) slot.active.add(e.id);
    else slot.active.delete(e.id);
  }

  function equip(role,index,p,tier=3,settings){
    if(!p || builds[role].some(s=>s?.perk.id===p.id)) return;
    const slot = {perk:p,tier:[1,2,3].includes(tier)?tier:3,tokens:new Map(),active:new Set()};
    builds[role][index] = slot;
    for(const e of p.effects){
      const saved = settings?.find(v=>v[0]===e.id);
      if(saved) slot.tokens.set(group(e),clamp(saved[1],Stacker.range(e,slot.tier)));
      const taken = e.exclusiveGroup && slots().some(s=>s.perk.effects.some(o=>o.exclusiveGroup===e.exclusiveGroup && s.active.has(o.id)));
      const defaultOn=!(p.id==='Dying_Light'&&['heal-up','unhook'].includes(e.type));
      if(!taken && (saved?saved[2]:settings?false:defaultOn)) enable(slot,e,true);
    }
  }

  function serialize(){
    return encodeURIComponent(JSON.stringify([...roles.map(role=>builds[role].map(s=>s && [
      s.perk.id,s.tier,s.perk.effects.map(e=>[e.id,count(s,e),+s.active.has(e.id)])
    ])) ,Simulation.options]));
  }

  function restore(){
    Simulation.restore();
    if(!location.hash) return;
    try{
      const data = JSON.parse(decodeURIComponent(location.hash.slice(1)));
      if(!Array.isArray(data)) throw Error();
      const legacy = typeof data[0]?.[0]==='string';
      if(!legacy) Simulation.restore(data[2]);
      roles.forEach((role,i)=>{
        let list = data[i] || [];
        if(legacy){
          const old = new Map();
          for(const [key,tier,n,on] of data){
            const [r,id,e] = JSON.parse(key);
            if(r!==role) continue;
            if(!old.has(id)) old.set(id,[id,tier,[]]);
            old.get(id)[2].push([e,n,on]);
          }
          list = [...old.values()];
        }
        list.slice(0,4).forEach((item,j)=>{
          if(item) equip(role,j,catalog[role].find(p=>p.id===item[0]),item[1],item[2]);
        });
        if(list.length>4) $('message').textContent='Only the first four perks per role were loaded.';
      });
    }catch{
      roles.forEach(role=>builds[role].fill(null));
      $('message').textContent='Unable to load the build from this link.';
    }
  }

  function compute(keepInputs=false){
    const rows = [];
    for(const s of slots()){
      const {id:perkId,name,role,effects} = s.perk;
      for(const e of effects){
        if(!s.active.has(e.id) || (count(s,e)===0 && !['skillbonus','skillchance','skillspeed','luck','skilldifficulty'].includes(e.type))) continue;
        rows.push({perk:s.perk,role,perkId,name,tier:s.tier,stacks:count(s,e),
          effect:{...e,conditions:[]},type:{...types.get(e.type),label:label(e)}});
      }
    }
    overview(actionComparison(rows,esc),keepInputs);
  }

  function result(g){
    const mixed = new Set(g.lines.map(l=>l.role)).size>1;
    const raw = (g.set??0)+g.raw;
    const u = g.unit;
    const title = [...new Set(g.lines.map(l=>l.type.label))].join(' / ');
    const target = g.target ? ' · '+(names[g.target]||g.target) : '';
    return `<article class="result">
      <div class="row"><strong>${esc(title+target)}</strong>
      <b class="total">${g.saved || raw!==g.value?`<s>${fmt(raw,u)}</s> → `:''}${fmt(g.value,u)}</b></div>
      ${mixed?'<small>Combined result for both builds</small>':''}
      ${g.factors?'<small>'+g.factors.map(number).join(' × ')+' = '+number(1+g.value/100)+'× base speed</small>':''}
      ${g.lines.map(l=>`<div class="row contribution">
        <span>${esc(l.name)}${l.op==='cap'?' · limit':l.op==='set'?' · base':''}</span>
        <span>${fmt(l.value,u)}${l.weight!==1?` × ${number(l.weight*100)}% → <b>${fmt(l.net,u)}</b>`:''}</span>
      </div>`).join('')}
      ${g.saved?`<div class="dr">DR adjustment · ${number(Math.abs(raw-g.value))} ${u==='%'?'pp':esc(u)}</div>`:''}
    </article>`;
  }

  function icon(p){
    const src = [p.image?.url,...(p.image?.alternatives||[])].filter(x=>typeof x==='string' && /^https:\/\//i.test(x));
    const initials = p.name.split(/\s+/).slice(0,2).map(w=>w[0]).join('');
    return `<span class="icon">${esc(initials)}${src.length?`<img referrerpolicy="no-referrer" loading="lazy" src="${esc(src[0])}" data-alt="${esc(JSON.stringify(src.slice(1)))}" alt="">`:''}</span>`;
  }

  document.addEventListener('error',event=>{
    const img = event.target;
    if(!img.matches?.('img[data-alt]')) return;
    const alternatives = JSON.parse(img.dataset.alt);
    if(!alternatives.length) return img.remove();
    img.src = alternatives.shift();
    img.dataset.alt = JSON.stringify(alternatives);
  },true);
  document.addEventListener('load',event=>{
    const img = event.target;
    if(img.matches?.('img[data-alt]')) img.parentElement.classList.add('loaded');
  },true);

  const rollLabels=['1','2–10','11–19','20'];
  function tokenControl(s,e,i){
    const {min,max}=Stacker.range(e,s.tier);
    const current=count(s,e);
    const roll=s.perk.id==='S42P02';
    const title=e.stackLabel || 'Tokens';
    const button=(n,text,description,selected=false)=>`<button type="button" data-count="${i}" data-value="${n}"
      aria-label="${esc(title)} · ${description}" ${selected?'aria-pressed="true"':''}
      ${n<min||n>max?'disabled':''}>${text}</button>`;
    const options=max-min<=6
      ?Array.from({length:max-min+1},(_,j)=>button(min+j,roll?rollLabels[min+j]:min+j,roll?rollLabels[min+j]:min+j,current===min+j)).join('')
      :button(min,'Min','minimum '+min)+button(current-1,'−','subtract one')+
       `<input type="range" min="${min}" max="${max}" value="${current}" data-count="${i}" aria-label="${esc(title)}">`+
       button(current+1,'+','add one')+button(max,'Max','maximum '+max);
    const bonus=e.drGroup==='skill-check.warning'?' · Silent at 5':e.bonusAtMax && max>0 ? ` · At ${max} add ${number(e.bonusAtMax)} ${Stacker.unit(e)==='%'?'pp':esc(Stacker.unit(e))}` : '';
    return `<div class="tokens" data-counter="${i}">
      <div class="row"><strong>${esc(title)}</strong><b>${roll?rollLabels[current]:current+' / '+max}</b></div>
      <div class="steps">${options}</div>
      <small>${roll?'+'+current+' pp':current===0?'No tokens':current===max?'Maximum reached':'Range '+min+'–'+max}${bonus}</small></div>`;
  }

  function controls(s,index){
    const p = s.perk;
    const seen = new Set(), quickGroups = new Set();
    return `<section class="settings" data-index="${index}">
      <div class="row"><span class="position" aria-hidden="true">0${index+1}</span><button class="swap" data-expand aria-expanded="${!!s.expanded}" title="Configure ${esc(p.name)}"><span>${esc(p.name)}</span><small>${s.active.size}/${p.effects.length} ${p.effects.length===1?"effect":"effects"} ${s.expanded?'▴':'▾'}</small></button>
        ${p.effects.map((e,i)=>{
          const {min,max}=Stacker.range(e,s.tier);
          if(p.id==='K44P03'||min===max||quickGroups.has(group(e)))return '';
          quickGroups.add(group(e));
          return '<select data-quick="'+i+'" title="'+esc(e.stackLabel||'Tokens')+'" aria-label="'+esc(p.name+' · '+(e.stackLabel||'Tokens'))+'">'+Array.from({length:max-min+1},(_,j)=>'<option value="'+(j+min)+'" '+(count(s,e)===j+min?'selected':'')+'>'+(p.id==='S42P02'?'D20 · '+rollLabels[j+min]:'×'+(j+min))+'</option>').join('')+'</select>';
        }).join('')}
        <select data-tier aria-label="Tier for ${esc(p.name)}">${['I','II','III'].map((t,i)=>`<option value="${i+1}" ${i+1===s.tier?'selected':''}>Tier ${t}</option>`).join('')}</select>
        <button data-remove aria-label="Remove ${esc(p.name)}" title="Remove ${esc(p.name)}"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7m4-7v7"/></svg></button></div>
      <div class="expanded" ${s.expanded?"":"hidden"}>
      ${p.effects.map((e,i)=>{
        const {min,max} = Stacker.range(e,s.tier);
        if(p.id==="K44P03" || min===max || seen.has(group(e))) return '';
        seen.add(group(e));
        return tokenControl(s,e,i);
      }).join('')}
      ${p.effects.map((e,i)=>{
        const detail = [e.trigger,e.note].filter(Boolean).join(' · ');
        return `<label class="effect"><input type="checkbox" data-effect="${i}" ${s.active.has(e.id)?'checked':''}>
          <span>${esc(label(e))}${detail?`<small>${esc(detail)}</small>`:''}</span>
          <b data-preview="${i}">${preview(s,e)}</b></label>`;
      }).join('')}
      ${p.review?`<small>Pending review · ${esc(p.review)}. Excluded from calculations.</small>`:!p.effects.length?'<small>No supported effects.</small>':''}
      </div>
    </section>`;
  }

  let views=[], filter='all', mode='cards', selected=-1;
  function refreshViews(){
    const visible=views.filter(v=>filter==='all'||v[filter]);
    $('tiles').hidden=mode!=='cards';
    $('metrics').hidden=mode!=='tables';
    $('tiles').innerHTML=visible.map(v=>v.card).join('');
    $('metrics').innerHTML=mode==='tables'?visible.map(v=>v.table).join(''):'';
    $('empty').hidden=visible.length>0;
    for(const b of $('toolbar').querySelectorAll('button')){
      const key=b.dataset.filter;
      b.setAttribute('aria-pressed',String(key?key===filter:b.dataset.mode===mode));
      if(key)b.querySelector('span').textContent=key==='all'?views.length:views.filter(v=>v[key]).length;
    }
    if($('inspect').open)showDetail();
  }
  function showDetail(){
    const view=views.find(v=>v.id===selected);
    if(!view)return $('inspect').close();
    $('inspectTitle').textContent=view.title;
    $('breakdown').innerHTML=view.breakdown;
    $('detailTable').innerHTML=view.table;
    for(const input of $('params').querySelectorAll('input'))input.parentElement.hidden=!view.params.includes(input.dataset.param);
  }
  $('toolbar').onclick=event=>{
    const b=event.target.closest('button');
    if(!b)return;
    if(b.dataset.filter)filter=b.dataset.filter;
    if(b.dataset.mode)mode=b.dataset.mode;
    refreshViews();
  };
  $('tiles').onclick=event=>{
    const b=event.target.closest('[data-view]');
    if(!b)return;
    selected=+b.dataset.view;
    $('detailParams').append($('params'));
    showDetail();
    $('inspect').showModal();
    $('inspectBody').scrollTop=0;
  };
  $('dismiss').onclick=()=>$('inspect').close();
  $('inspect').onclose=()=>{
    $('mainParams').append($('params'));
    for(const input of $('params').querySelectorAll('input'))input.parentElement.hidden=false;
    $('tiles').querySelector('[data-view="'+selected+'"]')?.focus({preventScroll:true});
  };
  function overview(comparison,keepInputs){
    views=comparison.sections.map(({title,list,heads,base,final,table,params},id)=>{
      const groups=Stacker.calculate(Simulation.prepare(list));
      const perks=[...new Map(list.map(r=>[r.perkId,r])).values()];
      const stacked=perks.filter(p=>p.stacks>0).length>1, dr=groups.some(g=>g.saved>0);
      const lines=groups.flatMap(g=>g.lines);
      const opposing=groups.some(g=>g.lines.some(l=>l.value<0)&&g.lines.some(l=>l.value>0)) || (list.some(r=>r.effect.type==='haste')&&list.some(r=>r.effect.type==='hindered'));
      const gen=list.some(Simulation.regression);
      const check=heads[0]==='Good';
      const idx=check?0:gen?3:heads[0]==='Speed'||heads[0]==='Change'&&heads.length>1?1:0;
      const main=gen?'Generator regression':title.split(' · one health state')[0];
      const single=groups.length===1?groups[0]:null;
      const care=heads.includes('Self-Care');
      const cap=single?.lines.find(l=>l.op==='cap');
      const change=heads[0]==='Warning time'&&final[1]==='Silent'?'Silent':single?.set!==undefined?final[0]:cap?'Cap '+number(cap.value)+'%':check?final[3]:gen?final[1]:single?fmt(single.value,single.unit):care?final[2]:final[0];
      const extra=check?'<small>Great · '+final[4]+'</small>':care&&single?'<small>Self-Care · '+final[2]+'</small>':gen?'<small>Initial rate</small>':'';
      const comparisonText=base[idx]!==final[idx]?'<s>'+base[idx]+'</s> → <strong>'+final[idx]+'</strong>':'<strong>'+final[idx]+'</strong>';
      const hint=check?'Good':care&&!single?'Self-Care':gen?'Time to zero':heads[0]==='Heal another'?'Heal another':heads[idx]==='Time'?'':heads[idx];
      const badge=dr?'DR applied':opposing?'Opposing':stacked?'Combined':'';
      const card=`<button class="metric" data-tone="${opposing?'opposed':perks.every(p=>p.role===perks[0].role)?perks[0].role:'mixed'}" data-view="${id}" aria-label="View details for ${esc(main)}">
        <span class="metric-title">${esc(main)}<span aria-hidden="true">↗</span></span>
        <span class="metric-score">${change} ${extra}</span>
        <span class="times">${hint?'<small>'+esc(hint)+'</small> ':''}${check?'<strong>'+final[0]+'</strong> · '+final[1]:care&&!single?'without a Med-Kit':comparisonText}</span>
        <span class="sources">${perks.map(r=>'<span class="source" title="'+esc(r.name)+'">'+icon(r.perk)+'</span>').join('')}${badge?'<small>'+badge+'</small>':'<span>'+esc(perks[0].name)+'</span>'}</span></button>`;
      const breakdown=groups.map(g=>result(check?{...g,lines:g.lines.map(l=>({...l,type:{...l.type,label:g.unit==='%'?'Great · increase to base reward':'Great · flat bonus'}}))}:g)).join('');
      return {id,title:main,stacked,dr,opposing,card,params,table,breakdown};
    }).sort((a,b)=>Number(b.stacked)-Number(a.stacked)||Number(b.dr)-Number(a.dr));
    $('actions').hidden=!views.length;
    if(!keepInputs)$('params').innerHTML=comparison.inputs;
    if(filter!=='all'&&!views.some(v=>v[filter]))filter='all';
    refreshViews();
  }
  function panel(role){
    const list = builds[role], n = list.filter(Boolean).length;
    return `<section class="panel" data-role="${role}">
      <header><h2>${names[role]}</h2><small class="count">${n} / 4</small>
        <button data-clear ${n?'':'disabled'}>Clear all</button></header>
      <div class="layout"><div class="loadout">
        <div class="diamond">${list.map((s,i)=>{
          const title = s?'Change perk · '+s.perk.name+' · Right-click or press Delete to remove':'Add perk · '+names[role]+' '+(i+1);
          return `<button class="slot ${s?'filled':''}" title="${esc(title)}" aria-label="${esc(title)}" data-slot="${i}"><span>${s?icon(s.perk):'+'}</span></button>`;
        }).join('')}</div>
      </div>
      <div class="roster">${list.map((s,i)=>s?controls(s,i):`<button class="vacant" data-slot="${i}"><span class="position" aria-hidden="true">0${i+1}</span> Add perk<span class="plus" aria-hidden="true">+</span></button>`).join('')}</div></div>
    </section>`;
  }

  function render(){
    try{ compute(); }
    catch(error){ $('message').textContent=error.message+' Check your selected effects.'; }
    $('builds').innerHTML = roles.map(panel).join('');
    $('copy').disabled = !slots().length;
  }

  function choices(){
    const {role} = selection;
    const query = norm($('search').value).replace(/^scoorgehook/,'scourgehook');
    $('choices').innerHTML = catalog[role].map((p,i)=>{
      if(!p.search.includes(query) || ($('ready').checked && !p.effects.length)) return '';
      const used = builds[role].some(s=>s?.perk.id===p.id);
      const note = used?'Equipped':p.effects.map(label).join(' · ') || (p.review?'Pending review · no calculations':'No calculations');
      return `<button data-pick="${i}" ${used?'disabled':''}>${icon(p)}<span>${esc(p.name)}<small>${esc(note)}</small></span></button>`;
    }).join('') || (catalog[role].some(p=>p.search.includes(query)&&p.review)
      ? '<p>This perk is still under review. Turn off the filter to see it.</p>'
      : '<p>No matches. Try another search or turn off the filter.</p>');
    $('choices').scrollTop=0;
  }

  function update(role,index,selector){
    $('message').textContent='';
    if(location.hash) history.replaceState(null,'',location.pathname+location.search);
    render();
    document.querySelector(`[data-role="${role}"] ${selector||'.slot[data-slot="'+index+'"]'}`)?.focus({preventScroll:true});
  }

  function preview(s,e){
    if(!s.active.has(e.id))return 'Off';
    if(e.drGroup==='skill-check.warning'&&count(s,e)===5)return 'Silent';
    if(e.operation==='cap')return 'Cap '+number(e.valuesByTier[s.tier-1])+'%';
    if(e.operation==='set'&&e.valueMode==='percentagePoints')return number(e.valuesByTier[s.tier-1])+'%';
    if(!count(s,e))return e.type==='skillbonus'?'No bonus':'Off';
    if(s.perk.id==='K44P03') return number(e.valuesByTier[s.tier-1])+'% per charge';
    if(s.perk.id==='Self_Care') return number(e.valuesByTier[s.tier-1])+'% of base';
    if(s.perk.id==='GeneratorOvercharge'&&e.type==='regression-rate-up')return '85 → '+number(e.valuesByTier[s.tier-1])+'%';
    return fmt(Stacker.magnitude(e,s.tier,count(s,e)),Stacker.unit(e));
  }

  $('params').oninput=event=>{
    const el=event.target,key=el.dataset.param;
    if(!Object.hasOwn(Simulation.fields,key)||!Number.isFinite(el.valueAsNumber))return;
    const [,initial,min,max]=Simulation.fields[key];
    Simulation.options[key]=Math.max(min,Math.min(max,el.valueAsNumber));
    if(location.hash)history.replaceState(null,'',location.pathname+location.search);
    $('message').textContent='';
    try{
      compute(true);
    }catch(error){$('message').textContent=error.message;}
  };
  $('params').addEventListener('focusout',({target})=>{
    if(target.dataset.param)target.value=Simulation.options[target.dataset.param];
  });
  function changeTokens(el){
    const panel=el.closest('[data-role]');
    const settings=el.closest('[data-index]');
    const s=builds[panel.dataset.role][settings.dataset.index];
    const i=+el.dataset.count, e=s.perk.effects[i];
    const n=clamp(Number(el.dataset.value??el.value),Stacker.range(e,s.tier));
    s.tokens.set(group(e),n);
    const quick=settings.querySelector('[data-quick="'+i+'"]');
    if(quick)quick.value=n;
    const control=el.closest('.tokens');
    const fragment=document.createElement('template');
    fragment.innerHTML=tokenControl(s,e,i);
    if(el.type==='range'){
      for(const selector of ['b','small','.steps button']){
        const fresh=fragment.content.querySelectorAll(selector);
        control.querySelectorAll(selector).forEach((node,j)=>node.replaceWith(fresh[j]));
      }
    }else{
      const buttons=[...control.querySelectorAll('button')];
      const index=buttons.indexOf(el);
      const fresh=fragment.content.firstElementChild;
      control.replaceWith(fresh);
      const target=fresh.querySelectorAll('button')[index];
      (target.disabled?fresh.querySelector('input'):target)?.focus({preventScroll:true});
    }
    s.perk.effects.forEach((effect,j)=>{
      settings.querySelector('[data-preview="'+j+'"]').innerHTML=preview(s,effect);
    });
    $('message').textContent='';
    if(location.hash) history.replaceState(null,'',location.pathname+location.search);
    try{
      compute();
    }catch(error){ $('message').textContent=error.message; }
  }
  $('builds').oninput=event=>{
    if(event.target.matches('input[data-count]')) changeTokens(event.target);
  };
  function removePerk(role,index){
    if(!builds[role][index])return;
    builds[role][index]=null;
    update(role,index);
  }
  $('builds').oncontextmenu=event=>{
    const slot=event.target.closest('.slot.filled');
    if(!slot)return;
    event.preventDefault();
    removePerk(slot.closest('[data-role]').dataset.role,+slot.dataset.slot);
  };
  $('builds').onkeydown=event=>{
    if(event.key!=='Delete'||event.repeat)return;
    const slot=event.target.closest('.slot.filled');
    if(!slot)return;
    event.preventDefault();
    removePerk(slot.closest('[data-role]').dataset.role,+slot.dataset.slot);
  };
  $('unequip').onclick=()=>{
    $('picker').close();
    removePerk(selection.role,selection.index);
  };
  $('builds').onclick = event=>{
    const button = event.target.closest('button');
    if(!button) return;
    if(button.hasAttribute('data-count')) return changeTokens(button);
    const role = button.closest('[data-role]').dataset.role;
    if(button.hasAttribute('data-expand')){
      const row=button.closest('[data-index]');
      const slot=builds[role][row.dataset.index];
      slot.expanded=!slot.expanded;
      row.querySelector('.expanded').hidden=!slot.expanded;
      button.setAttribute('aria-expanded',String(slot.expanded));
      button.querySelector('small').textContent=slot.active.size+'/'+slot.perk.effects.length+' effects '+(slot.expanded?'▴':'▾');
      return;
    }
    if(button.hasAttribute('data-clear')){
      builds[role].fill(null);
      update(role,0);
    }else if(button.hasAttribute('data-remove')){
      const index = +button.closest('[data-index]').dataset.index;
      removePerk(role,index);
    }else{
      const index = +button.dataset.slot;
      selection = {role,index};
      $('unequip').hidden=!builds[role][index];
      $('picker').dataset.role=role;
      $('heading').textContent=names[role]+' · '+(builds[role][index]?'Change perk':'Choose a perk');
      $('search').value='';
      choices();
      $('picker').showModal();
      $('search').focus();
    }
  };

  $('builds').onchange = event=>{
    const el = event.target;
    const role = el.closest('[data-role]').dataset.role;
    const index = +el.closest('[data-index]').dataset.index;
    const s = builds[role][index];
    let selector;
    if(el.hasAttribute('data-quick')){
      s.tokens.set(group(s.perk.effects[+el.dataset.quick]),+el.value);
      selector='[data-quick="'+el.dataset.quick+'"]';
    }else if(el.hasAttribute('data-tier')){
      s.tier = +el.value;
      for(const e of s.perk.effects) s.tokens.set(group(e),count(s,e));
      selector='[data-tier]';
    }else if(el.hasAttribute('data-count')){
      return;
    }else{
      enable(s,s.perk.effects[+el.dataset.effect],el.checked);
      selector=`[data-effect="${el.dataset.effect}"]`;
    }
    update(role,index,`[data-index="${index}"] ${selector}`);
  };

  $('search').oninput = $('ready').onchange = choices;
  $('close').onclick = ()=>$('picker').close();
  $('choices').onclick = event=>{
    const b = event.target.closest('[data-pick]');
    if(!b || b.disabled) return;
    const {role,index}=selection;
    equip(role,index,catalog[role][+b.dataset.pick]);
    $('picker').close();
    update(role,index);
  };
  $('copy').onclick = async ()=>{
    const url = location.href.split('#')[0]+'#'+serialize();
    try{
      await navigator.clipboard.writeText(url);
      $('message').textContent='Link to both builds copied.';
    }catch{ window.prompt('Copy the build link',url); }
  };

  let lastData='', loading=false;
  async function loadData(){
    if(loading)return;
    loading=true;
    try{
      const data=await Promise.all(['effect-types',...roles.flatMap(r=>[r+'-perks',r+'-effects'])].map(get));
      const snapshot=JSON.stringify(data);
      if(snapshot===lastData)return;
      const [defs,...files]=data;
      const previous=roles.map(role=>builds[role].slice());
      types.clear();
      defs.entries.forEach(t=>types.set(t.id,t));
      roles.forEach((role,i)=>register(role,files[i*2],files[i*2+1]));
      $('version').textContent=defs.gameVersion?'DBD '+defs.gameVersion:'';
      $('message').textContent='';
      roles.forEach(role=>builds[role].fill(null));
      if(!lastData)restore();
      else{
        roles.forEach((role,i)=>previous[i].forEach((old,index)=>{
          if(!old)return;
          const perk=catalog[role].find(p=>p.id===old.perk.id);
          if(!perk)return;
          const settings=perk.effects.map(e=>{
            const before=old.perk.effects.find(x=>x.id===e.id);
            return before?[e.id,count(old,before),old.active.has(e.id)]:[e.id,null,true];
          });
          equip(role,index,perk,old.tier,settings);
          builds[role][index].expanded=old.expanded;
        }));
        if($('picker').open)choices();
        if($('inspect').open)$('inspect').close();
      }
      lastData=snapshot;
      render();
    }catch{
      $('message').textContent=lastData?'Could not update perk data. Showing the last loaded version.':'Could not load perk data. Reload the page to try again.';
    }finally{
      loading=false;
    }
  }

  window.addEventListener('hashchange',()=>{
    if(!lastData)return;
    roles.forEach(role=>builds[role].fill(null));
    $('message').textContent='';
    restore();
    render();
  });
  document.addEventListener('visibilitychange',()=>{
    if(!document.hidden)loadData();
  });
  loadData();
})();
