/*====================================
        Bytefolio Theme System
=====================================*/

const themeButton = document.getElementById("theme-toggle");

const body = document.body;

const icon = themeButton.querySelector("i");

/*====================================
        Load Saved Theme
=====================================*/

const savedTheme = localStorage.getItem("theme");

if(savedTheme === "dark"){

    body.classList.add("dark-mode");

    icon.classList.remove("bi-sun");

    icon.classList.add("bi-moon-stars");

}else{

    icon.classList.remove("bi-moon-stars");

    icon.classList.add("bi-sun");

}

/*====================================
        Theme Toggle
=====================================*/

themeButton.addEventListener("click",()=>{

    body.classList.toggle("dark-mode");

    if(body.classList.contains("dark-mode")){

        localStorage.setItem("theme","dark");

        icon.classList.remove("bi-sun");

        icon.classList.add("bi-moon-stars");

    }

    else{

        localStorage.setItem("theme","light");

        icon.classList.remove("bi-moon-stars");

        icon.classList.add("bi-sun");

    }

});


/*====================================
    Keyboard Shortcut

    Press D
=====================================*/

document.addEventListener("keydown",(e)=>{

    if(e.key.toLowerCase()=="d"){

        themeButton.click();

    }

});


/*====================================
    Console
=====================================*/

console.log("Theme Loaded");