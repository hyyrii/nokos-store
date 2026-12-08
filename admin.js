const KEY="nokos_admin_products_v1";
const starter=[
{id:"demo-id",name:"Nomor Indonesia",region:"Indonesia",category:"Nomor lokal",price:"",status:"Menunggu provider",description:"Contoh kategori. Belum tersedia untuk dibeli."},
{id:"demo-global",name:"Nomor Internasional",region:"Internasional",category:"Nomor luar negeri",price:"",status:"Menunggu provider",description:"Negara dan ketersediaan mengikuti provider resmi."},
{id:"demo-service",name:"Layanan digital",region:"Internasional",category:"Layanan pilihan",price:"",status:"Menunggu provider",description:"Hanya ditampilkan jika diizinkan provider dan platform tujuan."}
];
const $=id=>document.getElementById(id);
let products;
try{products=JSON.parse(localStorage.getItem(KEY))||starter.slice()}catch(e){products=starter.slice()}
function persist(){localStorage.setItem(KEY,JSON.stringify(products))}
function esc(s){return String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function reset(){ $("product-form").reset();$("product-id").value="";$("form-title").textContent="Tambah produk";$("save-btn").textContent="Simpan produk"}
function render(){ $("product-list").innerHTML=products.length?products.map(p=>`<div class="admin-row"><div class="row-info"><b>${esc(p.name)}</b><small>${esc(p.region)} · ${esc(p.category)} · ${p.price!==""&&p.price!=null?"Rp "+Number(p.price).toLocaleString("id-ID"):"Harga belum ditetapkan"}</small><small>${esc(p.status)}</small></div><div class="row-buttons"><button class="btn secondary compact" data-edit="${esc(p.id)}">Edit</button><button class="btn danger compact" data-delete="${esc(p.id)}">Hapus</button></div></div>`).join(""):'<p class="muted">Belum ada produk.</p>'}
$("product-form").addEventListener("submit",e=>{e.preventDefault();const id=$("product-id").value||("p-"+Date.now());const item={id,name:$("name").value.trim(),region:$("region").value,category:$("category").value.trim(),price:$("price").value,status:$("status").value,description:$("description").value.trim()};if(!item.name||!item.category)return;$("product-id").value?products=products.map(p=>p.id===id?item:p):products.unshift(item);persist();render();reset();$("message").textContent="Tersimpan di browser perangkat ini."});
$("product-list").addEventListener("click",e=>{const edit=e.target.closest("[data-edit]")?.dataset.edit;const del=e.target.closest("[data-delete]")?.dataset.delete;if(edit){const p=products.find(x=>x.id===edit);if(!p)return;$("product-id").value=p.id;$("name").value=p.name;$("region").value=p.region;$("category").value=p.category;$("price").value=p.price??"";$("status").value=p.status;$("description").value=p.description||"";$("form-title").textContent="Edit produk";$("save-btn").textContent="Simpan perubahan";window.scrollTo({top:0,behavior:"smooth"})}if(del&&confirm("Hapus produk ini?")){products=products.filter(p=>p.id!==del);persist();render();$("message").textContent="Produk dihapus dari penyimpanan lokal."}});
$("reset-btn").addEventListener("click",reset);
$("restore-btn").addEventListener("click",()=>{if(confirm("Pulihkan katalog contoh? Data lokal saat ini akan diganti.")){products=starter.slice();persist();render();reset();$("message").textContent="Katalog contoh dipulihkan."}});
render();