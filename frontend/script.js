document.addEventListener("DOMContentLoaded", () => {
  const mapButton = document.getElementById("mapButton");
  const saveButton = document.getElementById("saveButton");

  let currentMapping = null;
  const records = [];

  if (mapButton) {
    mapButton.addEventListener("click", async () => {
      const diagnosisInput = document.getElementById("diagnosis");
      const diagnosis = diagnosisInput ? diagnosisInput.value.trim() : "";

      if (!diagnosis) {
        alert("Please enter a diagnosis.");
        return;
      }

      document.getElementById("inputText").textContent = diagnosis;
      document.getElementById("namasteCode").textContent = "Loading...";
      document.getElementById("namasteTerm").textContent = "Loading...";
      document.getElementById("icdCode").textContent = "Loading...";
      document.getElementById("icdTerm").textContent = "Loading...";

      try {
        const response = await fetch(`/api/map?query=${encodeURIComponent(diagnosis)}`);
        
        if (!response.ok) {
          throw new Error(`Server returned status: ${response.status}`);
        }

        const data = await response.json();

        currentMapping = {
          namasteCode: data.namasteCode || "N/A",
          namasteTerm: data.namasteTerm || "N/A",
          icdCode: data.icdCode || "N/A",
          icdTerm: data.icdTerm || "N/A"
        };

        document.getElementById("namasteCode").textContent = currentMapping.namasteCode;
        document.getElementById("namasteTerm").textContent = currentMapping.namasteTerm;
        document.getElementById("icdCode").textContent = currentMapping.icdCode;
        document.getElementById("icdTerm").textContent = currentMapping.icdTerm;

      } catch (error) {
        console.error("Mapping error:", error);
        alert("Could not fetch mapping. Check console or make sure term exists in namaste.json.");
        
        document.getElementById("namasteCode").textContent = "Not Found";
        document.getElementById("namasteTerm").textContent = "Not Found";
        document.getElementById("icdCode").textContent = "Not Found";
        document.getElementById("icdTerm").textContent = "Not Found";
      }
    });
  }

  if (saveButton) {
    saveButton.addEventListener("click", () => {
      if (!currentMapping) {
        alert("Please map a diagnosis first.");
        return;
      }

      const abhaId = document.getElementById("abhaId").value.trim() || "ABHA-DEMO-001";
      const diagnosis = document.getElementById("diagnosis").value.trim();
      const doctorName = document.getElementById("doctorName").value.trim() || "Dr. Demo";

      records.push({
        abhaId,
        diagnosis,
        namaste: currentMapping.namasteCode,
        icd: currentMapping.icdCode,
        doctor: doctorName
      });

      updateTable();
      alert("Record saved successfully!");
    });
  }

  function updateTable() {
    const tableBody = document.querySelector("tbody");
    if (!tableBody) return;

    tableBody.innerHTML = "";

    records.forEach((record) => {
      const row = document.createElement("tr");

      [record.abhaId, record.diagnosis, record.namaste, record.icd, record.doctor].forEach((text) => {
        const td = document.createElement("td");
        td.textContent = text;
        row.appendChild(td);
      });

      tableBody.appendChild(row);
    });

    const countElem = document.querySelector(".record-count");
    if (countElem) {
      countElem.textContent = `${records.length} Record${records.length === 1 ? "" : "s"}`;
    }
  }
});