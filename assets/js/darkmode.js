"use strict";

/*==================================================
                DARK MODE
==================================================*/

const STORAGE_KEY = "shv_theme";

/*=========================
        BUTTON
=========================*/

const button = document.createElement("button");

button.className = "dark-toggle";
button.setAttribute('aria-label','Toggle color theme');
button.setAttribute('title','Toggle theme');

// Try to place the toggle inside the navbar actions if available so it's
// visible in the header. Fall back to fixed floating button appended to
// body for pages without the header.
const navActions = document.querySelector('.nav-actions');
if (navActions) {
    // create an inline variant when inside the nav
    button.classList.add('dark-toggle-inline');
    navActions.appendChild(button);
} else {
    document.body.appendChild(button);
}

/*=========================
        UPDATE ICON
=========================*/

function updateIcon(){

    if(document.body.classList.contains("dark")){

        button.innerHTML='<i class="fa-solid fa-sun"></i>';

    }

    else{

        button.innerHTML='<i class="fa-solid fa-moon"></i>';

    }

}

/*=========================
        LOAD THEME
=========================*/

const savedTheme = localStorage.getItem(STORAGE_KEY);

if(savedTheme==="dark"){

    document.body.classList.add("dark");

}

updateIcon();

/*=========================
        TOGGLE
=========================*/

button.addEventListener("click",()=>{

    document.body.classList.toggle("dark");

    const mode=document.body.classList.contains("dark")
        ? "dark"
        : "light";

    localStorage.setItem(STORAGE_KEY,mode);

    updateIcon();

    if(typeof showToast==="function"){

        showToast(
            "info",
            "Theme Changed",
            mode==="dark"
            ? "Dark mode enabled."
            : "Light mode enabled."
        );

    }

});