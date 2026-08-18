/*====================================
STEP 1
====================================*/

const step1Form = document.getElementById("step1Form");

if(step1Form){

const loggedInUser =
JSON.parse(localStorage.getItem("loggedInUser"));

if(!loggedInUser){

window.location.href="login.html";

}

const application =
JSON.parse(

localStorage.getItem("application_" + loggedInUser.email)

);

if(application){

document.getElementById("fullNames").value =
application.fullNames || "";

document.getElementById("surname").value =
application.surname || "";

document.getElementById("idNumber").value =
application.idNumber || "";

document.getElementById("dateOfBirth").value =
application.dateOfBirth || "";

document.getElementById("gender").value =
application.gender || "";

document.getElementById("mobileNumber").value =
application.mobileNumber || "";

document.getElementById("relativeNumber").value =
application.relativeNumber || "";

document.getElementById("email").value =
application.email || "";

}

step1Form.addEventListener("submit",function(e){

e.preventDefault();

let applicationData =
JSON.parse(

localStorage.getItem(
"application_" + loggedInUser.email)

) || {};

applicationData.fullNames =
document.getElementById("fullNames").value;

applicationData.surname =
document.getElementById("surname").value;

applicationData.idNumber =
document.getElementById("idNumber").value;

applicationData.dateOfBirth =
document.getElementById("dateOfBirth").value;

applicationData.gender =
document.getElementById("gender").value;

applicationData.mobileNumber =
document.getElementById("mobileNumber").value;

applicationData.relativeNumber =
document.getElementById("relativeNumber").value;

applicationData.email =
document.getElementById("email").value;

applicationData.submitted =
applicationData.submitted || false;

applicationData.currentStep = 1;

localStorage.setItem(

"application_" + loggedInUser.email,

JSON.stringify(applicationData)

);

window.location.href =
"bursary-application-step2.html";

});

}