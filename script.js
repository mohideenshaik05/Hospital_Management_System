/*==================================================
      APOLLO HOSPITAL WEBSITE
      PART 3 - JAVASCRIPT
==================================================*/


//==============================
// MOBILE MENU TOGGLE
//==============================

const menuIcon = document.querySelector(".menu-icon");
const navMenu = document.querySelector("nav ul");


if(menuIcon){

    menuIcon.addEventListener("click",()=>{

        navMenu.classList.toggle("active");

    });

}



//==============================
// STICKY HEADER
//==============================

const header = document.querySelector("header");


window.addEventListener("scroll",()=>{


    if(window.scrollY > 50){

        header.classList.add("sticky");

    }

    else{

        header.classList.remove("sticky");

    }


});

const appointmentForm = document.getElementById("appointmentForm");

if (appointmentForm) {

    appointmentForm.addEventListener("submit", function (e) {

        let name = document.getElementById("name").value.trim();
        let email = document.getElementById("email").value.trim();
        let phone = document.getElementById("phone").value.trim();
        let department = document.getElementById("department").value;

        if (name === "" || email === "" || phone === "") {
            e.preventDefault();
            alert("Please fill all required fields.");
            return;
        }

        if (phone.length !== 10 || isNaN(phone)) {
            e.preventDefault();
            alert("Please enter a valid 10-digit mobile number.");
            return;
        }

        if (department === "") {
            e.preventDefault();
            alert("Please select a department.");
            return;
        }

        // Form is valid.
        // Browser will automatically open appointmentsuccess.html
    });

}
//==============================
// SMOOTH SCROLLING
//==============================


document.querySelectorAll("a[href^='#']")
.forEach(link=>{


link.addEventListener("click",function(e){


let target =
document.querySelector(this.getAttribute("href"));



if(target){


e.preventDefault();



target.scrollIntoView({

behavior:"smooth"

});


}



});


});




//==============================
// SCROLL TO TOP BUTTON
//==============================


const topBtn =
document.getElementById("topBtn");



window.addEventListener("scroll",()=>{


if(window.scrollY > 400){


if(topBtn){

topBtn.style.display="flex";

}


}

else{


if(topBtn){

topBtn.style.display="none";

}


}


});



if(topBtn){


topBtn.addEventListener("click",()=>{


window.scrollTo({

top:0,

behavior:"smooth"

});


});


}




//==============================
// HOSPITAL COUNTER ANIMATION
//==============================


const counters =
document.querySelectorAll(".about-boxes h3");



let started = false;



function startCounter(){


if(started) return;



let section =
document.querySelector(".about-boxes");



let position =
section.getBoundingClientRect().top;



if(position < window.innerHeight - 100){


started=true;



counters.forEach(counter=>{


let target =
parseInt(counter.innerText);



let count=0;



let speed =
target / 100;



let update=()=>{


if(count < target){


count += speed;


counter.innerText =
Math.ceil(count)+"+";


setTimeout(update,20);


}

else{


counter.innerText =
target+"+";


}


};



update();



});


}



}



window.addEventListener(
"scroll",
startCounter
);




//==============================
// IMAGE LAZY LOADING
//==============================


const images =
document.querySelectorAll("img");



images.forEach(img=>{


img.addEventListener("load",()=>{


img.style.opacity="1";


});


});



//==============================
// PAGE LOAD MESSAGE
//==============================


window.addEventListener("load",()=>{


console.log(
"Apollo Hospital Website Loaded Successfully"
);


});