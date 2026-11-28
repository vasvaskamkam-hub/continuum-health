import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import {fileURLToPath} from 'node:url';

const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const app=fs.readFileSync(path.join(root,'dist/app.js'),'utf8');
const pathways=fs.readFileSync(path.join(root,'dist/pathways.js'),'utf8');
const records=vm.createContext({});
vm.runInContext(app.slice(app.indexOf('const patientsSeed='),app.indexOf('let state;')),records);
const reference=vm.createContext({});
const start=pathways.indexOf('export const DRUG_PATHWAYS=');
vm.runInContext(pathways.slice(start,pathways.indexOf('const safe=')).replace('export const','const'),reference);
const demo=path.join(root,'demo');
fs.mkdirSync(demo,{recursive:true});
const outputs=[
  ['patients.json',vm.runInContext('patientsSeed',records)],
  ['followups.json',vm.runInContext('followSeed',records)],
  ['drug-pathways.json',vm.runInContext('DRUG_PATHWAYS',reference)]
];
for(const [filename,data] of outputs)fs.writeFileSync(path.join(demo,filename),JSON.stringify({notice:'Synthetic patient records or qualitative teaching references. Not for clinical use.',data},null,2)+'\n');
console.log('Exported demo/patients.json, demo/followups.json and demo/drug-pathways.json from the application sources.');
