/*====================================
STEP 4
====================================*/

import {
    doc,
    setDoc
} from "https://www.gstatic.com/firebasejs/12.17.1/firebase-firestore.js";

import {
    db
} from "./firebase-config.js";


const step4Form =
document.getElementById("step4Form");


if(step4Form){

const loggedInUser =
JSON.parse(
    localStorage.getItem("loggedInUser")
);


if(!loggedInUser){

window.location.href =
"login.html";

}


/*====================================
LOAD EXISTING APPLICATION
====================================*/

let application =
JSON.parse(

localStorage.getItem(

"application_" +
loggedInUser.email

)

);


if(!application){

window.location.href =
"bursary-application-step1.html";

}


/*====================================
SUBMIT APPLICATION
====================================*/

step4Form.addEventListener(
"submit",
async function(e){

e.preventDefault();


/*==========================
GENERATE REFERENCE NUMBER
==========================*/

const year =
new Date().getFullYear();

const random =
Math.floor(
100000 +
Math.random() * 900000
);

const reference =
"UMD-" +
year +
"-" +
random;


/*==========================
UPDATE APPLICATION
==========================*/

application.referenceNumber =
reference;

application.submitted =
true;

application.status =
"Submitted";

application.submittedDate =
new Date().toISOString();

application.currentStep =
4;


/*==========================
SAVE TO FIRESTORE
==========================*/

try{

await setDoc(

doc(
db,
"applications",
loggedInUser.email
),

application

);


/*==========================
KEEP LOCAL COPY
==========================*/

localStorage.setItem(

"application_" +
loggedInUser.email,

JSON.stringify(
application
)

);


/*==========================
OPEN SUBMITTED PAGE
==========================*/

window.location.href =
"application-submitted.html";


}
catch(error){

console.error(
"Application submission error:",
error
);

alert(
"Unable to submit application. Please try again."
);

}

});

}