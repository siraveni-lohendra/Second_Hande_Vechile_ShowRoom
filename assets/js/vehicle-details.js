/*==================================================
            VEHICLE DETAILS
==================================================*/

"use strict";

/*=========================================
            STORAGE KEYS
=========================================*/

const STORAGE_KEYS = {
    VEHICLES: "shv_vehicles",
    WISHLIST: "shv_wishlist"
};

/*=========================================
            GET SELECTED VEHICLE
=========================================*/

const selectedVehicleId = Number(
    localStorage.getItem("selectedVehicle")
);

const vehicles = JSON.parse(
    localStorage.getItem(STORAGE_KEYS.VEHICLES)
) || [];

const vehicle = vehicles.find(
    v => v.id === selectedVehicleId
);

/*=========================================
        VEHICLE NOT FOUND
=========================================*/

if (!vehicle) {

   showToast("error","Vehicle","Vehicle not found.");

    window.location.href = "my-vehicles.html";

}

/*=========================================
        LOAD VEHICLE DATA
=========================================*/

document.getElementById("vehicleImage").src =
    getImagePath(vehicle.image);

document.getElementById("vehicleTitle").textContent =
    `${vehicle.brand} ${vehicle.model}`;

document.getElementById("vehiclePrice").textContent =
    `₹ ${Number(vehicle.price).toLocaleString("en-IN")}`;

document.getElementById("vehicleStatus").textContent =
    vehicle.status;

document.getElementById("vehicleYear").textContent =
    vehicle.year;

document.getElementById("vehicleFuel").textContent =
    vehicle.fuel;

document.getElementById("vehicleTransmission").textContent =
    vehicle.transmission;

document.getElementById("vehicleKm").textContent =
    vehicle.km + " KM";

document.getElementById("vehicleLocation").textContent =
    vehicle.location;

document.getElementById("vehicleDescription").textContent =
    vehicle.description || "No description available.";

document.getElementById("sellerName").textContent =
    vehicle.ownerName;

/*=========================================
            WISHLIST
=========================================*/

const wishlistBtn =
    document.getElementById("wishlistBtn");

wishlistBtn.addEventListener("click", function () {

    let wishlist = JSON.parse(

        localStorage.getItem(
            STORAGE_KEYS.WISHLIST
        )

    ) || [];

    if (wishlist.includes(vehicle.id)) {

       showToast("info","Wishlist","Vehicle already exists in your wishlist.");

        return;

    }

    wishlist.push(vehicle.id);

    localStorage.setItem(

        STORAGE_KEYS.WISHLIST,

        JSON.stringify(wishlist)

    );

    wishlistBtn.innerHTML =

        '<i class="fa-solid fa-heart"></i> Added';

    wishlistBtn.style.background = "#16a34a";

});

/*=========================================
            SHARE
=========================================*/

const shareBtn =
    document.getElementById("shareBtn");

shareBtn.addEventListener("click", async function () {

    const shareData = {

        title: vehicle.brand + " " + vehicle.model,

        text:
            `${vehicle.brand} ${vehicle.model}
Price: ₹${vehicle.price}
Location: ${vehicle.location}`,

        url: window.location.href

    };

    if (navigator.share) {

        try {

            await navigator.share(shareData);

        } catch (error) {

            console.log(error);

        }

    } else {

        navigator.clipboard.writeText(

            window.location.href

        );

       showToast("success","Copied","Vehicle link copied.");

    }

});