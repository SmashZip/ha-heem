// Run from the repository root with Node 20+. This suite needs no network or credentials.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const manifest = JSON.parse(fs.readFileSync('hacs.json','utf8'));
assert.equal(manifest.filename,'ha-heem.js');
assert.equal(manifest.name,'HEEM Dashboard Strategy');
assert.deepEqual(fs.readdirSync('dist'), [manifest.filename]);
const src = fs.readFileSync('dist/'+manifest.filename,'utf8');
const license = fs.readFileSync('LICENSE','utf8').replace(/\r\n/g,'\n');
const digest = require('node:crypto').createHash('sha256').update(license).digest('hex');
assert.equal(digest, 'd984f4350a0e5fe9e865c65f42d12f1c515ef176a4e6dbd948331cadc067d8bf', 'Review HEEM license changes');
assert.ok(src.replace(/\r\n/g,'\n').includes(license), 'Bundle must carry full noncommercial terms');
const registry = new Map();
const local = new Map();
const context = {
  window: {}, HTMLElement: class {}, console, setTimeout, clearTimeout,
  customElements: { get:k=>registry.get(k), define:(k,v)=>registry.set(k,v) },
  localStorage: {getItem:k=>local.get(k), setItem:(k,v)=>local.set(k,v)}
};
vm.runInNewContext(src,context);
const strategy = registry.get('ll-strategy-dashboard-heem');
const panel = registry.get('heem-panel');
assert.equal(context.window.customStrategies[0].type,'heem');
assert.ok(strategy && panel);
const state=(entity_id,state,attributes={})=>({entity_id,state,attributes});
const calls=[];
const hass = {
  connected:true, user:{id:'demo'},
  states: {
    'light.test':state('light.test','off',{friendly_name:'Reading lamp'}),
    'light.hidden':state('light.hidden','on'),
    'light.excluded':state('light.excluded','on'),
    'binary_sensor.entry':state('binary_sensor.entry','on',{device_class:'door'}),
    'climate.test':state('climate.test','heat',{current_temperature:20.5}),
    'camera.test':state('camera.test','idle')
  },
  entities:{
    'light.test':{device_id:'demo'},
    'light.hidden':{hidden:true,area_id:'den'},
    'light.excluded':{area_id:'den'},
    'climate.test':{area_id:'den'},
    'binary_sensor.entry':{area_id:'den'}
  },
  devices:{demo:{area_id:'den'}},areas:{den:{area_id:'den',name:'Den'}},
  callService:async(...args)=>calls.push(args)
};
(async()=>{
  const config={type:'custom:heem',exclude:['light.excluded'],cameras:{'camera.test':'Porch'}};
  const result=await strategy.generate(config,hass);
  assert.equal(result.title,'HEEM');
  assert.equal(result.views[0].type,'panel');
  const card=result.views[0].cards[0];
  assert.equal(card.type,'custom:heem-panel');
  const m=card.model;
  assert.equal(m.rooms.length,1);
  assert.equal(m.rooms[0].entities['light.test'],'Reading lamp');
  assert.equal(m.lights.length,1);
  assert.equal(m.openings[0],'binary_sensor.entry');
  const p=Object.create(panel.prototype);
  Object.assign(p,{m,c:config,h:hass,pending:new Set(),desired:new Map(),page:'home',backdrop(){},stopHold(){}});
  p.prefs();
  assert.equal(p.theme,'hybrid');
  for(const name of ['liquid','classic','hybrid']){
    p.theme=name;
    p.save();
    p.key=null;
    p.prefs();
    assert.equal(p.theme,name);
  }
  assert.match(p.body(),/1 offen/);
  assert.match(p.body(),/20,5°/);
  assert.equal(p.desired.get('camera.test').camera_view,'auto');
  await p.act('toggle:light.test');
  await p.act('toggle:binary_sensor.entry');
  assert.equal(calls.length,1);
  assert.equal(calls[0][1],'turn_on');
  assert.equal(calls[0][2].entity_id,'light.test');
  hass.states['binary_sensor.entry'].state='unavailable';
  assert.match(p.body(),/Sicherheitsstatus unbekannt/);
  for(const page of ['home','rooms','r0','lights','climate','security','tech','calendar','people','cams']){
    p.page=page;
    assert.ok(p.body().length);
    assert.doesNotMatch(p.body(),/undefined|NaN/);
  }
  assert.equal((await strategy.generate({...config,discover:false},hass)).views[0].cards[0].model.rooms.length,0);
  // UI and storage both consume the strategy object, never generated views.
  const Editor=registry.get('heem-strategy-editor');
  context.document={createElement:tag=>tag};
  assert.equal(strategy.getConfigElement(),'heem-strategy-editor');
  const edit=Object.create(Editor.prototype);
  const draft={...config,custom_option:'unchanged'};
  Object.assign(edit,{h:hass,c:draft,render(){this.content()},q:()=>null,changed(){this.dirty=true},page:'rooms'});
  edit.content();edit.page='room';edit.room=0;edit.content();
  const original=edit.items.map(([id])=>id);
  edit.move(2,0);
  assert.equal(draft.rooms[0].manual_order,true);
  const gen=async c=>(await strategy.generate(c,hass)).views[0].cards[0].model;
  const roomModel=await gen(draft);
  assert.equal(Object.keys(roomModel.rooms[0].entities)[0],original[2]);
  assert.equal(draft.custom_option,'unchanged');
  await edit.action('remove:0');
  assert.equal(Object.hasOwn((await gen(draft)).rooms[0].entities,original[2]),false);
  edit.page='favorites';edit.content();
  while(edit.items.length)await edit.action('remove:0');
  assert.equal(Object.keys((await gen(draft)).favorites).length,0);
  await edit.action('add:light.test');
  await edit.action('add:climate.test');
  edit.move(1,0);
  const roundTrip=JSON.parse(JSON.stringify(draft));
  roundTrip.favorites={'light.test':'Test','climate.test':'Temperature'};
  assert.deepEqual(Object.keys((await gen(roundTrip)).favorites),['climate.test','light.test']);
  const c={...config,sections:['rooms','summary'],hidden_sections:['favorites','summary']};
  p.page='home';p.c=c;
  const home=p.body();
  assert.ok(home.indexOf('Räume')<home.indexOf('class="summary"'));
  assert.doesNotMatch(home,/Favoriten/);
  const id='light.test',light=hass.states[id];
  const start=calls.length;
  await p.brightness(id,50);
  light.state='on';light.attributes.supported_color_modes=['onoff'];
  assert.doesNotMatch(p.tile(id),/data-dim/);
  await p.brightness(id,50);
  assert.equal(calls.length,start);
  light.attributes.supported_color_modes=['brightness'];light.attributes.brightness=128;
  assert.match(p.tile(id),/data-dim style="--level:50%"/);
  await p.brightness(id,39.7);
  assert.equal(calls.at(-1)[1],'turn_on');
  assert.equal(calls.at(-1)[2].brightness_pct,40);
  await p.brightness(id,0);
  assert.equal(calls.at(-1)[2].brightness_pct,1);
  await p.brightness(id,110);
  assert.equal(calls.at(-1)[2].brightness_pct,100);
  hass.connected=false;
  await p.brightness(id,55);
  hass.connected=true;
  const g={id,pointer:10,sliding:true,pct:15};
  p.gesture=g;p.endLight({type:'pointercancel',pointerId:10});
  light.state='off';p.gesture=g;p.endLight({type:'pointerup',pointerId:10});
  assert.equal(calls.length,start+3);
  const writes=[];
  const base={strategy:config,extra:{preserve:true}};
  let stored=base;
  const admin={...hass,user:{is_admin:true},callWS:async msg=>{
    if(msg.type==='lovelace/config')return stored;
    writes.push(msg);
  }};
  context.window.location={pathname:'/dashboard-test/heem'};
  const write=vm.runInNewContext('writeDashboard',context);
  await write(admin,'dashboard-test',base,draft);
  assert.equal(writes[0].type,'lovelace/config/save');
  assert.equal(writes[0].url_path,'dashboard-test');
  assert.equal(writes[0].config.extra.preserve,true);
  assert.equal(writes[0].config.strategy.type,'custom:heem');
  stored={...base,extra:{preserve:false}};
  await assert.rejects(write(admin,'dashboard-test',base,draft),/geändert/);
  stored={views:[]};
  await assert.rejects(write(admin,'dashboard-test',stored,draft),/HEEM/);
  stored=base;
  await assert.rejects(write(hass,'dashboard-test',base,draft),/Administrator/);
  await assert.rejects(write(admin,'other',base,draft),/gewechselt/);
  assert.equal(writes.length,1);
  console.log('HEEM checks passed');
})().catch(err=>{console.error(err);process.exitCode=1});
