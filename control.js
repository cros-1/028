import { initializeApp } from "https://www.gstatic.com/firebasejs/10.13.1/firebase-app.js";
import { getAuth, signOut } from "https://www.gstatic.com/firebasejs/10.13.1/firebase-auth.js";
import { getDatabase, ref, push, onValue, remove } from "https://www.gstatic.com/firebasejs/10.13.1/firebase-database.js";
import { getStorage, ref as sref, uploadBytes, getDownloadURL } from "https://www.gstatic.com/firebasejs/10.13.1/firebase-storage.js";
import { firebaseConfig, ADMIN_EMAIL } from './firebase-config.js';
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getDatabase(app);
const storage = getStorage(app);

// links
const linksRef = ref(db,'links');
document.getElementById('addLink').onclick = async ()=>{
  const t=document.getElementById('linkTitle').value.trim(); const u=document.getElementById('linkUrl').value.trim();
  if(!t||!u) return alert('أدخل العنوان والرابط');
  await push(linksRef,{title:t,url:u,order:Date.now()}); document.getElementById('linkTitle').value='';
};
onValue(linksRef,snap=>{ const el=document.getElementById('linksList'); el.innerHTML=''; const obj=snap.val()||{}; Object.entries(obj).forEach(([id,l])=>{ const d=document.createElement('div'); d.textContent = l.title + ' — ' + l.url; const b=document.createElement('button'); b.textContent='حذف'; b.onclick=()=> remove(ref(db,'links/'+id)); d.appendChild(b); el.appendChild(d); }); });

// ads
const adsRef = ref(db,'ads');
document.getElementById('addAd').onclick = async ()=>{
  const t=document.getElementById('adText').value.trim(); const f=document.getElementById('adFile').files[0];
  let imageUrl=''; if(f){ const r = sref(storage,'ads/'+Date.now()+'_'+f.name); await uploadBytes(r,f); imageUrl = await getDownloadURL(r); }
  if(!t && !imageUrl) return alert('أدخل نصًا أو صورة');
  await push(adsRef,{text:t,imageUrl,ts:Date.now()}); document.getElementById('adText').value='';
};
onValue(adsRef,snap=>{ const el=document.getElementById('adsList'); el.innerHTML=''; const obj=snap.val()||{}; Object.entries(obj).forEach(([id,a])=>{ const d=document.createElement('div'); d.textContent = a.text||'(صورة)'; const b=document.createElement('button'); b.textContent='حذف'; b.onclick=()=> remove(ref(db,'ads/'+id)); d.appendChild(b); el.appendChild(d); }); });

// honors
const honorRef = ref(db,'honor');
document.getElementById('addHonor').onclick = async ()=>{
  const t=document.getElementById('hTitle').value.trim(); const c=document.getElementById('hCenter').value.trim(); const f=document.getElementById('hFile').files[0];
  let imageUrl=''; if(f){ const r = sref(storage,'honor/'+Date.now()+'_'+f.name); await uploadBytes(r,f); imageUrl = await getDownloadURL(r); }
  if(!t) return alert('أدخل عنوان'); await push(honorRef,{title:t,center:c,imageUrl,ts:Date.now()}); document.getElementById('hTitle').value=''; document.getElementById('hCenter').value=''; document.getElementById('hFile').value='';
};
onValue(honorRef,snap=>{ const el=document.getElementById('honorList'); el.innerHTML=''; const obj=snap.val()||{}; Object.entries(obj).forEach(([id,b])=>{ const d=document.createElement('div'); d.className='section'; d.innerHTML = (b.imageUrl? '<img src="'+b.imageUrl+'" style="max-width:160px;border-radius:8px"/>' : '') + '<div style="font-weight:800">'+(b.title||'')+'</div><div style="opacity:.7">'+(b.center||'')+'</div>'; const btn=document.createElement('button'); btn.textContent='حذف'; btn.onclick=()=> remove(ref(db,'honor/'+id)); d.appendChild(btn); el.appendChild(d); }); });

