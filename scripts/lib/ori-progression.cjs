const chapters = require('../../content/games/ori-and-the-will-of-the-wisps/late-game.json');
const story = [
  'baurs-reach','mountain-escape','luma-pools','luma-pools-depths',
  'mouldwood-depths','moras-lair','windswept-wastes','windtorn-ruins',
  'weeping-ridge','willows-end','finale'
];
const bosses = ['kwolok','mora','shriek','chases'];
const abilityNotes = [
  ['passive','自动生效的动作','Movement controls','二段跳、冲刺、猛击和抓钩学会后使用对应动作键，不占主动能力栏。猛击要有可借力的目标，抓钩要有可抓取的物体。','Double Jump, Dash, Bash and Grapple use movement controls without taking an active slot. Bash needs a nearby target and Grapple needs an anchor.'],
  ['active','需要分配的主动能力','Assigned abilities','精灵之弧、再生、扇动、灵光迸射和闪光要先分配按键。进暗区前留一个位置给闪光，离开后再换回常用攻击。','Bind Spirit Arc, Regenerate, Flap, Light Burst and Flash to ability buttons before using them. Reserve a button for Flash in the dark and restore your usual attack afterward.'],
  ['slots','碎片槽与能力栏分开','Shard slots','拾取碎片后，在碎片菜单装入空槽才会生效。首次完成战斗神殿可扩充槽位。需要贴墙时装黏附，想沿墙自然下滑时卸下。','Equip a collected shard in a shard slot to activate its effect. Clear a Combat Shrine for the first time to gain a slot. Use Sticky for clinging and remove it to slide naturally.']
];
function add(groups,abilities){
  groups[0][2].push(...story.map(key=>chapters[key]));
  groups[1][2].push(chapters['ability-order']);
  groups.at(-1)[2].push(...bosses.map(key=>chapters[key]));
  abilities[3].unshift(...abilityNotes);
}
const links = {
  'wisps#snow':['baurs-reach'], 'wisps#water':['luma-pools'],
  'wisps#dark':['mouldwood-depths'], 'wisps#sand':['windswept-wastes','windtorn-ruins'],
  'mountain-escape#escape':['wisps','chases#snow'],
  'luma-pools-depths#chase':['kwolok','chases#pools'], 'luma-pools-depths#memory':['wisps'],
  'kwolok#water':['luma-pools-depths#memory','wisps'],
  'moras-lair#cocoon':['mora'], 'mora#dark':['wisps'],
  'windswept-wastes#ruins':['wisps'], 'windtorn-ruins#worm':['chases#worm'],
  'finale#battle':['shriek'], 'shriek#air':['finale#ending'],
  'abilities#passive':['ability-order'], 'abilities#active':['ability-order#branches'],
  'ability-order#start':['howls-den#jump','marsh-return#heal','spirit-arc#arc'],
  'ability-order#hollow':['kwoloks-hollow#dash','bash#tree','wellspring#grapple'],
  'ability-order#feather':['ku-flight','baurs-reach#wake'],
  'ability-order#branches':['baurs-reach#burst','luma-pools#swim','mouldwood-depths#flash','windswept-wastes#burrow'],
  'ability-order#launch':['weeping-ridge#launch'],
  'chases#mill':['mill-escape#seed'],'chases#snow':['mountain-escape#escape'],
  'chases#pools':['luma-pools-depths#chase'],'chases#spider':['mora#chase'],'chases#worm':['windtorn-ruins#worm']
};
function related(key,id,pages,url,t){
  const refs=links[key+'#'+id];
  if(!refs)return '';
  return '<p>'+refs.map(ref=>{
    const [slug,hash]=ref.split('#');
    const page=pages.find(p=>p[0]===slug);
    const target=hash?page[3].find(entry=>entry[0]===hash):page;
    if(!target)throw Error('Unknown Ori link '+ref);
    const title=ref==='finale#ending'?t('结局剧透与补漏','Ending spoilers and cleanup'):t(target[1],target[2]);
    return '<a href="'+url(slug)+(hash?'#'+hash:'')+'">'+title+'</a>';
  }).join(' · ')+'</p>';
}
const sources=['baurs-reach','luma-pools','mouldwood-depths','windswept-wastes','windtorn-ruins','weeping-ridge','willows-end'].map(id=>
  '<a href="https://gamefaqs.gamespot.com/xboxone/211254-ori-and-the-will-of-the-wisps/faqs/78217/'+id+'">GameFAQs · '+chapters[id][2].split(' · ')[0]+'</a>'
).join(' · ');
module.exports={add,related,sources,chapters,abilityNotes};
