"use strict";

/*==================================================
            CONFIRM MODAL
==================================================*/

function showConfirm(title,message,onConfirm){

    const overlay=document.createElement("div");

    overlay.className="modal-overlay";

    overlay.innerHTML=`

    <div class="confirm-modal">

        <i class="fa-solid fa-circle-question"></i>

        <h2>${title}</h2>

        <p>${message}</p>

        <div class="modal-buttons">

            <button class="cancel-btn">

                Cancel

            </button>

            <button class="ok-btn">

                Confirm

            </button>

        </div>

    </div>

    `;

    document.body.appendChild(overlay);

    setTimeout(()=>{

        overlay.classList.add("show");

    },10);

    overlay.querySelector(".cancel-btn")

    .onclick=()=>{

        overlay.remove();

    };

    overlay.querySelector(".ok-btn")

    .onclick=()=>{

        overlay.remove();

        onConfirm();

    };

}