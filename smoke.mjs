import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';

// Exercise application state flows without claiming a browser or GPU test.
const elements=new Map(),events={};
function element(id){if(!elements.has(id))elements.set(id,{id,innerHTML:'',textContent:'',value:'',dataset:{},classList:{toggle(){},add(){},remove(){}},setAttribute(){},focus(){},click(){}});return elements.get(id);}
const document={getElementById:element,querySelector(q){return q==='.notifications'?element('notifications'):null;},querySelectorAll(){return[];},addEventListener(k,fn){events[k]=fn;},createElement(){return {click(){}};}};
element('modal-root').addEventListener=()=>{};
const persisted=new Map();
const context=vm.createContext({document,console,structuredClone,location:{hash:''},localStorage:{getItem:k=>persisted.get(k),setItem:(k,v)=>persisted.set(k,v)},window:{addEventListener(){},scrollTo(){}},setTimeout(){},clearTimeout(){},Date,Blob,URL,FormData:class{constructor(form){this.values=form.values;}*[Symbol.iterator](){yield*Object.entries(this.values);}},createPathwayStudio(root){root.innerHTML='<div>Drug pathway studio</div>'.repeat(20);return {destroy(){}};},DRUG_PATHWAYS:{},createBody(){return {mode(){},select(){},annotations(){},destroy(){}};}});
const source=fs.readFileSync(new URL('./dist/app.js',import.meta.url),'utf8').replace(/^import .+?;\n/gm,'');
vm.runInContext(source,context);
const run=code=>vm.runInContext(code,context);
const submit=(id,values,dataset={})=>events.submit({preventDefault(){},target:{id,values,dataset}});
for(const page of ['overview','patients','treatments','body','lab','followup','evidence']){run(`navigate('${page}')`);assert.ok(element('main').innerHTML.length>300,page+' renders');}
submit('patient-form',{name:'Test patient (synthetic)',age:'45',sex:'Not specified',country:'Singapore',condition:'Test care',organ:'Heart',genetic:'Not available',history:'Fictional history',bp:'120 / 80',pulse:'70',consent:'on'});
assert.equal(run('patient().type'),'International');assert.equal(run('patient().pulse'),70);assert.equal(run('patient().history'),'Fictional history');
submit('treatment-form',{name:'Fictional device',kind:'Therapeutic technology',organ:'Heart',dose:'Protocol level 1',start:'2026-11-28',duration:'Twice weekly for 8 weeks'});
assert.equal(run('patient().treatment'),'Fictional device');assert.equal(run('state.treatments.length'),1);
submit('observation-form',{week:'2',score:'47',source:'Patient',organ:'Lungs',note:'Synthetic breathlessness note'});
assert.equal(run('patient().obs.length'),2);assert.equal(run('state.activity.at(-1).organ'),'Lungs');
element('intensity').value='100';element('adherence').value='85';element('horizon').value='12';submit('simulation-form',{});
assert.equal(run('modelResult.score'),56);assert.equal(run('state.lastScenario.adherence'),.85);
const selected=run('state.selected');submit('schedule-form',{patient:selected,title:'Synthetic international follow-up',date:'2026-12-05',source:'Provider'});
const followId=run('state.followups.at(-1).id');submit('observation-form',{week:'4',score:'52',source:'Provider',organ:'Heart',note:'Synthetic outcome'},{followId:String(followId)});
assert.equal(run('state.followups.at(-1).status'),'Completed');
run("query='test patient';filter='International'");assert.ok(run('patientRows()').includes('Test patient'));run("query='no such patient'");assert.ok(run('patientRows()').includes('No patients'));
run("patient().consent=false;modelResult=null");submit('simulation-form',{});assert.equal(run('modelResult'),null);
run("state.reviews.push({patient:state.selected,week:4,status:'Pending review'})");
// Review submission renders a queued tab via its button. Keep this smoke check at the data boundary.
assert.ok(run('reviews()').includes('Pending review'));assert.ok(run('evidenceSources()').includes('Not connected'));
assert.ok(persisted.has('continuum-demo-v1'));
console.log('PASS: all 7 views, patient creation, treatment recording, linked observations, scenario calculation, consent gating, international follow-up completion, filtering and persistence.');
