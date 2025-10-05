// Variables to track drug selection, patient data and case information.
let drugSelected = false;
const patientData = "";
const jsonData = window.caseData;
const startData = window.startCaseData;
let caseToUse = "";
let caseData = "";

document.addEventListener("DOMContentLoaded", () => {
  setupEventListeners();
});

// Sets up all the event listeners for interactions on the page.
function setupEventListeners() {
  $("#dashboard-case-selection").change(showHideStartCase);

  $("#start-case-button").click(() => {
    const caseName = $("#dashboard-case-selection option:selected").text();
    $("#case-name").text(caseName);
  });

  document
    .getElementById("adminPatient-page")
    .addEventListener("submit", handleAdminPatientSubmit);

  $(".adminpage").click(showAdminPage);
  $(".mainpage").click(showMainPage);
  $("#graph-page").click(showGraphPage);

  $("#drop-down-menu-admin").change(handleAdminDropdownChange);
  $("#drop-down-menu-drugs").change(loadDrugOptions);
  $("#drop-down-menu-fluids").change(loadFluidOptions);
}

// Handles submission of the admin form and validating before allowing submission.
function handleAdminPatientSubmit(event) {
  event.preventDefault();
  if (validateAdminPatientForm()) {
    this.submit();
  }
}

// Validates the required fields in the admin form.
function validateAdminPatientForm() {
  const fields = [
    "name",
    "procedure",
    "breed",
    "color",
    "species",
    "age",
    "gender",
    "weight",
  ];
  return fields.every((field) => validateField(field));
}

// Checks if the specific field is filled out, displaying an alert if empty.
function validateField(field) {
  const { value } = document.forms["adminPatient-page"][field];
  if (value === "") {
    alert(`${capitalize(field)} must be filled out`);
    return false;
  }
  return true;
}

