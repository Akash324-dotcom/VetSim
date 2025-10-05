<!-- Dropzone Form -->
<div action="upload.php" class="dropzone" id="my-dropzone"></div>

<script>
    // Configure Dropzone options for the element with ID 'my-dropzone'
    Dropzone.options.myDropzone = {
        // Accept only CSV files
        acceptedFiles: ".csv",

        // Set the maximum file size to 5 MB
        maxFilesize: 5,

        // Callback function on successful upload
        success: function(file, response) {
            alert(response);
        },
        // Callback function on upload error
        error: function(file, errorMessage) {
            alert(errorMessage);
        }
    };
</script>
