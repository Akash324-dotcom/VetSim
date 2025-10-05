// Encapsulate the IIFE to avoid polluting the global namespace.
(function () {
  Dropzone.options.myDropzone = {
    acceptedFiles: "image/jpeg, image/jpg, image/png",

    success(file, response) {
      // Update the input field with the response.
      const userImageInput = document.getElementById("user-image");
      if (userImageInput) {
        userImageInput.value = response;
      }
      // Notify the user of successful uploads.
      alert(`${response} uploaded successfully`);
    },

    error(file, errorMessage) {
      // Display error message to the user.
      alert(`Error: ${errorMessage}`);
    },
  };
})();
