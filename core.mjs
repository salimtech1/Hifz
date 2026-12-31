export const DATA_HASH='aa0bf9278a177a12e6d9bef621ce37a1d24fa35168b5ae9c13ebcbe01e3686cf';
export function parseQuran(source,metadata){
 if(!Array.isArray(metadata)||metadata.length!==114)throw Error('Missing surah metadata');
 const chapters=new Map();let global=0,lastChapter=0;
 for(const line of source.split(/\r?\n/)){
  const m=line.match(/^(\d+)\|(\d+)\|(.*)$/u);if(!m)continue;
  const n=+m[1],i=+m[2];if(n<1||n>114||n<lastChapter||!m[3])throw Error('Invalid source sequence');
  if(!chapters.has(n)){if(n!==lastChapter+1)throw Error('Missing surah');chapters.set(n,[]);lastChapter=n}
  const list=chapters.get(n);if(i!==list.length+1)throw Error('Invalid ayah sequence');
  list.push({text:m[3],number:++global,chapter:n,ayah:i});
 }
 if(global!==6236||chapters.size!==114||metadata.some((m,i)=>m.number!==i+1||m.numberOfAyahs!==chapters.get(m.number)?.length))throw Error('Source counts differ');
 return chapters;
}
export function splitVerse(verse,basmala){const preface=verse.chapter!==1&&verse.ayah===1&&verse.text.startsWith(basmala+' ')?basmala:'';return {preface,text:preface?verse.text.slice(preface.length+1):verse.text}}
export function audioURL(global,reciter='ar.alafasy'){if(!Number.isInteger(global)||global<1||global>6236||!['ar.alafasy','ar.husary'].includes(reciter))throw Error('Invalid audio key');return 'https://cdn.islamic.network/quran/audio/128/'+reciter+'/'+global+'.mp3'}
/** Normalization applies only to a disposable comparison, never the displayed Tanzil text. */
export function words(value){return String(value||'').normalize('NFKC').replace(/[\u0610-\u061a\u064b-\u065f\u0670\u06d6-\u06ed\u08d3-\u08ff\u0640]/gu,'').replace(/[أإآٱ]/gu,'ا').replace(/ى/gu,'ي').replace(/[^\u0621-\u063a\u0641-\u064a\u066e-\u06d3]+/gu,' ').trim().split(/\s+/u).filter(Boolean)}
export function compareWords(expected,heard,preface=''){
 const reference=words(expected),spoken=words(heard),pre=words(preface);
 const cleaned=pre.length&&spoken.slice(0,pre.length).join(' ')===pre.join(' ')?spoken.slice(pre.length):spoken;
 // LCS is order-sensitive; it does not treat a reordered ayah as equivalent.
 if(!reference.length||!cleaned.length)return {expected:reference.length,heard:cleaned.length,matched:0,exact:false};
 let prev=new Uint16Array(cleaned.length+1);
 for(const a of reference){const next=new Uint16Array(cleaned.length+1);for(let j=1;j<=cleaned.length;j++)next[j]=a===cleaned[j-1]?prev[j-1]+1:Math.max(prev[j],next[j-1]);prev=next}
 return {expected:reference.length,heard:cleaned.length,matched:prev[cleaned.length],exact:reference.length===cleaned.length&&prev[cleaned.length]===reference.length};
}
export const KEY='hifz.practice.v1',DAY=86400000;
export function assessment(oldLevel,good,now=Date.now()){const level=good?Math.min(Math.max(0,Number(oldLevel)||0)+1,4):0;return {level,due:now+(good?[1,3,7,14][level-1]*DAY:600000)}}
