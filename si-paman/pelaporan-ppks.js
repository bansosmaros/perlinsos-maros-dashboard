// Simulasi pelaporan PPKS Si PamaN
(function(){
 const root=document.getElementById('ppksModule');if(!root)return;
 const areas=['Bantimurung','Bontoa','Camba','Cenrana','Lau','Mallawa','Mandai','Maros Baru','Marusu','Moncongloe','Simbang','Tanralili','Tompobulu','Turikale'];
 const fields=['Rehabilitasi Sosial','Perlindungan dan Jaminan Sosial','Pemberdayaan Sosial','Penanganan Fakir Miskin','Perlu penentuan bidang'];
 const needs=['Pendampingan dan rehabilitasi sosial','Perlindungan anak','Layanan lanjut usia','Dukungan penyandang disabilitas','Penanganan kedaruratan sosial','Bantuan dan perlindungan sosial','Pemberdayaan sosial','Kebutuhan layanan lainnya'];
 const el=id=>document.getElementById(id),mk=(tag,t,cls)=>{const n=document.createElement(tag);if(t!==undefined)n.textContent=t;if(cls)n.className=cls;return n};
 let rows=[{id:1,area:'Bantimurung',role:'Operator Desa/Kelurahan',need:needs[1],field:fields[0],status:'Masuk antrean'},{id:2,area:'Turikale',role:'Operator Kabupaten',need:needs[4],field:fields[1],status:'Dalam tindak lanjut'}],serial=3;
 function options(id,values){values.forEach(v=>el(id).add(new Option(v,v)))}
 options('ppksArea',areas);
 const dtsen=['Pembaruan Data Keluarga DTSEN','Usulan Program PKH','Usulan Program BPNT','Usulan Program Bantuan Iuran Jaminan Kesehatan','Pindah Domisili DTSEN','Reaktivasi DTSEN','Pendaftaran Bayi Baru Lahir','Laporan Individu Meninggal','Laporan Status Disabilitas','Laporan Status Kehamilan','Laporan Status Yatim dan Piatu'];
 const select=el('ppksNeed');for(const [label,values] of [['Pemutakhiran DTSEN',dtsen],['Pelayanan PPKS',needs]]){const group=document.createElement('optgroup');group.label=label;values.forEach(v=>group.append(new Option(v,v)));select.append(group)}
 options('ppksField',fields);options('ppksFilter',fields);
 function syncServices(){window.ppksReportRows=rows.map(r=>({area:r.area,need:r.need,status:r.status,date:r.date||'2026-12-18'}));const counts={};rows.forEach(r=>counts[r.need]=(counts[r.need]||0)+1);window.ppksServiceCounts=counts;if(typeof window.refreshServiceSummary==='function')window.refreshServiceSummary();}
 function render(){const filter=el('ppksFilter').value;const shown=rows.filter(r=>!filter||r.field===filter);el('ppksRows').replaceChildren();shown.forEach(r=>{const tr=mk('tr');[r.id,r.area,r.role,r.need,r.field,r.status].forEach(v=>tr.append(mk('td',v)));const td=mk('td'),b=mk('button','Ubah status','secondary');b.onclick=()=>{const next={'Masuk antrean':'Dalam tindak lanjut','Dalam tindak lanjut':'Selesai ditindaklanjuti'}[r.status];if(next){r.status=next;render()}};if(r.status!=='Selesai ditindaklanjuti')td.append(b);tr.append(td);el('ppksRows').append(tr)});el('ppksCount').textContent=rows.length+' laporan contoh · '+rows.filter(r=>r.status==='Masuk antrean').length+' masuk antrean · '+rows.filter(r=>r.status==='Dalam tindak lanjut').length+' dalam tindak lanjut';}
 el('ppksFilter').onchange=render;
 el('ppksForm').onsubmit=e=>{e.preventDefault();rows.unshift({id:serial++,area:el('ppksArea').value,role:el('ppksRole').value,need:el('ppksNeed').value,field:el('ppksField').value,date:new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Makassar',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date()),status:'Masuk antrean'});el('ppksFilter').value='';render();syncServices();el('ppksCount').textContent+=' · Laporan contoh masuk ke antrean bidang pilihan.'};
 render();syncServices();
})();