document.getElementById(
"profileName"
).innerText =

localStorage.getItem(
"lunaviaOrderName"
) || "Customer";

document.getElementById(
"profilePhone"
).innerText =

localStorage.getItem(
"lunaviaOrderPhone"
) || "No Phone";

document.gaetElementById(
"profileAddress"
).innerText =

localStorage.getItem(
"lunaviaOrderAddress"
) || "No Address";