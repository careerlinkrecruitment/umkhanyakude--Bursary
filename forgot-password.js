const forgotPasswordForm =
document.getElementById("forgotPasswordForm");

if (forgotPasswordForm) {

    forgotPasswordForm.addEventListener(
        "submit",
        function(e) {

            e.preventDefault();

            window.location.href =
            "recover-account.html";

        }
    );

}