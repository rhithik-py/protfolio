const form = document.getElementById("contactForm");

form.addEventListener("submit",(e)=>{

e.preventDefault();

const name=document.getElementById("name").value.trim();

const email=document.getElementById("email").value.trim();

const subject=document.getElementById("subject").value.trim();

const message=document.getElementById("message").value.trim();

if(name===""||email===""||subject===""||message===""){

alert("Please fill all fields.");

return;

}

const emailRegex=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;

if(!emailRegex.test(email)){

alert("Please enter a valid email.");

return;

}

alert("Thank you! Your message has been sent.");

form.reset();

});