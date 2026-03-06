// document.getElementById("contactForm").addEventListener("submit", function (event) {

//     event.preventDefault(); // stop form from submitting

//     let name = document.getElementById("name").value;
//     let email = document.getElementById("email").value;
//     let password = document.getElementById("password").value;
//     let errorMsg = document.getElementById("errorMsg");

//     if (name === "" || email === "" || password === "") {
//         errorMsg.textContent = "All fields are required!";
//     } else if (password.length < 6) {
//         errorMsg.textContent = "Password must be at least 6 characters!";
//     } else {
//         errorMsg.style.color = "green";
//         errorMsg.textContent = "Form submitted successfully!";
//     }

// });



function login() {
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;
    let errorMsg = document.getElementById("errorMsg");

    if (name === "" || Email === "" || password === "") {
        window.location.href = "index.html";
    }

    else if (password.length < 6) {
        errorMsg.textContent = "Password must be at least 6 characters!";
    }
    else {
        document.getElementById("error").innerText = "Invalid credentials!";
    }


}




