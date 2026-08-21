const mapButton = document.getElementById("mapButton");
const saveButton = document.getElementById("saveButton");

const dummyMappings = {
    fever: {
        namasteCode: "NAM-001",
        namasteTerm: "Jwara",
        icdCode: "MG26.0",
        icdTerm: "Fever"
    },

    headache: {
        namasteCode: "NAM-002",
        namasteTerm: "Shirashoola",
        icdCode: "8A80",
        icdTerm: "Headache"
    },

    cough: {
        namasteCode: "NAM-003",
        namasteTerm: "Kasa",
        icdCode: "CA23",
        icdTerm: "Cough"
    },

    vomiting: {
        namasteCode: "NAM-004",
        namasteTerm: "Chardi",
        icdCode: "ME05",
        icdTerm: "Vomiting"
    },

    cold: {
        namasteCode: "NAM-005",
        namasteTerm: "Pratishyaya",
        icdCode: "CA00",
        icdTerm: "Common Cold"
    },

    diabetes: {
        namasteCode: "NAM-006",
        namasteTerm: "Madhumeha",
        icdCode: "5A11",
        icdTerm: "Type 2 Diabetes Mellitus"
    },

    hypertension: {
        namasteCode: "NAM-007",
        namasteTerm: "Raktagata Vata",
        icdCode: "BA00",
        icdTerm: "Essential Hypertension"
    },

    asthma: {
        namasteCode: "NAM-008",
        namasteTerm: "Tamaka Shwasa",
        icdCode: "CA23",
        icdTerm: "Asthma"
    },

    diarrhea: {
        namasteCode: "NAM-009",
        namasteTerm: "Atisara",
        icdCode: "ME05",
        icdTerm: "Diarrhoea"
    },

    constipation: {
        namasteCode: "NAM-010",
        namasteTerm: "Vibandha",
        icdCode: "ME05.0",
        icdTerm: "Constipation"
    },

    gastritis: {
        namasteCode: "NAM-011",
        namasteTerm: "Amlapitta",
        icdCode: "DA42",
        icdTerm: "Gastritis"
    },

    acidity: {
        namasteCode: "NAM-012",
        namasteTerm: "Amlapitta",
        icdCode: "DA22",
        icdTerm: "Acid Reflux"
    },

    backpain: {
        namasteCode: "NAM-013",
        namasteTerm: "Katigraha",
        icdCode: "ME84",
        icdTerm: "Low Back Pain"
    },

    arthritis: {
        namasteCode: "NAM-014",
        namasteTerm: "Sandhivata",
        icdCode: "FA30",
        icdTerm: "Osteoarthritis"
    },

    insomnia: {
        namasteCode: "NAM-015",
        namasteTerm: "Anidra",
        icdCode: "7A00",
        icdTerm: "Insomnia"
    },

    fatigue: {
        namasteCode: "NAM-016",
        namasteTerm: "Klama",
        icdCode: "MG22",
        icdTerm: "Fatigue"
    },

    obesity: {
        namasteCode: "NAM-017",
        namasteTerm: "Sthaulya",
        icdCode: "5B81",
        icdTerm: "Obesity"
    },

    anemia: {
        namasteCode: "NAM-018",
        namasteTerm: "Pandu",
        icdCode: "3A00",
        icdTerm: "Anaemia"
    },

    eczema: {
        namasteCode: "NAM-019",
        namasteTerm: "Vicharchika",
        icdCode: "EA80",
        icdTerm: "Eczema"
    },

    migraine: {
        namasteCode: "NAM-020",
        namasteTerm: "Ardhavabhedaka",
        icdCode: "8A80",
        icdTerm: "Migraine"
    },

    depression: {
        namasteCode: "NAM-021",
        namasteTerm: "Manasika Vikara",
        icdCode: "6A70",
        icdTerm: "Depressive Disorder"
    },

    anxiety: {
        namasteCode: "NAM-022",
        namasteTerm: "Chittodvega",
        icdCode: "6B00",
        icdTerm: "Anxiety Disorder"
    },

    pneumonia: {
        namasteCode: "NAM-023",
        namasteTerm: "Shwasa Roga",
        icdCode: "CA40",
        icdTerm: "Pneumonia"
    },

    tuberculosis: {
        namasteCode: "NAM-024",
        namasteTerm: "Rajayakshma",
        icdCode: "1B10",
        icdTerm: "Tuberculosis"
    }
};

dummyMappings["back pain"] = dummyMappings.backpain;

let currentMapping = null;
let records = [];

mapButton.addEventListener("click", () => {
    const diagnosis = document
        .getElementById("diagnosis")
        .value
        .trim();

    if (diagnosis === "") {
        alert("Please enter a diagnosis.");
        return;
    }

    const key = diagnosis.toLowerCase();

    document.getElementById("inputText").textContent = diagnosis;

    if (dummyMappings[key]) {
        currentMapping = dummyMappings[key];
    } else {
        currentMapping = {
            namasteCode: "NAM-DEMO-001",
            namasteTerm: "Demo NAMASTE Term",
            icdCode: "ICD-DEMO-001",
            icdTerm: "Demo ICD-11 Term"
        };
    }

    document.getElementById("namasteCode").textContent =
        currentMapping.namasteCode;

    document.getElementById("namasteTerm").textContent =
        currentMapping.namasteTerm;

    document.getElementById("icdCode").textContent =
        currentMapping.icdCode;

    document.getElementById("icdTerm").textContent =
        currentMapping.icdTerm;
});

saveButton.addEventListener("click", () => {
    if (currentMapping === null) {
        alert("Please map a diagnosis first.");
        return;
    }

    const abhaId = document
        .getElementById("abhaId")
        .value
        .trim() || "ABHA-DEMO-001";

    const diagnosis = document
        .getElementById("diagnosis")
        .value
        .trim();

    const doctorName = document
        .getElementById("doctorName")
        .value
        .trim() || "Dr. Demo";

    const record = {
        abhaId: abhaId,
        diagnosis: diagnosis,
        namaste: currentMapping.namasteCode,
        icd: currentMapping.icdCode,
        doctor: doctorName
    };

    records.push(record);

    updateTable();

    alert("Record saved successfully to demo EMR.");
});

function updateTable() {
    const tableBody = document.querySelector("tbody");

    tableBody.innerHTML = "";

    records.forEach((record) => {
        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${record.abhaId}</td>
            <td>${record.diagnosis}</td>
            <td>${record.namaste}</td>
            <td>${record.icd}</td>
            <td>${record.doctor}</td>
        `;

        tableBody.appendChild(row);
    });

    document.querySelector(".record-count").textContent =
        `${records.length} Records`;
}