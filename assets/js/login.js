/*==================================================
        LOGIN PAGE
==================================================*/

"use strict";

/*=========================================
        LOCAL STORAGE KEYS
=========================================*/

const STORAGE_KEYS = {
    USERS: "shv_users",
    CURRENT_USER: "shv_current_user"
};

/*=========================================
        ELEMENTS
=========================================*/

const loginForm = document.getElementById("loginForm");
const messageBox = document.getElementById("loginMessage");

/*=========================================
        DISPLAY MESSAGE
=========================================*/

function showMessage(message, type) {

    messageBox.textContent = message;

    if (type === "success") {
        messageBox.style.color = "green";
    } else {
        messageBox.style.color = "red";
    }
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
        LOGIN
=========================================*/

loginForm.addEventListener("submit", function (e) {

    e.preventDefault();

    const email = document
        .getElementById("email")
        .value
        .trim()
        .toLowerCase();

    const password = document
        .getElementById("password")
        .value;

    const rememberMe = document
        .getElementById("rememberMe")
        .checked;

    const users = getUsers();

    const user = users.find(u =>

        u.email.toLowerCase() === email &&

        u.password === password

    );

    if (!user) {

        showMessage(

            "Invalid Email or Password",

            "error"

        );

        return;

    }

    const session = {

        id: user.id,

        name: user.name,

        email: user.email,

        mobile: user.mobile,

        loginTime: new Date().toISOString(),

        rememberMe: rememberMe

    };

    localStorage.setItem(

        STORAGE_KEYS.CURRENT_USER,

        JSON.stringify(session)

    );

    showMessage(

        "Login Successful... Redirecting",

        "success"

    );

    setTimeout(() => {

        window.location.href = "../index.html";

    }, 1500);

});

/*=========================================
        AUTO LOGIN
=========================================*/

const currentUser = JSON.parse(

    localStorage.getItem(

        STORAGE_KEYS.CURRENT_USER

    )

);

if (currentUser && currentUser.rememberMe) {

    window.location.href = "../index.html";

}