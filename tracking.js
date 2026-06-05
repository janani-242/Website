let step = 0;

const truck = document.querySelector(".truck");
const progress = document.getElementById("progress");
const statusText = document.getElementById("statusText");
const placeText = document.getElementById("placeText");
const timeText = document.getElementById("timeText");
const points = document.querySelectorAll(".point");

const data = [
{status:"Order Confirmed", place:"Chennai Warehouse", time:"10:30 AM"},
{status:"Packed", place:"Packing Unit - Chennai", time:"12:00 PM"},
{status:"Shipped", place:"Bangalore Hub", time:"03:45 PM"},
{status:"Out for Delivery", place:"Local Hub", time:"08:10 AM"},
{status:"Delivered", place:"Your Address", time:"11:20 AM"}
];

function move(){

if(step >= data.length) return;

let d = data[step];

// 🚚 move truck
let percent = step * 25;
truck.style.left = percent + "%";

// 📊 progress bar
progress.style.width = percent + "%";

// 📦 status
statusText.innerText = "Status: " + d.status;
placeText.innerText = "Location: " + d.place;
timeText.innerText = "Time: " + d.time;

// 🔥 highlight point
points.forEach((p,i)=>{
p.classList.remove("active");
if(i <= step) p.classList.add("active");
});

step++;
setTimeout(move, 2500);
}

move();