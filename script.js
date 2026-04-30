const products=[
{name:"iPhone 14",img:"https://images.unsplash.com/photo-1664478546385-0c6c5a2c7b7a"},
{name:"MacBook Pro",img:"https://images.unsplash.com/photo-1517336714731-489689fd1ca8"},
{name:"Headphones",img:"https://images.unsplash.com/photo-1518444065439-e933c06ce9cd"},
{name:"Smart Watch",img:"https://images.unsplash.com/photo-1516574187841-cb9cc2ca948b"},
{name:"Samsung Phone",img:"https://images.unsplash.com/photo-1580910051074-3eb694886505"},
{name:"Gaming Laptop",img:"https://images.unsplash.com/photo-1603302576837-37561b2e2302"},
{name:"AirPods",img:"https://images.unsplash.com/photo-1580894894513-541e068a3e2b"},
{name:"Tablet",img:"https://images.unsplash.com/photo-1587829741301-dc798b83add3"},
{name:"Android Watch",img:"https://images.unsplash.com/photo-1523275335684-37898b6baf30"}
];

let cart=0;
const grid=document.getElementById("grid");

products.forEach(p=>{
let div=document.createElement("div");
div.className="card";
div.innerHTML=`<img src="${p.img}"><h3>${p.name}</h3><button onclick="addToCart()">Add to Cart</button>`;
grid.appendChild(div);
});

function addToCart(){cart++;document.getElementById("cart-count").innerText=cart;document.getElementById("total-items").innerText=cart}

// AUTH SYSTEM (simple localStorage)
function signup(){
localStorage.setItem("user",document.getElementById("user").value);
localStorage.setItem("pass",document.getElementById("pass").value);
document.getElementById("auth-msg").innerText="Signup successful";
}

function login(){
let u=document.getElementById("user").value;
let p=document.getElementById("pass").value;
if(u===localStorage.getItem("user") && p===localStorage.getItem("pass")){
document.getElementById("auth-msg").innerText="Login successful";
}else{document.getElementById("auth-msg").innerText="Invalid details"}
}

// PAYSTACK PAYMENT
function payWithPaystack(){
let handler=PaystackPop.setup({
key:'pk_test_xxxx',
email:'customer@email.com',
amount:cart*50000,
currency:'NGN',
callback:function(){alert('Payment successful')},
onClose:function(){alert('Transaction cancelled')}
});
handler.openIframe();
}