// Capitalizes the first letter of a string.
function capitalize(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

function changeCase(value, imageSrc) {
  const selectedCard = document.getElementById(value);

  // Update the active case logic
  caseToUse = jsonData.find(data => parseInt(data.PatientID) === value);
  caseData = startData.find(caseData => parseInt(caseData.PatientID) === value);

  document.querySelector('.active-case')?.classList.remove('active-case');
  selectedCard.classList.add('active-case');

  // Update the patient info
  updatePatientInfo(caseToUse);

  // Enable the start simulation button
  document.querySelector("#startSimulation").classList.remove('u-button-disabled');

  // Update the image dynamically
  const imageElement = document.getElementById("animal-picture");
  imageElement.src = imageSrc; // Use the passed imageSrc directly

  // Update the selected case number
  document.getElementById("selectedCaseNumber").textContent = `${value}`;
}



// Updates the display fields with information from the selected case.
function updatePatientInfo(caseData) {
  const fields = [
    "name",
    "breed",
    "PatientName",
    "Procedure",
    "Breed",
    "Species",
    "Age",
    "Weight",
    "Gender",
    "Picture",
  ];
  fields.forEach((field) => {
    const element = document.getElementById(`animal-${field.toLowerCase()}`);
    if (element) element.innerHTML = caseData[field] || "";
  });
  document.getElementById("selectedCaseNumber").innerText = caseData.PatientID;
}

// Starts the simulation, initializes the simulation environment, and switches to the graph monitor view.
function startCase() {
  toggleSimulationControls(true);
  resetTimer();

  const simulation = new Simulation(caseData);
  const drugManager = new DrugManager(simulation);

  let totalSeconds = 0;
  const timer = setInterval(
    () => updateTimer(drugManager, totalSeconds++),
    1000,
  );

  displayPage({ settings: true, fluidDrug: true, graphMonitor: true });

  $("#button-submit-drugs").click(() =>
    handleDrugSubmission(drugManager, totalSeconds),
  );
  $("#button-submit-fluids").click(() =>
    handleFluidSubmission(drugManager, totalSeconds),
  );

  // Hide the warning message (if applicable)
  document.getElementById('message-warning').style.display = 'none';

  // Show the graph panel
  document.getElementById('graphPanel').style.display = 'block';

}

// Handles the submission of a drug and calls relevant functions in the drug manager.
function handleDrugSubmission(drugManager, totalSeconds) {
  const drugName = $("#drop-down-menu-drugs option:selected").text();
  const drugDose = $("#drop-down-menu-doses-drugs option:selected").text();
  displayMessage(
    "drug-intervention-message",
    `${drugDose} of ${drugName} administered.`,
  );
  administerDrug(drugManager, drugName, drugDose, totalSeconds);
  disableButton("button-submit-drugs", "drug-intervention-message");
}

function administerDrug(drugManager, drugName, drugDose) {
  // Find the drug in the drugManager
  const drug = drugManager.drugs.find(d => d.name === drugName);

  if (!drug) {
    console.error(`No drug found with name: ${drugName}`);
    return;
  }

  // Apply the drug's effect
  drugManager.applyDrugEffect(drug, drugDose);

  // Check for overdose
  drugManager.checkDrugOverdose(drug, drugDose);

  // Log the patient's state
  drugManager.logDeathEvent();
}

// Handles fluid administration by selecting and calling relevant functions in the drug manager.
function handleFluidSubmission(drugManager, totalSeconds) {
  const fluid = $("#drop-down-menu-fluids option:selected").text();
  displayMessage("fluid-message", `${fluid} administered.`);
  if (fluid === "Crystalloid") {
    drugManager.IVCrystalloidFluidBolus(totalSeconds);
  }
  disableButton("button-submit-fluids", "fluid-intervention-message");
}

// Displays a message in a specific HTML element and fades it in.
function displayMessage(elementId, message) {
  $(`#${elementId}`).fadeIn().text(message);
}

// Disables a button temporarily, fading out the associated message after a delay.
function disableButton(buttonId, messageElementId) {
  const button = document.getElementById(buttonId);
  button.disabled = true;
  button.style.backgroundColor = "#585858";
  setTimeout(() => {
    $(`#${messageElementId}`).fadeOut();
    button.disabled = false;
    button.style.backgroundColor = "#539f61";
  }, 2000);
}

// Shows or hides the start case button based on whether a case is selected.
function showHideStartCase() {
  if (!drugSelected && verifyCaseSelection()) {
    drugSelected = true;
    $("#start-case-button").show();
  }
}

// Checks if a case has been selected from the dropdown.
function verifyCaseSelection() {
  return $("#dashboard-case-selection").val() !== "";
}

// Handles showing different admin pages based on the dropdown selection.
function handleAdminDropdownChange() {
  const options = [
    "add-patient-page",
    "add-drug-page",
    "add-drug-dosage-page",
    "add-fluid-dosage-page",
  ];
  options.forEach((id, index) => {
    $(`#${id}`).toggle(this.value === (index + 1).toString());
  });
}

// Loads drug options into the dropdown based on the selected drug ID.
function loadDrugOptions() {
  const drugId = $("#drop-down-menu-drugs").val();
  $("#drop-down-menu-doses-drugs").load("getDrugOptions.php", {
    DrugID: drugId,
  });
  $("#collapseExample").load("DrugInfoData.php", { DrugID: drugId });
}

// Loads fluid options into the dropdown based on the selected fluid ID.
function loadFluidOptions() {
  const fluidId = $("#drop-down-menu-fluids").val();
  $("#fluid-message").load("FluidInfoData.php", { FluidID: fluidId });
}

// Toggles the availability of simulation control buttons (start/restart).
function toggleSimulationControls(started) {
  $("#endSimulation").toggleClass("u-button-disabled", !started);
  $("#restartSimulation").toggleClass("u-button-disabled", started);
}

// Resets the timer display to 00:00.
function resetTimer() {
  document.querySelector("#minutes").innerHTML = "00";
  document.querySelector("#seconds").innerHTML = "00";
}

// Updates the timer display every second.
function updateTimer(drugManager, totalSeconds) {
  drugManager.step(totalSeconds);
  document.getElementById("seconds").innerHTML = pad(totalSeconds % 60);
  document.getElementById("minutes").innerHTML = pad(
    parseInt(totalSeconds / 60),
  );
}

// Pads a single-digit number with a leading zero.
function pad(value) {
  return value < 10 ? `0${value}` : value;
}

// Ends the simulation and resets controls.
function endSimulation() {
  toggleSimulationControls(false);
  resetTimer();
}

// Functions to toggle views for different sections.
function showAdminPage() {
  displayPage({ settings: true, admin: true });
}

function showMainPage() {
  displayPage({ patient: true, dashboard: true });
}

function showGraphPage() {
  displayPage({ settings: true, fluidDrug: true, graphMonitor: true });
}

// Displays different sections of the page based on the specified view configuration.
function displayPage({
  settings = false,
  admin = false,
  dashboard = false,
  fluidDrug = false,
  patient = false,
  graphMonitor = false,
}) {
  const pageMap = {
    settingstab: settings,
    adminPanel: admin,
    dashboardtab: dashboard,
    FluidDrugColumn: fluidDrug,
    patient,
    graphMonitor,
    BackToMain: true,
  };
  Object.keys(pageMap).forEach((id) => $(`#${id}`).toggle(pageMap[id]));
}
