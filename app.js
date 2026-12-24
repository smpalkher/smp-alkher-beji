const read=(key)=>JSON.parse(localStorage.getItem(key)||"[]");
const save=(key,data)=>localStorage.setItem(key,JSON.stringify(data));
let students=read("alkher_students"), teachers=read("alkher_teachers");
const $=id=>document.getElementById(id);
function showPage(name){document.querySelectorAll(".page").forEach(p=>p.classList.toggle("hidden",p.id!==name));document.querySelectorAll(".nav").forEach(b=>b.classList.toggle("active",b.dataset.page===name));$("page-title").textContent={dashboard:"Dashboard",students:"Data Siswa",teachers:"Data Guru"}[name];render()}
document.querySelectorAll("[data-page]").forEach(b=>b.addEventListener("click",()=>showPage(b.dataset.page)));
document.querySelectorAll("[data-go]").forEach(b=>b.addEventListener("click",()=>showPage(b.dataset.go)));
function row(cells,action){return `<tr>${cells.map(v=>`<td>${escapeHtml(v)}</td>`).join("")}<td><button data-delete="${action}">Hapus</button></td></tr>`}
function escapeHtml(v){return String(v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function render(){
 $("student-count").textContent=students.length;$("teacher-count").textContent=teachers.length;
 const sq=($("student-search")?.value||"").toLowerCase(),tq=($("teacher-search")?.value||"").toLowerCase();
 $("student-table").innerHTML=students.filter(s=>(s.nis+s.name+s.class).toLowerCase().includes(sq)).map(s=>row([s.nis,s.name,s.class,s.year],"student:"+s.id)).join("")||'<tr><td class="empty" colspan="5">Belum ada data siswa.</td></tr>';
 $("teacher-table").innerHTML=teachers.filter(t=>(t.nip+t.name+t.subject).toLowerCase().includes(tq)).map(t=>row([t.nip,t.name,t.subject,t.status],"teacher:"+t.id)).join("")||'<tr><td class="empty" colspan="5">Belum ada data guru.</td></tr>';
}
$("student-form").addEventListener("submit",e=>{e.preventDefault();const f=new FormData(e.target),nis=f.get("nis").trim();if(students.some(s=>s.nis===nis)){alert("NIS sudah terdaftar.");return}students.push({id:crypto.randomUUID(),nis,name:f.get("name").trim(),class:f.get("class").trim(),year:f.get("year")});save("alkher_students",students);e.target.reset();render()});
$("teacher-form").addEventListener("submit",e=>{e.preventDefault();const f=new FormData(e.target),nip=f.get("nip").trim();if(teachers.some(t=>t.nip===nip)){alert("NIP/ID Guru sudah terdaftar.");return}teachers.push({id:crypto.randomUUID(),nip,name:f.get("name").trim(),subject:f.get("subject").trim(),status:f.get("status")});save("alkher_teachers",teachers);e.target.reset();render()});
document.addEventListener("click",e=>{const b=e.target.closest("[data-delete]");if(!b)return;if(!confirm("Hapus data ini?"))return;const [type,id]=b.dataset.delete.split(":");if(type==="student"){students=students.filter(x=>x.id!==id);save("alkher_students",students)}else{teachers=teachers.filter(x=>x.id!==id);save("alkher_teachers",teachers)}render()});
$("student-search").addEventListener("input",render);$("teacher-search").addEventListener("input",render);render();
