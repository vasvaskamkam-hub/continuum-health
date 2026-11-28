import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';

// Functional checks for routes, component controls and renderer resource lifetime.
// The WebGL API is mocked: this does not verify pixels or GPU shader compilation.
const strip=s=>s.replace(/^import .+?;\n/gm,'').replace(/^export /gm,'');
const sceneSource=strip(fs.readFileSync(new URL('./dist/scene.js',import.meta.url),'utf8'));
let createdBuffers=0,deletedBuffers=0,uploaded=0,draws=0;
const api={getShaderParameter:()=>true,getProgramParameter:()=>true,getAttribLocation:(_,n)=>n==='p'?0:1,getUniformLocation:()=>({}),createShader:()=>({}),createProgram:()=>({}),createBuffer:()=>({id:++createdBuffers}),deleteBuffer(){deletedBuffers++;},bufferData(_,data){for(const value of data)assert.ok(Number.isFinite(value),'finite geometry');uploaded+=data.length;},uniformMatrix4fv(_,transpose,data){assert.equal(data.length,16);for(const v of data)assert.ok(Number.isFinite(v));},drawArrays(_,first,count){assert.ok(count>0&&Number.isInteger(count));draws++;}};
const gl=new Proxy(api,{get(t,k){if(k in t)return t[k];if(/^[A-Z_0-9]+$/.test(k))return 1;return()=>{};}});
const canvas={width:0,height:0,clientWidth:650,clientHeight:600,getContext:()=>gl,getBoundingClientRect:()=>({width:650,height:600,left:0,top:0}),addEventListener(){},removeEventListener(){}};
const context=vm.createContext({console,requestAnimationFrame:()=>1,cancelAnimationFrame(){},ResizeObserver:class{observe(){}disconnect(){}},devicePixelRatio:1});
vm.runInContext(sceneSource,context);
const run=s=>vm.runInContext(s,context);
for(const id of ['atorvastatin','clopidogrel','metformin']){
  const routes=run(`drugRoutes('${id}')`);
  assert.deepEqual([...new Set(routes.map(p=>p.phase))].sort(),[0,1,2,3,4]);
  for(const r of routes)for(const p of r.points){assert.equal(p.length,3);assert.ok(p.every(Number.isFinite));}
  if(id==='metformin')assert.ok(routes.every(r=>r.color[0]!==.73),'no metabolite colour for metformin');
  if(id==='atorvastatin')assert.ok(!routes.some(r=>r.title.includes('Urinary')),'biliary reference route');
}
context.canvas=canvas;
run("var rendered=createDrugScene(canvas,{autoplay:false,drug:'atorvastatin'})");
assert.ok(uploaded>100000,'substantial anatomical geometry generated');assert.ok(draws>10);
run("rendered.preset('clopidogrel'); rendered.seek(65); rendered.mode('cell'); rendered.camera('side'); rendered.focus('Liver'); rendered.mode('body'); rendered.layer('bones',true); rendered.reset();");
assert.equal(run('rendered.getState().stage'),3);assert.equal(run('rendered.getState().drug'),'clopidogrel');
run('rendered.destroy()');assert.equal(createdBuffers,deletedBuffers,'all geometry buffers released');

