export function minutes(value){if(typeof value!=='string'||!/^([01][0-9]|2[0-3]):[0-5][0-9]$/.test(value))return NaN;const [h,m]=value.split(':').map(Number);return h*60+m}
export function overlaps(a,b){return a.night===b.night&&minutes(a.start)<minutes(b.end)&&minutes(b.start)<minutes(a.end)}
export function normalize(ids,sessions){
 const selected=[];
 for(const id of new Set(Array.isArray(ids)?ids:[])){
  const row=sessions.find(s=>s.id===id);
  if(row&&minutes(row.end)>minutes(row.start)&&!selected.some(s=>overlaps(s,row)))selected.push(row)
 }
 return selected.sort((a,b)=>a.night.localeCompare(b.night)||minutes(a.start)-minutes(b.start)||a.id.localeCompare(b.id)).map(s=>s.id)
}
export function toggle(ids,id,sessions){
 const selected=normalize(ids,sessions),row=sessions.find(s=>s.id===id);
 if(!row)return {ids:selected,conflict:null,changed:false};
 if(selected.includes(id))return {ids:selected.filter(x=>x!==id),conflict:null,changed:true};
 const conflict=sessions.find(s=>selected.includes(s.id)&&overlaps(s,row));
 if(conflict)return {ids:selected,conflict:conflict.id,changed:false};
 if(!(minutes(row.end)>minutes(row.start)))return {ids:selected,conflict:null,changed:false};
 return {ids:normalize([...selected,id],sessions),conflict:null,changed:true}
}
export function duration(ids,sessions){return normalize(ids,sessions).reduce((sum,id)=>{const s=sessions.find(s=>s.id===id);return sum+minutes(s.end)-minutes(s.start)},0)}
export function filter(rows,night='',medium='',query=''){const q=String(query).trim().toLowerCase().slice(0,120);return rows.filter(r=>(!night||r.night===night)&&(!medium||r.medium===medium)&&(!q||[r.title,r.medium,r.night].join(' ').toLowerCase().includes(q)))}
