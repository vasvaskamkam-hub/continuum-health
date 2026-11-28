import {createDrugScene} from './scene.js';
export function createBody(canvas,onSelect,initial='Heart'){
  const scene=createDrugScene(canvas,{onSelect,selected:initial,pathways:false,autoplay:false,light:true});
  return {...scene,mode(value){scene.mode(value);scene.layer('particles',value==='pathways');scene.play(value==='pathways');}};
}
