import {
    collection,
    getDocs,
    doc,
    getDoc,
    updateDoc
} from "https://www.gstatic.com/firebasejs/12.17.1/firebase-firestore.js";

import {
    db
} from "./firebase-config.js";


const applicationsContainer =
document.getElementById("applicationsContainer");

const applicationsSection =
document.getElementById("applicationsSection");

const applicationDetailsSection =
document.getElementById("applicationDetailsSection");

const applicationDetails =
document.getElementById("applicationDetails");


/*====================================
LOAD APPLICATIONS FROM FIREBASE
====================================*/

async function loadApplications(){

    applicationsContainer.innerHTML = `
        <p>Loading applications...</p>
    `;

    try{

        const snapshot =
        await getDocs(
            collection(db, "applications")
        );

        applicationsContainer.innerHTML = "";

        let foundApplications = 0;


        snapshot.forEach(function(applicationDoc){

            const application =
            applicationDoc.data();


            if(application.submitted !== true){
                return;
            }


            foundApplications++;


            const card =
            document.createElement("div");

            card.className =
            "dashboard-card";


            card.innerHTML = `

                <h3>
                    ${application.fullNames || ""}
                    ${application.surname || ""}
                </h3>


                <p>
                    <strong>
                    Reference Number:
                    </strong>

                    ${
                        application.referenceNumber ||
                        "Not Available"
                    }
                </p>


                <p>
                    <strong>
                    ID Number:
                    </strong>

                    ${
                        application.idNumber ||
                        "Not Available"
                    }
                </p>


                <p>
                    <strong>
                    Status:
                    </strong>

                    ${
                        application.status ||
                        "Submitted"
                    }
                </p>


                <br>


                <button
                type="button"
                class="next-button"
                onclick="openApplication('${applicationDoc.id}')">

                    Open Application

                </button>

            `;


            applicationsContainer.appendChild(card);

        });


        if(foundApplications === 0){

            applicationsContainer.innerHTML = `
                <p>
                    No submitted applications received yet.
                </p>
            `;

        }

    }
    catch(error){

        console.error(
            "Error loading applications:",
            error
        );

        applicationsContainer.innerHTML = `
            <p>
                ❌ Unable to load applications.
            </p>
        `;

    }

}


/*====================================
OPEN APPLICATION
====================================*/

