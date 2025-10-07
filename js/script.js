window.onload = nav_responsive;

function nav_responsive() {
  const x = document.getElementById("myTopnav");
  if (x.className === "nav") {
    x.className += " responsive";
  } else {
    x.className = "nav";
  }
}

var fileName = location.pathname.split("/").slice(-1)
if(fileName[0]==="index.html"){

  const splash = document.querySelector('.splash');
  const intro_check = (sessionStorage.getItem('intro'));
  
  if(!intro_check){
  document.addEventListener('DOMContentLoaded',(e)=>{
    setTimeout(()=>{
      splash.classList.add('intro_screen');
      sessionStorage.setItem('intro', '1');
    },2000);
  })
  }
  
  if (intro_check=='1'){
    splash.classList.add('display_none');
  }

var modal = document.getElementById("myModal");
var img = document.getElementById("Base");
var modalImg = document.getElementById("img01");
var captionText = document.getElementById("caption");
img.onclick = function(){
  modal.style.display = "block";
  modalImg.src = this.src;
  captionText.innerHTML = this.alt;
}
}

var span = document.getElementsByClassName("close")[0];
span.onclick = function() { 
  modal.style.display = "none";
}

if(fileName[0]==="text.html"){
  
var modal = document.getElementById("myModal");
var img = document.getElementById("img1");
var modalImg = document.getElementById("img01");
var captionText = document.getElementById("caption");
img.onclick = function(){
  modal.style.display = "block";
  modalImg.src = this.src;
  captionText.innerHTML = this.alt;
}

var img = document.getElementById("img2");
var modalImg = document.getElementById("img01");
var captionText = document.getElementById("caption");
img.onclick = function(){
  modal.style.display = "block";
  modalImg.src = this.src;
  captionText.innerHTML = this.alt;
}

var img = document.getElementById("img3");
var modalImg = document.getElementById("img01");
var captionText = document.getElementById("caption");
img.onclick = function(){
  modal.style.display = "block";
  modalImg.src = this.src;
  captionText.innerHTML = this.alt;
}
}

var slideIndex;

function ready(){
slideIndex = 1;
showSlides(slideIndex);
}

function plusSlides(n) {
  showSlides(slideIndex += n);
}

function currentSlide(n) {
  showSlides(slideIndex = n);
}

function showSlides(n) {
  var i;
  var slides = document.getElementsByClassName("mySlides");
  var dots = document.getElementsByClassName("dot");
  if (n > slides.length) {slideIndex = 1}    
  if (n < 1) {slideIndex = slides.length}
  for (i = 0; i < slides.length; i++) {
      slides[i].style.display = "none";  
  }
  for (i = 0; i < dots.length; i++) {
      dots[i].className = dots[i].className.replace(" active", "");
  }
  slides[slideIndex-1].style.display = "block";  
  dots[slideIndex-1].className += " active";
}

function alert_subscribe() {
 alert("Thank you for email");
}
