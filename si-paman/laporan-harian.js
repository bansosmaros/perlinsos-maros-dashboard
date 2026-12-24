// Rekap kegiatan harian untuk bukti dukung SKP, mode simulasi
(function(){
 const el=id=>document.getElementById(id),mk=(tag,t)=>{const n=document.createElement(tag);if(t!==undefined)n.textContent=t;return n};
 const date=el('skpDate'),area=el('skpArea'),preview=el('skpPreview'),note=el('skpNote');
 districts.forEach(d=>area.add(new Option(d,d)));
 const all=()=>[...data.map(r=>({date:r.date,area:r.d,service:r.service,status:r.status})),...(window.ppksReportRows||[]).map(r=>({date:r.date,area:r.area,service:r.need,status:r.status}))];
 date.value=[...new Set(all().map(r=>r.date))].sort().at(-1)||'2026-12-18';
 function selectedRows(){return all().filter(r=>r.date===date.value&&(!area.value||r.area===area.value))}
 function prepare(){const rows=selectedRows();preview.replaceChildren();preview.append(mk('h2','Laporan Kegiatan Harian Si PamaN'),mk('p','Dinas Sosial Kabupaten Maros'),mk('p','Tanggal kegiatan: '+date.value),mk('p','Wilayah: '+(area.value||'Seluruh Kabupaten Maros')),mk('p','Jumlah laporan contoh: '+rows.length));
 const table=mk('table'),head=mk('tr');['Jenis layanan','Status','Jumlah'].forEach(t=>head.append(mk('th',t)));table.append(head);const counts=new Map();rows.forEach(r=>{let k=JSON.stringify([r.service,r.status]);counts.set(k,(counts.get(k)||0)+1)});for(const [k,n] of counts){const [service,status]=JSON.parse(k),tr=mk('tr');[service,status,n].forEach(v=>tr.append(mk('td',v)));table.append(tr)}preview.append(table);const sig=mk('div');sig.className='signatureBlock';sig.append(mk('p','Operator Kabupaten'),mk('p','Ruang tanda tangan elektronik resmi'),mk('p',document.getElementById('skpSigner').value.trim()||'(Nama petugas)'));preview.append(sig,mk('p','Dokumen simulasi untuk contoh format bukti dukung. Verifikasi hasil kerja dan sesuaikan dengan ketentuan SKP instansi.'));note.textContent=rows.length?'Pratinjau siap dicetak atau diunduh.':'Tidak ada laporan pada tanggal dan wilayah pilihan.';return rows}
 el('skpSigner').oninput=prepare;el('skpPrepare').onclick=prepare;date.onchange=prepare;area.onchange=prepare;
 el('skpPrint').onclick=()=>{prepare();window.print()};
 el('skpCsv').onclick=()=>{const rows=prepare(),quote=v=>'"'+String(v).replace(/"/g,'""')+'"';const csv=[['Tanggal','Wilayah','Jenis layanan','Status'],...rows.map(r=>[r.date,r.area,r.service,r.status])].map(r=>r.map(quote).join(',')).join('\r\n');const url=URL.createObjectURL(new Blob(['\ufeff'+csv],{type:'text/csv;charset=utf-8'}));const a=mk('a');a.href=url;a.download='Si-PamaN-Rekap-'+date.value+'.csv';a.click();URL.revokeObjectURL(url)};
 prepare();
})();