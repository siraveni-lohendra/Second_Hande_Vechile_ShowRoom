/*==================================================
        REGISTER PAGE
==================================================*/

"use strict";

/*=========================================
        LOCAL STORAGE KEYS
=========================================*/

const STORAGE_KEYS = {
    USERS: "shv_users"
};

/*=========================================
        ELEMENTS
=========================================*/

const registerForm = document.getElementById("registerForm");
const messageBox = document.getElementById("registerMessage");

/*=========================================
        MESSAGE
=========================================*/

function showMessage(message, type) {

    messageBox.textContent = message;

    messageBox.style.color =
        type === "success"
            ? "#16a34a"
            : "#dc2626";

}

/*=========================================
        GET USERS
=========================================*/

function getUsers() {

    return JSON.parse(

        localStorage.getItem(STORAGE_KEYS.USERS)

    ) || [];

}

/*=========================================
        SAVE USERS
=========================================*/

function saveUsers(users) {

    localStorage.setItem(

        STORAGE_KEYS.USERS,

        JSON.stringify(users)

    );

}

/*=========================================
        EMAIL VALIDATION
=========================================*/

function validEmail(email) {

    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/

        .test(email);

}

/*=========================================
        MOBILE VALIDATION
=========================================*/

function validMobile(mobile) {

    return /^[6-9]\d{9}$/

        .test(mobile);

}

/*=========================================
        PASSWORD VALIDATION
=========================================*/

function validPassword(password) {

    return password.length >= 6;

}

/*=========================================
        REGISTER
=========================================*/

registerForm.addEventListener(

    "submit",

    function (e) {

        e.preventDefault();

        const name =

            document.getElementById("name")

            .value.trim();

        const email =

            document.getElementById("email")

            .value.trim()

            .toLowerCase();

        const mobile =

            document.getElementById("mobile")

            .value.trim();

        const password =

            document.getElementById("password")

            .value;

        const confirmPassword =

            document.getElementById("confirmPassword")

            .value;

        if (name.length < 3) {

            showMessage(

                "Enter a valid name",

                "error"

            );

            return;

        }

        if (!validEmail(email)) {

            showMessage(

                "Invalid Email",

                "error"

            );

            return;

        }

        if (!validMobile(mobile)) {

            showMessage(

                "Invalid Mobile Number",

                "error"

            );

            return;

        }

        if (!validPassword(password)) {

            showMessage(

                "Password must contain at least 6 characters",

                "error"

            );

            return;

        }

        if (password !== confirmPassword) {

            showMessage(

                "Passwords do not match",

                "error"

            );

            return;

        }

        const users = getUsers();

        const emailExists = users.some(

            user => user.email === email

        );

        if (emailExists) {

            showMessage(

                "Email already registered",

                "error"

            );

            return;

        }

        const newUser = {

            id: Date.now(),

            name,

            email,

            mobile,

            password,

            joinedOn: new Date()

                .toLocaleDateString(),

            vehicles: [],

            wishlist: []

        };

        users.push(newUser);

        saveUsers(users);

        showMessage(

            "Registration Successful! Redirecting...",

            "success"

        );

        registerForm.reset();

        setTimeout(() => {

            window.location.href =

                "login.html";

        }, 1800);

    }

);