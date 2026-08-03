/*=========================================
  AOS Animation
=========================================*/

AOS.init({
    duration: 1000,
    once: false,
    offset: 120
});

/*=========================================
  Typing Animation
=========================================*/

new Typed("#typing", {

    strings: [

        "Generative AI Engineer",
        "Python Developer",
        "LLM Engineer",
        "FastAPI Developer",
        "LangChain Developer",
        "AI Agent Builder",
        "RAG Developer"

    ],

    typeSpeed: 70,
    backSpeed: 45,
    backDelay: 1500,
    loop: true

});

/*=========================================
 Scroll Progress Bar
=========================================*/

window.addEventListener("scroll", () => {

    let scrollTop =
        document.documentElement.scrollTop;

    let scrollHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

    let progress =
        (scrollTop / scrollHeight) * 100;

    document.getElementById("progress-bar")
        .style.width = progress + "%";

});

/*=========================================
 Cursor Glow
=========================================*/

const glow =
document.querySelector(".cursor-glow");

document.addEventListener("mousemove",(e)=>{

    glow.style.left=e.clientX+"px";

    glow.style.top=e.clientY+"px";

});

/*=========================================
 Mobile Menu
=========================================*/

const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});

/*=========================================
 Close Menu After Click
=========================================*/

document.querySelectorAll(".nav-links a")
.forEach(link=>{

    link.addEventListener("click",()=>{

        navLinks.classList.remove("active");

    });

});

/*=========================================
 Navbar Background
=========================================*/

const navbar=document.querySelector("nav");

window.addEventListener("scroll",()=>{

    if(window.scrollY>40){

        navbar.style.background=
        "rgba(5,8,22,.85)";

        navbar.style.boxShadow=
        "0 10px 35px rgba(0,0,0,.25)";

    }

    else{

        navbar.style.background=
        "rgba(5,8,22,.55)";

        navbar.style.boxShadow="none";

    }

});

/*=========================================
 Active Navigation
=========================================*/

const sections=
document.querySelectorAll("section");

const navItems=
document.querySelectorAll(".nav-links a");

window.addEventListener("scroll",()=>{

    let current="";

    sections.forEach(section=>{

        const top=section.offsetTop-150;

        const height=section.clientHeight;

        if(pageYOffset>=top){

            current=section.getAttribute("id");

        }

    });

    navItems.forEach(link=>{

        link.classList.remove("active");

        if(link.getAttribute("href")==="#"+current){

            link.classList.add("active");

        }

    });

});

/*=========================================
 Hero Buttons Ripple
=========================================*/

document.querySelectorAll(".btn")
.forEach(button=>{

    button.addEventListener("mouseenter",()=>{

        button.style.transform="translateY(-5px)";

    });

    button.addEventListener("mouseleave",()=>{

        button.style.transform="translateY(0px)";

    });

});

/*=========================================
 Floating Icons Random Delay
=========================================*/

const icons=
document.querySelectorAll(".floating-icons i");

icons.forEach((icon,index)=>{

    icon.style.animationDelay=
    index*0.4+"s";

});

/*=========================================
 Smooth Fade for Page Load
=========================================*/

window.addEventListener("load",()=>{

    document.body.style.opacity="1";

});
/*=========================
Back To Top
=========================*/

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll",()=>{

    if(window.scrollY>500){

        topBtn.style.display="block";

    }

    else{

        topBtn.style.display="none";

    }

});

topBtn.onclick=()=>{

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

};
/*=========================
EmailJS
=========================*/

emailjs.init("Nk-4mKpNhQ75HIY1u");

const form =
document.getElementById("contact-form");

form.addEventListener("submit",function(e){

e.preventDefault();

emailjs.sendForm(

"service_fgy5mge",

"template_4rhhkxv",

this

).then(function(){

document.getElementById("success-message")
.style.display="block";

form.reset();

setTimeout(()=>{

document.getElementById("success-message")
.style.display="none";

},3000);

});

});
window.addEventListener("load",()=>{

setTimeout(()=>{

document.getElementById("loader").style.display="none";

},2200);

});