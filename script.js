// CONTADORES

const counters = document.querySelectorAll(".counter");

counters.forEach(counter => {

const updateCounter = () => {

const target = +counter.getAttribute("data-target");
const current = +counter.innerText;

const increment = target / 100;

if(current < target){

counter.innerText =
Math.ceil(current + increment);

setTimeout(updateCounter,20);

}else{

counter.innerText = target;

}

};

updateCounter();

});


// IA CHEF

function recomendar(){

let texto =
document.getElementById("entrada")
.value.toLowerCase();

let respuesta =
document.getElementById("respuesta");

if(texto.includes("pizza")){

respuesta.innerHTML =
"🍕 Te recomendamos nuestra <b>Pizza Galaxy</b>.";

}
else if(
texto.includes("hamburguesa") ||
texto.includes("burger")
){

respuesta.innerHTML =
"🍔 La mejor opción es la <b>Cyber Burger</b>.";

}
else if(
texto.includes("carne") ||
texto.includes("steak")
){

respuesta.innerHTML =
"🥩 Debes probar el <b>Golden Steak Premium</b>.";

}
else if(
texto.includes("pollo")
){

respuesta.innerHTML =
"🍗 Te recomendamos nuestro Pollo BBQ Especial.";

}
else if(
texto.includes("postre")
){

respuesta.innerHTML =
"🍰 Nuestro Cheesecake Supremo es perfecto.";

}
else{

respuesta.innerHTML =
"🤖 No encontré ese plato. Prueba escribir pizza, hamburguesa, carne o postre.";

}

}


// EFECTO NAVBAR

window.addEventListener("scroll", () => {

const nav = document.querySelector("nav");

if(window.scrollY > 50){

nav.style.background =
"rgba(0,0,0,.8)";

nav.style.boxShadow =
"0 10px 30px rgba(0,0,0,.4)";

}else{

nav.style.background =
"rgba(0,0,0,.25)";

nav.style.boxShadow =
"none";

}

});


// ANIMACION AL CARGAR

window.addEventListener("load",()=>{

document.body.style.opacity="1";

});


// EFECTO 3D HERO

const heroImage =
document.querySelector(".hero-image img");

document.addEventListener("mousemove",(e)=>{

let x =
(window.innerWidth/2 - e.pageX)/40;

let y =
(window.innerHeight/2 - e.pageY)/40;

heroImage.style.transform =
`rotateY(${x}deg) rotateX(${-y}deg)`;

});