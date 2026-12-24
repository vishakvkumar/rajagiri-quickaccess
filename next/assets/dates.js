/* Shared date logic for the home page and the calendar. Reads window.CALENDAR. */
window.Dates=(()=>{
const C=window.CALENDAR,ids=C.classes.map(c=>c[0]);
const parse=k=>new Date(+k.slice(0,4),+k.slice(5,7)-1,+k.slice(8));
const key=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const add=(k,n)=>{const d=parse(k);d.setDate(d.getDate()+n);return key(d)};
const gap=(a,b)=>Math.round((parse(b)-parse(a))/864e5);
const M=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const day=k=>`${+k.slice(8)} ${M[k.slice(5,7)-1]}`;
const wd=k=>parse(k).toLocaleDateString('en-IN',{weekday:'short'});
const span=(a,b)=>a===b?day(a):a.slice(0,7)===b.slice(0,7)?`${+a.slice(8)}–${day(b)}`:`${day(a)} – ${day(b)}`;
const clean=l=>l.replace(/ \(Subject to change\)/,'');
const pg=id=>/^m[cs][ac]/.test(id);
/* Split at a gap of more than 3 days: "10–11, 20 Aug" */
const parts=v=>{const o=[];for(const k of v){const l=o[o.length-1];l&&gap(l[1],k)<=3?l[1]=k:o.push([k,k])}return o.map(x=>span(...x)).join(', ')};
/* The odd semester ends with a class's last end-semester exam before 6 December */
const items=(id,t)=>Object.keys(C.days[id]).sort().flatMap(k=>C.days[id][k][1].filter(i=>i[0]===t).map(i=>[k,i[1]]));
const cut=id=>items(id,'exam').filter(e=>e[0]<`${ids&&Object.keys(C.days[id]).sort()[0].slice(0,4)}-12-06`&&e[1].startsWith('ESE')).pop()?.[0]||'';
const exams=(id,sem)=>{const c=cut(id);return items(id,'exam').filter(e=>(e[0]<=c)===(sem==='odd'))};
const series=(id,sem)=>{
  const e=exams(id,sem),c=cut(id),g=r=>[...new Set(e.filter(x=>r.test(x[1])).map(x=>x[0]))];
  return {cae1:g(/^CAE 1/),cae2:g(/^CAE 2/),last:items(id,'event').filter(x=>/last working day/i.test(x[1])&&(x[0]<=c)===(sem==='odd')).map(x=>x[0]),ese:g(/^(ESE|Viva)/)};
};
/* Names for a set of classes, as short as they can be */
function who(set){
  if(set.length===ids.length)return 'All classes';
  const out=[];
  for(const [lvl,f] of [['UG',i=>!pg(i)],['PG',pg]]){
    const all=ids.filter(f),s=all.filter(i=>set.includes(i));
    if(s.length===all.length){out.push(`All ${lvl} classes`);continue}
    for(const y of ['First year','Second year','Third year']){
      const a=C.classes.filter(c=>f(c[0])&&c[2]===y),b=a.filter(c=>s.includes(c[0]));if(!b.length)continue;
      out.push((b.length===a.length?lvl:b.map(c=>c[1]).join(', '))+' '+y.toLowerCase());
    }
  }
  return out.join('; ');
}
/* Join the same entry on neighbouring days. Only empty days may sit inside a run. */
function runs(id){
  const days=C.days[id],out=[],open={};
  for(const k of Object.keys(days).sort())for(const [t,l] of days[k][1]){
    const g=open[t+l];let ok=!!g;
    if(g){let x=add(g.b,1),n=0;while(x<k&&ok){if(days[x]||++n>2)ok=false;x=add(x,1)}}
    if(ok)g.b=k;else out.push(open[t+l]={t,l,a:k,b:k});
  }
  return out;
}
/* The same dates and entry across classes, merged */
function merged(list){const m={};for(const e of list){const k=[e.a,e.b,e.l].join('|');(m[k]=m[k]||{...e,ids:[]}).ids.push(e.id)}return Object.values(m).sort((x,y)=>x.a<y.a?-1:x.a>y.a?1:x.b<y.b?-1:1)}
const holidays=()=>merged(ids.flatMap(id=>runs(id).filter(e=>e.t==='holiday').map(e=>({...e,id}))));
const examBlocks=()=>merged(ids.flatMap(id=>['odd','even'].flatMap(s=>{const x=series(id,s);return [['CAE 1',x.cae1],['CAE 2',x.cae2],['End semester exams',x.ese]].filter(z=>z[1].length).map(([l,v])=>({t:'exam',l,a:v[0],b:v[v.length-1],id}))})));
const today=()=>key(new Date());
const semester=()=>today()>ids.map(cut).sort()[0]?'even':'odd';
return {C,ids,parse,key,add,gap,day,wd,span,clean,parts,exams,series,who,runs,holidays,examBlocks,today,semester};
})();
