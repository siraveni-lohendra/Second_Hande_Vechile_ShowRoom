/*==================================================
                WISHLIST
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
            ELEMENTS
=========================================*/

const wishlistContainer = document.getElementById("wishlistContainer");

/*=========================================
            LOAD DATA
=========================================*/

const vehicles = JSON.parse(
    localStorage.getItem(STORAGE_KEYS.VEHICLES)
) || [];

const wishlist = JSON.parse(
    localStorage.getItem(STORAGE_KEYS.WISHLIST)
) || [];

/*=========================================
            GET WISHLIST
=========================================*/

function getWishlistVehicles() {

    return vehicles.filter(vehicle =>
        wishlist.includes(vehicle.id)
    );

}

/*=========================================
            CARD
=========================================*/

function createCard(vehicle) {

    return `

    <div class="wishlist-card">

        <img src="${getImagePath(vehicle.image)}" alt="${vehicle.brand}">

        <div class="card-body">

            <h3>${vehicle.brand} ${vehicle.model}</h3>

            <div class="price">

                ₹ ${Number(vehicle.price).toLocaleString("en-IN")}

            </div>

            <div class="info">

                <span>

                    <i class="fa-solid fa-calendar"></i>

                    ${vehicle.year}

                </span>

                <span>

                    ${vehicle.fuel}

                </span>

            </div>

            <div class="location">

                <i class="fa-solid fa-location-dot"></i>

                ${vehicle.location}

            </div>

            <div class="actions">

                <button
                    class="view-btn"
                    onclick="viewVehicle(${vehicle.id})">

                    View

                </button>

                <button
                    class="remove-btn"
                    onclick="removeWishlist(${vehicle.id})">

                    Remove

                </button>

            </div>

        </div>

    </div>

    `;

}

/*=========================================
            DISPLAY
=========================================*/

function displayWishlist() {

    const list = getWishlistVehicles();

    if (list.length === 0) {

        wishlistContainer.innerHTML = `

        <div class="empty">

            <i class="fa-solid fa-heart-crack"></i>

            <h2>Your Wishlist is Empty</h2>

            <p>Save vehicles to view them later.</p>

            <a href="marketplace.html">

                Browse Vehicles

            </a>

        </div>

        `;

        return;

    }

    wishlistContainer.innerHTML =
        list.map(createCard).join("");

}

/*=========================================
        REMOVE WISHLIST
=========================================*/

function removeWishlist(id) {

    showConfirm("Remove Vehicle", "Remove this vehicle from wishlist?", () => {

        const updatedWishlist = wishlist.filter(
            vehicleId => vehicleId !== id
        );

        localStorage.setItem(
            STORAGE_KEYS.WISHLIST,
            JSON.stringify(updatedWishlist)
        );

        location.reload();
    });

}

/*=========================================
            VIEW
=========================================*/

function viewVehicle(id) {

    localStorage.setItem(
        "selectedVehicle",
        id
    );

    window.location.href =
        "vehicle-details.html";

}

/*=========================================
            INITIAL LOAD
=========================================*/

displayWishlist();