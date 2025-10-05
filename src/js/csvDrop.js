Dropzone.options.myDropzoneCsv = {
  autoProcessQueue: false,
  acceptedFiles: ".csv",
  maxFilesize: 5,
  maxFiles: 1,
  init() {
    this.on("addedfile", function (file) {
      file
        .text()
        .then((text) => {
          const jsonData = csvtojsonConverter(text);
          document.getElementById("csv-upload").value = JSON.stringify(
            processPatientData(jsonData),
          );
          this.emit("success", file);
          this.emit("complete", file);
        })
        .catch((error) => {
          document.getElementById("error-message").innerHTML = error.message;
          this.removeFile(file);
        });
    });
  },
  error(file, errorMessage) {
    alert(errorMessage);
  },
};

Dropzone.discover();

function convertTime(time, i) {
  const [hours, minutes, seconds] = time.split(":").map((item) => {
    let second = Number(item);
    if (isNaN(second)) {
      throw new Error(`incorrect time format for row ${i + 1}`);
    }
    return second;
  });
  return hours * 3600 + minutes * 60 + seconds;
}

// processes the patient data from the case_manifest.json file
function processPatientData(patientData) {
  const uploadData = {
    heartRate: [],
    spo2HeartRate: [],
    temperature: [],
    bloodPressure: [],
    spo2: [],
    respiratoryRate: [],
    time: [],
  };

  const length = patientData.length - 1;

  const fields = [
    "Time",
    "Blood Pressure",
    "Heart Rate (ECG)",
    "SpO2",
    "SpO2 Heart Rate",
    "Temperature",
    "Respiratory Rate",
  ];

  fields.forEach((field) => {
    if (patientData[0][field] === null) {
      throw new Error(`Missing column ${field} in patientData`);
    }
  });

  patientData.forEach((item, i) => {
    if (i !== length) {
      const newData = {
        spo2: Number(item.SpO2?.replace("%", "")),
        spo2HeartRate: Number(item["SpO2 Heart Rate"]?.replace(" bpm", "")),
        bloodPressure: item["Blood Pressure"]?.split("/"),
        respiratoryRate: Number(item["Respiratory Rate"]?.replace(" bpm", "")),
        heartRate: Number(item["Heart Rate (ECG)"]?.replace(" bpm", "")),
        temperature: Number(item.Temperature?.replace(" celsius", "")),
      };

      if (i === 0) {
        newData.time = 0;
      } else {
        newData.time =
          convertTime(patientData[i + 1].Time, i) - convertTime(item.Time, 0);
      }

      Object.entries(newData).forEach(([columnKey, valueNumber]) => {
        if (!Number.isNaN(valueNumber)) {
          uploadData[columnKey].push(valueNumber);
        } else {
          throw new Error(
            `Missing or incorrect data for ${columnKey} in row ${i + 1}.`,
          );
        }
      });
    }
  });

  return uploadData;
}
