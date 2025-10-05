// SPO2 Pattern (customize as needed).
const SPO2_PATTERN = [92, 97, 99, 98, 96, 97, 96, 95, 94, 93, 92];
let spo2Index = 0; // Current index in the pattern.

// Chart configuration constants.
const CHART_CONFIG = {
  type: "line",
  data: {
    labels: Array(50).fill(""), // Labels for smooth scrolling effect.
    datasets: [
      {
        label: "SPO2",
        data: new Array(50).fill(SPO2_PATTERN[0]), // Initialize with the first SPO2 value.
        borderColor: "rgba(255, 99, 132, 1)",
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
          color: "rgba(255, 99, 132, 1)",
          font: { size: 20 },
        },
      },
    },
    animation: { duration: 0 }, // Disable animation for real-time updates
    scales: {
      x: { display: false },
      y: { min: 85, max: 100, ticks: { display: false } },
    },
  },
};

// Get the canvas context and create the SPO2 chart.
const spo2Ctx = document.getElementById("spo2Chart").getContext("2d");
const spo2Chart = new Chart(spo2Ctx, CHART_CONFIG);

// Function to update the SPO2 data and chart.
function updateSpo2Data() {
  // Get the current SPO2 value.
  const newSpo2Value = SPO2_PATTERN[spo2Index];

  // Update the data array: removes the oldest value and add the new one.
  const spo2Data = spo2Chart.data.datasets[0].data;
  spo2Data.shift();
  spo2Data.push(newSpo2Value);

  if (((selectedDrug === "Isoflurane") && (selectedDose === "5.0%")) || (selectedDrug === "Hydromorphone" && selectedDose === "0.05mg/kg" && counter === 5)) {
    spo2Chart.options.scales.y = {
      min: -10000000,
      max: 10000000,
      ticks: { display: false },
    };
  } else {
    spo2Chart.options.scales.y = {
      min: 85,
      max: 100,
      ticks: { display: false },
    };
  }

  // Update the chart with the new data.
  spo2Chart.update();

  // Move to the next index, looping back to the start if necessary.
  spo2Index = (spo2Index + 1) % SPO2_PATTERN.length;
}

// Update the SPO2 chart every 100ms (adjustable interval).
const SPO2_UPDATE_INTERVAL = 100;
setInterval(updateSpo2Data, SPO2_UPDATE_INTERVAL);


// Function to dynamically update the y-axis range.
function updateYAxisRange(drug, dose) {
  if ((drug === "Isoflurane" && dose === "5.0%") || (drug === "Hydromorphone" && dose === "0.05mg/kg" && counter === 5)) {
    spo2Chart.options.scales.y = {
      min: -100000,
      max: 10000000,
      ticks: { display: false },
    };
  }
  else {
    spo2Chart.options.scales.y = {
      min: 85,
      max: 100,
      ticks: { display: false },
    };
  }
  spo2Chart.update(); // Apply the changes to the chart.
}