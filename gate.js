/* TOKO DEMO — demo terbuka tanpa password. Ubah 4 baris di bawah ini sesuai kebutuhan. */
var TOKO = {
  QRIS_GAMBAR : 'qris.png',                         // timpa file qris.png dengan gambar QRIS Anda
  HARGA       : 'Rp 119.000',                                 // contoh: 'Rp 350.000' (kosong = harga tidak ditampilkan)
  WA_NOMOR    : '6282236931867',                                 // nomor WhatsApp Anda, format 628xxxxxxxxxx (WAJIB diisi)
  NAMA_PRODUK : 'Aplikasi Laporan Harian Sales',
  STAT_URL    : ''                                  // URL /exec Server Lisensi (EFG LISENSI) untuk hitung pengunjung (kosong = tidak dihitung)
};
var SAWER = TOKO;   // nama lama, dipakai halaman lain
(function(){
  var css=
  '#beliBox{position:fixed;inset:0;z-index:99999;background:rgba(15,23,42,.72);display:none;align-items:flex-start;justify-content:center;overflow:auto;padding:18px 12px;font-family:"Plus Jakarta Sans",system-ui,sans-serif}'+
  '#beliBox.buka{display:flex}'+
  '#beliBox .box{position:relative;background:#fff;border-radius:24px;max-width:390px;width:100%;margin:auto;padding:24px 20px;box-shadow:0 30px 80px rgba(0,0,0,.45);text-align:center;color:#0f172a}'+
  '#beliBox .x{position:absolute;right:12px;top:10px;border:0;background:#f1f5f9;width:34px;height:34px;border-radius:50%;font-size:18px;cursor:pointer;color:#475569}'+
  '#beliBox .tag{display:inline-block;background:#dcfce7;color:#15803d;font-size:11px;font-weight:800;letter-spacing:1.5px;padding:5px 12px;border-radius:999px}'+
  '#beliBox h2{font-size:22px;font-weight:800;margin:10px 0 4px;letter-spacing:-.02em}'+
  '#beliBox p{font-size:13px;color:#475569;line-height:1.55;margin:0}'+
  '#beliBox .harga{display:inline-block;margin:10px 0 2px;background:linear-gradient(135deg,#3b82f6,#6366f1);color:#fff;font-weight:800;font-size:17px;padding:8px 18px;border-radius:12px}'+
  '#beliBox .pil{display:flex;gap:8px;margin:14px 0 4px}'+
  '#beliBox .pil button{flex:1;border:2px solid #e2e8f0;background:#f8fafc;border-radius:12px;padding:10px 6px;font:800 12.5px inherit;font-family:inherit;cursor:pointer;color:#334155}'+
  '#beliBox .pil button.on{border-color:#4f46e5;background:#eef2ff;color:#3730a3}'+
  '#beliBox .qr{margin:12px auto 4px;width:220px;height:220px;border-radius:18px;border:1px solid #e5e7eb;padding:8px;background:#fff;display:flex;align-items:center;justify-content:center}'+
  '#beliBox .qr img{width:100%;height:100%;object-fit:contain}'+
  '#beliBox ol{text-align:left;font-size:12.5px;color:#334155;line-height:1.65;margin:12px 2px 0;padding-left:18px}'+
  '#beliBox .wa{display:block;width:100%;margin-top:14px;border:0;border-radius:12px;padding:14px;font:800 14px inherit;font-family:inherit;cursor:pointer;color:#fff;background:linear-gradient(135deg,#16a34a,#22c55e);box-shadow:0 8px 20px rgba(22,163,74,.28);text-decoration:none}'+
  '#beliBox .wa.mati{background:#cbd5e1;box-shadow:none;cursor:not-allowed}'+
  '#beliBox .isian{margin-top:12px;text-align:left}#beliBox .isian label{display:block;font-size:12px;font-weight:800;color:#334155;margin:8px 0 4px}#beliBox .isian input{width:100%;box-sizing:border-box;padding:11px 12px;border:1.5px solid #cbd5e1;border-radius:10px;font:600 14px inherit;font-family:inherit}#beliBox .isian input.salah{border-color:#dc2626}#beliBox .isian .ket{font-size:11px;color:#64748b;margin-top:4px;line-height:1.5}#beliBox .isian .err{font-size:11.5px;color:#dc2626;margin-top:4px;font-weight:700}'+
  '#beliBox .kecil{font-size:11px;color:#94a3b8;margin-top:10px;line-height:1.5}'+
  '#beliFab{position:fixed;right:14px;bottom:52px;z-index:9001;border:0;border-radius:999px;padding:12px 18px;font:800 13.5px "Plus Jakarta Sans",system-ui,sans-serif;color:#fff;background:linear-gradient(135deg,#16a34a,#22c55e);box-shadow:0 10px 24px rgba(22,163,74,.35);cursor:pointer}'+
  '.demo-pill{position:fixed;left:50%;bottom:10px;transform:translateX(-50%);z-index:9000;background:rgba(15,23,42,.88);color:#fff;font:700 11px "Plus Jakarta Sans",system-ui,sans-serif;padding:7px 14px;border-radius:999px;backdrop-filter:blur(6px);max-width:92vw;text-align:center}';
  var cara='mandiri';
  var LABEL={mandiri:'Pasang Mandiri',dipasangkan:'Dipasangkan Penjual'};
  var LANJUT={mandiri:'Penjual mengirim <b>link template</b> &amp; <b>panduan pemasangan</b> lewat WhatsApp.',
              dipasangkan:'Penjual menghubungi Anda untuk <b>jadwal pemasangan</b> lewat video call (±15 menit).'};
  function el(id){ return document.getElementById(id); }
  // ---- hitung pengunjung (tanpa data pribadi: hanya ID acak perangkat, halaman, asal, HP/Komputer) ----
  var sudahCatat={};
  function simpan(k,v,sesi){ try{ (sesi?sessionStorage:localStorage).setItem(k,v); }catch(e){} }
  function ambil(k,sesi){ try{ return (sesi?sessionStorage:localStorage).getItem(k)||''; }catch(e){ return ''; } }
  function catat(aksi,sekali){
    var u=String(TOKO.STAT_URL||'').trim();
    if(!/^https:\/\/script\.google\.com\/.+\/exec$/.test(u)) return;
    var q=new URLSearchParams(location.search);
    if(q.get('saya')==='1') simpan('efg_saya','1');            // buka demo sekali dengan ?saya=1 → kunjungan Anda sendiri tidak dihitung
    if(q.get('saya')==='0') simpan('efg_saya','');
    if(ambil('efg_saya')==='1') return;
    if(sekali){ if(sudahCatat[aksi]) return; sudahCatat[aksi]=1; }
    var vid=ambil('efg_vid'); if(!vid){ vid='v'+Date.now().toString(36)+Math.random().toString(36).slice(2,8); simpan('efg_vid',vid); }
    var dari=q.get('dari')||ambil('efg_dari',true);
    if(!dari){ try{ var rf=document.referrer?new URL(document.referrer).hostname:''; if(rf && rf!==location.hostname) dari=rf; }catch(e){} }
    if(dari) simpan('efg_dari',dari,true);
    var h=(location.pathname.split('/').pop()||'index.html').replace(/\.html$/,'')||'index';
    var d=/Mobi|Android|iPhone|iPad/i.test(navigator.userAgent)?'HP':'Komputer';
    var img=new Image();
    img.src=u+'?aksi=kunjungan&a='+aksi+'&h='+encodeURIComponent(h)+'&v='+vid+'&r='+encodeURIComponent(dari||'')+'&d='+d+'&t='+Date.now();
    window.__efgStat=img.src;
  }
  function teksWA(){
    return 'Halo, saya sudah membayar '+TOKO.NAMA_PRODUK+' via QRIS'+(TOKO.HARGA?' sebesar '+TOKO.HARGA:'')+'.\n'+
      'Pilihan pemasangan: '+LABEL[cara]+'.\n'+'Bukti pembayaran saya lampirkan.\n\n'+
      'Nama: '+nilai('beliNama')+'\nGmail untuk aplikasi: '+nilai('beliGmail').toLowerCase();
  }
  function nilai(id){ var x=el(id); return x?String(x.value||'').trim():''; }
  function gmailOk(){ return /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(nilai('beliGmail')); }
  function segarkan(){
    ['mandiri','dipasangkan'].forEach(function(k){ var b=el('beliCara_'+k); if(b) b.classList.toggle('on',k===cara); });
    el('beliLanjut').innerHTML=LANJUT[cara];
    var a=el('beliWa');
    var ok=gmailOk(), g=el('beliGmail'), e=el('beliGmailErr');
    if(g) g.classList.toggle('salah', !!nilai('beliGmail') && !ok);
    if(e) e.textContent = !nilai('beliGmail') ? 'Wajib diisi sebelum kirim bukti bayar.' : (ok ? '' : 'Format Gmail belum benar (contoh: nama@gmail.com).');
    if(TOKO.WA_NOMOR && ok){ a.href='https://wa.me/'+String(TOKO.WA_NOMOR).replace(/\D/g,'')+'?text='+encodeURIComponent(teksWA()); a.classList.remove('mati'); }
    else { a.removeAttribute('href'); a.classList.add('mati'); }
  }
  function pasangModal(){
    if(el('beliBox')) return;
    var d=document.createElement('div'); d.id='beliBox';
    d.innerHTML='<div class="box"><button class="x" id="beliTutup" aria-label="Tutup">×</button><span class="tag">BELI APLIKASI</span>'+
      '<h2>'+TOKO.NAMA_PRODUK+'</h2><p>Aplikasi berjalan di Google Sheet milik Anda sendiri. Data Anda terpisah dan aman.</p>'+
      (TOKO.HARGA?'<div class="harga">'+TOKO.HARGA+'</div>':'')+
      '<div class="pil"><button type="button" id="beliCara_mandiri">🛠️ Pasang Mandiri</button><button type="button" id="beliCara_dipasangkan">🤝 Dipasangkan Penjual</button></div>'+
      '<div class="qr"><img src="'+TOKO.QRIS_GAMBAR+'" alt="QRIS pembayaran"></div>'+
      '<ol><li>Scan QRIS di atas dengan m-banking / e-wallet, lalu bayar'+(TOKO.HARGA?' <b>'+TOKO.HARGA+'</b>':'')+'.</li>'+
      '<li>Simpan <b>screenshot bukti bayar</b>.</li>'+
      '<li>Ketuk tombol hijau di bawah, kirim bukti bayar di WhatsApp.</li>'+
      '<li id="beliLanjut"></li></ol>'+
      '<div class="isian"><label for="beliNama">Nama</label><input id="beliNama" autocomplete="name" placeholder="Nama Anda">'+
      '<label for="beliGmail">Gmail untuk aplikasi (wajib)</label><input id="beliGmail" type="email" autocomplete="email" inputmode="email" placeholder="nama@gmail.com">'+
      '<div class="err" id="beliGmailErr"></div>'+
      '<div class="ket">Aplikasi hanya aktif di Google Sheet milik Gmail ini (lisensi). Link template juga hanya bisa dibuka dengan Gmail ini. Pastikan benar.</div></div>'+
      '<a class="wa" id="beliWa" target="_blank" rel="noopener">💬 Sudah Bayar — Kirim Bukti via WhatsApp</a>'+
      (TOKO.WA_NOMOR?'':'<div class="kecil" style="color:#dc2626">Nomor WhatsApp penjual belum diatur (isi WA_NOMOR di gate.js).</div>')+
      '<div class="kecil">Pembayaran dicek manual oleh penjual setelah bukti diterima.</div></div>';
    document.body.appendChild(d);
    el('beliTutup').onclick=tutup;
    d.addEventListener('click',function(e){ if(e.target===d) tutup(); });
    el('beliCara_mandiri').onclick=function(){ cara='mandiri'; segarkan(); };
    el('beliCara_dipasangkan').onclick=function(){ cara='dipasangkan'; segarkan(); };
    el('beliNama').oninput=segarkan; el('beliGmail').oninput=segarkan;
    el('beliWa').onclick=function(ev){ if(!gmailOk()){ ev.preventDefault(); segarkan(); el('beliGmail').focus(); return; } catat('wa',true); };
  }
  function tutup(){ var d=el('beliBox'); if(d) d.classList.remove('buka'); document.documentElement.style.overflow=''; }
  window.BELI=function(k){
    pasangModal(); if(k==='mandiri'||k==='dipasangkan') cara=k; segarkan(); catat('beli',true);
    el('beliBox').classList.add('buka'); document.documentElement.style.overflow='hidden';
    var b=el('beliBox'); b.scrollTop=0;
  };
  function mulai(){
    catat('lihat',true);
    var st=document.createElement('style'); st.textContent=css; document.head.appendChild(st);
    var p=location.pathname;
    if(/salesman|supervisor|collection|distribusi/i.test(p)){
      var t='MODE DEMO · data contoh, bukan data asli';
      if(/salesman/i.test(p)) t+=' · PIN: 123456 · pilih kode S001–S007';
      if(/collection/i.test(p)) t+=' · Supervisor: SPV / demo123 · Salesman: S001–S007 / 123456';
      if(/distribusi/i.test(p)) t+=' · Supervisor: SPV / supervisor123 · Salesman: salesman123';
      if(/supervisor/i.test(p)){ t+=' · Password: demo123'; var pi=el('passInput'); if(pi && !pi.value) pi.value='demo123'; }   // password demo sudah terisi
      var e=document.createElement('div'); e.className='demo-pill'; e.textContent=t; document.body.appendChild(e);
    }
    if(!document.querySelector('[data-tanpa-fab]')){
      var f=document.createElement('button'); f.id='beliFab'; f.type='button'; f.textContent='🛒 Beli'; f.onclick=function(){ window.BELI(); };
      document.body.appendChild(f);
    }
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',mulai); else mulai();
})();
