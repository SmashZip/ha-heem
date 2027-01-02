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
  const config={type:'custom:heem',language:'de',exclude:['light.excluded'],cameras:{'camera.test':'Porch'}};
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
  assert.equal(p.lang,'de');
  const firstVisit=Object.assign(Object.create(panel.prototype),{h:hass,c:{title:'New install'}});
  firstVisit.prefs();
  assert.equal(firstVisit.lang,'en');
  local.set(firstVisit.localKey,JSON.stringify({language:'lb'}));
  firstVisit.key=null;firstVisit.prefs();assert.equal(firstVisit.lang,'lb');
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
  // Real room cards, explicit control order, floor metadata and safe device handling.
  const helpers=vm.runInNewContext('({civilDay,dayISO,monthStart,weekday,roomControls,getPickups,matchTypes})',context);
  const {civilDay,dayISO,roomControls,getPickups,matchTypes}=helpers;
  const zone='Europe/Luxembourg';
  const env={...hass,areas:{den:{area_id:'den',name:'Den',floor_id:'ground'}},
    floors:{ground:{floor_id:'ground',name:'Erdgeschoss',level:0}},
    config:{time_zone:zone,unit_system:{temperature:'°C'}},
    states:{...hass.states,
      'switch.outlet':state('switch.outlet','off'),
      'cover.test':state('cover.test','closed',{device_class:'garage'}),
      'sensor.hum':state('sensor.hum','51',{device_class:'humidity'}),
      'calendar.test':state('calendar.test','off',{start_time:'2026-12-31 00:00:00',message:'Glas'})}};
  const setup={...config,calendars:{'calendar.test':'Collection'},
    rooms:[{name:'Den',entities:{'switch.outlet':'Plug','sensor.hum':'Humidity','light.test':'Lamp'},controls:['light.test','switch.outlet']},
      {name:'Carport',floor:'Untergeschoss',entities:{'cover.test':'Gate'}}]};
  const model=await genWith(setup,env);
  async function genWith(c,h){return (await strategy.generate(c,h)).views[0].cards[0].model}
  Object.assign(p,{m:model,c:setup,h:env,page:'rooms',toast(){},paint(){},events:[],today:()=>civilDay('2026-12-30',zone)});
  const html=p.body();
  assert.match(html,/20,5°C · 51 %/);
  assert.ok(html.indexOf('Erdgeschoss')>=0&&html.indexOf('Erdgeschoss')<html.indexOf('Untergeschoss'));
  assert.ok(html.indexOf('toggle:light.test')<html.indexOf('toggle:switch.outlet'));
  assert.match(html,/info:cover.test/);
  assert.doesNotMatch(html,/toggle:cover/);
  assert.equal(roomControls({...model.rooms[0],controls:[]},env).length,0);
  assert.equal(roomControls({...model.rooms[0],controls:['light.missing']},env).length,0);
  await p.act('toggle:switch.outlet');
  assert.equal(calls.at(-1)[0],'switch');
  assert.equal(calls.at(-1)[1],'turn_on');
  const before=calls.length;
  await p.act('toggle:cover.test');await p.act('toggle:switch.other');
  assert.equal(calls.length,before);
  const editor=Object.create(Editor.prototype);
  Object.assign(editor,{h:env,c:JSON.parse(JSON.stringify(setup)),page:'controls',room:0,render(){this.content()},q:()=>null,changed(){}});
  editor.content();editor.move(1,0);
  assert.deepEqual([...editor.c.rooms[0].controls],['switch.outlet','light.test']);
  await editor.action('remove:1');
  assert.equal(editor.c.rooms[0].entities['light.test'],'Lamp');
  editor.page='types';assert.match(editor.content(),/Suchbegriffe/);
  editor.page='calendars';assert.match(editor.content(),/Abfallarten/);
  // All-day dates stay fixed across time zones, including both DST changes.
  assert.equal(dayISO(civilDay({date:'2027-03-28'},'America/New_York')),'2027-03-28');
  assert.equal(dayISO(civilDay({dateTime:'2027-03-28T22:30:00Z'},zone)),'2027-03-29');
  assert.equal(dayISO(civilDay('2027-10-30T22:30:00Z',zone)),'2027-10-31');
  assert.equal(helpers.weekday(p.today()),2);
  assert.equal(dayISO(helpers.monthStart(p.today(),1)),'2027-01-01');
  const events=[{summary:'Glas und Papier',start:{date:'2026-12-31'}},
    {summary:'Verre',start:'2026-12-31'},{summary:'Bioabfall',start:'2027-01-03'},
    {summary:'Cancelled',start:'2026-12-31',status:'cancelled'},
    {summary:'Sperrmüll',start:'bad'},{summary:'Rehearsal',start:'2026-12-31'}];
  p.events=getPickups(setup,model.calendars,{'calendar.test':events},zone);
  assert.deepEqual(Array.from(p.events,t=>t.name),['Glas','Papier','Bioabfall']);
  assert.equal(matchTypes(setup,'calendar.test','Other','Valorlux')[0].name,'Valorlux');
  const custom={waste_types:[{source:'calendar.test',name:'Yellow bag',match:'',visible:true}]};
  assert.equal(matchTypes(custom,'calendar.test','Other','Collection')[0].name,'Yellow bag');
  custom.waste_types[0].visible=false;
  assert.equal(matchTypes(custom,'calendar.test','Other','Collection').length,0);
  assert.match(p.reminders(),/Glas/);assert.doesNotMatch(p.reminders(),/Bioabfall/);
  p.togglePin(0);assert.doesNotMatch(p.reminders(),/Glas/);assert.match(p.reminders(),/Papier/);
  p.page='waste';assert.match(p.body(),/31. Dezember 2026 · Glas · Papier/);
  p.changeDate('mode');p.changeDate('next');
  assert.match(p.body(),/Januar 2027/);assert.match(p.body(),/3. Januar 2027 · Bioabfall/);
  p.resetAgenda();p.isConnected=true;
  const api=[];
  env.callApi=async(method,path)=>{api.push([method,path]);return events};
  await p.loadAgenda();await p.loadAgenda();
  assert.equal(api.length,1);assert.equal(api[0][0],'GET');
  assert.match(api[0][1],/^calendars\/calendar\.test\?start=.+&end=/);
  assert.equal(p.events.length,3);
  env.callApi=async()=>{throw Error('offline')};
  await p.loadAgenda(true);
  assert.equal(p.failed.length,1);assert.equal(p.events[0].name,'Glas');
  let done;
  env.callApi=()=>new Promise(resolve=>{done=resolve});
  const pending=p.loadAgenda(true);
  p.resetAgenda();done(events);await pending;
  assert.equal(p.events.length,0,'Ignore responses for a previous dashboard');

  // Calendar preview uses local dates, independent from the full calendar.
  const scheduled=[
    {summary:'Check <gate>',start:'2027-01-02T18:00:00+01:00'},
    {summary:'Cancelled',status:'cancelled',start:'2026-12-30'},
    {summary:'Bad date',start:'not a date'},
    {summary:'In the past',start:'2026-12-29',end:'2026-12-30'},
    {summary:'Next month',start:'2027-03-30'}
  ];
  env.callApi=async(method,path)=>{api.push([method,path]);return scheduled};
  p.c={...setup,calendar_preview:'all',calendar_days:2};p.calendarRows=[];
  await p.loadAgenda(true);
  assert.equal(p.reminders(),'');
  p.c.calendar_days=3;
  assert.match(p.reminders(),/Check &lt;gate&gt;/);
  assert.doesNotMatch(p.reminders(),/Cancelled|Bad date|In the past|Next month/);
  assert.equal(p.calendarCardVisible({entities:['calendar.test']}),true);
  assert.equal(p.calendarCardVisible({entities:['calendar.other']}),false);
  p.c.calendar_days=0;assert.equal(p.reminders(),'');
  p.c.calendar_days=100;
  await p.loadAgenda();
  assert.match(p.reminders(),/Next month/);
  assert.ok(decodeURIComponent(api.at(-1)[1]).includes('2027-04'));
  p.c.calendar_preview='off';assert.equal(p.reminders(),'');
  p.c={...setup,waste_hours:24};p.events=[{name:'Glass',day:p.today()+2,until:Infinity,index:0}];
  assert.equal(p.reminders(),'');
  p.c.calendar_days=2;assert.match(p.reminders(),/Glass/);
  p.failed=['calendar.test'];p.events=[];assert.equal(p.reminders(),'');
  p.c={...setup,calendar_days:0};p.events=[{name:'Glass',day:p.today(),until:Infinity,index:0}];
  assert.match(p.reminders(),/Glass/);
  p.events[0].until=Date.now()-1;assert.equal(p.reminders(),'');
  p.c=setup;
  // Combined 2.0 build. No live devices, connections, credentials or outside dependencies.
  const util=vm.runInNewContext('({supports,layoutFor,validateConfig,knownImage,translateText,reorder,dayFormat})',context);
  assert.throws(()=>util.validateConfig({type:'custom:heem',rooms:[{name:'Lab',controls:{}}]}));
  assert.throws(()=>util.validateConfig({type:'custom:heem',blocks:[{config:{type:'custom:heem-panel'}}]}));
  assert.throws(()=>util.validateConfig({type:'custom:heem',item_order:{favorites:'bad'}}));
  assert.throws(()=>util.validateConfig(JSON.parse('{"type":"custom:heem","__proto__":{}}')));
  assert.equal(util.knownImage('javascript:alert(1)'),'');
  assert.equal(util.knownImage('/local/test.webp'),'/local/test.webp');
  assert.equal(util.translateText('Papier lösen','en'),'Paper unpin');
  assert.equal(util.translateText('Abfallkalender','en'),'Waste calendar');
  assert.equal(util.translateText('2 offen','en'),'2 open');
  assert.equal(util.translateText('Räume','lb'),'Zëmmeren');
  assert.equal(util.translateText('Räume','fr'),'Pièces');
  assert.equal(util.dayFormat(p.today(),{month:'long'},'en'),'December');
  const current={...env,entities:{...env.entities,'media_player.screen':{device_id:'media'},'remote.screen':{device_id:'media'},
    'fan.clean':{device_id:'air'},'sensor.filter_test':{device_id:'air'}},states:{...env.states}};
  const addState=(id,v,attrs)=>current.states[id]={...state(id,v,attrs),last_changed:new Date(Date.now()-40*60000).toISOString()};
  addState('scene.study','unknown',{friendly_name:'Study'});
  addState('scene.night','unavailable');
  addState('cover.test','open',{supported_features:7,current_position:80,device_class:'garage'});
  addState('light.test','on',{brightness:128,supported_color_modes:['hs','color_temp']});
  addState('climate.test','heat',{current_temperature:20,temperature:22,hvac_action:'heating',supported_features:1});
  addState('binary_sensor.glass','on',{device_class:'window'});
  addState('binary_sensor.test_motion','on',{device_class:'motion'});
  addState('sensor.test_grid','2',{unit_of_measurement:'kW',device_class:'power'});
  addState('sensor.test_load','300',{unit_of_measurement:'W',device_class:'power'});
  addState('sensor.test_battery','12',{device_class:'battery'});
  addState('fan.clean','on',{supported_features:9,preset_modes:['Auto'],percentage:52});
  addState('sensor.filter_test','30',{unit_of_measurement:'%'});
  addState('media_player.screen','playing',{supported_features:2053,volume_level:.4,source_list:['Line']});
  addState('remote.screen','on');addState('lawn_mower.test','docked',{supported_features:5});
  addState('weather.test','rainy',{temperature:8,wind_bearing:250});
  addState('person.test','not_home');addState('switch.sprinkler','on');
  const next=util.validateConfig({...config,rooms:[{name:'Den',entities:{'binary_sensor.glass':'Window','climate.test':'Heating'}}],
    people:{'person.test':'Resident'},weather:'weather.test',link_power:'sensor.test_grid',link_irrigation:'switch.sprinkler',
    favorites:{'light.test':'Reading','fan.clean':'Air','media_player.screen':'Screen','lawn_mower.test':'Mower'},
    vehicles:[{name:'Demo',due:'2027-01-03',door:'cover.test'}],blocks:[{title:'Demo',config:{type:'tile',entity:'light.test'}}]});
  const built=await genWith(next,current),startCalls=calls.length;
  const panel2=Object.assign(Object.create(panel.prototype),{h:current,c:next,m:built,personal:{},page:'home',pending:new Set(),
    events:[],today:p.today,paint(){},toast(){},dialog:{open:true},desired:new Map(),q(){return null},sync(){}});
  const alerts=panel2.suggestions();
  for(const key of ['heat','door','battery','away','rain','service'])assert.ok(alerts.includes('dismiss:'+key),key);
  // Changing a cover state must refresh both its room tile and its shortcut.
  const testRoom={entities:{'cover.shade':'Shade'}};
  panel2.page='r0';
  for(const [value,status] of [['open','open'],['opening','moving'],['closing','moving'],['closed',''],['unavailable',''],['unknown','']]){
    addState('cover.shade',value,{device_class:'blind',current_position:72});
    for(const html of [panel2.tile('cover.shade'),panel2.quickControl(testRoom,'cover.shade')]){
      assert.equal(html.match(/data-room-state="(\w+)"/)?.[1]||'',status);
      assert.equal(html.includes('72 %'),!!status);
      assert.ok(html.includes('info:cover.shade'));
    }
  }
  addState('cover.shade','open',{device_class:'blind'});
  assert.equal(panel2.roomStatus('cover.shade'),'open');
  assert.doesNotMatch(panel2.tile('cover.shade'),/%/);
  assert.equal(panel2.roomStatus('cover.test'),'alert');
  assert.equal(panel2.roomStatus('binary_sensor.glass'),'alert');
  assert.equal(panel2.roomStatus('climate.test'),'heating');
  assert.equal(panel2.roomStatus('fan.clean'),'running');
  assert.equal(panel2.roomStatus('light.test'),'lit');
  assert.equal(panel2.roomStatus('missing.entity'),'');
  assert.equal(util.translateText('Offen · 72 %','en'),'Open · 72 %');
  delete current.states['cover.shade'];
  panel2.page='home';
  assert.doesNotMatch(panel2.tile('cover.test'),/data-room-state|80 %/);
  assert.match(panel2.summary(),/radiator/);
  assert.equal(util.supports(current,'scene.study','turn_on'),true);
  assert.equal(util.supports(current,'scene.night','turn_on'),false);
  assert.equal(util.supports({...current,connected:false},'cover.test','open_cover'),false);
  assert.match(panel2.deviceSheet('light.test'),/class="wheel"/);
  assert.match(panel2.deviceSheet('climate.test'),/thermo adjustable/);
  assert.match(panel2.deviceSheet('fan.clean'),/filter_test/);
  assert.match(panel2.deviceSheet('media_player.screen'),/remote:LEFT/);
  assert.match(panel2.deviceSheet('lawn_mower.test'),/start_mowing/);
  assert.doesNotMatch(panel2.deviceSheet('lawn_mower.test'),/device:pause/);
  assert.doesNotMatch(panel2.deviceSheet('cover.test'),/stop_cover/);
  for(const page of ['home','energy2','weather2','garage2','security']){
    panel2.page=page;const view=panel2.body();
    assert.ok(view.length);assert.doesNotMatch(view,/NaN|undefined/);
  }
  assert.equal(panel2.desired.get('custom-block_0').type,'tile');
  assert.match(panel2.energyPage(),/test_load/);
  panel2.energyPeriod='month';panel2.energyPage();assert.equal(panel2.desired.get('watts-month').hours_to_show,720);
  const sparse=Object.assign(Object.create(panel.prototype),{h:{states:{}},c:{},m:await genWith({},{states:{}}),desired:new Map(),events:[],today:p.today});
  for(const page of ['home','energy2','weather2','garage2','security']){
    sparse.page=page;assert.doesNotMatch(sparse.body(),/NaN|undefined/);
  }
  Object.assign(editor,{c:JSON.parse(JSON.stringify(next)),h:current,lang:'de'});
  for(const page of ['wizard','design2','scenes','energy2','weather2','garage2','blocks','rules','backup']){
    editor.page=page;const html=editor.content();assert.ok(html.length);assert.doesNotMatch(html,/NaN|undefined/);
  }
  // Existing dashboards must keep their original surfaces unless explicitly enabled.
  editor.page='design2';
  const flag='enhanced_glass';
  const checked=()=>/data-field="enhanced_glass"\s+checked/.test(editor.content());
  const setGlass=value=>editor.input({dataset:{field:flag},type:'checkbox',checked:value,hasAttribute:()=>false});
  assert.match(editor.content(),/data-field="enhanced_glass"/);
  assert.equal(checked(),false);
  assert.equal(util.translateText('Verstärkter Glaseffekt','en'),'Enhanced Glass');
  const classes=new Set();
  const view=Object.assign(Object.create(panel.prototype),{page:'home',q:()=>({style:{}}),shell:{
    classList:{toggle:(key,yes)=>yes?classes.add(key):classes.delete(key)},dataset:{},style:{setProperty(){}}
  }});
  function verifyGlass(config,expected){
    view.c=JSON.parse(JSON.stringify(config));view.applyDesign();
    assert.equal(classes.has('enhanced-glass'),expected);
  }
  verifyGlass({},false);
  verifyGlass({opacity:55,enhanced_glass:'false'},false);
  setGlass(true);assert.ok(checked());verifyGlass(editor.c,true);
  setGlass(false);assert.ok(!checked());verifyGlass(editor.c,false);
  setGlass(true);await editor.action('resetDesign');
  assert.equal(editor.c[flag],undefined);verifyGlass(editor.c,false);
  // Shared and room cards use separate configurations and layout order.
  for(const days of [-1,2.4,366])assert.throws(()=>util.validateConfig({...next,calendar_days:days}));
  for(const blocks of [{},[null],[{config:{type:'custom:heem-panel'}}],[{config:{type:'custom:'}}]])
    assert.throws(()=>util.validateConfig({...next,rooms:[{name:'Deck',blocks}]}));
  const homeBefore=JSON.stringify(editor.c.blocks);
  editor.room=0;editor.page='room';
  assert.match(editor.content(),/pickMower/);assert.match(editor.content(),/newBlock/);
  await editor.action('newBlock');
  assert.equal(editor.page,'catalog');assert.match(editor.content(),/pickTab:entity/);
  assert.equal(editor.c.rooms[0].blocks?.length||0,0);
  editor.pickCards=[{type:'tile',stub:{type:'tile',entity:'light.test'}}];
  await editor.action('pickType:0');
  assert.equal(editor.page,'block');
  editor.q=()=>({value:'{"type":"custom:rain-chart","entity":"sensor.test_grid"}'});
  await editor.action('applyCard');
  assert.equal(editor.c.rooms[0].blocks[0].config.type,'custom:rain-chart');
  await editor.action('back');assert.equal(editor.page,'room');
  await editor.action('newBlock');editor.pickCards=[{type:'tile',stub:{type:'tile',entity:'light.test'}}];
  await editor.action('pickType:0');await editor.action('back');await editor.action('cardUp:1');
  assert.equal(editor.c.rooms[0].blocks[0].config.type,'tile');
  await editor.action('block:0');await editor.action('delBlock');
  assert.equal(editor.page,'room');assert.equal(editor.c.rooms[0].blocks.length,1);
  assert.equal(JSON.stringify(editor.c.blocks),homeBefore);
  const garden={name:'Garden',entities:{'lawn_mower.test':'Mower'},blocks:editor.c.rooms[0].blocks};
  const mconfig={...next,rooms:[garden,{name:'Second',entities:{},blocks:[{config:{type:'calendar',entities:['calendar.test']}}]}]};
  const testView=Object.assign(Object.create(panel.prototype),{h:current,c:mconfig,m:await genWith(mconfig,current),today:p.today,desired:new Map(),page:'r0',lang:'en'});
  assert.ok(testView.m.agendaSources.includes('calendar.test'));
  assert.ok(roomControls(garden,current).includes('lawn_mower.test'));
  assert.match(testView.body(),/room-r0-0/);assert.match(testView.body(),/Mähroboter/);
  assert.equal(testView.desired.get('room-r0-0').type,'custom:rain-chart');
  testView.m.rooms[0].manual_order=true;assert.match(testView.body(),/room-r0-0/);
  testView.page='r1';assert.equal(testView.body(),'');
  testView.calendarRows=[{day:p.today()+1,id:'calendar.test',until:Infinity}];
  assert.match(testView.body(),/room-r1-0/);
  testView.page='r0';
  // Card discovery, device stubs and entity-first selection, without HA connections.
  const gallery=vm.runInNewContext('({registeredCards,filterCards,cardDefaults,countsFor,countLabel,viewKey})',context);
  context.window.customCards=[{type:'bavariandata-card',name:'BavarianData Card',description:'BMW CarData',preview:true},
    {type:'custom:bavariandata-card'},{type:'heem-panel'}];
  registry.set('bavariandata-card',class {static getStubConfig(){return {device:'vehicle_test'}}});
  const all=gallery.registeredCards(current);
  const hits=gallery.filterCards(all,'bmW',[],'');
  assert.equal(all.filter(c=>c.custom).length,1);assert.equal(hits[0].name,'BavarianData Card');
  assert.equal(gallery.filterCards(all,'',[],'cover.test')[0].type,'tile');
  assert.equal(gallery.filterCards(all,'',['tile'],'light.test')[0].type,'tile');
  assert.equal(gallery.filterCards(all,'thermostat',[],'light.test').length,0);
  assert.equal((await gallery.cardDefaults(hits[0],current,'',[])).device,'vehicle_test');
  assert.equal((await gallery.cardDefaults(all.find(c=>c.type==='tile'),current,'light.test',[])).entity,'light.test');
  const metrics={states:{'light.one':{state:'on'},'light.two':{state:'unavailable'},'light.group':{state:'on',attributes:{entity_id:['light.one','light.two']}},
    'cover.test':{state:'open',attributes:{device_class:'blind'}},'binary_sensor.patio':{state:'on',attributes:{device_class:'door'}}}};
  const counted=gallery.countsFor([...Object.keys(metrics.states),'light.one'],metrics,{openings:[]});
  assert.equal(gallery.countLabel('lights',counted.lights,'en'),'1 light on *');
  assert.equal(counted.lights.total,2);assert.equal(counted.contacts.ids.length,1);assert.equal(counted.covers.ids.length,1);
  editor.q=()=>null;editor.page='views';
  await editor.action('newView');
  const fieldInput=(field,value)=>editor.input({dataset:{field},type:'text',value,hasAttribute:()=>false});
  fieldInput('viewTitle','Vehicles');fieldInput('viewColumns','2');
  await editor.action('newBlock');editor.pickCards=hits;editor.catalogIDs=[];
  await editor.action('cardStar:0');assert.ok(editor.starTypes.includes(hits[0].type));
  await editor.action('pickType:0');await editor.action('back');assert.equal(editor.page,'view');
  const vehicleView=editor.c.custom_views[0];
  assert.equal(vehicleView.blocks[0].config.device,'vehicle_test');
  assert.equal(vehicleView.title,'Vehicles');assert.equal(vehicleView.columns,'2');
  await editor.action('back');await editor.action('newView');await editor.action('back');await editor.action('viewUp:1');
  assert.equal(editor.c.custom_views[1],vehicleView);
  await editor.action('page:blocks');await editor.action('newBlock');
  assert.ok(editor.starTypes.includes(hits[0].type));await editor.action('back');
  assert.equal(editor.page,'blocks');assert.equal(JSON.stringify(editor.c.blocks),homeBefore);
  const linked=gallery.viewKey(vehicleView);
  testView.c.custom_views=editor.c.custom_views;testView.page=linked;
  assert.match(testView.body(),/cols-2/);
  assert.equal(testView.desired.get(linked+'-0').type,'custom:bavariandata-card');
  assert.throws(()=>util.validateConfig({...next,custom_views:[vehicleView,vehicleView]}));
  editor.page='controls';editor.content();
  const firstBtn=editor.items[0][0];
  fieldInput('tap0',linked);fieldInput('label0','Cars');fieldInput('color0','#456abc');
  const shortcut=testView.quickControl(editor.c.rooms[0],firstBtn);
  assert.ok(shortcut.includes('go:'+linked));assert.match(shortcut,/>Cars</);assert.match(shortcut,/#456abc/);
  await editor.action('clearTint:0');assert.equal(editor.c.rooms[0].control_options[firstBtn].color,undefined);
  context.window.confirm=()=>true;
  await editor.action('editView:1');await editor.action('removeView');
  assert.equal(editor.c.rooms[0].control_options[firstBtn].tap,'info');
  assert.equal(JSON.stringify(editor.c.blocks),homeBefore);
  testView.page='r0';
  for(const [status,tone] of Object.entries({docked:'',idle:'',mowing:'running',paused:'moving',returning:'open',error:'alert',unavailable:''})){
    addState('lawn_mower.test',status,{supported_features:5,battery_level:79});
    assert.equal(testView.roomStatus('lawn_mower.test'),tone);
    assert.equal(testView.body().includes('79 %'),status!=='unavailable');
    assert.match(testView.quickControl(garden,'lawn_mower.test'),/info:lawn_mower.test/);
  }
  addState('lawn_mower.test','docked',{supported_features:5});
  context.window.confirm=()=>false;panel2.deviceId='lawn_mower.test';
  await panel2.deviceAction('start_mowing');assert.equal(calls.length,startCalls);
  panel2.draft=util.layoutFor(next,{hidden:['summary','people']});
  assert.deepEqual([...panel2.draft.hidden],['people']);
  panel2.moveItem('favorites',0,1);assert.equal(panel2.ordered('favorites')[0],'fan.clean');
  panel2.localKey='heem.test';await panel2.builderAction('saveLayout');
  assert.equal(JSON.parse(local.get('heem.test')).layout.items.favorites[0],'fan.clean');
  assert.equal(calls.length,startCalls,'Render, edit and save must not call device services');
  panel2.deviceId='cover.test';context.window.confirm=()=>false;
  await panel2.deviceAction('close_cover');assert.equal(calls.length,startCalls);
  context.window.confirm=()=>true;
  await panel2.deviceAction('position','105');assert.equal(calls.at(-1)[2].position,100);
  panel2.deviceId='media_player.screen';
  await panel2.deviceAction('volume','35');assert.equal(calls.at(-1)[2].volume_level,.35);
  await panel2.deviceAction('remote','LEFT');assert.equal(calls.at(-1)[2].entity_id,'remote.screen');
  current.connected=false;const offline=calls.length;
  await panel2.deviceAction('volume','90');assert.equal(calls.length,offline);
  current.connected=true;let forecastCallback,stopped=false;
  current.connection={subscribeMessage:async cb=>{forecastCallback=cb;return ()=>{stopped=true}}};
  panel2.page='weather2';panel2.watchWeather();await Promise.resolve();
  forecastCallback({forecast:[{datetime:new Date(Date.now()+3600000).toISOString(),precipitation_probability:80}]});
  assert.ok(panel2.rainSoon());panel2.stopWeather();await Promise.resolve();assert.ok(stopped);
  forecastCallback({forecast:[{}]});assert.equal(panel2.forecast.length,0);

  // RC4. Resolve only configured destinations and visible search results.
  const plus=vm.runInNewContext('({dockFor,findThings,matchesCard,screenSize})',context);
  assert.deepEqual(Object.keys(plus.dockFor({})),['home','rooms','waste','more','alerts']);
  assert.deepEqual(Object.keys(plus.dockFor({dock0:'garage2',dock1:'garage2',dock2:'',dock4:'bogus'})),['garage2','more']);
  assert.deepEqual([395,800,1440].map(plus.screenSize),['phone','tablet','desktop']);
  const isolated={...current,user:{is_admin:false}};
  assert.equal(plus.findThings(isolated,next,built,'').some(x=>x.action.startsWith('config:')),false);
  assert.equal(plus.findThings(current,{...next,exclude:['light.test']},built,'light.test').some(x=>x.action==='info:light.test'),false);
  assert.equal(plus.matchesCard({when:'sensor.test_load',compare:'above',threshold:'250'},current),true);
  assert.equal(plus.matchesCard({when:'sensor.test_load',compare:'above',threshold:'350'},current),false);
  assert.equal(plus.matchesCard({when:'sensor.absent',compare:'different',threshold:'on'},current),false);
  const localEditor=Object.assign(Object.create(Editor.prototype),{c:JSON.parse(JSON.stringify(next)),h:current,page:'dock',q:()=>null,render(){this.content()},changed(){}});
  assert.match(localEditor.content(),/dock4/);
  localEditor.input({dataset:{field:'dock1'},value:'',hasAttribute:()=>false});
  assert.ok(!Object.hasOwn(plus.dockFor(localEditor.c),'rooms'));
  await localEditor.action('newView');await localEditor.action('newBlock');
  localEditor.pickCards=[{type:'tile',stub:{type:'tile',entity:'light.test'}}];
  await localEditor.action('pickType:0');await localEditor.action('duplicateCard');
  context.window.prompt=()=> 'Test template';await localEditor.action('saveTemplate');
  assert.equal(localEditor.c.templates[0].config.entity,'light.test');
  await localEditor.action('duplicateView');
  const cloned=localEditor.c.custom_views[1];
  assert.notEqual(cloned.id,localEditor.c.custom_views[0].id);
  await localEditor.action('newBlock');await localEditor.action('template:0');
  assert.equal(cloned.blocks.length,3);assert.equal(localEditor.c.custom_views[0].blocks.length,2);
  assert.notEqual(cloned.blocks[2].config,localEditor.c.templates[0].config);
  assert.throws(()=>util.validateConfig({...next,templates:[{config:{type:'custom:heem-panel'}}]}));
  const sizePanel=Object.assign(Object.create(panel.prototype),{h:current,c:localEditor.c,m:built,personal:{},localKey:'layoutTest',page:gallery.viewKey(cloned),desired:new Map(),dialog:{close(){}},go(page){this.page=page},paint(){},toast(){},clientWidth:1024});
  await sizePanel.startLayout(false);assert.equal(sizePanel.draft.order.length,3);
  assert.match(sizePanel.body(),/data-resize/);
  await sizePanel.builderAction('lower','0');assert.equal(sizePanel.draft.order[0],'block_1');
  sizePanel.restoreStep(false);assert.equal(sizePanel.draft.order[0],'block_0');
  sizePanel.restoreStep(true);assert.equal(sizePanel.draft.order[0],'block_1');
  await sizePanel.builderAction('width','0');await sizePanel.builderAction('saveLayout');
  assert.match(sizePanel.body(),/fullWidth/);
  sizePanel.clientWidth=380;assert.doesNotMatch(sizePanel.body(),/fullWidth/);
  const lightStates={'light.a':{state:'on',attributes:{}},'light.b':{state:'off',attributes:{}}};
  const sent=[];
  const groupPanel=Object.assign(Object.create(panel.prototype),{m:{rooms:[{entities:lightStates}],names:{},openings:[],doors:[]},h:{states:lightStates},c:{},show(){},dialog:{close(){}},toast(){},send(id,op){sent.push([id,op]);return true}});
  await groupPanel.bulk('r0','lights',false);assert.equal(sent.length,0);
  lightStates['light.b'].state='on';
  await groupPanel.bulk('r0','lights',true);
  assert.deepEqual(sent,[['light.a','turn_off']]);
  await groupPanel.bulk('r0','lights',true);assert.equal(sent.length,1);
  const allBtns=Array.from({length:9},(_,i)=>'light.button'+i);
  assert.equal(roomControls({controls:allBtns,entities:Object.fromEntries(allBtns.map(id=>[id,id]))},current).length,8);
  const conditional={...next,washer:'switch.sprinkler',washer_state:'on',power_limit:100,link_power:'sensor.test_load'};
  const alertPanel=Object.assign(Object.create(panel.prototype),{c:conditional,h:current,m:await genWith(conditional,current),events:[],today:p.today});
  for(const name of ['power','washer'])assert.ok(alertPanel.suggestions().includes('dismiss:'+name));
  const battery=alertPanel.countGroups('home').battery;
  assert.ok(battery.ids.includes('sensor.test_battery'));
  assert.ok(gallery.countLabel('battery',battery,'en').includes('low batter'));

  const resizeTools=vm.runInNewContext('({heightStyle,layoutFor})',context);
  assert.equal(resizeTools.heightStyle({heights:{summary:250}},'summary'),' style="min-height:250px"');
  assert.equal(resizeTools.heightStyle({heights:{summary:'bad'}},'summary'),'');
  assert.equal(resizeTools.layoutFor({heights:{rooms:210}},{heights:{rooms:300}}).heights.rooms,300);
  sizePanel.clientWidth=1024;await sizePanel.startLayout(false);
  sizePanel.draft.heights.block_1=270;await sizePanel.builderAction('fit','0');
  assert.equal(sizePanel.draft.heights.block_1,undefined);
  sizePanel.restoreStep(false);assert.equal(sizePanel.draft.heights.block_1,270);
  await sizePanel.builderAction('cancelLayout');

  const dual={when:'sensor.test_load',compare:'above',threshold:'250',conditions:[{when:'sensor.test_load',compare:'below',threshold:'200'}]};
  assert.equal(plus.matchesCard(dual,current),false);
  dual.matchMode='any';assert.equal(plus.matchesCard(dual,current),true);
  assert.equal(plus.matchesCard(dual,current,['sensor.test_load']),false);
  await localEditor.action('addRule');assert.equal(cloned.blocks[2].conditions.length,1);
  await localEditor.action('removeRule:1');assert.equal(cloned.blocks[2].conditions.length,0);
  assert.ok(groupPanel.searchToggle('info:light.b','Lamp').includes('quickSearch:light.b:turn_off'));
  assert.equal(groupPanel.searchToggle('info:cover.test','Garage'),'');

  const tablet=vm.runInNewContext('({quietHours,personalDock})',context);
  const clockProfile={nightMode:'clock',nightFrom:'22',nightTo:'7'};
  assert.equal(tablet.quietHours(22,clockProfile,false),true);
  assert.equal(tablet.quietHours(4,clockProfile,false),true);
  assert.equal(tablet.quietHours(7,clockProfile,true),false);
  assert.equal(tablet.quietHours(13,{},true),true);
  assert.deepEqual(Object.keys(tablet.personalDock({},{shortcut0:'garage2',shortcut2:'hide'})),['garage2','rooms','more','alerts']);
  assert.ok(tablet.personalDock({},{shortcut0:'view_deleted'}).home);

  const premium=vm.runInNewContext('({wattsOf,serviceDistance,temperatureStep})',context);
  assert.equal(premium.wattsOf(current.states['sensor.test_grid']),2000);
  assert.equal(premium.wattsOf({state:'123',attributes:{unit_of_measurement:'kWh'}}),null);
  const testThermo={state:'heat',attributes:{temperature:22,max_temp:22,target_temp_step:0.5}};
  assert.equal(premium.temperatureStep(testThermo,1),null);
  assert.equal(premium.temperatureStep(testThermo,-1),21.5);
  assert.equal(premium.temperatureStep({...testThermo,state:'off'},-1),null);
  assert.match(panel2.powerOverview(),/Import/);
  const serviceCar={odometer:'sensor.distance',serviceAt:'20500',noticeAt:'500'};
  const tracker={states:{'sensor.distance':{state:'20100',attributes:{unit_of_measurement:'km'}}}};
  assert.equal(premium.serviceDistance(serviceCar,tracker).remaining,400);
  assert.equal(premium.serviceDistance(serviceCar,tracker).near,true);
  tracker.states['sensor.distance'].state='unavailable';
  assert.equal(premium.serviceDistance(serviceCar,tracker),null);

  const bubbleRoom={name:'Room & <test>',floor:'1. Floor',entities:{'light.a':'Lamp','cover.shade':'Blind','binary_sensor.window':'Window','media_player.tv':'TV'}};
  const bh={states:{...lightStates,'cover.shade':{state:'open',attributes:{device_class:'blind'}},'binary_sensor.window':{state:'on',attributes:{device_class:'window'}},'media_player.tv':{state:'playing',attributes:{}}},config:{unit_system:{temperature:'°C'}}};
  const bp=Object.assign(Object.create(panel.prototype),{page:'rooms',c:{},lang:'en',h:bh,shell:{dataset:{style:'bubble'}},m:{rooms:[bubbleRoom],names:bubbleRoom.entities,openings:['binary_sensor.window'],alarms:[],doors:[],lights:['light.a'],calendars:{},climate:[]},pending:new Set()});
  const grid=bp.floorCards();
  assert.match(grid,/go:r0/);
  assert.match(grid,/Room &amp; &lt;test&gt;/);
  assert.doesNotMatch(grid,/countBar compact/);
  for(const key of ['lit','open','alert','media'])assert.ok(grid.includes('data-room-state="'+key+'"'),key);
  assert.match(bp.body(),/count:home:lights/);
  assert.match(bp.summary(),/count:home:covers/);
  bp.c.counts_grid=true;
  assert.match(bp.floorCards(),/countBar compact/);
  bp.c.counts_home=false;
  assert.doesNotMatch(bp.body(),/count:home:/);
  const grouped=Object.assign(Object.create(panel.prototype),{h:bh,m:{...bp.m,rooms:[bubbleRoom],watch:Object.keys(bubbleRoom.entities)},c:{},lang:'en',shell:{dataset:{style:'bubble'}},page:'r0',dialog:{open:false},pending:new Set()});
  const sentRoom=[];
  grouped.send=(...args)=>sentRoom.push(args);
  bh.states['cover.shade'].attributes.supported_features=11;
  bh.states['media_player.tv'].attributes.supported_features=9;
  bh.states['climate.radiator']={state:'heat',attributes:{temperature:20,target_temp_step:0.5,supported_features:1}};
  bubbleRoom.entities['climate.radiator']='Radiator';
  grouped.m.watch.push('climate.radiator');
  for(const html of [grouped.body()]){
    assert.deepEqual(Array.from(html.matchAll(/data-category="(\w+)"/g),x=>x[1]),['security','heating','lights','media']);
    assert.match(html,/roomCmd:cover.shade:stop_cover/);
    assert.doesNotMatch(html,/roomCmd:media_player.tv:media_next_track/);
    assert.equal(html.split('toggle:light.a').length,2);
  }
  await grouped.roomCommand('cover.shade','open_cover');
  await grouped.roomCommand('cover.shade','stop_cover');
  await grouped.roomCommand('climate.radiator','raise');
  await grouped.roomCommand('media_player.tv','volume_mute');
  assert.equal(sentRoom[0][3],true);
  assert.equal(sentRoom[1][3],false);
  assert.equal(sentRoom[2][2].temperature,20.5);
  assert.equal(sentRoom[3][2].is_volume_muted,true);
  await grouped.roomCommand('media_player.tv','media_next_track');
  await grouped.roomCommand('cover.other','open_cover');
  grouped.page='home';
  await grouped.roomCommand('cover.shade','open_cover');
  assert.equal(sentRoom.length,4);
  grouped.dialog={open:true,classList:{contains:k=>k==='bubbleSheet'}};
  // Room commands are rejected outside an active full-page room.
  await grouped.roomCommand('cover.shade','close_cover');
  assert.equal(sentRoom.length,4);
  bh.connected=false;
  await grouped.roomCommand('cover.shade','open_cover');
  assert.equal(sentRoom.length,4);
  const fourIds=['camera.porch','camera.patio','camera.garden','camera.yard'];
  const cams=Object.assign(Object.create(panel.prototype),{c:{camera_view:'live'},personal:{},localLayout:()=>({}),desired:new Map(),h:{states:{}},m:{cameras:{}}});
  for(const id of fourIds){cams.m.cameras[id]=id;cams.h.states[id]={state:'idle',attributes:{}}}
  const feeds=cams.cameras(true);
  assert.equal((feeds.match(/class="feed"/g)||[]).length,4);
  assert.deepEqual([...cams.desired.keys()],fourIds);
  assert.equal(cams.desired.get('camera.yard').camera_view,'live');
  cams.h.states['camera.patio'].state='unavailable';cams.desired.clear();
  assert.match(cams.cameras(),/video-off-outline/);
  assert.equal(cams.desired.size,3);
  assert.ok(cams.desired.has('camera.yard'));

  bh.connected=true;
  const e11=Object.assign(Object.create(Editor.prototype),{h:bh,c:{type:'custom:heem',discover:false,rooms:[structuredClone(bubbleRoom),{name:'Next',entities:{}}]},lang:'en',room:0,page:'room',render(){this.content()},q:()=>null,changed(){}});
  await e11.action('categories');
  e11.move(2,0);
  assert.equal(e11.c.rooms[0].room_categories.order[0],'lights');
  assert.equal(e11.c.rooms[1].room_categories,undefined);
  e11.q=s=>s==='[data-cat-name]'?{value:'Desk & <test>',focus(){}}:null;
  await e11.action('addCategory');
  const assign11=(id,value)=>e11.input({dataset:{catId:String(e11.categoryIds.indexOf(id))},value});
  assign11('light.a','custom_1');
  assign11('cover.shade','hidden');
  const markup11=()=>grouped.roomCategories(e11.c.rooms[0]);
  assert.match(markup11(),/Desk &amp; &lt;test&gt;/);
  assert.doesNotMatch(markup11(),/cover.shade|data-category="lights"/);
  assign11('light.a','');
  assert.match(markup11(),/data-category="lights"/);
  assert.ok(markup11().indexOf('data-category="lights"')<markup11().indexOf('data-category="security"'));
  context.window.confirm=()=>true;
  await e11.action('resetCategories');
  assert.equal(e11.c.rooms[0].room_categories,undefined);
  const levels=[],label11={};
  bh.states['light.a']={state:'on',attributes:{brightness:123}};
  const dim11=Object.assign(Object.create(panel.prototype),{h:bh,pending:new Set(),stopHold(){clearTimeout(this.hold)},paint(){},brightness:(id,pct)=>levels.push(pct)});
  const tile11={dataset:{do:'toggle:light.a'},isConnected:true,style:{setProperty(){}},classList:{contains:k=>k==='tile',add(){}},querySelector:k=>k==='.track'?{}:label11,getBoundingClientRect:()=>({left:10,width:200}),setPointerCapture(){}};
  const point11=(clientX,clientY=12,type='pointerup')=>({clientX,clientY,type,button:0,target:{closest:()=>tile11},pointerId:22});
  dim11.beginLight(point11(18));dim11.gesture.started-=1000;dim11.moveLight(point11(60));
  assert.equal(label11.textContent,'25 %');
  dim11.endLight(point11(170));
  dim11.beginLight(point11(20));dim11.moveLight(point11(30,90));dim11.endLight(point11(120,95));
  dim11.beginLight(point11(20));dim11.moveLight(point11(130));dim11.endLight(point11(150,12,'pointercancel'));
  bh.states['light.a'].state='off';
  dim11.beginLight(point11(20));dim11.endLight(point11(150));
  assert.deepEqual(levels,[80]);

  // Browser profiles belong to one user and dashboard. Switching designs never writes the shared strategy.
  const profileConfig={title:'RC12 test',default_theme:'bubble'};
  const newBrowser=(user='case1')=>{
    const mock=Object.assign(Object.create(panel.prototype),{c:profileConfig,h:{user:{id:user},states:{}},m:{watch:[]},
      shell:{dataset:{},classList:{toggle(){}}},q:()=>({value:''}),dialog:{close(){}},wakeLock(){},touchWall(){},go(){},wallTick(){}});
    mock.prefs();return mock;
  };
  const saveDesign=async (mock,design)=>{
    mock.dialog.querySelectorAll=()=>[{dataset:{personal:'design'},value:design}];
    await mock.wallAction('saveProfile');
    assert.equal(mock.theme,design||profileConfig.default_theme);
  };
  context.window.location={pathname:'/dashboard-a/home'};
  const phone12=newBrowser();
  assert.equal(phone12.theme,'bubble');
  for(const name of ['flow','glass','classic','bubble']){
    await saveDesign(phone12,name);
    assert.equal(newBrowser().theme,name);
    assert.equal(newBrowser('case2').theme,'bubble');
    assert.equal(profileConfig.default_theme,'bubble');
  }
  phone12.theme='glass';phone12.save();
  const oldStore=context.localStorage,otherStore=new Map();
  context.localStorage={getItem:k=>otherStore.get(k)??null,setItem:(k,v)=>otherStore.set(k,v)};
  assert.equal(newBrowser().theme,'bubble');
  await saveDesign(newBrowser(),'flow');
  assert.equal(newBrowser().theme,'flow');
  context.localStorage=oldStore;
  assert.equal(newBrowser().theme,'glass');
  context.window.location.pathname='/dashboard-b/home';
  assert.equal(newBrowser().theme,'bubble');
  context.window.location.pathname='/dashboard-a/rooms';
  profileConfig.default_theme='classic';
  assert.equal(newBrowser().theme,'glass');
  await saveDesign(phone12,'');
  assert.equal(newBrowser().theme,'classic');
  const scheduled12=newBrowser();
  scheduled12.personal={dayTheme:'flow',nightTheme:'glass'};
  scheduled12.h.states['sun.sun']={attributes:{elevation:22}};
  scheduled12.backdrop();assert.equal(scheduled12.shell.dataset.style,'flow');
  scheduled12.h.states['sun.sun'].attributes.elevation=-25;
  scheduled12.backdrop();assert.equal(scheduled12.shell.dataset.style,'glass');
  for(const skin of ['flow','glass']){
    grouped.shell.dataset.style=skin;
    assert.equal(grouped.bubble,true);
    assert.match(grouped.roomCategories(bubbleRoom),/data-category="lights"/);
    assert.equal(grouped.landscape(),'');
    grouped.m.weather='weather.sample';
    grouped.h.states['weather.sample']={state:'sunny',attributes:{temperature:19}};
    assert.match(grouped.landscape(),/19°/);
    assert.equal(grouped.landscape().includes('<svg'),skin==='flow');
    delete grouped.h.states['weather.sample'];
  }
  scheduled12.m.watch=['media_player.sample'];
  scheduled12.m.names={};
  scheduled12.h.states['media_player.sample']={state:'playing',attributes:{friendly_name:'Test',media_title:'<example>',supported_features:1}};
  assert.match(scheduled12.miniPlayer(),/text|&lt;example&gt;/);
  assert.match(scheduled12.miniPlayer(),/mini:media_player.sample:media_pause/);
  assert.doesNotMatch(scheduled12.miniPlayer(),/media_next_track/);
  scheduled12.personal.player='0';
  assert.equal(scheduled12.miniPlayer(),'');


  // Flow mode is local and never replaces the other designs' background.
  const fp=newBrowser('flow13');
  fp.theme='flow';fp.mode='dusk';fp.save();
  fp.h.states['sun.sun']={attributes:{elevation:-20}};
  fp.backdrop();
  assert.equal(fp.shell.dataset.flow,'day');
  fp.paint=()=>fp.backdrop();fp.menu=()=>{};fp.dialog.querySelector=()=>null;
  await fp.act('flowMode:night');
  assert.equal(newBrowser('flow13').flowMode,'night');
  assert.equal(newBrowser('other13').flowMode,'day');
  for(const name of ['classic','bubble','glass']){
    fp.theme=name;fp.backdrop();
    assert.equal(fp.shell.dataset.flow,undefined);
    assert.equal(fp.shell.dataset.tone,'dusk');
  }
  fp.theme='flow';fp.backdrop();
  assert.equal(fp.shell.dataset.flow,'night');
  await fp.act('flowMode:auto');
  assert.equal(fp.shell.dataset.flow,'night');
  fp.h.states['sun.sun'].attributes.elevation=25;
  fp.backdrop();assert.equal(fp.shell.dataset.flow,'day');
  fp.personal.nightMode='clock';
  const hr=new Date().getHours();
  fp.personal.nightFrom=String(hr);fp.personal.nightTo=String((hr+1)%24);
  fp.backdrop();assert.equal(fp.shell.dataset.flow,'night');
  await fp.act('flowMode:day');
  assert.equal(fp.shell.dataset.flow,'day');
  assert.equal(fp.mode,'dusk');

  // RC14 presets are local. Automatic icons reflect live devices, manual choices keep order.
  await fp.act('flowLayout:list');
  assert.equal(fp.shell.dataset.rooms,'list');
  assert.equal(newBrowser('flow13').flowLayout,'list');
  assert.equal(newBrowser('other13').flowLayout,'tiles');
  await fp.act('flowLayout:unknown');
  assert.equal(fp.flowLayout,'list');
  fp.theme='glass';fp.backdrop();assert.equal(fp.shell.dataset.rooms,undefined);
  const local14={...bubbleRoom,entities:{...bubbleRoom.entities,'light.b':'Lamp B','switch.b':'Outlet'}};
  const calls14=[];
  const h14={...bh,states:{...bh.states,'light.a':{state:'off',attributes:{}},'light.b':{state:'on',attributes:{}},'switch.b':{state:'on',attributes:{}}},callService:async(...a)=>calls14.push(a)};
  const ui14=Object.assign(Object.create(panel.prototype),{c:{},lang:'en',pending:new Set(),shell:{dataset:{style:'flow'}},h:h14,m:{...bp.m,lights:['light.a','light.b'],rooms:[local14]}});
  assert.deepEqual([...ui14.flowControls(local14)],['binary_sensor.window','light.b','cover.shade']);
  assert.match(ui14.floorCards(),/toggle:light.b/);
  assert.match(ui14.floorCards(),/info:binary_sensor.window/);
  for(const id of ['light.b','binary_sensor.window','cover.shade','media_player.tv'])h14.states[id]={state:'unavailable',attributes:{}};
  assert.deepEqual([...ui14.flowControls(local14)],['switch.b']);
  await ui14.act('toggle:switch.b');
  assert.equal(calls14.length,1);assert.equal(calls14[0][1],'turn_off');
  assert.equal(calls14[0][2].entity_id,'switch.b');
  local14.controls=['light.a','switch.b','light.b','binary_sensor.window'];
  local14.control_options={'light.a':{visibility:'active'},'switch.b':{visibility:'hidden'},'light.b':{tap:'info',icon:'mdi:star',color:'#b26317'}};
  assert.deepEqual([...ui14.flowControls(local14)],['light.b','binary_sensor.window']);
  assert.match(ui14.floorCards(),/mdi:star/);
  assert.match(ui14.floorCards(),/info:light.b/);
  h14.states['light.a'].state='on';
  assert.equal(ui14.flowControls(local14)[0],'light.a');
  ui14.shell.dataset.style='bubble';
  assert.match(ui14.floorCards(),/toggle:switch.b/);
  // RC15 uses a separate ordinary HA automation per recipient and sensor.
  const a15=vm.runInNewContext('({rules15,key15,phones15,build15,read15,endpoint15})',context);
  const phone='mobile_app_pixel',other='mobile_app_ipad',sid='binary_sensor.porch';
  const options15={from:'off',to:'on',delay:90,quiet:true,start:'22:30',end:'06:00'};
  const key15=a15.key15(phone,sid),rule15=a15.build15(phone,sid,options15);
  assert.notEqual(key15,a15.key15(other,sid));
  assert.notEqual(key15,a15.key15(phone,'sensor.porch'));
  assert.equal(rule15.actions[0].action,'notify.mobile_app_pixel');
  assert.equal(rule15.triggers[0].for.seconds,90);
  assert.equal(rule15.triggers[0].to,null);
  assert.equal(rule15.conditions[1].conditions[0].before,'06:00:00');
  const instant15=a15.build15(phone,sid,{...options15,delay:0,quiet:false});
  assert.equal(instant15.conditions.length,1);
  assert.ok(!instant15.triggers[0].for);
  for(const opt of [{from:'{{ malicious }}'},{to:'off'},{delay:-1},{delay:1.2},{delay:86401},{start:'06:00'}])assert.throws(()=>a15.build15(phone,sid,{...options15,...opt}));
  assert.throws(()=>a15.build15('notify.notify',sid,options15));
  assert.throws(()=>a15.build15(phone,'light.kitchen',options15));
  const remote15={},writes15=[],services15=[];
  const h15={connected:true,user:{is_admin:true,id:'a'},states:{[sid]:state(sid,'off')},services:{notify:{mobile_app_pixel:{},mobile_app_ipad:{},notify:{}}},
    async callApi(method,path,rule){
      const id=path.split('/').pop();
      if(method==='GET'){if(!remote15[id])throw {status_code:404};return structuredClone(remote15[id])}
      assert.equal(method,'POST');writes15.push(id);
      remote15[id]={id,...structuredClone(rule)};
      this.states['automation.'+id]=state('automation.'+id,'on',{id});
    },async callService(d,k,data){
      assert.equal(d,'automation');services15.push([k,data.entity_id]);
      this.states[data.entity_id].state=k==='turn_on'?'on':'off';
    }};
  const vals={...options15},error15={};
  const form15={isConnected:true,querySelectorAll:()=>[],querySelector(k){
    if(k==='.deviceError')return error15;
    const value=vals[k.split('"')[1]];return {value,valueAsNumber:value,checked:value};
  }};
  const p15=Object.assign(Object.create(panel.prototype),{h:h15,localKey:'sample',phone15:phone,dialog:{open:true,close(){this.open=false}},
    toast(t){this.last=t},paint(){},q(k){return k==='.alertForm'&&this.dialog.open?form15:null}});
  const edit15=p15.edit15={id:sid,phone,original:null,key:'sample'};
  await p15.changeAlert(edit15);
  assert.deepEqual(writes15,[key15]);
  assert.equal(a15.rules15(h15,phone).get(sid).state,'on');
  assert.equal(a15.rules15(h15,other).size,0);
  assert.match(p15.alertsPage(),/aria-checked="true"/);
  await p15.changeAlert(edit15,'on');
  assert.equal(services15[0][0],'turn_off');
  await p15.changeAlert(edit15,'off');
  assert.equal(services15[1][0],'turn_on');
  p15.dialog.open=true;
  await p15.changeAlert(edit15);
  assert.match(error15.textContent,/changed/);
  const before15=await a15.read15(h15,phone,sid);
  vals.delay=300;
  await p15.changeAlert(p15.edit15={...edit15,original:before15});
  assert.equal(remote15[key15].triggers[0].for.seconds,300);
  remote15[key15].actions.push({action:'light.turn_on'});
  await assert.rejects(a15.read15(h15,phone,sid),/outside HEEM/);
  await p15.changeAlert(edit15,'on');
  assert.equal(services15.length,2);
  h15.user.is_admin=false;
  await p15.changeAlert(edit15,'on');assert.equal(services15.length,2);
  assert.match(p15.alertsPage(),/administrator/);
  assert.equal(writes15.length,2);
  for(const style of ['classic','bubble','glass','flow']){
    grouped.shell.dataset.style=style;
    assert.match(grouped.floorCards(),/go:r0/);
    assert.doesNotMatch(grouped.floorCards(),/bubbleRoom:/);
  }
  console.log('HEEM checks passed');
})().catch(err=>{console.error(err);process.exitCode=1});
