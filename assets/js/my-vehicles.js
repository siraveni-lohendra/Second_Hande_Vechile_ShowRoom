/*==================================================
            MY VEHICLES
==================================================*/

"use strict";

/*=========================================
            STORAGE KEYS
=========================================*/

const STORAGE_KEYS = {
    VEHICLES: "shv_vehicles",
    CURRENT_USER: "shv_current_user"
};

/*=========================================
            LOGIN CHECK
=========================================*/

const currentUser = JSON.parse(
    localStorage.getItem(STORAGE_KEYS.CURRENT_USER)
);

if (!currentUser) {
    showToast("warning","Authentication","Please login first.");
    window.location.href = "login.html";
}

/*=========================================
            ELEMENTS
=========================================*/

const vehicleContainer = document.getElementById("vehicleContainer");
const searchInput = document.getElementById("searchVehicle");

/*=========================================
            GET VEHICLES
=========================================*/

function getVehicles() {

    return JSON.parse(

        localStorage.getItem(STORAGE_KEYS.VEHICLES)

    ) || [];

}

/*=========================================
            SAVE VEHICLES
=========================================*/

function saveVehicles(vehicles){

    localStorage.setItem(

        STORAGE_KEYS.VEHICLES,

        JSON.stringify(vehicles)

    );

}

/*=========================================
        USER VEHICLES
=========================================*/

function getUserVehicles(){

    return getVehicles().filter(vehicle=>{

        return vehicle.ownerId===currentUser.id;

    });

}

/*=========================================
        CREATE CARD
=========================================*/

function createCard(vehicle){

return `

<div class="vehicle-card">

<img src="${getImagePath(vehicle.image)}" alt="${vehicle.brand}">

<div class="vehicle-content">

<h3>

${vehicle.brand} ${vehicle.model}

</h3>

<div class="price">

₹ ${Number(vehicle.price).toLocaleString("en-IN")}

</div>

<div class="info">

<span>

<i class="fa-solid fa-calendar"></i>

${vehicle.year}

</span>

<span>

<i class="fa-solid fa-location-dot"></i>

${vehicle.location}

</span>

</div>

<div class="info">

<span>

<i class="fa-solid fa-road"></i>

${vehicle.km} KM

</span>

<span>

${vehicle.fuel}

</span>

</div>

<div class="status">

${vehicle.status}

</div>

<div class="actions">

<button
class="view-btn"
onclick="viewVehicle(${vehicle.id})">

View

</button>

<button
class="edit-btn"
onclick="editVehicle(${vehicle.id})">

Edit

</button>

<button
class="delete-btn"
onclick="deleteVehicle(${vehicle.id})">

Delete

</button>

</div>

</div>

</div>

`;

}

/*=========================================
        DISPLAY VEHICLES
=========================================*/

function displayVehicles(list){

    if(list.length===0){

        vehicleContainer.innerHTML=`

<div class="empty-state">

<i class="fa-solid fa-car-side"></i>

<h2>

No Vehicles Found

</h2>

<p>

Click Add Vehicle to publish your first vehicle.

</p>

<a href="add-vehicle.html">

Add Vehicle

</a>

</div>

`;

return;

}

vehicleContainer.innerHTML=

list.map(createCard).join("");

}

displayVehicles(getUserVehicles());

/*=========================================
        SEARCH
=========================================*/

searchInput.addEventListener("input",function(){

const keyword=this.value.toLowerCase();

const filtered=getUserVehicles().filter(vehicle=>{

return(

vehicle.brand.toLowerCase().includes(keyword)||

vehicle.model.toLowerCase().includes(keyword)||

vehicle.location.toLowerCase().includes(keyword)

);

});

displayVehicles(filtered);

});

/*=========================================
        DELETE
=========================================*/

function deleteVehicle(id){

showConfirm("Delete Vehicle", "Are you sure you want to delete this vehicle?", () => {

    const vehicles=getVehicles().filter(vehicle=>{

        return vehicle.id!==id;

    });

    saveVehicles(vehicles);

    displayVehicles(getUserVehicles());
});

}

/*=========================================
        VIEW
=========================================*/

function viewVehicle(id){

localStorage.setItem(

"selectedVehicle",

id

);

window.location.href=

"vehicle-details.html";

}

/*=========================================
        EDIT
=========================================*/

function editVehicle(id){

localStorage.setItem(

"editVehicle",

id

);

window.location.href=

"add-vehicle.html";

}