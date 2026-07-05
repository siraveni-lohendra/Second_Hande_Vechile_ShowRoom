/*==================================================
        ADVANCED MARKETPLACE FILTERS
==================================================*/

"use strict";

const STORAGE_KEYS = {
    VEHICLES: "shv_vehicles"
};

const container = document.getElementById("marketplaceContainer");

const searchBox = document.getElementById("searchBox");
const brandFilter = document.getElementById("brandFilter");
const fuelFilter = document.getElementById("fuelFilter");
const transmissionFilter = document.getElementById("transmissionFilter");
const minPrice = document.getElementById("minPrice");
const maxPrice = document.getElementById("maxPrice");
const yearFilter = document.getElementById("yearFilter");
const sortPrice = document.getElementById("sortPrice");

function getVehicles() {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.VEHICLES)) || [];
}

/*=============================
    INIT DROPDOWNS
=============================*/

function initFilters() {

    const vehicles = getVehicles();

    const brands = [...new Set(vehicles.map(v => v.brand))];
    const years = [...new Set(vehicles.map(v => v.year))];

    brands.forEach(b => {
        const opt = document.createElement("option");
        opt.value = b;
        opt.textContent = b;
        brandFilter.appendChild(opt);
    });

    years.sort().forEach(y => {
        const opt = document.createElement("option");
        opt.value = y;
        opt.textContent = y;
        yearFilter.appendChild(opt);
    });
}

/*=============================
    FILTER LOGIC
=============================*/

function filterVehicles() {

    let vehicles = getVehicles();

    const keyword = searchBox.value.toLowerCase().trim();

    const brand = brandFilter.value;
    const fuel = fuelFilter.value;
    const transmission = transmissionFilter.value;
    const year = yearFilter.value;
    const min = Number(minPrice.value);
    const max = Number(maxPrice.value);

    /* SEARCH */
    if (keyword) {
        vehicles = vehicles.filter(v =>
            v.brand.toLowerCase().includes(keyword) ||
            v.model.toLowerCase().includes(keyword) ||
            v.location.toLowerCase().includes(keyword)
        );
    }

    /* BRAND */
    if (brand) {
        vehicles = vehicles.filter(v => v.brand === brand);
    }

    /* FUEL */
    if (fuel) {
        vehicles = vehicles.filter(v => v.fuel === fuel);
    }

    /* TRANSMISSION */
    if (transmission) {
        vehicles = vehicles.filter(v => v.transmission === transmission);
    }

    /* YEAR */
    if (year) {
        vehicles = vehicles.filter(v => v.year == year);
    }

    /* PRICE RANGE */
    if (min) {
        vehicles = vehicles.filter(v => v.price >= min);
    }

    if (max) {
        vehicles = vehicles.filter(v => v.price <= max);
    }

    /* SORT */
    if (sortPrice.value === "low") {
        vehicles.sort((a, b) => a.price - b.price);
    }

    if (sortPrice.value === "high") {
        vehicles.sort((a, b) => b.price - a.price);
    }

    render(vehicles);
}

/*=============================
    RENDER
=============================*/

function render(list) {

    if (!list.length) {
        container.innerHTML = `
            <div class="empty">
                <img src="${getImagePath('empty-search.jpg')}" alt="No vehicles found">
                <h2>No Vehicles Found</h2>
            </div>`;
        return;
    }

    container.innerHTML = list.map(v => `
        <div class="vehicle-card">
            <img src="${getImagePath(v.image)}">
            
            <div class="vehicle-info">
                <h3>${v.brand} ${v.model}</h3>
                <div class="price">₹ ${v.price}</div>
                <div class="details">
                    <span>${v.year}</span>
                    <span>${v.km} KM</span>
                </div>
                <div class="location">
                    ${v.location}
                </div>
                <button class="view-btn" onclick="viewVehicle(${v.id})">
                    View Details
                </button>
            </div>
        </div>
    `).join("");
}

/*=============================
    VIEW
=============================*/

function viewVehicle(id) {
    localStorage.setItem("selectedVehicle", id);
    window.location.href = "vehicle-details.html";
}

/*=============================
    EVENTS
=============================*/

[
 searchBox,
 brandFilter,
 fuelFilter,
 transmissionFilter,
 minPrice,
 maxPrice,
 yearFilter,
 sortPrice
].forEach(el => el.addEventListener("input", filterVehicles));

/*=============================
    INIT
=============================*/

initFilters();
filterVehicles();