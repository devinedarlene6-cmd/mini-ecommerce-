let cartCount=0;
function addToCart(){
cartCount++;
document.getElementById("cartCount").innerText=cartCount;
}

let greeting=document.getElementById("greeting");
let date=document.getElementById("date");
if(greeting){
let hour=new Date().getHours();
if(hour<12){greeting.innerText="Good Morning";}
else if(hour<18){greeting.innerText="Good Afternoon";}
else{greeting.innerText="Good Evening";}
date.innerText=new Date().toDateString();
}

let toggle=document.getElementById("themeToggle");
if(toggle){
toggle.onclick=()=>document.body.classList.toggle("dark-mode");
}

let form=document.getElementById("contactForm");
if(form){
form.onsubmit=(e)=>{
if(!document.getElementById("email").value.includes("@")){
alert("Invalid email");
e.preventDefault();
}
}
}
