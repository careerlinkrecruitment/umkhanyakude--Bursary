/*====================================*
* UMKHANYAKUDE DISTRICT BURSARY PROGRAMME
* CREATE ACCOUNT - SUPABASE
*====================================*/
import {
    createUserWithEmailAndPassword
} from "https://www.gstatic.com/firebasejs/12.17.1/firebase-auth.js";

import {
    doc,
    setDoc
} from "https://www.gstatic.com/firebasejs/12.17.1/firebase-firestore.js";

import {
    auth,
    db
} from "./firebase-config.js";


const createAccountForm =
document.getElementById("createAccountForm");


if(createAccountForm){

createAccountForm.addEventListener(
"submit",
async function(e){

e.preventDefault();


const fullName =
document.getElementById("fullName")
.value.trim();

const idNumber =
document.getElementById("idNumber")
.value.trim();

const email =
document.getElementById("email")
.value.trim()
.toLowerCase();

const cellphone =
document.getElementById("cellphone")
.value.trim();

const password =
document.getElementById("password")
.value;

const confirmPassword =
document.getElementById("confirmPassword")
.value;


const successMessage =
document.getElementById("successMessage");

const errorMessage =
document.getElementById("errorMessage");

const errorTitle =
document.getElementById("errorTitle");

const createAccountBtn =
document.getElementById("createAccountBtn");


successMessage.style.display = "none";
errorMessage.style.display = "none";


/* PASSWORD CHECK */

if(password !== confirmPassword){

errorTitle.innerHTML =
"❌ Passwords do not match";

errorMessage.style.display =
"block";

return;

}


/* BUTTON */

createAccountBtn.disabled = true;

createAccountBtn.textContent =
"CREATING ACCOUNT...";


try{

/* CREATE FIREBASE AUTH ACCOUNT */

const account =
await createUserWithEmailAndPassword(
auth,
email,
password
);

const user =
account.user;


/* SAVE STUDENT PROFILE */

await setDoc(
doc(
db,
"student_profiles",
user.uid
),
{

fullName: fullName,

idNumber: idNumber,

cellphone: cellphone,

email: email,

createdAt: new Date()

}
);


/* SUCCESS */

createAccountForm.reset();


successMessage.innerHTML = `
<div class="success-icon">✅</div>

<h3>Account Created Successfully</h3>

<p>
Your account is now ready.
</p>

<p>
<strong>
You can now login to start your bursary application.
</strong>
</p>
`;

successMessage.style.display =
"block";


setTimeout(function(){

successMessage.style.display =
"none";

},4000);


}
catch(error){

console.error(error);


/* EMAIL ALREADY EXISTS */

if(
error.code ===
"auth/email-already-in-use"
){

errorTitle.innerHTML =
"❌ Email Address already exists";

}


/* INVALID EMAIL */

else if(
error.code ===
"auth/invalid-email"
){

errorTitle.innerHTML =
"❌ Invalid email address";

}


/* WEAK PASSWORD */

else if(
error.code ===
"auth/weak-password"
){

errorTitle.innerHTML =
"❌ Password is too weak";

}


/* OTHER ERROR */

else{

errorTitle.innerHTML =
"❌ " +
(
error.message ||
"Unable to create account."
);

}


errorMessage.style.display =
"block";

}
finally{

createAccountBtn.disabled =
false;

createAccountBtn.textContent =
"CREATE ACCOUNT";

}

});

}
