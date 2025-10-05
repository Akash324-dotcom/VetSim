// Replace jQuery functionality with the vanilla JavaScript for cascading drop-down.
document.addEventListener("DOMContentLoaded", () => {
  const drugsDropdown = document.getElementById("drop-down-menu-drugs");
  const dosesDropdown = document.getElementById("drop-down-menu-doses");

  if (drugsDropdown && dosesDropdown) {
    drugsDropdown.addEventListener("change", () => {
      const selectedOption = drugsDropdown.options[drugsDropdown.selectedIndex];
      const rel = selectedOption.getAttribute("rel");

      // Hide all the options in the doses drop-down.
      dosesDropdown.options.forEach((option) => {
        option.style.display = "none";
      });

      // Show the matching options and select the first as default.
      const matchingOptions = [...dosesDropdown.options].filter((option) =>
        option.classList.contains(rel),
      );
      if (matchingOptions.length) {
        matchingOptions.forEach((option) => {
          option.style.display = "block";
        });
        matchingOptions[0].selected = true;
      }
    });
  }
});
