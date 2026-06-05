function loadSummary(){

const summary =
document.getElementById(
"summaryItems"
);

const totalBox =
document.getElementById(
"summaryTotal"
);

let cart =
JSON.parse(
localStorage.getItem(
"lunaviaCart"
)
) || [];

let total = 0;

summary.innerHTML = "";

cart.forEach(item=>{

total +=
item.price *
item.quantity;

summary.innerHTML += `

<div class="summary-item">

<p>
${item.name}
x ${item.quantity}
</p>

<p>
₹${item.price * item.quantity}
</p>

</div>

`;

});

totalBox.innerText =
"₹" + total;

}

function placeOrder(){

const name =
document.getElementById(
"customerName"
).value;

const phone =
document.getElementById(
"customerPhone"
).value;

const address =
document.getElementById(
"customerAddress"
).value;

if(
!name ||
!phone ||
!address
){

alert(
"Please fill all details"
);

return;

}

function placeOrder(product) {
const endpoint = "https://inviting-gannet-50.hasura.app/v1/graphql";
const secret = "Azffo5AwG44Qy6JLKsEvkM38ynY3luwzz73emwDCNawG8Ls4LOtHBUbvug5330M5";
fetch(endpoint, {
method: "POST",
headers: {
"Content-Type": "application/json",
"x-hasura-admin-secret": secret
},
body: JSON.stringify({
query: `
mutation {
insert_orders_one(object: {
customer_name: "Janani",
phone: "9999999999",
address: "Khar",
product_name: "${product.name}",
price: ${product.price},
payment_method: "UPI",
status: "processing"
}) {
id
}
}
`
})
})
.then(res => res.json())
.then(() => {
alert("Order Placed 🔥");
});
}

localStorage.setItem(
"lunaviaOrderName",
name
);

localStorage.setItem(
"lunaviaOrderPhone",
phone
);

localStorage.setItem(
"lunaviaOrderAddress",
address
);

window.location.href =
"tracking.html";

}

loadSummary();