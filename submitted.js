/*====================================
APPLICATION SUBMITTED
====================================*/

const referenceLabel =
document.getElementById("applicationReference");

const statusLabel =
document.getElementById("applicationStatus");

const submitDateLabel =
document.getElementById("submittedDate");

const loggedInUser =
JSON.parse(localStorage.getItem("loggedInUser"));

if(!loggedInUser){

window.location.href="login.html";

}

const application =
JSON.parse(

localStorage.getItem(

"application_" + loggedInUser.email

)

);

if(!application){

window.location.href="student-dashboard.html";

}

/*==========================
REFERENCE NUMBER
==========================*/

if(referenceLabel){

referenceLabel.textContent =
application.referenceNumber ||
"Not Available";

}

/*==========================
STATUS
==========================*/

let displayStatus = "";

switch(application.status){

case "Approved":

displayStatus = "🎉 Congratulations! Your bursary application has been approved.";

break;

case "Conditionally Approved":

displayStatus =
application.adminComment ||
"🟡 Your application has been conditionally approved.";

break;

case "Rejected":

displayStatus =
application.adminComment ||
"❌ Unfortunately your application was unsuccessful.";

break;

default:

displayStatus =
"✅ Your application has been submitted and is awaiting review.";

}

if(statusLabel){

statusLabel.textContent = displayStatus;

}


/*==========================
DATE
==========================*/

if(submitDateLabel){

submitDateLabel.textContent =
new Date(

application.submittedDate

).toLocaleDateString();

}
/*====================================
LOGOUT
====================================*/

function logoutUser(){

localStorage.removeItem("loggedInUser");

window.location.href="index.html";

}