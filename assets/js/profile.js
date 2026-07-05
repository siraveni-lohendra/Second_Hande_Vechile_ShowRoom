/*==================================================
                PROFILE PAGE
==================================================*/

"use strict";

/*=========================================
            STORAGE KEYS
=========================================*/

const STORAGE_KEYS = {
    USERS: "shv_users",
    CURRENT_USER: "shv_current_user"
};

/*=========================================
            ELEMENTS
=========================================*/

const profileForm = document.getElementById("profileForm");
const profileImageInput = document.getElementById("profileImage");
const profilePreview = document.getElementById("profilePreview");
const message = document.getElementById("message");

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const mobileInput = document.getElementById("mobile");
const addressInput = document.getElementById("address");
const cityInput = document.getElementById("city");
const stateInput = document.getElementById("state");
const pincodeInput = document.getElementById("pincode");

/*=========================================
        CHECK LOGIN
=========================================*/

const currentUser = JSON.parse(
    localStorage.getItem(STORAGE_KEYS.CURRENT_USER)
);

if (!currentUser) {

    showToast("warning","Authentication","Please login first.");

    window.location.href = "login.html";

}

/*=========================================
        LOAD PROFILE
=========================================*/

function loadProfile() {

    nameInput.value = currentUser.name || "";

    emailInput.value = currentUser.email || "";

    mobileInput.value = currentUser.mobile || "";

    addressInput.value = currentUser.address || "";

    cityInput.value = currentUser.city || "";

    stateInput.value = currentUser.state || "";

    pincodeInput.value = currentUser.pincode || "";

    if (currentUser.profileImage) {

        profilePreview.src = currentUser.profileImage;

    }

}

/*=========================================
        IMAGE UPLOAD
=========================================*/

profileImageInput.addEventListener("change", function () {

    const file = this.files[0];

    if (!file) return;

    const reader = new FileReader();

    reader.onload = function (event) {

        profilePreview.src = event.target.result;

    };

    reader.readAsDataURL(file);

});

/*=========================================
        SAVE PROFILE
=========================================*/

profileForm.addEventListener("submit", function (event) {

    event.preventDefault();

    let users = JSON.parse(

        localStorage.getItem(STORAGE_KEYS.USERS)

    ) || [];

    currentUser.name = nameInput.value.trim();

    currentUser.mobile = mobileInput.value.trim();

    currentUser.address = addressInput.value.trim();

    currentUser.city = cityInput.value.trim();

    currentUser.state = stateInput.value.trim();

    currentUser.pincode = pincodeInput.value.trim();

    currentUser.profileImage = profilePreview.src;

    const index = users.findIndex(

        user => user.email === currentUser.email

    );

    if (index !== -1) {

        users[index] = currentUser;

    }

    localStorage.setItem(

        STORAGE_KEYS.USERS,

        JSON.stringify(users)

    );

    localStorage.setItem(

        STORAGE_KEYS.CURRENT_USER,

        JSON.stringify(currentUser)

    );

    message.textContent = "Profile updated successfully.";

    message.style.color = "#16a34a";

    setTimeout(() => {

        message.textContent = "";

    }, 3000);

});

/*=========================================
        INITIALIZE
=========================================*/

loadProfile();