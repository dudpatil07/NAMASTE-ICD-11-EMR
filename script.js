let currentMapping = null;

let savedRecords = [];

const mappingDatabase = {

    fever: {
        namasteCode: "DEMO-NAM-001",
        namasteTerm: "Jwara (Fever)",
        icdCode: "DEMO-ICD-001",
        icdTerm: "Fever"
    },

    jwara: {
        namasteCode: "DEMO-NAM-001",
        namasteTerm: "Jwara",
        icdCode: "DEMO-ICD-001",
        icdTerm: "Fever"
    },

    chardi: {
        namasteCode: "DEMO-NAM-002",
        namasteTerm: "Chardi",
        icdCode: "DEMO-ICD-002",
        icdTerm: "Vomiting"
    },

    vomiting: {
        namasteCode: "DEMO-NAM-002",
        namasteTerm: "Chardi (Vomiting)",
        icdCode: "DEMO-ICD-002",
        icdTerm: "Vomiting"
    },

    cough: {
        namasteCode: "DEMO-NAM-003",
        namasteTerm: "Kasa (Cough)",
        icdCode: "DEMO-ICD-003",
        icdTerm: "Cough"
    },

    kasa: {
        namasteCode: "DEMO-NAM-003",
        namasteTerm: "Kasa",
        icdCode: "DEMO-ICD-003",
        icdTerm: "Cough"
    },

    headache: {
        namasteCode: "DEMO-NAM-004",
        namasteTerm: "Shirashoola (Headache)",
        icdCode: "DEMO-ICD-004",
        icdTerm: "Headache"
    },

    fatigue: {
        namasteCode: "DEMO-NAM-005",
        namasteTerm: "Klama (Fatigue)",
        icdCode: "DEMO-ICD-005",
        icdTerm: "Fatigue"
    }

};

function mockLogin() {

    const abhaId =
        document
            .getElementById("abhaId")
            .value
            .trim();

    if (abhaId === "") {

        alert("Please enter an ABHA ID.");

        return;
    }

    document
        .getElementById("tokenBox")
        .classList
        .remove("hidden");

    document
        .getElementById("tokenText")
        .textContent =
            "demo-token-" +
            abhaId +
            "-frontend-only";

    showStatus(
        "Mock ABHA login successful!",
        "success"
    );

}

function mapDiagnosis() {

    const diagnosisInput =
        document
            .getElementById("diagnosis")
            .value
            .trim();

    const normalizedInput =
        diagnosisInput
            .toLowerCase()
            .trim();

    if (diagnosisInput === "") {

        showStatus(
            "Please enter a diagnosis.",
            "error"
        );

        return;
    }

    const language =
        document
            .getElementById("language")
            .value;

    const doctorName =
        document
            .getElementById("doctorName")
            .value
            .trim();

    if (mappingDatabase[normalizedInput]) {

        currentMapping =
            mappingDatabase[normalizedInput];

    } else {

        currentMapping = {
            namasteCode: "DEMO-NAM-GENERAL",
            namasteTerm: diagnosisInput,
            icdCode: "DEMO-ICD-GENERAL",
            icdTerm: "Demo mapping result"
        };

    }

    currentMapping.input =
        diagnosisInput;

    currentMapping.language =
        language;

    currentMapping.doctor =
        doctorName;

    displayMappingResults();

    showStatus(
        "✓ Mapping returned successfully!",
        "success"
    );

}

function displayMappingResults() {

    document
        .getElementById("results")
        .classList
        .remove("hidden");

    document
        .getElementById("inputText")
        .textContent =
            currentMapping.input;

    document
        .getElementById("namasteCode")
        .textContent =
            currentMapping.namasteCode;

    document
        .getElementById("namasteTerm")
        .textContent =
            currentMapping.namasteTerm;

    document
        .getElementById("icdCode")
        .textContent =
            currentMapping.icdCode;

    document
        .getElementById("icdTerm")
        .textContent =
            currentMapping.icdTerm;

    document
        .getElementById("results")
        .scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

}

function showStatus(message, type) {

    const status =
        document.getElementById(
            "statusMessage"
        );

    status.textContent = message;

    status.className =
        "status-message " + type;

    status.classList.remove("hidden");

}

function saveToEMR() {

    if (currentMapping === null) {

        alert(
            "Please map a diagnosis first."
        );

        return;
    }

    const abhaId =
        document
            .getElementById("abhaId")
            .value
            .trim();

    const record = {

        abhaId:
            abhaId ||
            "ABHA-TEST-001",

        diagnosis:
            currentMapping.input,

        namaste:
            currentMapping.namasteCode,

        icd:
            currentMapping.icdCode,

        doctor:
            currentMapping.doctor ||
            "Dr. Demo"

    };

    savedRecords.push(record);

    updateEMRTable();

    showStatus(
        "✓ Record saved to mock EMR successfully!",
        "success"
    );

    document
        .getElementById("emrTable")
        .scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

}

function updateEMRTable() {

    const table =
        document.getElementById(
            "emrTable"
        );

    table.innerHTML = "";

    savedRecords.forEach(record => {

        const row =
            document.createElement("tr");

        row.innerHTML = `
            <td>${record.abhaId}</td>
            <td>${record.diagnosis}</td>
            <td>${record.namaste}</td>
            <td>${record.icd}</td>
            <td>${record.doctor}</td>
        `;

        table.appendChild(row);

    });

    document
        .getElementById("recordCount")
        .textContent =
            savedRecords.length +
            (savedRecords.length === 1
                ? " Record"
                : " Records");

}