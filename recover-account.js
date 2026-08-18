import {
    collection,
    query,
    where,
    getDocs
} from "https://www.gstatic.com/firebasejs/12.17.1/firebase-firestore.js";

import {
    sendPasswordResetEmail
} from "https://www.gstatic.com/firebasejs/12.17.1/firebase-auth.js";

import {
    auth,
    db
} from "./firebase-config.js";


const recoverAccountForm =
document.getElementById("recoverAccountForm");

if(recoverAccountForm){

recoverAccountForm.addEventListener(
"submit",
async function(e){

e.preventDefault();


const idNumber =
document.getElementById("idNumber")
.value
.trim();


const accountDetails =
document.getElementById("accountDetails");

const accountError =
document.getElementById("accountError");

const accountErrorTitle =
document.getElementById("accountErrorTitle");

const recoveredEmail =
document.getElementById("recoveredEmail");

const recoverAccountBtn =
document.getElementById("recoverAccountBtn");


accountDetails.style.display =
"none";

accountError.style.display =
"none";


if(idNumber.length !== 13){

accountErrorTitle.innerHTML =
"❌ Please enter a valid 13-digit South African ID number.";

accountError.style.display =
"block";

return;

}


recoverAccountBtn.disabled =
true;

recoverAccountBtn.textContent =
"SEARCHING...";


try{


/* FIND STUDENT BY ID */

const studentQuery =
query(
collection(db, "student_profiles"),
where("idNumber", "==", idNumber)
);


const result =
await getDocs(studentQuery);


if(result.empty){

accountErrorTitle.innerHTML =
"❌ Account not found.";

accountError.style.display =
"block";

return;

}


const student =
result.docs[0].data();

const email =
student.email;


/* SEND FIREBASE PASSWORD RESET */

await sendPasswordResetEmail(
auth,
email,
{
url:
window.location.origin +
"/login.html"
}
);


/* SHOW RESULT */

recoveredEmail.innerHTML =
"📧 Password reset instructions were sent to:<br><strong>" +
email +
"</strong>";


accountDetails.style.display =
"block";


}
catch(error){

console.error(error);


if(
error.code ===
"auth/invalid-email"
){

accountErrorTitle.innerHTML =
"❌ The registered email address is invalid.";

}

else{

accountErrorTitle.innerHTML =
"❌ Unable to send password reset. Please try again.";

}


accountError.style.display =
"block";

}
finally{

recoverAccountBtn.disabled =
false;

recoverAccountBtn.textContent =
"RECOVER ACCOUNT";

}

});

}