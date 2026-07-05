"use strict";

/*==================================================
                TOAST
==================================================*/

const toastContainer = document.createElement("div");

toastContainer.className = "toast-container";

document.body.appendChild(toastContainer);

function showToast(type, title, message){

    const icons={

        success:"fa-circle-check",

        error:"fa-circle-xmark",

        warning:"fa-triangle-exclamation",

        info:"fa-circle-info"

    };

    const toast=document.createElement("div");

    toast.className=`toast ${type}`;

    toast.innerHTML=`

    <i class="fa-solid ${icons[type]}"></i>

    <div class="toast-message">

        <h4>${title}</h4>

        <p>${message}</p>

    </div>

    `;

    toastContainer.appendChild(toast);

    setTimeout(()=>{

        toast.style.animation="fadeOut .5s forwards";

        setTimeout(()=>{

            toast.remove();

        },500);

    },3000);

}