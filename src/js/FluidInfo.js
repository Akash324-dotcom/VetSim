// showFluidInfo function sends an AJAX request to a PHP script to retrieve information about a fluid
function showFluidInfo(str) {
  // Check if the string is empty
  if (str == "") {
    // If it's empty, clear the HTML element and return
    document.getElementById("fluid-intervention-message").innerHTML = "";
  } else {
    // If the string is not empty, create an AJAX request object
    const xmlhttp = new XMLHttpRequest();
    // Define a function to be called when the request state changes
    xmlhttp.onreadystatechange = function () {
      // Check if the request is complete and successful
      if (this.readyState == 4 && this.status == 200) {
        // If it is, set the innerHTML of an HTML element to the response
        document.getElementById("fluid-intervention-message").innerHTML =
          this.responseText;
        // Get references to two HTML dropdown menus
        const doseDropdown = document.getElementById("drop-down-menu-dose");
        const selectedDrug = document.getElementById(
          "drop-down-menu-fluids",
        ).value;
        // Loop through the options in the dose dropdown menu
        for (let i = 0; i < doseDropdown.options.length; i++) {
          // If an option has a class that matches the selected fluid, show it
          if (doseDropdown.options[i].classList.contains(selectedDrug)) {
            doseDropdown.options[i].style.display = "block";
          } else {
            // Otherwise, hide it
            doseDropdown.options[i].style.display = "none";
          }
        }
      }
    };
    // Open an AJAX request to a PHP script with the fluid name as a parameter
    xmlhttp.open("GET", `getFluidInfo.php?fluidName=${str}`, true);
    // Send the AJAX request
    xmlhttp.send();
  }
}
