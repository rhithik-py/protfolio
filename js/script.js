/*=====================================
    Bytefolio Portfolio
    script.js
======================================*/


/*=====================================
    AOS Animation
======================================*/

AOS.init({

    duration: 1000,

    once: true,

    easing: "ease-in-out"

});


/*=====================================
    Typed.js
======================================*/

const typedElement = document.querySelector("#typing");

if (typedElement) {

    new Typed("#typing", {

        strings: [

            "Developer",

            "Designer",

            "Freelancer",

            "Programmer"

        ],

        typeSpeed: 80,

        backSpeed: 40,

        backDelay: 1800,

        loop: true

    });

}


/*=====================================
    Navbar Scroll Effect
======================================*/

const navbar = document.querySelector(".custom-navbar");

window.addEventListener("scroll", () => {

    if (window.scrollY > 60) {

        navbar.style.padding = "12px 25px";

        navbar.style.boxShadow = "0 15px 45px rgba(0,0,0,.12)";

    } else {

        navbar.style.padding = "18px 30px";

        navbar.style.boxShadow = "";

    }

});


/*=====================================
    Smooth Scroll
======================================*/

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function (e) {

        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if (target) {

            target.scrollIntoView({

                behavior: "smooth"

            });

        }

    });

});


/*=====================================
    Counter Animation
======================================*/

const counters = document.querySelectorAll(".stats-card h2");

const counterObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (!entry.isIntersecting) return;

        const counter = entry.target;

        const text = counter.innerText;

        const target = parseInt(text);

        let current = 0;

        const speed = Math.max(20, target > 0 ? 1500 / target : 20);

        const update = () => {

            current++;

            counter.innerText = current + "+";

            if (current < target) {

                setTimeout(update, speed);

            } else {

                counter.innerText = text;

            }

        };

        update();

        counterObserver.unobserve(counter);

    });

});

counters.forEach(counter => {

    counterObserver.observe(counter);

});


/*=====================================
    Floating Card Hover
======================================*/

document.querySelectorAll(".floating-card").forEach(card => {

    card.addEventListener("mouseenter", () => {

        card.style.transform = "translateY(-10px) scale(1.05)";

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform = "";

    });

});


/*=====================================
    Scroll To Top Button
======================================*/

const topBtn = document.createElement("button");

topBtn.innerHTML = '<i class="bi bi-arrow-up"></i>';

topBtn.className = "scroll-top";

document.body.appendChild(topBtn);

topBtn.style.cssText = `
position:fixed;
right:25px;
bottom:25px;
width:55px;
height:55px;
border:none;
border-radius:50%;
background:#111;
color:#fff;
font-size:22px;
cursor:pointer;
display:none;
z-index:999;
transition:.3s;
box-shadow:0 10px 25px rgba(0,0,0,.15);
`;

window.addEventListener("scroll", () => {

    if (window.scrollY > 300) {

        topBtn.style.display = "block";

    } else {

        topBtn.style.display = "none";

    }

});

topBtn.addEventListener("click", () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});


/*=====================================
    Active Navigation Link
======================================*/

const sections = document.querySelectorAll("section");

const navLinks = document.querySelectorAll(".nav-link");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const top = section.offsetTop - 120;

        if (pageYOffset >= top) {

            current = section.getAttribute("id");

        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {

            link.classList.add("active");

        }

    });

});


/*=====================================
    Reveal Animation
======================================*/

const revealItems = document.querySelectorAll(".fade-up");

const revealObserver = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

        }

    });

});

revealItems.forEach(item => revealObserver.observe(item));


/*=====================================
    Mouse Glow Effect
======================================*/

const glow = document.createElement("div");

glow.className = "mouse-glow";

document.body.appendChild(glow);

glow.style.cssText = `
position:fixed;
width:250px;
height:250px;
border-radius:50%;
pointer-events:none;
background:radial-gradient(circle,
rgba(198,167,107,.25),
transparent 70%);
transform:translate(-50%,-50%);
z-index:-1;
`;

window.addEventListener("mousemove", e => {

    glow.style.left = e.clientX + "px";

    glow.style.top = e.clientY + "px";

});


/*=====================================
    Image Parallax
======================================*/

const heroImage = document.querySelector(".hero-image img");

window.addEventListener("mousemove", e => {

    if (!heroImage) return;

    const x = (window.innerWidth / 2 - e.clientX) / 45;

    const y = (window.innerHeight / 2 - e.clientY) / 45;

    heroImage.style.transform = `translate(${x}px, ${y}px)`;

});


/*=====================================
    Console Message
======================================*/

console.log(
"%cWelcome to Bytefolio 🚀",
"color:#C6A76B;font-size:20px;font-weight:bold;"
);
/*=====================================
        Skill Progress Animation
=====================================*/

const skillBars = document.querySelectorAll(".skill-progress");

const skillObserver = new IntersectionObserver(entries=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.style.width =
            entry.target.dataset.width;

        }

    });

});

skillBars.forEach(bar=>{

    skillObserver.observe(bar);

});

/*=====================================
        Project Filter
=====================================*/

const filterButtons =
document.querySelectorAll(".filter-btn");

const projectItems =
document.querySelectorAll(".project-item");

filterButtons.forEach(button=>{

    button.addEventListener("click",()=>{

        filterButtons.forEach(btn=>

            btn.classList.remove("active")

        );

        button.classList.add("active");

        const filter = button.dataset.filter;

        projectItems.forEach(project=>{

            if(filter==="all"){

                project.style.display="block";

            }

            else if(project.classList.contains(filter)){

                project.style.display="block";

            }

            else{

                project.style.display="none";

            }

        });

    });

});

/*=====================================
        Page Loader
=====================================*/

window.addEventListener("load",()=>{

    const loader=document.getElementById("loader");

    setTimeout(()=>{

        loader.classList.add("hide");

    },1000);

});