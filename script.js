// ==========================================
// JOB APPLICATION TRACKER - COMPLETE SCRIPT
// ==========================================

// Get HTML elements
const companyInput = document.getElementById("companyName");
const positionInput = document.getElementById("jobPosition");
const statusInput = document.getElementById("jobStatus");
const addButton = document.getElementById("addButton");
const applicationsContainer = document.querySelector(".applications");

// Load saved applications
let applications = JSON.parse(localStorage.getItem("jobApplications")) || [];

// Edit mode
let editIndex = -1;


// ==========================================
// CREATE SEARCH BOX
// ==========================================

const searchBox = document.createElement("input");

searchBox.type = "text";
searchBox.placeholder = "Search applications...";
searchBox.id = "searchBox";

applicationsContainer.parentNode.insertBefore(
    searchBox,
    applicationsContainer
);


// ==========================================
// CREATE STATUS FILTER
// ==========================================

const filterStatus = document.createElement("select");

filterStatus.id = "filterStatus";

filterStatus.innerHTML = `
    <option value="All">All Status</option>
    <option value="Applied">Applied</option>
    <option value="Interview">Interview</option>
    <option value="Rejected">Rejected</option>
    <option value="Offer">Offer</option>
`;

applicationsContainer.parentNode.insertBefore(
    filterStatus,
    applicationsContainer
);


// ==========================================
// CREATE STATISTICS AREA
// ==========================================

const statistics = document.createElement("div");

statistics.id = "statistics";

applicationsContainer.parentNode.insertBefore(
    statistics,
    applicationsContainer
);


// ==========================================
// CREATE CLEAR ALL BUTTON
// ==========================================

const clearButton = document.createElement("button");

clearButton.id = "clearButton";
clearButton.textContent = "Clear All Applications";

applicationsContainer.parentNode.appendChild(clearButton);


// ==========================================
// SAVE APPLICATIONS
// ==========================================

function saveApplications() {

    localStorage.setItem(
        "jobApplications",
        JSON.stringify(applications)
    );

}


// ==========================================
// DISPLAY APPLICATIONS
// ==========================================

function displayApplications() {

    applicationsContainer.innerHTML = "";

    const searchText = searchBox.value.toLowerCase();

    const selectedStatus = filterStatus.value;


    applications.forEach(function(application, index) {

        const companyMatch =
            application.company.toLowerCase().includes(searchText);

        const positionMatch =
            application.position.toLowerCase().includes(searchText);

        const statusMatch =
            selectedStatus === "All" ||
            application.status === selectedStatus;


        if (
            (companyMatch || positionMatch) &&
            statusMatch
        ) {

            const applicationDiv =
                document.createElement("div");

            applicationDiv.className =
                "application-card";


            applicationDiv.innerHTML = `
                <h3>${application.company}</h3>

                <p>
                    <strong>Position:</strong>
                    ${application.position}
                </p>

                <p>
                    <strong>Status:</strong>
                    ${application.status}
                </p>

                <p>
                    <strong>Date:</strong>
                    ${application.date}
                </p>

                <button class="edit-button">
                    Edit
                </button>

                <button class="delete-button">
                    Delete
                </button>
            `;


            // EDIT BUTTON

            applicationDiv
                .querySelector(".edit-button")
                .addEventListener("click", function() {

                    companyInput.value =
                        application.company;

                    positionInput.value =
                        application.position;

                    statusInput.value =
                        application.status;

                    editIndex = index;

                    addButton.textContent =
                        "Update Application";

                });


            // DELETE BUTTON

            applicationDiv
                .querySelector(".delete-button")
                .addEventListener("click", function() {

                    const confirmDelete =
                        confirm(
                            "Delete this application?"
                        );

                    if (confirmDelete) {

                        applications.splice(index, 1);

                        saveApplications();

                        displayApplications();

                    }

                });


            applicationsContainer.appendChild(
                applicationDiv
            );

        }

    });


    updateStatistics();

}


// ==========================================
// ADD / UPDATE APPLICATION
// ==========================================

addButton.addEventListener("click", function() {

    const company =
        companyInput.value.trim();

    const position =
        positionInput.value.trim();

    const status =
        statusInput.value;


    // Validation

    if (company === "") {

        alert("Please enter company name.");

        return;

    }


    if (position === "") {

        alert("Please enter job position.");

        return;

    }


    if (status === "") {

        alert("Please select a status.");

        return;

    }


    // UPDATE EXISTING APPLICATION

    if (editIndex !== -1) {

        applications[editIndex].company =
            company;

        applications[editIndex].position =
            position;

        applications[editIndex].status =
            status;

        editIndex = -1;

        addButton.textContent =
            "Add Application";

    }


    // ADD NEW APPLICATION

    else {

        const today =
            new Date().toLocaleDateString();


        const newApplication = {

            company: company,

            position: position,

            status: status,

            date: today

        };


        applications.push(
            newApplication
        );

    }


    saveApplications();

    displayApplications();


    // Clear form

    companyInput.value = "";

    positionInput.value = "";

    statusInput.value = "";

});


// ==========================================
// SEARCH
// ==========================================

searchBox.addEventListener(
    "input",
    displayApplications
);


// ==========================================
// FILTER
// ==========================================

filterStatus.addEventListener(
    "change",
    displayApplications
);


// ==========================================
// CLEAR ALL APPLICATIONS
// ==========================================

clearButton.addEventListener("click", function() {

    if (applications.length === 0) {

        alert("There are no applications to clear.");

        return;

    }


    const confirmClear =
        confirm(
            "Are you sure you want to delete ALL applications?"
        );


    if (confirmClear) {

        applications = [];

        saveApplications();

        displayApplications();

    }

});


// ==========================================
// STATISTICS
// ==========================================

function updateStatistics() {

    const total =
        applications.length;


    const applied =
        applications.filter(
            app => app.status === "Applied"
        ).length;


    const interview =
        applications.filter(
            app => app.status === "Interview"
        ).length;


    const rejected =
        applications.filter(
            app => app.status === "Rejected"
        ).length;


    const offer =
        applications.filter(
            app => app.status === "Offer"
        ).length;


    statistics.innerHTML = `
        <h3>Application Statistics</h3>

        <p>Total Applications: ${total}</p>

        <p>Applied: ${applied}</p>

        <p>Interview: ${interview}</p>

        <p>Rejected: ${rejected}</p>

        <p>Offer: ${offer}</p>
    `;

}


// ==========================================
// LOAD SAVED DATA WHEN PAGE OPENS
// ==========================================

displayApplications();


// ==========================================
// TEST MESSAGE
// ==========================================

console.log(
    "Job Application Tracker is running successfully!"
);