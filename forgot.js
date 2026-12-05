
const form = document.getElementById("forgotForm");

const message = document.getElementById("message");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const email = document.getElementById("email").value;

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {

        message.style.color = "red";

        message.innerText = "Please enter a valid email!";

    } else {

        message.style.color = "green";

        message.innerText =
            "Password reset request submitted successfully!";

        form.reset();

    }

});