async function openApplication(applicationId){

    try{

        const applicationRef =
        doc(
            db,
            "applications",
            applicationId
        );


        const applicationSnapshot =
        await getDoc(applicationRef);


        if(!applicationSnapshot.exists()){

            alert(
                "Application could not be found."
            );

            return;

        }


        const application =
        applicationSnapshot.data();


        applicationDetails.innerHTML = `

            <!-- APPLICANT INFORMATION -->

            <h3>
            Applicant Information
            </h3>


            <p>
            <strong>Full Names:</strong><br>
            ${application.fullNames || "Not provided"}
            </p>


            <p>
            <strong>Surname:</strong><br>
            ${application.surname || "Not provided"}
            </p>


            <p>
            <strong>ID Number:</strong><br>
            ${application.idNumber || "Not provided"}
            </p>


            <p>
            <strong>Date of Birth:</strong><br>
            ${application.dateOfBirth || "Not provided"}
            </p>


            <p>
            <strong>Gender:</strong><br>
            ${application.gender || "Not provided"}
            </p>


            <p>
            <strong>Cellphone:</strong><br>
            ${application.mobileNumber || "Not provided"}
            </p>


            <p>
            <strong>Relative Contact:</strong><br>
            ${application.relativeNumber || "Not provided"}
            </p>


            <p>
            <strong>Email:</strong><br>
            ${application.email || "Not provided"}
            </p>


            <hr>


            <!-- ACADEMIC INFORMATION -->

            <h3>
            Academic Information
            </h3>


            <p>
            <strong>Institution:</strong><br>
            ${application.institution || "Not provided"}
            </p>


            <p>
            <strong>Qualification:</strong><br>
            ${application.qualification || "Not provided"}
            </p>


            <p>
            <strong>Student Number:</strong><br>
            ${application.studentNumber || "Not provided"}
            </p>


            <p>
            <strong>Year of Study:</strong><br>
            ${application.yearOfStudy || "Not provided"}
            </p>


            <hr>


            <!-- APPLICATION INFORMATION -->

            <h3>
            Application Information
            </h3>


            <p>
            <strong>Reference Number:</strong><br>
            ${
                application.referenceNumber ||
                "Not available"
            }
            </p>


            <p>
            <strong>Submitted Date:</strong><br>

            ${
                application.submittedDate
                ?
                new Date(
                    application.submittedDate
                ).toLocaleString()
                :
                "Not available"
            }

            </p>


            <hr>


            <!-- DOCUMENTS -->

            <h3>
            Supporting Documents
            </h3>


            <div class="dashboard-card">

                <p>
                <strong>
                Certified ID Copy of Applicant
                </strong>
                </p>

                <button
                type="button"
                class="back-btn"
                disabled>

                View Document

                </button>

            </div>


            <div class="dashboard-card">

                <p>
                <strong>
                Certified ID Copy of Parent / Guardian
                </strong>
                </p>

                <button
                type="button"
                class="back-btn"
                disabled>

                View Document

                </button>

            </div>


            <div class="dashboard-card">

                <p>
                <strong>
                Latest Academic / Matric Results
                </strong>
                </p>

                <button
                type="button"
                class="back-btn"
                disabled>

                View Document

                </button>

            </div>


            <div class="dashboard-card">

                <p>
                <strong>
                Proof of Residence
                </strong>

                <br>

                <small>
                Optional
                </small>

                </p>

                <button
                type="button"
                class="back-btn"
                disabled>

                View Document

                </button>

            </div>


            <div class="dashboard-card">

                <p>
                <strong>
                Admission Letter / Proof of Acceptance
                </strong>

                <br>

                <small>
                Optional
                </small>

                </p>

                <button
                type="button"
                class="back-btn"
                disabled>

                View Document

                </button>

            </div>


            <hr>


            <!-- ADMIN DECISION -->

            <h3>
            Administrator Decision
            </h3>


            <label>
            Application Status
            </label>


            <select id="adminStatus">

                <option value="Submitted">
                Submitted
                </option>

                <option value="Pending">
                Pending
                </option>

                <option value="Approved">
                Approved
                </option>

                <option value="Conditionally Approved">
                Conditionally Approved
                </option>

                <option value="Rejected">
                Rejected
                </option>

            </select>


            <br><br>


            <label>
            Administrator Comment
            </label>


            <textarea
            id="adminComment"
            rows="6"
            placeholder="Enter administrator comment..."></textarea>


            <br><br>


            <button
            type="button"
            class="next-button"
            onclick="updateApplication('${applicationId}')">

            UPDATE APPLICATION

            </button>


            <div
            id="updateMessage"
            style="display:none;">

            </div>

        `;


        document.getElementById(
            "adminStatus"
        ).value =
        application.status ||
        "Submitted";


        document.getElementById(
            "adminComment"
        ).value =
        application.adminComment ||
        "";


        applicationsSection.style.display =
        "none";


        applicationDetailsSection.style.display =
        "block";


        window.scrollTo(0,0);

    }
    catch(error){

        console.error(
            "Error opening application:",
            error
        );

        alert(
            "Unable to open application."
        );

    }

}


/*====================================
UPDATE APPLICATION
====================================*/

async function updateApplication(applicationId){

    const newStatus =
    document.getElementById(
        "adminStatus"
    ).value;


    const newComment =
    document.getElementById(
        "adminComment"
    ).value.trim();


    try{

        const applicationRef =
        doc(
            db,
            "applications",
            applicationId
        );


        await updateDoc(
            applicationRef,
            {

                status:
                newStatus,

                adminComment:
                newComment,

                updatedDate:
                new Date().toISOString()

            }
        );


        const updateMessage =
        document.getElementById(
            "updateMessage"
        );


        updateMessage.innerHTML = `

            <p>
            ✅ Application updated successfully.
            </p>

        `;


        updateMessage.style.display =
        "block";


        setTimeout(function(){

            updateMessage.style.display =
            "none";

        },3000);

    }
    catch(error){

        console.error(
            "Error updating application:",
            error
        );

        alert(
            "Unable to update application."
        );

    }

}


/*====================================
CLOSE APPLICATION
====================================*/

function closeApplication(){

    applicationDetailsSection.style.display =
    "none";


    applicationsSection.style.display =
    "block";


    loadApplications();


    window.scrollTo(0,0);

}


/*====================================
MAKE FUNCTIONS AVAILABLE
====================================*/

window.openApplication =
openApplication;

window.updateApplication =
updateApplication;

window.closeApplication =
closeApplication;


/*====================================
START
====================================*/

loadApplications();