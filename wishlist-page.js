const container = document.getElementById("wishlistContainer");

// ==========================
// RENDER WISHLIST
// ==========================
function renderWishlist() {

let wishlist = JSON.parse(localStorage.getItem("lunaviaWishlist")) || [];

container.innerHTML = "";

// empty state
if (wishlist.length === 0) {
container.innerHTML = `
<p style="color:#d4af37;text-align:center;">
Your wishlist is empty 💔
</p>
`;
return;
}

wishlist.forEach((item, index) => {

container.innerHTML += `
<div class="wishlist-item">

<img src="${item.image}" alt="${item.name}">

<div class="info">
  <h3>${item.name}</h3>
  <p>₹${item.price}</p>
</div>

<button class="remove-btn"
onclick="removeFromWishlist(${index})">
🗑 Remove
</button>

</div>
`;

});

}

// ==========================
// REMOVE ITEM
// ==========================
function removeFromWishlist(index) {

let wishlist = JSON.parse(localStorage.getItem("lunaviaWishlist")) || [];

wishlist.splice(index, 1);

localStorage.setItem("lunaviaWishlist", JSON.stringify(wishlist));

renderWishlist();

}

// ==========================
// INIT
// ==========================
renderWishlist();