const locations=[{id:'rw08',name:'Urban farming Pondok Kelapa',area:'Pilot 01 · Becakayu, RW 08',type:'Urban farming',summary:'Aktivitas kebun warga pada lokasi percontohan. Detail titik dan kondisi fasilitas perlu dikonfirmasi langsung.',tags:['Urban farming','Komunitas warga'],source:'Rujukan ANTARA tercantum pada bahan UTS dan README.',status:'Perlu verifikasi'}];
const cards=document.querySelector('#cards'),empty=document.querySelector('#empty'),results=document.querySelector('#results');
function render(filter='Semua'){
 const rows=filter==='Semua'?locations:locations.filter(x=>x.type===filter);
 cards.innerHTML=rows.map(x=>'<article class="card" tabindex="0" role="button" aria-label="Buka detail '+x.name+'" data-id="'+x.id+'"><div class="kicker"><span><i class="dot"></i>'+x.status.toUpperCase()+'</span><span>01 / 01</span></div><h3>'+x.name+'</h3><p>'+x.area+' · '+x.summary+'</p><span class="tag">'+x.type+'</span><span class="tag pending">Data awal</span><div class="card-foot">Informasi awal · belum diverifikasi<br><b style="color:#456b4e">Detail lokasi ↗</b></div></article>').join('');
 empty.hidden=rows.length>0;cards.hidden=rows.length===0;
 document.querySelectorAll('.card').forEach(c=>{const open=()=>detail(c);c.addEventListener('click',open);c.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();open()}})});
}
function detail(card){
 const old=card.querySelector('.extra');if(old){old.remove();return}
 const x=locations.find(a=>a.id===card.dataset.id),d=document.createElement('div');d.className='extra';
 d.innerHTML='<b>Yang diketahui</b><br>Aktivitas: '+x.type+'.<br><b>Yang perlu dicek</b><br>Posisi presisi, jadwal, fasilitas, akses, dan pengelola.<br><b>Sumber & status</b><br>'+x.source+'<br>Gunakan sebagai bahan awal, bukan data final.';
 card.append(d);
}
document.querySelectorAll('.filters button').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('.filters button').forEach(x=>x.classList.remove('active'));b.classList.add('active');render(b.dataset.filter)}));
document.querySelector('#viewToggle').addEventListener('click',e=>{const map=results.classList.toggle('map-only');e.currentTarget.textContent=map?'▦　Tampilan daftar':'▦　Tampilan peta'});
document.querySelector('#pin').addEventListener('click',()=>{const card=document.querySelector('.card');if(card)detail(card)});
const msg=document.querySelector('#message');msg.addEventListener('input',()=>document.querySelector('#count').textContent=msg.value.length+' / 240');
document.querySelector('#form').addEventListener('submit',e=>{e.preventDefault();document.querySelector('#status').textContent='Terima kasih. Ini simulasi prototipe; masukan tidak dikirim atau disimpan.';e.currentTarget.reset();document.querySelector('#count').textContent='0 / 240'});
render();
