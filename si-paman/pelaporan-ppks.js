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
 function render(){
 const filter=el('ppksFilter').value,shown=rows.filter(r=>!filter||r.field===filter);el('ppksRows').replaceChildren();
 const actions={'Masuk antrean':['Mulai tindak lanjut','Minta perbaikan','Teruskan ke bidang lain'],'Dalam tindak lanjut':['Selesaikan tindak lanjut','Minta perbaikan','Teruskan ke bidang lain'],'Perlu perbaikan':['Kirim ulang ke antrean'],'Selesai ditindaklanjuti':['Buka kembali']};
 const next={'Mulai tindak lanjut':'Dalam tindak lanjut','Minta perbaikan':'Perlu perbaikan','Selesaikan tindak lanjut':'Selesai ditindaklanjuti','Kirim ulang ke antrean':'Masuk antrean','Buka kembali':'Dalam tindak lanjut'};
 shown.forEach(r=>{const tr=mk('tr');[r.id,r.area,r.role,r.need,r.field].forEach(v=>tr.append(mk('td',v)));const status=mk('td',r.status);if(r.note)status.append(mk('p','Catatan: '+r.note,'muted'));tr.append(status);
 const td=mk('td'),choice=mk('select'),note=mk('textarea'),apply=mk('button','Terapkan','secondary');choice.setAttribute('aria-label','Tindakan laporan '+r.id);choice.add(new Option('Pilih tindakan',''));(actions[r.status]||[]).forEach(a=>choice.add(new Option(a,a)));note.placeholder='Catatan tindak lanjut';note.setAttribute('aria-label','Catatan laporan '+r.id);note.hidden=true;const field=mk('select');field.hidden=true;field.setAttribute('aria-label','Bidang tujuan');fields.filter(v=>v!==r.field).forEach(v=>field.add(new Option(v,v)));
 choice.onchange=()=>{note.hidden=!choice.value;field.hidden=choice.value!=='Teruskan ke bidang lain';note.required=['Minta perbaikan','Selesaikan tindak lanjut','Teruskan ke bidang lain','Buka kembali'].includes(choice.value);apply.disabled=!choice.value};
 apply.disabled=true;apply.onclick=()=>{const a=choice.value;if(!a)return;if(note.required&&!note.value.trim()){note.setCustomValidity('Isi catatan terlebih dahulu.');note.reportValidity();return}if(a==='Teruskan ke bidang lain'){r.field=field.value;r.status='Masuk antrean'}else r.status=next[a];r.note=note.value.trim();render();syncServices()};note.oninput=()=>note.setCustomValidity('');
 td.append(choice,note,field,apply);tr.append(td);el('ppksRows').append(tr)});
 el('ppksCount').textContent=rows.length+' laporan contoh · '+rows.filter(r=>r.status==='Masuk antrean').length+' masuk antrean · '+rows.filter(r=>r.status==='Dalam tindak lanjut').length+' dalam tindak lanjut';
 }
 el('ppksFilter').onchange=render;
 el('ppksForm').onsubmit=e=>{e.preventDefault();rows.unshift({id:serial++,area:el('ppksArea').value,role:el('ppksRole').value,need:el('ppksNeed').value,field:el('ppksField').value,date:new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Makassar',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date()),status:'Masuk antrean'});el('ppksFilter').value='';render();syncServices();el('ppksCount').textContent+=' · Laporan contoh masuk ke antrean bidang pilihan.'};
 render();syncServices();
})();