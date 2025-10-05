// Chart config constants.
const PLOT_BG_COLOR = "lightgray";
const AXIS_BG_COLOR = "white";
const DEFAULT_Y_RANGE = [80, 160];
const DEFAULT_ETCO2_Y_RANGE = [0, 50];
const PLOT_INTERVAL_MS = 300;
const X_RANGE_STEP = 20;

// Function to set up and plot the chart.
function initializePlot(chartId, lineColor, yRange) {
  const initialDataValue = Number(
    document.getElementById(`${chartId}-number`).innerText,
  );
  Plotly.plot(
    chartId,
    [
      {
        y: [initialDataValue],
        type: "line",
        line: {
          color: lineColor,
        },
      },
    ],
    {
      plot_bgcolor: PLOT_BG_COLOR,
      xaxis: {
        bgcolor: AXIS_BG_COLOR,
        range: [0, X_RANGE_STEP],
      },
      yaxis: {
        bgcolor: AXIS_BG_COLOR,
        range: yRange,
      },
      margin: {
        t: 0,
        b: 20,
        l: 25,
        r: 0,
      },
    },
    { responsive: true, displayModeBar: false },
  );
}

// Function to update the chart periodically.
function updatePlot(chartId, yRangeBase) {
  let count = 0;
  setInterval(() => {
    const numToFollow = Number(
      document.getElementById(`${chartId}-number`).innerText,
    );
    Plotly.extendTraces(chartId, { y: [[numToFollow]] }, [0]);
    count++;

    if (count > X_RANGE_STEP) {
      Plotly.relayout(chartId, {
        xaxis: {
          range: [count - X_RANGE_STEP, count],
        },
        yaxis: {
          range: [yRangeBase[0], numToFollow + yRangeBase[1]],
        },
      });
    }
  }, PLOT_INTERVAL_MS);
}

// Initialize and update the charts for BPM, SPO2, and ETCO2 monitors.
initializePlot("bpm-monitor", "green", DEFAULT_Y_RANGE);
updatePlot("bpm-monitor", [80, 20]);

initializePlot("spo2-monitor", "red", DEFAULT_Y_RANGE);
updatePlot("spo2-monitor", [80, 20]);

initializePlot("etco2-monitor", "#03DBE9", DEFAULT_ETCO2_Y_RANGE);
updatePlot("etco2-monitor", [0, 20]);
