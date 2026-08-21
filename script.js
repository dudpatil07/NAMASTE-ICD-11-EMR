let currentPatient = null;
let selectedSymptoms = [];
let selectedICD = null;
let emrRecords = [];


/* SHOW SECTIONS */

function hideAllSections() {
    document.getElementById("dashboard").classList.add("hidden");
    document.getElementById("assessment").classList.add("hidden");
    document.getElementById("icd").classList.add("hidden");
    document.getElementById("emr").classList.add("hidden");
}


function showDashboard() {
    hideAllSections();
    document.getElementById("dashboard").classList.remove("hidden");
}


function showAssessment() {
    hideAllSections();
    document.getElementById("assessment").classList.remove("hidden");
}


function showEMR() {
    hideAllSections();
    document.getElementById("emr").classList.remove("hidden");
}


/* SELECT PATIENT */

function selectPatient(id, name, age, gender) {

    currentPatient = {
        id: id,
        name: name,
        age: age,
        gender: gender
    };

    selectedSymptoms = [];
    selectedICD = null;

    document.getElementById("patientName").textContent = name;

    document.getElementById("patientDetails").textContent =
        "Patient ID: " + id +
        " | Age: " + age +
        " | Gender: " + gender;

    document.getElementById("selectedSymptoms").textContent =
        "No symptoms selected";

    showAssessment();
}


/* SELECT SYMPTOMS */

function toggleSymptom(button, symptom) {

    if (selectedSymptoms.includes(symptom)) {

        selectedSymptoms = selectedSymptoms.filter(
            item => item !== symptom
        );

        button.classList.remove("active");

    } else {

        selectedSymptoms.push(symptom);

        button.classList.add("active");
    }


    if (selectedSymptoms.length === 0) {

        document.getElementById("selectedSymptoms").textContent =
            "No symptoms selected";

    } else {

        document.getElementById("selectedSymptoms").textContent =
            selectedSymptoms.join(", ");
    }
}


/* SHOW ICD PAGE */

function showICD() {

    if (selectedSymptoms.length === 0) {

        alert("Please select at least one symptom.");

        return;
    }

    hideAllSections();

    document.getElementById("icd").classList.remove("hidden");

    document.getElementById("summaryPatient").textContent =
        currentPatient.name;

    document.getElementById("summarySymptoms").textContent =
        selectedSymptoms.join(", ");
}


/* SELECT ICD */

function selectICD(card, code, diagnosis) {

    document.querySelectorAll(".icd-card").forEach(item => {
        item.classList.remove("selected");
    });

    card.classList.add("selected");

    selectedICD = {
        code: code,
        diagnosis: diagnosis
    };
}


/* SAVE TO EMR */

function saveToEMR() {

    if (selectedICD === null) {

        alert("Please select an ICD-11 diagnosis.");

        return;
    }


    let record = {
        patient: currentPatient.name,
        id: currentPatient.id,
        symptoms: selectedSymptoms.join(", "),
        diagnosis: selectedICD.diagnosis,
        code: selectedICD.code
    };


    emrRecords.push(record);


    let row = document.createElement("tr");


    row.innerHTML = `
        <td>${record.patient}</td>
        <td>${record.id}</td>
        <td>${record.symptoms}</td>
        <td>${record.diagnosis}</td>
        <td>${record.code}</td>
    `;


    document.getElementById("emrTable").appendChild(row);


    document.getElementById("recordCount").textContent =
        emrRecords.length;


    alert("Patient record successfully added to EMR!");

    showEMR();
}