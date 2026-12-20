/* GERBANG SAWER — ubah 5 baris di bawah ini sesuai kebutuhan */
var SAWER = {
  QRIS_GAMBAR : 'qris.png',                 // ganti file qris.png dengan gambar QRIS Anda
  NOMINAL     : 'Ngopi & Rokok',            // tulisan setelah kata "Minimal" (tampil di layar)
  TEKS_MINIMAL: 'ngopi &amp; rokok',
  WA_NOMOR    : '6282236931867',                         // isi nomor WA Anda format 628xxxx (kosong = tombol WA disembunyikan)
  KODE_HASH   : 'aac88ab499e9bd729cc7357b8fc6f939f77a885cd6fc511ded0f295e9e4778e6'                  // SHA-256 dari kode akses. Kode bawaan: NGOPI2026 (lihat PANDUAN.txt cara menggantinya)
};
(function(){
  var KEY='efg_demo_unlock_v1';
  function terbuka(){ try{ return localStorage.getItem(KEY)===SAWER.KODE_HASH; }catch(e){ return false; } }
  async function sha(t){ try{ var b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(t)); return Array.from(new Uint8Array(b)).map(function(x){return x.toString(16).padStart(2,'0');}).join(''); }catch(e){ return 'x'; } }
  var css='#sw{position:fixed;inset:0;z-index:99999;background:linear-gradient(160deg,#0f172a 0,#1e1b4b 55%,#312e81 100%);display:flex;align-items:flex-start;justify-content:center;overflow:auto;padding:20px 14px;font-family:"Plus Jakarta Sans",system-ui,sans-serif}'+
  '#sw .box{background:#fff;border-radius:24px;max-width:380px;width:100%;margin:auto;padding:26px 22px;box-shadow:0 30px 80px rgba(0,0,0,.45);text-align:center}'+
  '#sw .tag{display:inline-block;background:#fff4d6;color:#b45309;font-size:11px;font-weight:800;letter-spacing:1.5px;padding:5px 12px;border-radius:999px}'+
  '#sw h1{font-size:25px;font-weight:800;color:#0f172a;margin:12px 0 6px;letter-spacing:-.02em}'+
  '#sw p{font-size:13.5px;color:#475569;line-height:1.55}'+
  '#sw .nom{display:inline-block;margin:12px 0 4px;background:linear-gradient(135deg,#3b82f6,#6366f1);color:#fff;font-weight:800;font-size:15px;padding:8px 16px;border-radius:12px}'+
  '#sw .qr{margin:14px auto 6px;width:230px;height:230px;border-radius:18px;border:1px solid #e5e7eb;padding:8px;background:#fff;display:flex;align-items:center;justify-content:center}'+
  '#sw .qr img{width:100%;height:100%;object-fit:contain}'+
  '#sw ol{text-align:left;font-size:12.5px;color:#334155;line-height:1.6;margin:12px 4px;padding-left:18px}'+
  '#sw input{width:100%;box-sizing:border-box;border:1.5px solid #e2e8f0;background:#f8fafc;border-radius:12px;padding:12px 14px;font-size:14px;font-weight:700;text-align:center;letter-spacing:2px;outline:none;font-family:inherit;text-transform:uppercase}'+
  '#sw input:focus{border-color:#6366f1;box-shadow:0 0 0 3px rgba(99,102,241,.18)}'+
  '#sw button{width:100%;margin-top:10px;border:none;border-radius:12px;padding:13px;font-size:14px;font-weight:800;font-family:inherit;cursor:pointer;color:#fff;background:linear-gradient(135deg,#3b82f6,#6366f1);box-shadow:0 8px 20px rgba(79,70,229,.3)}'+
  '#sw button.wa{background:linear-gradient(135deg,#16a34a,#22c55e);box-shadow:0 8px 20px rgba(22,163,74,.28)}'+
  '#sw .err{color:#dc2626;font-size:12px;font-weight:700;min-height:16px;margin-top:8px}'+
  '#sw .kecil{font-size:11px;color:#94a3b8;margin-top:12px}'+
  '.demo-pill{position:fixed;left:50%;bottom:10px;transform:translateX(-50%);z-index:9000;background:rgba(15,23,42,.88);color:#fff;font:700 11px "Plus Jakarta Sans",system-ui,sans-serif;padding:7px 14px;border-radius:999px;backdrop-filter:blur(6px);max-width:92vw;text-align:center}';
  function pasang(){
    var st=document.createElement('style'); st.textContent=css; document.head.appendChild(st);
    var wa = SAWER.WA_NOMOR ? '<button class="wa" id="swWa">💬 Kirim Bukti Sawer via WhatsApp</button>' : '';
    var d=document.createElement('div'); d.id='sw';
    d.innerHTML='<div class="box"><span class="tag">AKSES DEMO</span><h1>Sawer Dulu Ya 🙏</h1>'+
      '<p>Aplikasi ini dibuat dengan kerja keras. Untuk membuka demo, sawer dulu lewat <b>QRIS</b>, minimal '+SAWER.TEKS_MINIMAL+'.</p>'+
      '<div class="nom">Minimal '+SAWER.NOMINAL+'</div>'+
      '<div class="qr"><img src="'+SAWER.QRIS_GAMBAR+'" alt="QRIS"></div>'+
      '<ol><li>Scan QRIS di atas dengan m-banking / e-wallet.</li><li>Kirim bukti sawer ke penjual.</li><li>Masukkan <b>kode akses</b> yang diberikan.</li></ol>'+wa+
      '<input id="swKode" placeholder="KODE AKSES" autocomplete="off"><button id="swBtn">Buka Demo</button><div class="err" id="swErr"></div>'+
      '<div class="kecil">Data di demo adalah data contoh &amp; tidak terhubung ke data asli siapa pun.</div></div>';
    document.body.appendChild(d); document.documentElement.style.overflow='hidden';
    async function coba(){ var v=document.getElementById('swKode').value.trim().toUpperCase(); var h=await sha(v);
      if(h===SAWER.KODE_HASH){ try{localStorage.setItem(KEY,h);}catch(e){} d.remove(); document.documentElement.style.overflow=''; pill(); }
      else document.getElementById('swErr').textContent='Kode akses salah. Sawer dulu & minta kodenya ya.'; }
    document.getElementById('swBtn').onclick=coba;
    document.getElementById('swKode').addEventListener('keydown',function(e){ if(e.key==='Enter') coba(); });
    var b=document.getElementById('swWa'); if(b) b.onclick=function(){ window.open('https://wa.me/'+SAWER.WA_NOMOR+'?text='+encodeURIComponent('Halo, saya sudah sawer via QRIS untuk akses demo. Ini buktinya.'),'_blank'); };
  }
  function pill(){
    var p=location.pathname, t='MODE DEMO · data contoh, bukan data asli';
    if(/salesman/i.test(p)) t+=' · PIN: 123456 · pilih kode S001–S007';
    if(/supervisor/i.test(p)) t+=' · Password: demo123';
    var e=document.createElement('div'); e.className='demo-pill'; e.textContent=t; document.body.appendChild(e);
    if(!document.getElementById('swCss')){ var st=document.createElement('style'); st.id='swCss'; st.textContent=css; document.head.appendChild(st); }
  }
  function mulai(){ if(terbuka()) pill(); else pasang(); }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',mulai); else mulai();
})();
