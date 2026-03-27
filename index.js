function toggleMenu() {
  document.querySelector(".nav-links").classList.toggle("active");
}

fetch("footer.html").then(res=>res.text()).then(data=>{
            document.getElementById("footer").innerHTML = data
        })

fetch("hero.html").then(res=>res.text()).then(data=>{
            document.getElementById("hero").innerHTML = data
        })

fetch("header.html").then(res=>res.text()).then(data=>{
            document.getElementById("header").innerHTML = data
        })

const form = document.getElementById("contactForm");
const thankYou = document.getElementById("thankYou");

form.addEventListener("submit", function(e) {
  e.preventDefault(); 

  form.style.display = "none";  
  thankYou.style.display = "block"; 
  
  setTimeout(() => {
    thankYou.style.display = "none";
    form.style.display = "flex";
    form.reset();
  }, 4000);
});
