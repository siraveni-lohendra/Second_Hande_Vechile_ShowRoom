/*==================================================
            USER DASHBOARD
==================================================*/

"use strict";

/*=========================================
            STORAGE KEYS
=========================================*/

const STORAGE_KEYS = {
    CURRENT_USER: "shv_current_user",
    VEHICLES: "shv_vehicles",
    WISHLIST: "shv_wishlist"
};

/*=========================================
            GET CURRENT USER
=========================================*/

const currentUser = JSON.parse(
    localStorage.getItem(STORAGE_KEYS.CURRENT_USER)
);

if (!currentUser) {

    showToast("warning","Authentication","Please login first.");

    window.location.href = "login.html";

}

/*=========================================
            PROFILE
=========================================*/

document.getElementById("userName").textContent =
    currentUser.name;

document.getElementById("userEmail").textContent =
    currentUser.email;

document.getElementById("joinDate").textContent =
    "Member Since : " + currentUser.joinedOn;

/*=========================================
            VEHICLE COUNT
=========================================*/

const vehicles = JSON.parse(
    localStorage.getItem(STORAGE_KEYS.VEHICLES)
) || [];

const myVehicles = vehicles.filter(vehicle => {

    return vehicle.ownerId === currentUser.id;

});

document.getElementById("vehicleCount").textContent =
    myVehicles.length;

/*=========================================
            WISHLIST COUNT
=========================================*/

const wishlist = JSON.parse(
    localStorage.getItem(STORAGE_KEYS.WISHLIST)
) || [];

document.getElementById("wishlistCount").textContent =
    wishlist.length;

/*=========================================
            LOGOUT
=========================================*/

document.getElementById("logoutBtn")
.addEventListener("click", function () {

    showConfirm("Logout", "Do you really want to logout?", () => {

        localStorage.removeItem(
            STORAGE_KEYS.CURRENT_USER
        );

        showToast("success","Logout","Logged out successfully.");

        window.location.href = "login.html";
    });

});