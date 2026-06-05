let wishlist =
JSON.parse(
localStorage.getItem(
"lunaviaWishlist"
)
) || [];

function updateWishlistCount(){

const count =
document.getElementById(
"wishlistCount"
);

if(count){

count.innerText =
wishlist.length;

}

}

function saveWishlist(){

localStorage.setItem(
"lunaviaWishlist",
JSON.stringify(wishlist)
);

updateWishlistCount();

}

function addToWishlist(
name,
price,
image
){

const exists =
wishlist.find(

item =>
item.name === name

);

if(exists){

return;

}

wishlist.push({

name,
price,
image

});

saveWishlist();

showWishlistMessage(
`${name} added to wishlist`
);

}

function showWishlistMessage(msg){

const note =
document.createElement("div");

note.className =
"wishlist-note";

note.innerText = msg;

document.body.appendChild(
note
);

setTimeout(()=>{

note.classList.add(
"show-note"
);

},100);

setTimeout(()=>{

note.remove();

},2500);

}

function openWishlist(){

window.location.href =
"wishlist.html";

}
function removeFromWishlist(name){

wishlist = wishlist.filter(
item => item.name !== name
);

localStorage.setItem(
"lunaviaWishlist",
JSON.stringify(wishlist)
);

updateWishlistCount();

location.reload();

}
updateWishlistCount();