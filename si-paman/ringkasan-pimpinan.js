// Ringkasan pimpinan untuk data simulasi Si PamaN
const baseExecutiveRender=render;
function executiveRender(){
 const trend=el('execTrend'),queue=el('execQueue'),ind=el('execIndicators');
 trend.replaceChildren();queue.replaceChildren();ind.replaceChildren();
 const dates=[...new Set(data.map(r=>r.date))].sort(),counts=dates.map(d=>data.filter(r=>r.date===d).length),max=Math.max(1,...counts);
 dates.forEach((d,i)=>{const row=make('div',undefined,'barline'),track=make('div',undefined,'track'),fill=make('div',undefined,'fill');fill.style.width=counts[i]/max*100+'%';track.append(fill);row.append(make('span',new Date(d+'T12:00:00').toLocaleDateString('id-ID',{day:'numeric',month:'short'})),track,make('span',counts[i]));trend.append(row)});
 const pending=data.filter(r=>['Perlu perbaikan','Menunggu pemeriksaan','Menunggu persetujuan'].includes(r.status));
 const approved=data.filter(r=>r.status==='Disetujui').length,regionsActive=new Set(data.map(r=>r.d)).size;
 for(const [label,value] of [['Kecamatan dengan laporan',regionsActive+' / '+districts.length],['Laporan disetujui',pct(approved,data.length)+'%'],['Perlu tindak lanjut',pending.length]]){let c=make('div',undefined,'execMetric');c.append(make('b',value),make('span',label));ind.append(c)}
 const ordered=[...pending].sort((a,b)=>['Perlu perbaikan','Menunggu pemeriksaan','Menunggu persetujuan'].indexOf(a.status)-['Perlu perbaikan','Menunggu pemeriksaan','Menunggu persetujuan'].indexOf(b.status)||a.date.localeCompare(b.date));
 ordered.slice(0,6).forEach(r=>{let row=make('div',undefined,'entry');row.append(make('b','#'+r.id+' · '+r.d),make('p',r.status+' · '+r.service,'muted'));const b=make('button','Lihat laporan','secondary');b.onclick=()=>{el('region').value='';el('filter').value='';selected=r.id;render();el('detail').scrollIntoView({behavior:'smooth',block:'center'})};row.append(b);queue.append(row)});
 if(!ordered.length)queue.append(make('p','Tidak ada laporan yang perlu ditindaklanjuti.','muted'));
}
render=function(){baseExecutiveRender();executiveRender()};executiveRender();