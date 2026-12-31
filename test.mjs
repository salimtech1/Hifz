import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
class Element {
  constructor(){this.hidden=false;this.children=[];this.style={};this.classList={toggle(){}};this.textContent=''}
  append(...children){this.children.push(...children)}replaceChildren(){this.children=[]}setAttribute(){}addEventListener(name,fn){this[name]=fn}
}
const els=new Map(); const get=id=>els.get(id)||els.set(id,new Element()).get(id);
global.document={getElementById:get,createElement:()=>new Element()};
let state={};
global.localStorage={getItem:k=>state[k]||null,setItem:(k,v)=>state[k]=v};
const source=await fs.readFile(new URL('./tanzil-uthmani.txt',import.meta.url),'utf8');
const lines=source.split(/\r?\n/).filter(l=>/^\d+\|\d+\|/u.test(l));
assert.equal(lines.length,6236);
assert.match(source,/CHANGING IT IS NOT ALLOWED/);
const verses=new Map(lines.map(l=>{let [s,a,v]=l.split('|');return [s+':'+a,v]}));
global.fetch=async()=>({ok:true,text:async()=>source});
await import('./app.js');
assert.equal(get('surah').children.length,38);
assert.equal(get('position').textContent,'Ayah 1 / 4');
assert.equal(get('preface').textContent,verses.get('1:1'));
assert.equal(get('preface').textContent+' '+get('arabic').textContent,verses.get('112:1'));
get('cover').onclick();assert(get('arabic').hidden);
get('reveal').onclick();assert(!get('arabic').hidden);
get('good').onclick();
assert.equal(get('known').textContent,1);
assert(JSON.parse(state['hifz.practice.v1']).progress['112:1'].due>Date.now());
get('next').onclick();assert.equal(get('arabic').textContent,verses.get('112:2'));
get('surah').value='1';get('surah').onchange();assert.equal(get('arabic').textContent,verses.get('1:1'));assert(get('preface').hidden);
let saved=JSON.parse(state['hifz.practice.v1']);saved.progress['112:1'].due=Date.now()-1;
state['hifz.practice.v1']=JSON.stringify(saved);
await import('./app.js?reload');
get('reviewTab').onclick();assert.equal(get('queue').children.length,1);
get('queue').children[0].children[1].click();assert(get('arabic').hidden);
get('reveal').onclick();get('again').onclick();get('reviewTab').onclick();
assert.equal(get('queue').children.length,0);
assert.equal(JSON.parse(state['hifz.practice.v1']).progress['112:1'].level,0);
console.log('PASS: exact source 6236 verses; 38 selectable surahs; preface preserved; reveal, review schedule and local persistence.');
