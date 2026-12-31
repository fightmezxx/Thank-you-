<<<<<<< HEAD

// SHOW PASSWORD PAGE
function openSurprise() {

    document.getElementById("intro")
        .classList.add("hide");

    setTimeout(() => {

        document.getElementById("passwordPage")
            .classList.add("show");

    }, 1000);

}


// PASSWORD FUNCTIONS

const passwordField =
    document.getElementById("password");

const correctPassword = "052700";


function addNumber(number) {

    if (passwordField.value.length < 12) {

        passwordField.value += number;

    }

}


function deleteNumber() {

    passwordField.value =
        passwordField.value.slice(0, -1);

}


// CHECK PASSWORD

function checkPassword() {

    if (passwordField.value === correctPassword) {

        document.getElementById("message").textContent =
            "💙 Correct! Welcome, my love! 💙";

        setTimeout(() => {

            window.location.href = "home.html";

        }, 1000);

    } else {

        // Hide keypad page
        document.getElementById("passwordPage")
            .classList.remove("show");

        // Show bunny surprise page
        document.getElementById("wrongPage")
            .classList.add("show");

        // Clear previous password
        passwordField.value = "";

    }

}


// TRY AGAIN BUTTON

function tryAgain() {

    // Hide wrong password page
    document.getElementById("wrongPage")
        .classList.remove("show");

    // Show keypad again
    document.getElementById("passwordPage")
        .classList.add("show");

}

=======

// SHOW PASSWORD PAGE
function openSurprise() {

    document.getElementById("intro")
        .classList.add("hide");

    setTimeout(() => {

        document.getElementById("passwordPage")
            .classList.add("show");

    }, 1000);

}


// PASSWORD FUNCTIONS

const passwordField =
    document.getElementById("password");

const correctPassword = "052700";


function addNumber(number) {

    if (passwordField.value.length < 12) {

        passwordField.value += number;

    }

}


function deleteNumber() {

    passwordField.value =
        passwordField.value.slice(0, -1);

}


// CHECK PASSWORD

function checkPassword() {

    if (passwordField.value === correctPassword) {

        document.getElementById("message").textContent =
            "💙 Correct! Welcome, my love! 💙";

        setTimeout(() => {

            window.location.href = "home.html";

        }, 1000);

    } else {

        // Hide keypad page
        document.getElementById("passwordPage")
            .classList.remove("show");

        // Show bunny surprise page
        document.getElementById("wrongPage")
            .classList.add("show");

        // Clear previous password
        passwordField.value = "";

    }

}


// TRY AGAIN BUTTON

function tryAgain() {

    // Hide wrong password page
    document.getElementById("wrongPage")
        .classList.remove("show");

    // Show keypad again
    document.getElementById("passwordPage")
        .classList.add("show");

}

>>>>>>> a7c04d6e554a72cdab9d12d5210403e3a82ece3a
