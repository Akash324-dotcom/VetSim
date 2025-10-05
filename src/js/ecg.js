// ECG, SPO2, and EtCO2 patterns simulating the pattern in the image
const ecgPattern = [0, 2, 5, 2, 1, 0, -1, -2, 0]; // Approximate QRS complex with smaller waves

// Global variables for drug and dose selection
let selectedDrug = "";
let selectedDose = "";


// Function to set selected drug and dose and update the ECG chart
function setDrugAndDose(drug, dose) {
  // Assign the passed drug and dose to global variables
  selectedDrug = drug;
  selectedDose = dose;

  // Log to verify values (for testing/debugging)
  console.log("Selected Drug:", selectedDrug);
  console.log("Selected Dose:", selectedDose);

  // Trigger the update based on the new selections
  updateDrugAndDose();
}


// Normal heart rate and ECG pattern
const normalHeartRate = [76, 78, 80, 77, 76, 75, 77];
const normalEcgPattern = ecgPattern.concat(new Array(15).fill(0)); // Normal ECG pattern with default flatline

// Variables to hold the current heart rate and ECG pattern
let heartRatePattern = normalHeartRate;
let fullEcgPattern = normalEcgPattern;

// Define the duration for the low heart rate (in milliseconds)
const lowHeartRateDuration = 5 * 60 * 1000; // 5 minutes

// Global flag to indicate if we are in low heart rate mode
let isLowHeartRateMode = false;

const currentSpeed = 100;
const ecgData = new Array(50).fill(0);
let index = 0;

// Get canvas context for the chart
const ctx = document.getElementById("ecgChart").getContext("2d");
const ecgChart = new Chart(ctx, {
  type: "line",
  data: {
    labels: Array(50).fill(""),
    datasets: [
      {
        label: "ECG",
        data: ecgData,
        borderColor: "rgba(255 , 0, 0, 1)",
        fill: false,
        borderWidth: 2,
        pointRadius: 0,
        tension: 0.4,
      },
    ],
  },
  options: {
    plugins: {
      legend: {
        labels: {
          color: "red",
          font: {
            size: 20,
          },
        },
      },
    },
    scales: {
      x: { display: false },
      y: { min: -5, max: 5, ticks: { display: false } },
    },
    animation: { duration: 0 },
  },
});

// Function to get the heart rate and ECG pattern based on drug and dose
function getPatternAndHeartRate(selectedDrug, selectedDose, flatLineValue) {
  let heartRatePattern;
  let intervalLength;

  // Set heart rate and ECG pattern based on drug and dose
  switch (selectedDrug) {
    case "Hydromorphone":
      if (selectedDose === "0.05mg/kg") {
        heartRatePattern = [60, 62, 64, 66, 65, 64]; // Slower heart rate for Hydromorphone
        intervalLength = flatLineValue === 0 ? 20 : 2; // Lengthen flatline to show slower heart rate
        initiateLowHeartRateMode(); // Start low heart rate timer
      }
      break;
    case "Propofol":
      heartRatePattern = [60, 62, 64, 66, 65, 64];
      intervalLength = flatLineValue === 0 ? 20 : 2;
      initiateLowHeartRateMode(); // Start low heart rate timer
      break;

    case "Isoflurane":
      if (selectedDose === "5.0%") {
        // Flatline the graph
        heartRatePattern = [0, 0, 0, 0, 0, 0]; // Heart rate effectively "flatlined"
        intervalLength = flatLineValue === 0 ? 0: 2;
        initiateLowHeartRateMode();
      }
      break;
    // Add cases for more drugs as needed
    default:
      heartRatePattern = normalHeartRate; // Default heart rate
      intervalLength = flatLineValue === 0 ? 15 : 2; // Default flatline length
      break;
  }

  return {
    heartRatePattern,
    ecgPattern: ecgPattern.concat(
      new Array(intervalLength).fill(flatLineValue),
    ),
  };
}

// Function to initiate low heart rate mode
function initiateLowHeartRateMode() {
  isLowHeartRateMode = true; // Set flag to indicate low heart rate mode

  // Revert back to normal heart rate after the defined duration
  setTimeout(() => {
    isLowHeartRateMode = false; // Reset flag
    heartRatePattern = normalHeartRate; // Reset heart rate to normal
  }, lowHeartRateDuration);
}

// // Function to update the ECG chart at regular intervals
function updateCharts() {
  // Use current heart rate based on the low heart rate mode flag
  const currentHeartRate = isLowHeartRateMode
    ? heartRatePattern
    : normalHeartRate;
  
  // Adjust chart options for Isoflurane 5.0%
  if ((selectedDrug === "Isoflurane" && selectedDose === "5.0%") || (selectedDrug === "Hydromorphone" && selectedDose === "0.05mg/kg" && counter === 5)) {
    ecgChart.options.scales.y.min = -1000000; // Set y-axis minimum to 0
    ecgChart.options.scales.y.max = 1000000; // Set y-axis maximum to 0
  } else {
    ecgChart.options.scales.y.min = -5; // Reset y-axis minimum
    ecgChart.options.scales.y.max = 5;  // Reset y-axis maximum
  }


  ecgData.push(fullEcgPattern[index % fullEcgPattern.length]);
  ecgData.shift(); // Remove the oldest data point
  ecgChart.update(); // Update the chart

  index++;
  if (index % fullEcgPattern.length === 0) index = 0; // Reset index when the end of the pattern is reached
}



// Set up the initial interval to update the chart (this runs continuously)
setInterval(updateCharts, currentSpeed);

// Event listener to update drug and dose based on form changes
function updateDrugAndDose() {
  // Recalculate the heart rate and ECG pattern based on selected drug and dose
  const result = getPatternAndHeartRate(selectedDrug, selectedDose, 0);
  heartRatePattern = result.heartRatePattern;
  fullEcgPattern = result.ecgPattern;

  index = 0; // Reset index to ensure the pattern updates from the beginning
  ecgChart.update(); // Immediately update the chart to reflect the new drug/dose
}
