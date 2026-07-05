/*==================================================
        SECOND HAND VEHICLE
        Main JavaScript
==================================================*/

"use strict";

/*==================================================
             IMAGE PATH HELPER
==================================================*/

function normalizeImagePath(filename) {
    if (!filename) return 'default-car.jpg';

    const normalized = String(filename).replace(/\\/g, '/').trim();

    if (!normalized) return 'default-car.jpg';
    if (/^(https?:)?\/\//i.test(normalized)) return normalized;

    const withoutLeadingSlash = normalized.replace(/^\/+/, '');
    const withoutAssetsPrefix = withoutLeadingSlash.replace(/^assets\/images\//i, '');

    const legacyAliases = {
        'creta.jpg': 'latest-hyundai-creta-2023.jpg',
        'swift.jpg': 'latest-maruti-swift-vxi.jpg',
        'classic350.jpg': 'latest-royal-enfield-classic-350.jpg',
        'jupiter.jpg': 'latest-tvs-jupiter.jpg',
        'assets/images/creta.jpg': 'latest-hyundai-creta-2023.jpg',
        'assets/images/swift.jpg': 'latest-maruti-swift-vxi.jpg',
        'assets/images/classic350.jpg': 'latest-royal-enfield-classic-350.jpg',
        'assets/images/jupiter.jpg': 'latest-tvs-jupiter.jpg'
    };

    const cleaned = legacyAliases[withoutAssetsPrefix] || withoutAssetsPrefix;

    return cleaned || 'default-car.jpg';
}

function getImagePath(filename) {
    // Get current pathname and normalize it
    let pathname = window.location.pathname;

    // Handle Windows file paths
    if (pathname.includes('\\')) {
        pathname = pathname.replace(/\\/g, '/');
    }

    // Check if we're in the pages folder (handles both /pages/ and \pages\)
    const isInPagesFolder = pathname.includes('/pages/');
    const prefix = isInPagesFolder ? '../' : '';
    const normalizedName = normalizeImagePath(filename);

    return prefix + 'assets/images/' + normalizedName;
}

/*==================================================
                LOCAL STORAGE KEYS
==================================================*/

const STORAGE_KEYS = {
    USERS: "shv_users",
    CURRENT_USER: "shv_current_user",
    VEHICLES: "shv_vehicles",
    WISHLIST: "shv_wishlist"
};

/*==================================================
                SAMPLE VEHICLES
==================================================*/

const sampleVehicles = [

{
    id:1,
    title:"Hyundai Creta SX",
    category:"Car",
    brand:"Hyundai",
    year:2022,
    fuel:"Petrol",
    km:"18,500 KM",
    price:1450000,
    location:"Hyderabad",
  image:"latest-hyundai-creta-2023.jpg",
    featured:true
},

{
    id:2,
    title:"Maruti Swift VXI",
    category:"Car",
    brand:"Maruti",
    year:2021,
    fuel:"Petrol",
    km:"23,000 KM",
    price:720000,
    location:"Vijayawada",
    image:"latest-maruti-swift-vxi.jpg",
    featured:true
},

{
    id:3,
    title:"Royal Enfield Classic 350",
    category:"Bike",
    brand:"Royal Enfield",
    year:2023,
    fuel:"Petrol",
    km:"8,500 KM",
    price:210000,
    location:"Bengaluru",
    image:"latest-royal-enfield-classic-350.jpg",
    featured:true
},

{
    id:4,
    title:"TVS Jupiter",
    category:"Scooter",
    brand:"TVS",
    year:2022,
    fuel:"Petrol",
    km:"12000 KM",
    price:72000,
    location:"Chennai",
    image:"latest-tvs-jupiter.jpg",
    featured:true
}

];

/*==================================================
            INITIALIZE DATABASE
==================================================*/

function initializeStorage(){

    const storedVehicles = JSON.parse(localStorage.getItem(STORAGE_KEYS.VEHICLES)) || [];

    if(storedVehicles.length === 0){

        localStorage.setItem(

            STORAGE_KEYS.VEHICLES,

            JSON.stringify(sampleVehicles)

        );

    } else {

        const normalizedVehicles = storedVehicles.map(vehicle => ({
            ...vehicle,
            image: normalizeImagePath(vehicle.image)
        }));

        localStorage.setItem(
            STORAGE_KEYS.VEHICLES,
            JSON.stringify(normalizedVehicles)
        );
    }

    if(!localStorage.getItem(STORAGE_KEYS.WISHLIST)){

        localStorage.setItem(

            STORAGE_KEYS.WISHLIST,

            JSON.stringify([])

        );

    }

}

initializeStorage();
/*==================================================
            LOAD VEHICLES
==================================================*/

function getVehicles(){

    return JSON.parse(

        localStorage.getItem(STORAGE_KEYS.VEHICLES)

    ) || [];

}

/*==================================================
            CREATE CARD
==================================================*/

function createVehicleCard(vehicle){

return `

<div class="vehicle-card">

<div class="badge">

${vehicle.featured ? "Featured" : "Latest"}

</div>

<div class="wishlist-btn"

onclick="toggleWishlist(${vehicle.id})">

<i class="fa-regular fa-heart"></i>

</div>

<div class="vehicle-image">

<img src="${getImagePath(vehicle.image)}"

alt="${vehicle.title}">

</div>

<div class="vehicle-content">

<h3 class="vehicle-title">

${vehicle.title}

</h3>

<div class="vehicle-price">

₹ ${vehicle.price.toLocaleString("en-IN")}

</div>

<div class="vehicle-specs">

<div class="vehicle-spec">

<i class="fa-solid fa-calendar"></i>

${vehicle.year}

</div>

<div class="vehicle-spec">

<i class="fa-solid fa-gas-pump"></i>

${vehicle.fuel}

</div>

<div class="vehicle-spec">

<i class="fa-solid fa-road"></i>

${vehicle.km}

</div>

<div class="vehicle-spec">

<i class="fa-solid fa-location-dot"></i>

${vehicle.location}

</div>

</div>

<div class="vehicle-actions">

<button class="btn btn-primary">

View Details

</button>

<button class="btn btn-outline">

Contact

</button>

</div>

</div>

</div>

`;

}

/*==================================================
        DISPLAY VEHICLES
==================================================*/

function displayVehicles(){

const vehicles = getVehicles();

const featured = document.getElementById("featuredVehicles");

const latest = document.getElementById("latestVehicles");

if(featured){

featured.innerHTML = vehicles

.filter(v=>v.featured)

.map(createVehicleCard)

.join("");

}

if(latest){

latest.innerHTML = vehicles

.slice(0,6)

.map(createVehicleCard)

.join("");

}

}

displayVehicles();
/*==================================================
            WISHLIST
==================================================*/

function toggleWishlist(id){

let wishlist = JSON.parse(

localStorage.getItem(STORAGE_KEYS.WISHLIST)

);

if(wishlist.includes(id)){

wishlist = wishlist.filter(v=>v!==id);

showToast("success","Wishlist","Removed from wishlist.");

}else{

wishlist.push(id);

showToast("success","Wishlist","Added to wishlist.");

}

localStorage.setItem(

STORAGE_KEYS.WISHLIST,

JSON.stringify(wishlist)

);

}

/*==================================================
            SEARCH
==================================================*/

const searchBtn = document.getElementById("searchBtn");

if(searchBtn){

searchBtn.addEventListener("click",()=>{

const brand =

document.getElementById("brand")

.value

.toLowerCase();

const category =

document.getElementById("category")

.value;

const location =

document.getElementById("location")

.value

.toLowerCase();

const price =

Number(

document.getElementById("price").value

);

let vehicles = getVehicles();

vehicles = vehicles.filter(vehicle=>{

const brandMatch =

vehicle.brand

.toLowerCase()

.includes(brand);

const categoryMatch =

category === "" ||

vehicle.category===category;

const locationMatch =

vehicle.location

.toLowerCase()

.includes(location);

const priceMatch =

price===0 ||

vehicle.price<=price;

return(

brandMatch &&

categoryMatch &&

locationMatch &&

priceMatch

);

});

const featured =

document.getElementById("featuredVehicles");

featured.innerHTML =

vehicles

.map(createVehicleCard)

.join("");

});

}

/*==================================================
            CURRENT USER
==================================================*/

const currentUser = JSON.parse(

localStorage.getItem(

STORAGE_KEYS.CURRENT_USER

)

);

if(currentUser){

console.log(

"Logged in:",

currentUser.name

);

}
