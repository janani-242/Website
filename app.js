/* EXPLORE BUTTON */

const exploreBtn =
document.getElementById("exploreBtn");

if(exploreBtn){

exploreBtn.addEventListener(
"click",
function(){

window.location.href =
"shop.html";

});
}

/* SCROLL ANIMATION */

const observer =
new IntersectionObserver(

(entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.style.opacity="1";

entry.target.style.transform=
"translateY(0px)";

}

});

},

{
threshold:0.2
}

);

document
.querySelectorAll(
".quote-card,.category-card"
)
.forEach(el=>{

el.style.opacity="0";
el.style.transform=
"translateY(50px)";
el.style.transition=
"all .8s ease";

observer.observe(el);

});

/* SMOOTH APPEAR */

window.addEventListener(
"load",
()=>{

document.body.style.opacity="1";

}
);