const perkStackRules=[["Thanatophobia","repair-down cleanse sabotage",0,4,"Injured, dying or hooked Survivors",{"bonusAtMax":12}],
["Cull the Weak|Dying Light","repair-down heal-down sabotage",0,11,"Hook tokens"],
["Desperate Measures","heal-up unhook",0,4,"Injured, dying or hooked Survivors"],
["Hex: Pentimento","repair-down heal-down",0,5,"Rekindled Totems",{"initialValue":20}],
["Prove Thyself","repair-up",0,3,"Other Survivors in range"],
["Fire Up","vault break pickup drop",0,5,"Completed generators"],
["Forever Entwined","pickup drop hook",0,[6,7,8],"Tokens"],
["Keep Them Waiting|Save the Best for Last","attack",0,[6,7,8],"Tokens"],
["Remember Me","gate",0,[3,4,5],"Tokens"],
["Fast Track","skillbonus",0,[1,2,3],"Tokens"],
["Ravenous","hook haste",0,4,"Different Survivors hooked"],
["See How They Run|Play With Your Food","haste",0,3,"Tokens"],
["Rampage","haste",0,13,"Tokens"],
["Hyperfocus","skillchance skillspeed skillbonus",0,6,"Great Skill Checks"],
["Do No Harm","heal-up skillchance skillbonus",0,2,"Hook stages of the Survivor being healed"],
["Teamwork: Full Circuit","skilldifficulty",0,3,"Other Survivors on the generator"],
["Up the Ante","luck",0,3,"Other living Survivors"],
["Wake Up!","gate",1,4,"Living Survivors including you",{"extraPerStack":20}],
["Counterforce","cleanse",1,5,"Tokens including the starting token"],
["Fruits of Your Labor","haste",1,5,"Completed generators"],
["Lay Waste","regression-rate-up",0,90,"Generator charges"],
["Bardic Inspiration","skillbonus",1,3,"Roll bonus tier"],
["Overzealous","repair-up",1,2,"Totem multiplier"]];
function stackMetadata(perk,effect){
 const norm=s=>String(s||'').normalize('NFD').replace(/[^a-z0-9]/gi,'').toLowerCase();
 const names=new Set([perk.name,perk.displayName,...(perk.aliases||[])].map(norm));
 const rule=perkStackRules.find(([label,types])=>types.split(' ').includes(effect.type)&&label.split('|').some(n=>names.has(norm(n))));
 if(!rule)return {};
 const [label,,min,max,stackLabel,extras]=rule;
 const fields={minStacks:min,maxStacks:Array.isArray(max)?Math.max(...max):max,stackLabel,stackGroup:norm(label.split('|')[0]),...extras};
 if(Array.isArray(max))fields.maxStacksByTier=max;
 return fields;
}
function withStackRules(perk,effect){
 if(effect.customStacks===true)return effect;
 return {...stackMetadata(perk,effect),...effect};
}