// Minimal DOM boundary: test actual component handlers against its renderer API.
const nodes=new Map(),handlers={},sessions=[];let saved=null,changedPatient=null;
function node(key){if(!nodes.has(key))nodes.set(key,{innerHTML:'',textContent:'',style:{},dataset:{},value:'',checked:false,hidden:false,clientWidth:650,clientHeight:600,classList:{toggle(){},remove(){}},setAttribute(){},closest(){return this;}});return nodes.get(key);}
const selectors={
  '[data-pw-stage]':Array.from({length:5},(_,i)=>Object.assign(node('stage'+i),{dataset:{pwStage:String(i)}})),
  '[data-pw-organ]':['Brain','Heart','Liver','Kidneys','Intestine'].map(name=>Object.assign(node('organ'+name),{dataset:{pwOrgan:name}})),
  '[data-pw-view]':['body','cell'].map(v=>Object.assign(node('view'+v),{dataset:{pwView:v}})),
  '[data-pw-tab]':['mechanism','evidence','patient'].map(v=>Object.assign(node('tab'+v),{dataset:{pwTab:v}}))
};
const root={innerHTML:'',querySelector:s=>/^#pw-anchor-(Lungs|Stomach|Bladder)$/.test(s)?null:node(s),querySelectorAll:s=>selectors[s]||[],contains:()=>true,addEventListener(k,f){handlers[k]=f;},removeEventListener(){}};
let mock={playing:true,progress:0,stage:0,mode:'body',drug:'atorvastatin',selected:'Liver'},layers={};
const uiContext=vm.createContext({console,Date,ORGAN_CENTRES:run('ORGAN_CENTRES'),document:{activeElement:null,addEventListener(){},removeEventListener(){}},createDrugScene(c,o){const notify=()=>o.onDraw({...mock,labels:false,centres:{},project:()=>[0,0]});return {getState:()=>({...mock}),select(name){mock.selected=name;},seek(v){mock.progress=Number(v);mock.stage=Math.min(4,Math.floor(v/20));notify();},preset(d){mock.drug=d;mock.progress=0;mock.stage=0;notify();},play(v){mock.playing=v;notify();},speed(v){mock.speed=Number(v);},mode(v){mock.mode=v;notify();},layer(k,v){layers[k]=v;},camera(){},focus(){},reset(){},zoom(){},destroy(){mock.dead=true;}};},root,options:{patient:{id:'CT-2048',name:'Synthetic P.',age:54,country:'Thailand',condition:'Test care',genetic:'Not available'},sessions,onPatientChange(id){changedPatient=id;},onSave(s){saved=s;sessions.push(s);},onToast(){}}});
vm.runInContext(strip(fs.readFileSync(new URL('./dist/pathways.js',import.meta.url),'utf8')),uiContext);
vm.runInContext('var studio=createPathwayStudio(root,options)',uiContext);
const click=dataset=>handlers.click({target:{closest:()=>({dataset})}});
click({pwStage:'3'});assert.equal(mock.stage,3);assert.equal(mock.selected,'Liver');
click({pwView:'cell'});assert.equal(mock.mode,'cell');
click({pw:'play'});assert.equal(mock.playing,false);
handlers.change({target:{id:'pw-drug-select',value:'metformin',dataset:{}}});assert.equal(mock.drug,'metformin');assert.equal(mock.stage,0);
handlers.change({target:{dataset:{pwLayer:'bones'},checked:true}});assert.equal(layers.bones,true);
handlers.input({target:{id:'pw-progress',value:'87'}});assert.equal(mock.stage,4);assert.equal(mock.playing,false);
click({pwTab:'patient'});assert.ok(node('#pw-inspector-content').innerHTML.includes('Not linked'));
click({pw:'save'});assert.equal(saved.compound,'metformin');assert.equal(saved.patientId,'CT-2048');assert.equal(saved.modelVersion,'2.0');assert.ok(saved.source.startsWith('https://dailymed.nlm.nih.gov/'));assert.equal(saved.layers.bones,true);
handlers.change({target:{id:'pw-drug-select',value:'atorvastatin',dataset:{}}});click({pwSession:'0'});assert.equal(mock.drug,'metformin');assert.equal(mock.stage,4);
handlers.change({target:{id:'pw-patient-select',value:'CT-2049',dataset:{}}});assert.equal(changedPatient,'CT-2049');
vm.runInContext('studio.destroy()',uiContext);assert.equal(mock.dead,true);
console.log('PASS: 3 distinct drug pathways; all narrative phases; finite 3D geometry; renderer teardown; stage selection, compound switching, cellular view, playback, layers, scrubbing, patient context, saved exploration and restore.');
