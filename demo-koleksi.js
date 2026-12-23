/* Backend DEMO untuk Laporan Collection: semua data di browser pengunjung (localStorage), tidak ke server. */
(function(){
  var KEY='efg_demo_koleksi_v1', URL0='https://demo.local/koleksi';
  var F=['giro','transfer','qris','tokoQris','mb','nonmb','atmBca','brilink','inna','bsi','mandiri','sisaTunai'];
  var NAMA=['Andi Pratama','Budi Santoso','Candra Wijaya','Dedi Kurniawan','Eko Saputra','Fajar Nugroho','Gunawan Hidayat'];
  function tgl(d){ return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'); }
  function seed(){
    var s={spv:'demo123', slm:[], data:{}}, seedN=7;
    function rnd(){ seedN=(seedN*9301+49297)%233280; return seedN/233280; }
    NAMA.forEach(function(n,i){ s.slm.push({kode:'S00'+(i+1), nama:n, pass:'123456'}); });
    for(var h=0;h<=2;h++){
      var d=new Date(); d.setDate(d.getDate()-h); var t=tgl(d);
      s.slm.forEach(function(x,i){ if(h===0 && i>=5) return;      // hari ini: 2 salesman belum lapor
        var o={kode:x.kode,nama:x.nama,tgl:t};
        F.forEach(function(f){ o[f]=0; });
        o.giro=Math.round(rnd()*8)*1000000; o.transfer=Math.round(5+rnd()*20)*1000000; o.qris=Math.round(rnd()*4)*500000; o.tokoQris=Math.round(rnd()*6);
        // setoran tunai: MB + Non MB harus = ATM BCA + BRILink + Inna + BSI + Mandiri + Sisa Tunai (lolos validasi)
        o.atmBca=Math.round(5+rnd()*15)*1000000; o.brilink=Math.round(rnd()*6)*1000000; o.bsi=Math.round(rnd()*3)*1000000; o.mandiri=Math.round(rnd()*4)*1000000;
        o.sisaTunai=Math.round(rnd()*6)*250000;
        var tunai=o.atmBca+o.brilink+o.inna+o.bsi+o.mandiri+o.sisaTunai;
        o.mb=Math.round(tunai*(0.55+rnd()*0.3)/250000)*250000; o.nonmb=tunai-o.mb;
        if(h===0 && i===2) o.sisaTunai+=1500000;     // contoh 1 laporan dengan selisih (peringatan)
        s.data[t+'|'+x.kode]=o; });
    }
    return s;
  }
  function muat(){ try{ var v=JSON.parse(localStorage.getItem(KEY)); if(v&&v.slm) return v; }catch(e){} var s=seed(); simpan(s); return s; }
  function simpan(s){ try{ localStorage.setItem(KEY,JSON.stringify(s)); }catch(e){} }
  function publik(s){ return s.slm.map(function(x){ return {kode:x.kode,nama:x.nama}; }); }
  function api(p){
    var s=muat(), a=p.action, kode=String(p.kode||'').trim().toUpperCase(), cari=function(k){ for(var i=0;i<s.slm.length;i++) if(s.slm[i].kode===k) return s.slm[i]; return null; };
    if(a==='login'){
      if(kode==='SPV' && p.pass===s.spv) return {status:'ok',role:'spv',nama:'Supervisor Demo',salesman:publik(s)};
      var x=cari(kode); if(x && p.pass===x.pass) return {status:'ok',role:'slm',nama:x.nama};
      return {status:'error',msg:'Kode atau password salah (demo: SPV/demo123, S001–S007/123456)'};
    }
    if(a==='getSalesman') return {status:'ok',salesman:publik(s)};
    if(a==='getData'){ var out=[]; Object.keys(s.data).forEach(function(k){ if(s.data[k].tgl===p.tgl) out.push(s.data[k]); }); return {status:'ok',data:out,salesman:publik(s)}; }
    if(a==='saveData'){ if(!cari(kode)) return {status:'error',msg:'Kode tidak terdaftar'};
      var o={kode:kode,nama:p.nama||cari(kode).nama,tgl:p.tgl}; F.forEach(function(f){ o[f]=Number(p[f])||0; }); s.data[p.tgl+'|'+kode]=o; simpan(s); return {status:'ok'}; }
    if(a==='tambahSalesman'){ if(!kode||cari(kode)||kode==='SPV') return {status:'error',msg:'Kode kosong / sudah ada'}; s.slm.push({kode:kode,nama:p.nama||kode,pass:p.pass||'123456'}); simpan(s); return {status:'ok'}; }
    if(a==='editSalesman'){ var e=cari(kode); if(!e) return {status:'error',msg:'Kode tidak ditemukan'}; if(p.nama) e.nama=p.nama; if(p.pass) e.pass=p.pass; simpan(s); return {status:'ok'}; }
    if(a==='hapusSalesman'){ s.slm=s.slm.filter(function(x){ return x.kode!==kode; }); simpan(s); return {status:'ok'}; }
    if(a==='gantiPassSpv'){ if(p.passLama!==s.spv) return {status:'error',msg:'Password lama salah'}; s.spv=p.passBaru; simpan(s); return {status:'ok'}; }
    return {status:'error',msg:'Aksi tidak dikenal'};
  }
  var asli=window.fetch;
  window.fetch=function(u,o){
    u=String(u); if(u.indexOf(URL0)!==0) return asli.apply(this,arguments);
    var p={}; (u.split('?')[1]||'').split('&').forEach(function(kv){ if(!kv) return; var i=kv.indexOf('='); p[decodeURIComponent(kv.slice(0,i))]=decodeURIComponent((kv.slice(i+1)||'').replace(/\+/g,' ')); });
    var r=api(p), t=JSON.stringify(r);
    return new Promise(function(ok){ setTimeout(function(){ ok({ok:true,status:200,json:function(){return Promise.resolve(JSON.parse(t));},text:function(){return Promise.resolve(t);}}); },150); });
  };
  window.resetDemoKoleksi=function(){ localStorage.removeItem(KEY); };
})();
