/*====================================
CHECK STATUS - FIRESTORE LIVE
====================================*/

import {
    doc,
    onSnapshot
} from "https://www.gstatic.com/firebasejs/12.17.1/firebase-firestore.js";

import {
    db
} from "./firebase-config.js";


/*====================================
ELEMENTS
====================================*/

const referenceLabel =
document.getElementById("applicationReference");

const statusLabel =
document.getElementById("applicationStatus");

const submitDateLabel =
document.getElementById("submittedDate");


/*====================================
LOGGED IN USER
====================================*/

const loggedInUser =
JSON.parse(
    localStorage.getItem("loggedInUser")
);


if(!loggedInUser){

    window.location.href =
    "login.html";

}


/*====================================
APPLICATION REFERENCE
====================================*/

const applicationRef =
doc(
    db,
    "applications",
    loggedInUser.email
);


/*====================================
LIVE APPLICATION LISTENER
====================================*/

onSnapshot(
    applicationRef,

    function(snapshot){

        if(!snapshot.exists()){

            if(statusLabel){

                statusLabel.textContent =
                "Application not found.";

            }

            return;

        }


        const application =
        snapshot.data();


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

                displayStatus =
                "🎉 Congratulations! Your bursary application has been approved.";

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


            case "Pending":

                displayStatus =
                application.adminComment ||
                "🟡 Your application is currently under review.";

                break;


            default:

                displayStatus =
                "✅ Your application has been submitted and is awaiting review.";

        }


        if(statusLabel){

            statusLabel.textContent =
            displayStatus;

        }


        /*==========================
        SUBMITTED DATE
        ==========================*/

        if(
            submitDateLabel &&
            application.submittedDate
        ){

            submitDateLabel.textContent =
            new Date(
                application.submittedDate
            ).toLocaleDateString();

        }


        /*==========================
        KEEP LOCAL COPY UPDATED
        ==========================*/

        localStorage.setItem(

            "application_" +
            loggedInUser.email,

            JSON.stringify(application)

        );

    },

    function(error){

        console.error(
            "Live status error:",
            error
        );


        if(statusLabel){

            statusLabel.textContent =
            "Unable to load application status.";

        }

    }
);


/*====================================
LOGOUT
====================================*/

function logoutUser(){

    localStorage.removeItem(
        "loggedInUser"
    );

    window.location.href =
    "index.html";

}