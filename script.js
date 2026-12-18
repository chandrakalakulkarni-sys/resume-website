$(document).ready(function() {

    $("#myForm").submit(function(event) {

        event.preventDefault();

        var name = $("#name").val();
        var email = $("#email").val();
        var message = $("#message").val();

        if (name == "" || email == "" || message == "") {
            $("#result").text("Please fill all fields.");
            $("#result").css("color", "peach");
        }
        else {
            $("#result").text("Form submitted successfully!");
            $("#result").css("color", "green");
        }

    });

});
