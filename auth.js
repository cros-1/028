import { initializeApp } from "https://www.gstatic.com/firebasejs/10.13.1/firebase-app.js";
import { getAuth, signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/10.13.1/firebase-auth.js";
import { getDatabase, ref, get } from "https://www.gstatic.com/firebasejs/10.13.1/firebase-database.js";
import { firebaseConfig, ADMIN_EMAIL } from './firebase-config.js';
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getDatabase(app);

document.getElementById('loginBtn').onclick = async ()=>{
  const email = document.getElementById('email').value.trim();
  const pass = document.getElementById('pass').value;
  try{
    const cred = await signInWithEmailAndPassword(auth,email,pass);
    // check admins node
    const key = email.replace('.','%2E');
    const snapshot = await get(ref(db,'admins/'+email));
    const isAdmin = snapshot.exists() && snapshot.val() === true;
    if(isAdmin){
      // go to admin panel
      location.href = 'control.html';
    } else {
      alert('هذا الحساب ليس مشرفا');
      await auth.signOut();
    }
  }catch(err){
    console.error(err);
    alert('فشل تسجيل الدخول: '+err.message);
  }
};