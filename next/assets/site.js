/* Menu, search and exam timeline, shared by every page */
{const $=i=>document.getElementById(i),menu=$('menu'),mb=$('mb');
mb.addEventListener('click',()=>mb.setAttribute('aria-expanded',menu.classList.toggle('open')));
menu.addEventListener('click',()=>{menu.classList.remove('open');mb.setAttribute('aria-expanded',false)});
const dlg=$('find'),q=$('sq'),res=$('sr');
const all=[...PORTALS.flatMap(g=>g[1].map(p=>[p[0],p[1],p[2],p.join(' ')])),...DOCS.flatMap(g=>g[1].map(d=>[d[0],d[1],docUrl(d),`${g[0]} ${d[0]} ${d[1]} document`])),...PEOPLE.map(p=>[...p,p[0]+' '+p[1]+' faculty'])].map(x=>[x[0],x[1],x[2],x[3].toLowerCase()]);
const run=()=>{const w=q.value.toLowerCase().replace('time table','timetable').split(/\s+/).filter(Boolean);
  res.innerHTML=(w.length?all.filter(x=>w.every(y=>x[3].includes(y))).slice(0,9):all.slice(0,6)).map(x=>`<a ${attr(x[2])}><b>${x[0]}</b><span>${x[1]}</span></a>`).join('')||'<p>Nothing found. Try another word.</p>'};
const open=()=>{q.value='';run();dlg.showModal();q.focus()};
$('sb').addEventListener('click',open);$('sc').addEventListener('click',()=>dlg.close());q.addEventListener('input',run);
dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()});
dlg.addEventListener('keydown',e=>{const a=[...res.querySelectorAll('a')],i=a.indexOf(document.activeElement);
  if(e.key==='Enter'&&document.activeElement===q){e.preventDefault();a[0]?.click()}
  if(e.key==='ArrowDown'){e.preventDefault();(a[i+1]||a[0])?.focus()}if(e.key==='ArrowUp'){e.preventDefault();i>0?a[i-1].focus():q.focus()}});
addEventListener('keydown',e=>{if(e.key==='/'&&!dlg.open&&!/INPUT|SELECT/.test(document.activeElement.tagName)){e.preventDefault();open()}})}
window.timeline=(el,sem)=>{const X=Dates,C=X.C,pg=i=>/^m[cs][ac]/.test(i),rows={};
  for(const id of X.ids){const s=X.series(id,sem),k=pg(id)+JSON.stringify([s.cae1,s.cae2,s.ese]);(rows[k]=rows[k]||{s,ids:[]}).ids.push(id)}
  const cl=i=>C.classes.find(c=>c[0]===i),rank=r=>(pg(r.ids[0])?10:0)+['First year','Second year','Third year'].indexOf(cl(r.ids[0])[2]);
  const [a,z]=sem==='even'?['2026-12-07','2027-04-15']:['2026-08-01','2026-12-08'],W=X.gap(a,z),p=k=>X.gap(a,k)/W*100;
  const ms=[];for(let d=X.parse(a);X.key(d)<z;d=new Date(d.getFullYear(),d.getMonth()+1,1))ms.push(X.key(d));
  const t=X.today(),now=t>=a&&t<=z?`<div class="n" style="left:${p(t)}%"></div>`:'',grid=ms.slice(1).map(k=>`<i style="left:${p(k)}%"></i>`).join('')+now;
  const seg=v=>{const o=[];for(const k of v){const l=o[o.length-1];l&&X.gap(l[1],k)<=3?l[1]=k:o.push([k,k])}return o};
  el.innerHTML=`<div class="tr hd"><div>Class</div><div class="tk">${ms.map(k=>`<span style="left:${p(k)}%">${X.parse(k).toLocaleDateString('en-IN',{month:innerWidth<640?'short':'long'})}</span>`).join('')}</div></div>`+Object.values(rows).sort((x,y)=>rank(x)-rank(y)).map(({s,ids})=>{
    const bar=(x,y,c)=>`<div class="bar ${c}" style="left:${p(x)}%;width:${(X.gap(x,y)+1)/W*100}%"></div><em style="left:${p(x)}%">${X.span(x,y)}</em>`;
    const b=[...seg(s.cae1),...seg(s.cae2)].filter(v=>v[0]>=a).map(v=>bar(...v,'c')).join('')+(s.ese.length?bar(s.ese[0],s.ese[s.ese.length-1],'e'):'');
    const early=s.cae1.length&&s.cae1[0]<a?`<em style="left:0;top:20px">CAE 1 was ${X.parts(s.cae1)}</em>`:'';
    return `<div class="tr"><div><b>${pg(ids[0])?'PG':'UG'} ${cl(ids[0])[2].toLowerCase()}</b><small>${ids.map(i=>cl(i)[1]).join(', ')}</small><small class="ds">${[['CAE 1',X.parts(s.cae1)],['CAE 2',X.parts(s.cae2)],['ESE',s.ese.length?X.span(s.ese[0],s.ese[s.ese.length-1]):'']].filter(x=>x[1]).map(x=>`<span>${x[0]} <b>${x[1]}</b></span>`).join('')}</small></div><div class="tk">${grid}${b}${early}</div></div>`}).join('')};
