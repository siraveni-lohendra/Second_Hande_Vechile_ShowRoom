"use strict";

/*=========================================
            STORAGE KEYS
=========================================*/

const STORAGE_KEYS = {
    VEHICLES: "shv_vehicles",
    CURRENT_USER: "shv_current_user"
};

/*=========================================
            ELEMENTS
=========================================*/

const vehicleForm = document.getElementById("vehicleForm");
const imageInput = document.getElementById("image");
const message = document.getElementById("message");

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
            EDIT MODE
=========================================*/

const editVehicleId = Number(
    localStorage.getItem("editVehicle")
);

let imageData = "";

/*=========================================
            IMAGE PREVIEW
=========================================*/

imageInput.addEventListener("change", function () {

    const file = this.files[0];

    if (!file) return;

    const reader = new FileReader();

    reader.onload = function (e) {

        imageData = e.target.result;

        showPreview(imageData);

    };

    reader.readAsDataURL(file);

});

function showPreview(src){

    let preview=document.querySelector(".preview");

    if(!preview){

        preview=document.createElement("img");

        preview.className="preview";

        imageInput.parentElement.appendChild(preview);

    }

    preview.src=src;

    preview.style.display="block";

}

/*=========================================
            LOAD VEHICLE
=========================================*/

if(editVehicleId){

    const vehicles=JSON.parse(

        localStorage.getItem(STORAGE_KEYS.VEHICLES)

    )||[];

    const vehicle=vehicles.find(v=>v.id===editVehicleId);

    if(vehicle){

        document.getElementById("brand").value=vehicle.brand;

        document.getElementById("model").value=vehicle.model;

        document.getElementById("year").value=vehicle.year;

        document.getElementById("price").value=vehicle.price;

        document.getElementById("fuel").value=vehicle.fuel;

        document.getElementById("transmission").value=vehicle.transmission;

        document.getElementById("km").value=vehicle.km;

        document.getElementById("location").value=vehicle.location;

        document.getElementById("description").value=vehicle.description;

        imageData=vehicle.image;

        showPreview(vehicle.image);

        document.querySelector("button").textContent="Update Vehicle";

    }

}

/*=========================================
            SAVE
=========================================*/

vehicleForm.addEventListener("submit",function(e){

    e.preventDefault();

    let vehicles=JSON.parse(

        localStorage.getItem(STORAGE_KEYS.VEHICLES)

    )||[];

    if(editVehicleId){

        const index=vehicles.findIndex(v=>v.id===editVehicleId);

        if(index!==-1){

            vehicles[index]={

                ...vehicles[index],

                brand:document.getElementById("brand").value,

                model:document.getElementById("model").value,

                year:Number(document.getElementById("year").value),

                price:Number(document.getElementById("price").value),

                fuel:document.getElementById("fuel").value,

                transmission:document.getElementById("transmission").value,

                km:document.getElementById("km").value,

                location:document.getElementById("location").value,

                description:document.getElementById("description").value,

                image:imageData

            };

        }

        message.style.color="#16a34a";

        message.textContent="Vehicle Updated Successfully";

        localStorage.removeItem("editVehicle");

    }

    else{

        vehicles.push({

            id:Date.now(),

            ownerId:currentUser.id,

            ownerName:currentUser.name,

            brand:document.getElementById("brand").value,

            model:document.getElementById("model").value,

            year:Number(document.getElementById("year").value),

            price:Number(document.getElementById("price").value),

            fuel:document.getElementById("fuel").value,

            transmission:document.getElementById("transmission").value,

            km:document.getElementById("km").value,

            location:document.getElementById("location").value,

            description:document.getElementById("description").value,

            image:imageData,

            status:"Available",

            createdAt:new Date().toLocaleString()

        });

        message.style.color="#16a34a";

        message.textContent="Vehicle Published Successfully";

    }

    localStorage.setItem(

        STORAGE_KEYS.VEHICLES,

        JSON.stringify(vehicles)

    );

    vehicleForm.reset();

    setTimeout(()=>{

        window.location.href="my-vehicles.html";

    },1500);

});