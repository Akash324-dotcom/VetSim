// Fixed EtCO2 Pattern
const fixedEtco2Pattern = [
  35, 40, 43, 43, 43, 43, 43, 43, 43, 40, 35, 35, 35, 35, 35,
];
let etco2Index = 0; // Index for fixed pattern
let highRateIndex = 0; // Index for high rate pattern

const higherRateDuration = 5 * 60 * 1000; // 5 minutes
let etco2Pattern = [...fixedEtco2Pattern]; // Initialize the pattern to the fixed one
let isHighRateMode = false; // Global flag to indicate if we are in high rate mode

// Function to set selected drug and dose and update the EtCO2 chart
function setDrugAndDose(drug, dose) {
  selectedDrug = drug.name;
  selectedDose = dose;

  // Log to verify values (for testing/debugging)
  console.log("Selected Drug:", selectedDrug);
  console.log("Selected Dose:", selectedDose);

  // Get the appropriate pattern based on the selected drug and dose
  updateEtco2Pattern();

  // Trigger the update based on the new selections
  updateEtco2Data();
}

// Get canvas context for EtCO2 chart
const etco2Ctx = document.getElementById("etco2Chart").getContext("2d");
const etco2Data = new Array(50).fill(fixedEtco2Pattern[0]); // Initialize EtCO2 data with the first value of the pattern
const speed = 100; // Update speed in milliseconds

const etco2Chart = new Chart(etco2Ctx, {
  type: "line",
  data: {
    labels: Array(50).fill(""), // Empty labels for smooth movement
    datasets: [
      {
        label: "EtCO2",
        data: etco2Data,
        borderColor: "rgba(255, 255, 255, 1)", // White Color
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
          color: "white",
          font: {
            size: 20,
          },
        },
      },
    },
    animation: { duration: 0 }, // Disable initial animation
    scales: {
      x: { display: false },
      y: { min: 30, max: 50, ticks: { display: false } },
    },
  },
});

// Update the EtCO2 pattern based on selected drug and dose
function updateEtco2Pattern() {
  switch (selectedDrug) {
    case "Hydromorphone":
      if (selectedDose === "0.05mg/kg") {
        if (counter < 5){
          etco2Pattern = [
            35, 35, 35, 35, 45, 48, 48, 48, 48, 48, 45, 35, 35, 35, 35
          ];
        }
        else{
          etco2Pattern = [
            35, 35, 35, 35
          ];
        }
        initiateHigherPattern();
      }
      break;
    case "Propofol":
      etco2Pattern = [
        35, 35, 35, 35, 45, 48, 48, 48, 48, 48, 45, 35, 35, 35, 35
      ];
      initiateHigherPattern();
      break;

      case "Isoflurane":
        if (selectedDose === "5.0%"){
        etco2Pattern = [
          35, 35, 35, 35
        ];
        initiateHigherPattern();
      }  
        break;
    default:
      etco2Pattern = [...fixedEtco2Pattern]; // Default pattern
      break;
  }
}

function initiateHigherPattern() {
  isHighRateMode = true;

  setTimeout(() => {
    isHighRateMode = false; // Reset flag
    etco2Index = 0; // Reset fixed pattern index to 0
  }, higherRateDuration);
}

// Update the EtCO2 data at the specified interval
setInterval(updateEtco2Charts, speed);

function updateEtco2Charts() {
  updateEtco2Data(); // Call the function that manages data update
}

// Function to update EtCO2 data
function updateEtco2Data() {
  let newEtco2Value;

  if (isHighRateMode) {
    // Use the high rate pattern value
    newEtco2Value = etco2Pattern[highRateIndex % etco2Pattern.length]; // Use high rate pattern
    highRateIndex++; // Increment high rate index
  } else {
    // Use the fixed pattern value
    newEtco2Value = fixedEtco2Pattern[etco2Index % fixedEtco2Pattern.length]; // Use fixed pattern
    etco2Index++; // Increment fixed index
  }

  // Shift old data and add the new value
  etco2Data.shift(); // Remove the oldest value
  etco2Data.push(newEtco2Value); // Add the new value

  // Update the chart with the new data
  etco2Chart.update();
}
